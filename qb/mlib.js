/* Shared helpers for the question-bank templates in qb/m_*.js.
   Every template is modeled on one question from the College Board SAT question bank (src = its question ID);
   it keeps that question's skill, difficulty and answer type but uses new contexts, names and numbers.
   Templates return {q,c,ex} (choice 0 is correct; the game shuffles) or {q,n,show,ex} for student-produced responses.
   A template may return null to reroll, and may set chk:false when its own check fails (the tests catch that). */
(()=>{
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const pickn=(a,n)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b.slice(0,n)};
const nz=(a,b)=>{let v=0;while(!v)v=ri(a,b);return v};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const N=x=>{if(typeof x==='number'&&!Number.isInteger(x))x=+x.toFixed(6);return x<0?'−'+String(-x):String(x)};
const com=n=>(n<0?'−':'')+Math.abs(n).toLocaleString('en-US',{maximumFractionDigits:6});
const red=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q);return [p/g,q/g]};
/* fraction as plain text (for answers) and as stacked html */
const fr=(p,q=1)=>{[p,q]=red(p,q);return q===1?N(p):N(p)+'/'+q};
const FR=(p,q=1)=>{[p,q]=red(p,q);if(q===1)return N(p);return (p<0?'−':'')+'<sup>'+Math.abs(p)+'</sup>⁄<sub>'+q+'</sub>'};
/* grid-in answer from a fraction */
const G=(p,q=1)=>{[p,q]=red(p,q);const n=p/q;if(Number.isInteger(n))return {n};const dec=+n.toFixed(4);return {n,show:fr(p,q)+(Math.abs(dec*10000-Math.round(dec*10000))<1e-9&&String(dec).length<8?' (or '+N(dec)+')':'')}};
const GN=v=>({n:v,show:N(v)});
const V=s=>'<i>'+s+'</i>';
const x=V('x'),y=V('y');
/* k·v with sign handling: cv(-1,'x') → −x, cv(3,'x') → 3x */
const cv=(k,v)=>k===0?'':k===1?v:k===-1?'−'+v:N(k)+v;
/* polynomial-ish sum of signed terms: sum([[3,x],[−4,''],[1,y]]) → 3x − 4 + y */
const sum=ts=>{let s='';for(const[k,v]of ts){if(k===0)continue;const t=v===''?N(Math.abs(k)):cv(Math.abs(k),v);s+=s?(k<0?' − ':' + ')+t:(k<0?'−'+t:t)}return s||'0'};
const sup=(b,e)=>b+'<sup>'+e+'</sup>';
const sq=s=>'√<span style="text-decoration:overline">'+s+'</span>';
const pct=v=>N(v)+'%';
const money=v=>'$'+(Number.isInteger(v)?com(v):v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,','));
const tb=(h,rows)=>'<table><tr>'+h.map(c=>'<th>'+c+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</table>';
const why=(right,wrong)=>right+(wrong&&wrong.length?'<br><b>Why the others are wrong:</b><br>'+wrong.map(w=>'• '+w).join('<br>'):'');
const dist=a=>new Set(a.map(String)).size===a.length;
/* multiple choice: c[0] is correct; reject if any choices repeat */
const MC=(q,c,ex,o)=>c&&dist(c)?Object.assign({q,c,ex},o||{}):null;
const SP=(q,ans,ex,o)=>Object.assign({q,ex},typeof ans==='number'?GN(ans):ans,o||{});
const NAMES=['Amara','Bastien','Chiara','Dev','Elif','Farid','Greta','Hiro','Ines','Jonah','Kavya','Luca','Mireille','Nadia','Oren','Priya','Quentin','Rosa','Sanjay','Tomas','Uma','Viktor','Wren','Ximena','Yusuf','Zara','Aiko','Bram','Celia','Dario','Esme','Femi','Gideon','Hana','Ivo','Juno','Keanu','Leila','Mateo','Noor'];
const name=()=>pick(NAMES);
/* SVG plotter: ranges, grid steps, optional points, curves, lines, shading */
function plot(o){
  const W=o.w||300,H=o.h||240,L=40,B=30,R=12,Tp=12,pw=W-L-R,ph=H-B-Tp;
  const sx=v=>L+(v-o.x0)/(o.x1-o.x0)*pw,sy=v=>Tp+ph-(v-o.y0)/(o.y1-o.y0)*ph;
  let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;background:#fff;border-radius:6px;font:11px Outfit,sans-serif" role="img" aria-label="${o.al||'graph'}">`;
  if(o.shade){const pts=o.shade.map(([a,b])=>sx(a).toFixed(1)+','+sy(b).toFixed(1)).join(' ');s+=`<polygon points="${pts}" fill="#cfcbe0"/>`}
  for(let v=o.x0;v<=o.x1+1e-9;v+=o.xs)s+=`<line x1="${sx(v)}" y1="${Tp}" x2="${sx(v)}" y2="${Tp+ph}" stroke="#e1deea"/>`;
  for(let v=o.y0;v<=o.y1+1e-9;v+=o.ys)s+=`<line x1="${L}" y1="${sy(v)}" x2="${L+pw}" y2="${sy(v)}" stroke="#e1deea"/>`;
  const ax=o.x0<=0&&o.x1>=0?sx(0):L,ay=o.y0<=0&&o.y1>=0?sy(0):Tp+ph;
  s+=`<line x1="${L}" y1="${ay}" x2="${L+pw}" y2="${ay}" stroke="#222" stroke-width="1.4"/><line x1="${ax}" y1="${Tp}" x2="${ax}" y2="${Tp+ph}" stroke="#222" stroke-width="1.4"/>`;
  const xl=o.xlab||(v=>N(v)),yl=o.ylab||(v=>N(v));
  for(let v=o.x0;v<=o.x1+1e-9;v+=o.xt||o.xs){if(Math.abs(v)<1e-9&&o.x0<0)continue;s+=`<text x="${sx(v)}" y="${ay+13}" text-anchor="middle" fill="#222">${xl(+v.toFixed(4))}</text>`}
  for(let v=o.y0;v<=o.y1+1e-9;v+=o.yt||o.ys){if(Math.abs(v)<1e-9&&o.x0<0)continue;s+=`<text x="${ax-4}" y="${sy(v)+4}" text-anchor="end" fill="#222">${yl(+v.toFixed(4))}</text>`}
  if(o.xn)s+=`<text x="${L+pw/2}" y="${H-2}" text-anchor="middle" fill="#222">${o.xn}</text>`;
  if(o.yn)s+=`<text x="10" y="${Tp+ph/2}" text-anchor="middle" fill="#222" transform="rotate(-90 10 ${Tp+ph/2})">${o.yn}</text>`;
  (o.fns||(o.fn?[o.fn]:[])).forEach(f=>{let d='',st=(o.x1-o.x0)/160,pen=false;for(let v=o.x0;v<=o.x1+1e-9;v+=st){const w=f(v);if(!isFinite(w)||w<o.y0-(o.y1-o.y0)||w>o.y1+(o.y1-o.y0)){pen=false;continue}d+=(pen?'L':'M')+sx(v).toFixed(1)+' '+sy(Math.max(o.y0,Math.min(o.y1,w))).toFixed(1);pen=true}s+=`<path d="${d}" fill="none" stroke="#222" stroke-width="2"/>`});
  (o.lines||[]).forEach(([m,b,dash])=>{const f=v=>m*v+b;s+=`<line x1="${sx(o.x0)}" y1="${sy(f(o.x0))}" x2="${sx(o.x1)}" y2="${sy(f(o.x1))}" stroke="#222" stroke-width="2" ${dash?'stroke-dasharray="6 4"':''}/>`});
  (o.segs||[]).forEach(([a,b,c,d])=>s+=`<line x1="${sx(a)}" y1="${sy(b)}" x2="${sx(c)}" y2="${sy(d)}" stroke="#222" stroke-width="2"/>`);
  (o.bars||[]).forEach(([v,h,w])=>{const bw=(w||0.7)*pw/(o.x1-o.x0);s+=`<rect x="${sx(v)-bw/2}" y="${sy(h)}" width="${bw}" height="${sy(o.y0)-sy(h)}" fill="#b9b4cc" stroke="#222"/>`});
  (o.pts||[]).forEach(([a,b])=>s+=`<circle cx="${sx(a)}" cy="${sy(b)}" r="3.4" fill="#222"/>`);
  (o.labels||[]).forEach(([a,b,t])=>s+=`<text x="${sx(a)+5}" y="${sy(b)-5}" fill="#222">${t}</text>`);
  return s+'</svg>';
}
const K=window.MATH_SKILLS;
const DOM={le1:'Algebra',lf:'Algebra',le2:'Algebra',sys:'Algebra',ineq:'Algebra',nlf:'Advanced Math',nle:'Advanced Math',eqx:'Advanced Math',
 rat:'Problem-Solving and Data Analysis',pct:'Problem-Solving and Data Analysis',d1:'Problem-Solving and Data Analysis',d2:'Problem-Solving and Data Analysis',prob:'Problem-Solving and Data Analysis',inf:'Problem-Solving and Data Analysis',eval:'Problem-Solving and Data Analysis',
 av:'Geometry and Trigonometry',lat:'Geometry and Trigonometry',trig:'Geometry and Trigonometry',cir:'Geometry and Trigonometry'};
const T=(src,l,k,g)=>({d:DOM[k],l,k:K[k],g,src});
window.MTX=window.MTX||[];
window.QL={ri,pick,pickn,nz,gcd,N,com,red,fr,FR,G,GN,V,x,y,cv,sum,sup,sq,pct,money,tb,why,dist,MC,SP,NAMES,name,plot,T,K,DOM,add:(...a)=>window.MTX.push(...a)};
})();
