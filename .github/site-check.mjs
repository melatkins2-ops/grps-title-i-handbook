// Smoke test the published repository path, with no external sign-in needed.
import { chromium } from 'playwright';
const BASE = process.env.SITE_URL || 'http://localhost:8000/grps-title-i-handbook/';
const tests = [
  ['', /Title I/], ['#handbook/reference', /Handbook reference/],
  ['#handbook/cases', /funding decision/i], ['#toolkit', /Title I Toolkit/],
  ['#year', /Your Title I year/], ['#sites', /Title I Sites/i],
  ['#playbook/monitor/1', /Title I Review Readiness Center/],
  ['#glance', /Title I at a Glance/], ['cna/', /needs assessment/i],
  ['program/', /Complete your Title I program template/],
  ['compact/', /Build your school-parent compact/],
  ['meeting/', /Annual Title I Meeting/i], ['academy/', /Title I/i],
  ['staff-resources/', /GRPS staff resources/], ['video/', /What is Title I/],
  ['reports/print.html?report=district-2-all.pdf', /Title I at a Glance/],
];
const browser = await chromium.launch();
const problems = [];
for (const width of [1366, 390]) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  await context.route(u => !u.href.startsWith(BASE), r => r.abort());
  for (const [path, heading] of tests) {
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message.split('\n')[0]));
    page.on('response', r => {if(r.url().startsWith(BASE)&&r.status()>=400)errors.push(r.status()+' '+r.url());});
    try {
      await page.goto(new URL(path,BASE).href,{waitUntil:'domcontentloaded',timeout:30000});
      await page.getByRole('heading',{name:heading}).first().waitFor({state:'visible',timeout:15000});
      if(path==='#glance'){
        await page.getByRole('combobox',{name:'CAIL'}).selectOption({label:'Kelly Greene'});
        await page.getByRole('button',{name:'Print view'}).click();
        const print = page.locator('#grps-report [data-native]');
        await print.waitFor({state:'visible'});
        const href=await print.getAttribute('href');
        if(!href?.startsWith(BASE+'reports/print.html?report=district-2-all.pdf'))throw Error('Incorrect filtered print link: '+href);
      }
      if(path.startsWith('reports/')){
        const link=await page.locator('#download').getAttribute('href');
        if(!link?.startsWith(BASE+'reports/district-2-all.pdf'))throw Error('Incorrect PDF URL');
        const pdf=await context.request.get(link);
        if(!pdf.ok()||!(await pdf.body()).subarray(0,5).equals(Buffer.from('%PDF-')))throw Error('PDF unavailable');
      }
      if(path==='compact/'){
        if(width<=900) await page.getByRole('button',{name:'Readiness & documents'}).click();
        const comments=page.getByRole('textbox',{name:'Parent or caregiver comments'});
        await comments.waitFor({state:'visible',timeout:10000});
        await comments.fill('Mobile and desktop release check');
        if(await comments.inputValue()!=='Mobile and desktop release check') throw Error('Parent comment field is not editable');
      }
    }catch(e){errors.push(e.message.split('\n')[0]);}
    for (const e of new Set(errors))problems.push(path+' @ '+width+'px: '+e);
    console.log((errors.length?'FAIL':'PASS')+' '+(path||'home')+' @ '+width+'px');
    await page.close();
  }
  await context.close();
}
await browser.close();
if(problems.length){console.error(problems.join('\n'));process.exit(1);}
