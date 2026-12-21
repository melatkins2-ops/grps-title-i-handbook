(function(){
const staff='/grps-title-i-handbook/staff-resources/',pre="https://docs.google.com/forms/d/1D1gGilTIATtMA7F8U-Buf_5du6n2YeFqsGOB2m2NAk8/viewform",logs="https://drive.google.com/drive/folders/0ABhLFas9--GqUk9PVA",instructions="https://drive.google.com/file/d/1wE3w2ghB14MHanib6wZi6tfeZ7uS0nns/view";
const official={
 'spanish agenda':"https://docs.google.com/document/d/1KAFMFao7R_hkD_Jh-1A3jAlooXrfYAZU/edit",
 'spanish presentation':"https://docs.google.com/presentation/d/1Y7B7oSJxZnelIrOYlj055IArinIZoVjN/edit",
 'spanish sign-in':"https://docs.google.com/document/d/1sS1r_BGDLd9Gfwd78F1i1Vaz66JWCpKV/edit",
 'district identification procedure':'https://docs.google.com/document/d/1KRMe3LFONk7fchXZBQtZRxKqABA2EnOB3ogu_efkBhU/edit',
 'grps written procedure for identification of title i, part a scholars':'https://docs.google.com/document/d/1KRMe3LFONk7fchXZBQtZRxKqABA2EnOB3ogu_efkBhU/edit',
 'federal salary certification policy':'https://drive.google.com/file/d/11ZSJX4Bad756zMbTD_QzrzjZA96qb9xD/view',
 'family engagement framework folder':'https://drive.google.com/drive/folders/1z5lOIV-y4uqJNNyXeWPnCbKnifKUS05T',
 'presentation':'https://drive.google.com/file/d/18gTGKL412lNTvPfdkNvSYXrmXypPbEtn/view'
};
function destination(label){const t=label.toLowerCase().replace(/\s*·\s*(?:staff|grps) access\s*$/,'').trim();
 if(/pre[- ]authorization/.test(t))return pre;
 if(/activity logs? (?:shared drive|folder)|open the activity logs drive/.test(t))return logs;
 if(/activity log staff instructions|activity log instructions/.test(t))return instructions;
 for(const [k,v] of Object.entries(official))if(t===k||t.endsWith(' · '+k))return v;
 if(/original pdf/.test(t))return '/grps-title-i-handbook/#handbook/original/1';
 if(/original annual meeting checklist|annual meeting checklist/.test(t))return '/grps-title-i-handbook/#workbench/meeting/guide';
 if(/agenda template/.test(t))return '/grps-title-i-handbook/meeting/?document=agenda';
 if(/sign-in (template|sheet \(english\))/.test(t))return '/grps-title-i-handbook/meeting/?document=signin';
 if(/minutes template/.test(t))return '/grps-title-i-handbook/meeting/?document=minutes';
 if(/official program template/.test(t))return '/grps-title-i-handbook/program/';
 if(/view master questions|google staff template/.test(t))return '/grps-title-i-handbook/meeting/?document=signin';
 if(/cna workbook subgroup tabs/.test(t))return '/grps-title-i-handbook/cna/';
 if(/school folder|title i school folders/.test(t))return staff+'#school-records';
 return staff+'#other-records';
}
const googleLink=url=>{try{let u=new URL(url);return u.protocol==='https:'&&['docs.google.com','drive.google.com','forms.google.com','sites.google.com','forms.gle'].includes(u.hostname)}catch{return false}};
const style=document.createElement('style');
style.textContent='.grps-copy-link{display:inline-flex!important;align-items:center;justify-content:center;box-sizing:border-box;min-height:44px;max-width:100%;width:auto!important;margin:2px 4px 2px 8px;padding:7px 10px!important;border:1px solid #b6c8d9!important;border-radius:7px!important;background:#f1f6fb!important;color:#24538a!important;font:600 14px/1.35 system-ui!important;vertical-align:middle;white-space:nowrap;cursor:pointer}.grps-copy-link:focus-visible{outline:3px solid #e88130;outline-offset:2px}.grps-copy-toast{position:fixed;z-index:2147483645;bottom:calc(20px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box;border-radius:10px;padding:12px 16px;background:#193d65;color:#fff;font:600 16px/1.4 system-ui;box-shadow:0 4px 18px #182a3c44}.grps-copy-toast:empty{display:none}.grps-copy-dialog{max-width:min(440px,calc(100vw - 32px));width:100%;box-sizing:border-box;padding:20px;border:1px solid #b6c8d9;border-radius:12px;color:#182a3c;background:white;font:16px/1.5 system-ui}.grps-copy-dialog::backdrop{background:#182a3c88}.grps-copy-dialog input{box-sizing:border-box;width:100%;font:16px system-ui;padding:10px;margin:8px 0;border:1px solid #b6c8d9;border-radius:6px}.grps-copy-dialog button{min-height:44px;padding:8px 18px}';
document.head.append(style);
let toast,timer;
function announce(message){if(!toast){toast=document.createElement('div');toast.className='grps-copy-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');document.body.append(toast)}toast.textContent=message;clearTimeout(timer);timer=setTimeout(()=>toast.textContent='',5000)}
function manualCopy(url){const modal=document.createElement('dialog');modal.className='grps-copy-dialog';const title=document.createElement('h2');title.textContent='Copy to Safari';title.id='grps-copy-title';modal.setAttribute('aria-labelledby',title.id);const p=document.createElement('p');p.textContent='Touch and hold the link, choose Copy, then paste it into Safari. Sign in with your GRPS Google account.';const field=document.createElement('input');field.type='url';field.readOnly=true;field.value=url;field.setAttribute('aria-label','Resource URL');const close=document.createElement('button');close.type='button';close.textContent='Done';close.addEventListener('click',()=>modal.close());modal.append(title,p,field,close);modal.addEventListener('close',()=>modal.remove());document.body.append(modal);if(typeof modal.showModal==='function'){modal.showModal();field.focus();field.select()}else{modal.remove();window.prompt('Copy this URL and paste it into Safari.',url)}}
async function copyResource(url){try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);announce('Link copied. Paste it into Safari or Chrome.');return}}catch{}let field=document.createElement('textarea');field.value=url;field.readOnly=true;field.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px;';document.body.append(field);field.focus();field.select();field.setSelectionRange(0,url.length);let copied=false;try{copied=document.execCommand('copy')}catch{}field.remove();if(copied)announce('Link copied. Paste it into Safari or Chrome.');else manualCopy(url)}
function addCopy(a){if(a.dataset.grpsCopyAdded||!googleLink(a.href))return;a.dataset.grpsCopyAdded='1';const b=document.createElement('button');b.type='button';b.className='grps-copy-link';b.textContent='Copy link';b.setAttribute('aria-label','Copy link for '+a.textContent.trim().replace(/ · GRPS access$/,''));b.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();if(googleLink(a.href))copyResource(a.href)});a.insertAdjacentElement('afterend',b)}
function fix(){
 for(const a of document.querySelectorAll('a[href]:not([data-access-reviewed])')){
 const raw=a.getAttribute('href')||'',t=a.textContent.trim();
 if(!raw.includes('staff-resource')&&!/https?:\/\/(docs|drive|forms|sites)\.google\.com|https?:\/\/forms\.gle/.test(raw))continue;
 a.dataset.accessReviewed='1';
 if(raw.includes('staff-resource')&&!t.includes('GRPS staff resources')){a.href=destination(t);a.removeAttribute('target');}
 if(/^https?:\/\/(docs|drive|forms|sites)\.google\.com|^https?:\/\/forms\.gle/.test(a.href)){a.target='_blank';a.rel='noopener';if(!/staff access|GRPS access|GRPS account/i.test(a.textContent))a.append(document.createTextNode(' · GRPS access'));addCopy(a);}
 else if(a.getAttribute('href')?.includes('#other-records')||a.getAttribute('href')?.includes('#school-records')){if(!/staff access|GRPS access/i.test(a.textContent))a.append(document.createTextNode(' · GRPS access'));}
 }
}
new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});fix();
document.addEventListener('click',e=>{if(e.target.closest('[data-resource-help]')){e.preventDefault();location.href=staff;}},true);
})();