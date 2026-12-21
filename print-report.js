(() => {
  'use strict';
  const css = document.createElement('style');
  css.textContent = `
    #grps-report{position:fixed;inset:0;z-index:2147483000;background:#eef1f3;overflow:auto;overscroll-behavior:contain;color:#15293b;font-family:system-ui,sans-serif}
    #grps-report [hidden]{display:none!important}
    #grps-report .report-bar{position:sticky;top:0;z-index:2;background:white;border-bottom:2px solid #e87927;padding:12px max(16px,env(safe-area-inset-left));display:flex;flex-wrap:wrap;align-items:center;gap:9px}
    #grps-report .report-bar button,#grps-report .report-bar a{min-height:44px;padding:10px 14px;border:1px solid #9db5c8;border-radius:8px;background:white;color:#20548a;font-weight:700;text-decoration:none;font:inherit;cursor:pointer}
    #grps-report .report-bar .report-primary{background:#20548a;color:white;border-color:#20548a}
    #grps-report .report-help{margin:0 auto;padding:16px;max-width:1000px;color:#4b5b6c;font-size:14px}
    #grps-report .report-paper{background:white;max-width:1000px;margin:0 auto 32px;padding:clamp(16px,4vw,40px);overflow-wrap:break-word}
    #grps-report .report-paper h1{font-size:clamp(24px,4vw,36px);color:#20548a}
    #grps-report .report-paper .gx{padding:0;max-width:none}
    #grps-report .report-paper .gx-panel{border-color:#cbd5df;box-shadow:none}
    #grps-report table{width:100%;border-collapse:collapse;font-size:14px}
    #grps-report .gx-table-scroll{overflow-x:auto}
    #grps-report th,#grps-report td{padding:8px;border-bottom:1px solid #dce2e8;vertical-align:top}
    #grps-report th{background:#e8f0f7;text-align:left}
    #grps-report .gx-school-button{font-weight:700;color:#20548a}
    #grps-report .gx-summary,#grps-report .gx-profile{display:block}
    #grps-report .gx-stat{display:inline-block;vertical-align:top;min-width:130px;margin:6px 8px 6px 0}
    #grps-report .gx-profile-top{display:block}
    #grps-report .gx-panel{break-inside:auto}
    #grps-report .gx-source-details{display:block}
    @media print{
      body.grps-printing> :not(#grps-report){display:none!important}
      body.grps-printing,html:has(body.grps-printing){overflow:visible!important;background:white!important}
      #grps-report{position:static!important;overflow:visible!important;inset:auto!important;background:white!important}
      #grps-report .report-bar,#grps-report .report-help{display:none!important}
      #grps-report .report-paper{margin:0!important;padding:0!important;max-width:none!important}
      #grps-report .gx-table-scroll{overflow:visible!important}
      #grps-report table{min-width:0!important;font-size:9pt!important}
      #grps-report tr{break-inside:avoid} #grps-report thead{display:table-header-group}
      #grps-report .gx-panel{break-inside:auto!important}
      #grps-report a{text-decoration:none!important;color:inherit!important}
    }
  `;
  document.head.append(css);
  const safe = s => String(s).replace(/[–—]/g,'-').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/·/g,' / ').replace(/↑/g,'').replace(/↓/g,'').replace(/↗/g,'').replace(/[^\x20-\x7e]/g,' ');
  const esc = s => safe(s).replace(/([\\()])/g,'\\$1');
  function pdfReport(paper, title) {
    const lines=[];
    const add=(str,heading=false)=>{str=String(str||'').replace(/\s+/g,' ').trim();if(str)lines.push({str,heading});};
    const walk=n=>{
      if(n.nodeType!==1)return;
      const tag=n.tagName;
      if(tag==='TABLE'){
        let heads=Array.from(n.querySelectorAll('thead th')).map(x=>x.innerText.trim());
        for(const tr of n.querySelectorAll('tbody tr')){
          const cells=Array.from(tr.cells).map(c=>c.innerText.replace(/\s+/g,' ').trim());
          add(cells[0],true); add(cells.slice(1).map((v,i)=>(heads[i+1]||'')+': '+v).join(' | '));
        }
        return;
      }
      if(/^H[1-6]$/.test(tag)||tag==='SUMMARY'){add(n.innerText,true);return;}
      if(['P','LI','SMALL'].includes(tag)||n.classList.contains('gx-meter-row')||n.classList.contains('gx-score')||n.classList.contains('gx-stat')||n.classList.contains('gx-year-group')){add(n.innerText);return;}
      if(!n.children.length){add(n.innerText);return;}
      for(const c of n.children)walk(c);
    };
    for(const c of paper.children)walk(c);
    const pages=[];let page=[],y=720;
    const put=(t,head)=>{const size=head?12:10,step=head?18:14;if(y<50){pages.push(page);page=[];y=720;}page.push('BT /'+(head?'F2':'F1')+' '+size+' Tf '+(head?'0.13 0.33 0.54':'0.12 0.16 0.21')+' rg 42 '+y+' Td ('+esc(t)+') Tj ET');y-=step;};
    for(const row of lines){const words=safe(row.str).split(/\s+/);let line='';const max=row.heading?75:95;for(const word of words){if(line.length+word.length+1>max&&line){put(line,row.heading);line='';}line+=(line?' ':'')+word;}if(line)put(line,row.heading);y-=row.heading?3:4;}
    if(page.length||!pages.length)pages.push(page);
    const objects=['','<< /Type /Catalog /Pages 2 0 R >>','','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'];
    const kids=[];
    pages.forEach((p,i)=>{let id=objects.length;kids.push(id+' 0 R');const head='BT /F2 10 Tf 0.13 0.33 0.54 rg 42 756 Td (GRPS Title I Resource Center) Tj ET\n';const foot='\nBT /F1 9 Tf 0.35 0.40 0.45 rg 42 26 Td (Page '+(i+1)+' of '+pages.length+') Tj ET';let stream=head+p.join('\n')+foot;objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+(id+1)+' 0 R >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream');});
    objects[2]='<< /Type /Pages /Count '+pages.length+' /Kids ['+kids.join(' ')+'] >>';
    let out='%PDF-1.4\n',offset=[0];for(let i=1;i<objects.length;i++){offset.push(out.length);out+=i+' 0 obj\n'+objects[i]+'\nendobj\n';}const xref=out.length;out+='xref\n0 '+objects.length+'\n0000000000 65535 f \n'+offset.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+objects.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
    return new Blob([out],{type:'application/pdf'});
  }
  window.grpsOpenPrintReport=({title,html})=>{
    const old=document.getElementById('grps-report');if(old)old.remove();
    const active=document.activeElement;
    const view=document.createElement('section');view.id='grps-report';view.setAttribute('role','dialog');view.setAttribute('aria-modal','true');view.setAttribute('aria-label',title);
    view.innerHTML='<div class="report-bar"><button type="button" data-close>Back to dashboard</button><button type="button" class="report-primary" data-native>Print</button><a data-pdf download>Download PDF</a><button type="button" data-share hidden>Share PDF</button></div><p class="report-help" role="status">Print or download the PDF. On iPhone or iPad, use Share PDF if available, or open the downloaded file in Files or Safari and choose Print.</p><article class="report-paper"><h1></h1><p>Grand Rapids Public Schools · State &amp; Federal Programs</p><div class="gx" data-report-content></div></article>';
    const paper=view.querySelector('.report-paper'),body=view.querySelector('[data-report-content]');paper.querySelector('h1').textContent=title;body.innerHTML=html;
    body.querySelectorAll('.gx-controls,.gx-pagination,.gx-topnav,.gx-back,.gx-noprint,.gx-selectline,.gx-comparison,.gx-pair').forEach(n=>n.remove());
    body.querySelectorAll('button').forEach(n=>{const span=document.createElement('span');span.className=n.className;span.textContent=n.textContent.replace(/[↑↓]/g,'').trim();n.replaceWith(span)});
    body.querySelectorAll('select').forEach(n=>{const span=document.createElement('span');span.textContent=n.selectedOptions[0]?.textContent||'';n.replaceWith(span)});
    body.querySelectorAll('details').forEach(n=>n.open=true);
    document.body.append(view);document.body.classList.add('grps-printing');
    const lastOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
    const fileName='GRPS-'+title.replace(/[^a-z0-9]+/gi,'-').replace(/-+$/,'')+'.pdf';
    const blob=pdfReport(paper,title);const url=URL.createObjectURL(blob);
    const pdf=view.querySelector('[data-pdf]');pdf.href=url;pdf.download=fileName;
    const share=view.querySelector('[data-share]');const file=typeof File==='function'?new File([blob],fileName,{type:'application/pdf'}):null;
    if(file&&navigator.canShare?.({files:[file]})){share.hidden=false;share.onclick=()=>navigator.share({files:[file],title}).catch(()=>{});}
    const close=()=>{view.remove();document.body.classList.remove('grps-printing');document.body.style.overflow=lastOverflow;URL.revokeObjectURL(url);active?.focus();};
    view.querySelector('[data-close]').onclick=close;view.querySelector('[data-native]').onclick=()=>{window.print();};
    view.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const stops=Array.from(view.querySelectorAll('button:not([hidden]),a[href],summary')).filter(n=>n.getClientRects().length);if(e.shiftKey&&document.activeElement===stops[0]){e.preventDefault();stops.at(-1)?.focus();}else if(!e.shiftKey&&document.activeElement===stops.at(-1)){e.preventDefault();stops[0]?.focus();}}});
    view.querySelector('[data-close]').focus();
  };
})();
