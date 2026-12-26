import {analyze} from './engine'
type Report=ReturnType<typeof analyze>&{base:string,head:string}
const esc=(v:string)=>v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export function render(r:Report){
 const modules=r.impacts.filter(i=>!i.test)
 const list=(items:string[])=>items.map(x=>'<div>'+esc(x)+'</div>').join('')||'None found'
 const rows=r.impacts.map(i=>'<details><summary>'+esc(i.file)+'<small>'+ (i.test?'TEST · ':'')+i.snapshot+' · '+i.path.length+' hop'+(i.path.length===1?'':'s')+'</small></summary>'+i.path.map(e=>'<div class="edge">'+esc(e.from)+':'+e.line+' imports '+esc(e.specifier)+' → '+esc(e.to)+'</div>').join('')+'</details>').join('')
 return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>PRLens · Impact report</title>
<style>
body{background:#10151e;color:#edf3ff;font:16px/1.65 system-ui;margin:5vh auto;padding:0 5%;max-width:980px;overflow-wrap:anywhere}
header,section,summary{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
header{color:#65e1c5;font-weight:bold;font-size:21px}small,footer,p{color:#a5b4ca;font:14px/1.6 system-ui}
article,details,aside{background:#192230;padding:16px 22px;border:1px solid #303c50;border-radius:12px;margin:6px 0}
article{flex:1;min-width:125px}b{display:block;font-size:34px}aside{border-left:4px solid #ffc375;color:#ffcf93}
summary{cursor:pointer;color:#79dfd1}summary:before{content:'+'}details[open] summary:before{content:'−'}small{margin-left:auto}
.edge{margin:12px 0 0 8px;border-left:2px solid #527b91;padding-left:16px;font:14px/2 monospace}
h2{font-size:19px;margin-top:30px}footer{margin:32px 0}
</style><header>◉ PRLens <small>${r.base.slice(0,8)} → ${r.head.slice(0,8)}</small></header>
<h1>${r.head==='demo'?'Update authentication logic · Demo':'Pull request impact'}</h1>
<section>${[r.changed.length,modules.length,r.tests.length].map((n,i)=>'<article><b>'+n+'</b>'+['Changed files','Dependent modules','Relevant tests'][i]+'</article>').join('')}</section>
${r.reasons.length?'<aside><strong>Review recommended</strong>'+list(r.reasons)+'</aside>':''}
<h2>Changed files</h2>${list(r.changed.map(c=>c.status+' · '+c.file))}
<h2>Dependency paths</h2><p>Expand a file to trace imports from the change outward. Base paths show previous dependencies.</p>
${rows||'No dependent files found'}
<h2>Recommended tests</h2>${list(r.tests)}
${r.warnings.length?'<h2>Unresolved relative imports</h2>'+list(r.warnings):''}
<footer>Static dependencies indicate possible impact. They do not prove a regression or guarantee test coverage.</footer>`
}
