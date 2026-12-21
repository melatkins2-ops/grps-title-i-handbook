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
    #grps-report .gx-summary{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;border:0} #grps-report .gx-profile{display:block}
    #grps-report .gx-stat{display:block;min-width:0;margin:0;border:1px solid #dce2e8;border-radius:8px;padding:12px}
    #grps-report .gx-profile-top{display:block}
    #grps-report .gx-panel{break-inside:auto}
    #grps-report .gx-source-details{display:block}
    #grps-report .report-links{max-width:1000px;margin:auto;padding:0 16px 16px;display:flex;flex-wrap:wrap;gap:8px} #grps-report .report-links a{color:#20548a;padding:8px;border:1px solid #9db5c8;border-radius:6px;background:white} #grps-report .report-links input{width:100%;font:inherit;padding:10px;border:1px solid #9db5c8;border-radius:6px} @media(max-width:480px){#grps-report .gx-summary{grid-template-columns:1fr}}
    @media print{
      body.grps-printing> :not(#grps-report){display:none!important}
      body.grps-printing,html:has(body.grps-printing){overflow:visible!important;background:white!important}
      #grps-report{position:static!important;overflow:visible!important;inset:auto!important;background:white!important}
      #grps-report .report-bar,#grps-report .report-help,#grps-report .report-links{display:none!important}
      #grps-report .report-paper{margin:0!important;padding:0!important;max-width:none!important}
      #grps-report .gx-table-scroll{overflow:visible!important}
      #grps-report table{min-width:0!important;font-size:9pt!important}
      #grps-report tr{break-inside:avoid} #grps-report thead{display:table-header-group}
      #grps-report .gx-panel{break-inside:auto!important}
      #grps-report a{text-decoration:none!important;color:inherit!important}
    }
  `;
  document.head.append(css);
  window.grpsOpenPrintReport=({title,html,hosted,hostedLabel,secondary=[],notice=""})=>{
    const old=document.getElementById('grps-report');if(old)old.remove();
    const active=document.activeElement;
    const view=document.createElement('section');view.id='grps-report';view.setAttribute('role','dialog');view.setAttribute('aria-modal','true');view.setAttribute('aria-label',title);
    view.innerHTML='<div class="report-bar"><button type="button" data-close>Back to dashboard</button><a class="report-primary" data-native target="_blank" rel="noopener">Print report</a><a data-pdf target="_blank" rel="noopener">Open PDF</a><button type="button" data-copy>Copy print link</button></div><p class="report-help" role="status">Print report opens a separate, print-ready webpage. Print or save it as PDF in Safari or Chrome. If ChatGPT’s preview blocks printing, copy the print link and open it directly in your regular browser.</p><div class="report-links" data-links></div><article class="report-paper"><h1></h1><p>Grand Rapids Public Schools · State &amp; Federal Programs</p><div class="gx" data-report-content></div></article>';
    const paper=view.querySelector('.report-paper'),body=view.querySelector('[data-report-content]');paper.querySelector('h1').textContent=title;body.innerHTML=html;
    body.querySelectorAll('.gx-controls,.gx-pagination,.gx-topnav,.gx-back,.gx-noprint,.gx-selectline,.gx-comparison,.gx-pair').forEach(n=>n.remove());
    body.querySelectorAll('button').forEach(n=>{const span=document.createElement('span');span.className=n.className;span.textContent=n.textContent.replace(/[↑↓]/g,'').trim();n.replaceWith(span)});
    body.querySelectorAll('select').forEach(n=>{const span=document.createElement('span');span.textContent=n.selectedOptions[0]?.textContent||'';n.replaceWith(span)});
    body.querySelectorAll('details').forEach(n=>n.open=true);
    document.body.append(view);document.body.classList.add('grps-printing');
    const lastOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
    const pdf=view.querySelector('[data-pdf]'),links=view.querySelector('[data-links]'),help=view.querySelector('.report-help');
    const href=file=>new URL('reports/'+file,document.baseURI).href;
    pdf.href=href(hosted||'district.pdf');pdf.textContent=hostedLabel||'Open PDF';
    if(notice)help.append(' '+notice);
    for(const item of secondary){const a=document.createElement('a');a.href=href(item.file);a.textContent=item.label;links.append(a);}
    const native=view.querySelector('[data-native]');const printUrl=new URL('reports/print.html',document.baseURI);printUrl.searchParams.set('report',hosted||'district.pdf');native.href=printUrl.href;
    const copy=view.querySelector('[data-copy]');
    copy.onclick=async()=>{let field=links.querySelector('input');if(!field){field=document.createElement('input');field.readOnly=true;field.setAttribute('aria-label','Direct print report link');links.prepend(field);}field.value=printUrl.href;field.focus();field.select();field.setSelectionRange(0,field.value.length);try{await navigator.clipboard.writeText(field.value);copy.textContent='Link copied';}catch{copy.textContent='Select and copy link';}};
    const close=()=>{view.remove();document.body.classList.remove('grps-printing');document.body.style.overflow=lastOverflow;active?.focus();};
    view.querySelector('[data-close]').onclick=close;
    view.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const stops=Array.from(view.querySelectorAll('button:not([hidden]),a[href],input,summary')).filter(n=>n.getClientRects().length);if(e.shiftKey&&document.activeElement===stops[0]){e.preventDefault();stops.at(-1)?.focus();}else if(!e.shiftKey&&document.activeElement===stops.at(-1)){e.preventDefault();stops[0]?.focus();}}});
    view.querySelector('[data-close]').focus();
  };
})();
