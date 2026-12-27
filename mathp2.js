/* Practice 7 math set, Module 2 (the harder module): three new templates for each of the 22 questions, at the original's difficulty.
   Numbers are randomized on every attempt. Needs mathp1.js loaded first (it defines window.MATH_SKILLS). */
(()=>{
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const nz=(a,b)=>{let v;do v=ri(a,b);while(v===0);return v};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const N=x=>x<0?'−'+(-x):String(x);
const fr=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q);p/=g;q/=g;return q===1?N(p):N(p)+'/'+q};
const FR=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q);p/=g;q/=g;if(q===1)return N(p);return (p<0?'−':'')+'<sup>'+Math.abs(p)+'</sup>⁄<sub>'+q+'</sub>'};
const X='<i>x</i>',Y='<i>y</i>';
const co=(a,v)=>a===1?v:a===-1?'−'+v:N(a)+v;
const pm=b=>b===0?'':b>0?' + '+b:' − '+(-b);
const s2=v=>v+'<sup>2</sup>';
const G=(p,q=1)=>{if(q<0){p=-p;q=-q}const n=p/q;return Number.isInteger(n)?{n}:{n,show:fr(p,q)+' (or '+(+n.toFixed(4))+')'}};
const com=n=>n.toLocaleString('en-US');
const tb=(h,rows)=>'<table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table>';
const K=window.MATH_SKILLS;
const ALG='Algebra',ADV='Advanced Math',PS='Problem-Solving and Data Analysis',GEO='Geometry and Trigonometry';
const T=(d,l,k,g)=>({d,l,k:K[k],g,tw:1});
const dist=a=>new Set(a.map(String)).size===a.length;

/* small SVG plotter: x/y ranges, grid steps, optional points, curve fn, line, bars */
function plot(o){
  const W=o.w||300,H=o.h||230,L=44,B=34,R=12,Tp=12,pw=W-L-R,ph=H-B-Tp;
  const sx=x=>L+(x-o.x0)/(o.x1-o.x0)*pw,sy=y=>Tp+ph-(y-o.y0)/(o.y1-o.y0)*ph;
  let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;background:#fff;border-radius:6px;font:11px Outfit,sans-serif" role="img" aria-label="${o.al||'graph'}">`;
  for(let x=o.x0;x<=o.x1+1e-9;x+=o.xs)s+=`<line x1="${sx(x)}" y1="${Tp}" x2="${sx(x)}" y2="${Tp+ph}" stroke="#d9d6e3"/>`;
  for(let y=o.y0;y<=o.y1+1e-9;y+=o.ys)s+=`<line x1="${L}" y1="${sy(y)}" x2="${L+pw}" y2="${sy(y)}" stroke="#d9d6e3"/>`;
  s+=`<line x1="${L}" y1="${Tp+ph}" x2="${L+pw}" y2="${Tp+ph}" stroke="#222" stroke-width="1.5"/><line x1="${L}" y1="${Tp}" x2="${L}" y2="${Tp+ph}" stroke="#222" stroke-width="1.5"/>`;
  const xl=o.xlab||(x=>x),yl=o.ylab||(y=>y);
  for(let x=o.x0;x<=o.x1+1e-9;x+=o.xt||o.xs)s+=`<text x="${sx(x)}" y="${Tp+ph+14}" text-anchor="middle" fill="#222">${xl(+x.toFixed(4))}</text>`;
  for(let y=o.y0;y<=o.y1+1e-9;y+=o.yt||o.ys)s+=`<text x="${L-5}" y="${sy(y)+4}" text-anchor="end" fill="#222">${yl(+y.toFixed(4))}</text>`;
  if(o.xn)s+=`<text x="${L+pw/2}" y="${H-3}" text-anchor="middle" fill="#222">${o.xn}</text>`;
  if(o.yn)s+=`<text x="11" y="${Tp+ph/2}" text-anchor="middle" fill="#222" transform="rotate(-90 11 ${Tp+ph/2})">${o.yn}</text>`;
  if(o.bars)o.bars.forEach(([i,v])=>{const bw=pw/(o.x1-o.x0)*.6;s+=`<rect x="${sx(i)-bw/2}" y="${sy(v)}" width="${bw}" height="${sy(0)-sy(v)}" fill="#b9b4cc" stroke="#222"/>`});
  if(o.fn){let d='',st=(o.fx1-o.fx0)/80;for(let x=o.fx0;x<=o.fx1+1e-9;x+=st){const y=o.fn(x);if(y<o.y0-1e-9)break;d+=(d?'L':'M')+sx(x).toFixed(1)+' '+sy(y).toFixed(1)}s+=`<path d="${d}" fill="none" stroke="#222" stroke-width="2"/>`}
  if(o.line){const[m,b]=o.line;s+=`<line x1="${sx(o.x0)}" y1="${sy(m*o.x0+b)}" x2="${sx(o.x1)}" y2="${sy(m*o.x1+b)}" stroke="#222" stroke-width="2"/>`}
  if(o.pts)o.pts.forEach(([x,y])=>s+=`<circle cx="${sx(x)}" cy="${sy(y)}" r="3.6" fill="#222"/>`);
  return s+'</svg>';
}
const deg='°';
const S=(src,d,l,k,g)=>({d,l,k:K[k],g,src});
const bar=(cats,vals,step,yn)=>{const mx=Math.ceil(Math.max(...vals)/step)*step;return plot({x0:0,x1:cats.length+1,y0:0,y1:mx,xs:1,ys:step,xlab:x=>cats[x-1]||'',bars:vals.map((v,i)=>[i+1,v]),yn,al:'bar graph',w:320})};
window.MTP2=[
/* ===== M2 Q1 · read a bar graph / data display · Easy ===== */
S('M2-1',PS,1,'d1',()=>{const cats=['Mon','Tue','Wed','Thu','Fri'],v=cats.map(()=>ri(2,18)*5);const i=ri(0,4);let j=ri(0,4);if(i===j)return null;
 return{p:bar(cats,v,10,'Books sold'),q:`The bar graph shows the number of books a store sold each weekday. What is the total number of books sold on ${cats[i]} and ${cats[j]}?`,n:v[i]+v[j],ex:`Read the bars: ${v[i]} + ${v[j]} = <b>${v[i]+v[j]}</b>.`}}),
S('M2-1',PS,1,'d1',()=>{const cats=['A','B','C','D'],v=cats.map(()=>ri(3,19)*5);const hi=v.indexOf(Math.max(...v)),lo=v.indexOf(Math.min(...v));if(hi===lo||v.filter(x=>x===v[hi]).length>1||v.filter(x=>x===v[lo]).length>1)return null;
 return{p:bar(cats.map(c=>'Club '+c),v,10,'Members'),q:`The bar graph shows the number of members in four clubs. How many more members does the club with the most members have than the club with the fewest members?`,n:v[hi]-v[lo],ex:`Most: ${v[hi]}; fewest: ${v[lo]}. Difference: <b>${v[hi]-v[lo]}</b>.`}}),
S('M2-1',PS,1,'d1',()=>{const n=pick([7,9]);const a=Array.from({length:n},()=>ri(2,40)).sort((x,y)=>x-y);const sh=[...a].sort(()=>Math.random()-.5);
 return{q:`The list shows the number of minutes nine students spent on a homework assignment: ${sh.join(', ')}. What is the median of the data?`.replace('nine',n===7?'seven':'nine'),n:a[(n-1)/2],ex:`Sorted: ${a.join(', ')}. The middle value is <b>${a[(n-1)/2]}</b>.`}}),
/* ===== M2 Q2 · line of best fit · Easy ===== */
S('M2-2',PS,1,'d2',()=>{const m=pick([1.5,2,2.5,3,4]),b=ri(5,40),x=ri(4,16);
 return{q:`A line of best fit for a scatterplot of data has equation <i>y</i> = ${m}<i>x</i> + ${b}. What is the predicted value of <i>y</i> when <i>x</i> = ${x}?`,n:m*x+b,ex:`${m}(${x}) + ${b} = <b>${m*x+b}</b>.`}}),
S('M2-2',PS,1,'d2',()=>{const b=ri(1,8)*5,m=pick([2,3,4,5]),x1=10;const pts=[1,2,3,4,5,6,7,8,9].map(x=>[x,Math.max(1,b+m*x+ri(-6,6))]);const g=plot({x0:0,x1:10,y0:0,y1:Math.ceil((b+10*m+10)/10)*10,xs:1,ys:10,xt:2,yt:20,line:[m,b],pts,al:'scatterplot'});
 return{p:g,q:`The scatterplot shows data and a line of best fit. The line passes through (0, ${b}) and (${x1}, ${b+m*x1}). What is the slope of the line of best fit?`,n:m,ex:`(${b+m*x1} − ${b})/(${x1} − 0) = ${m*x1}/${x1} = <b>${m}</b>.`}}),
S('M2-2',PS,1,'d2',()=>{const m=pick([0.4,0.6,1.2,1.5,2.5]),b=ri(10,30);const C=[`For each additional hour studied, the predicted score increases by ${m} points.`,`The predicted score for a student who studied 0 hours is ${m} points.`,`Each student's score increased by ${m} points per day.`,`For each additional point scored, the predicted study time increases by ${m} hours.`];
 return{q:`A teacher models the relationship between hours studied, <i>x</i>, and quiz score, <i>y</i>, with the line of best fit <i>y</i> = ${m}<i>x</i> + ${b}. Which is the best interpretation of ${m} in this context?`,c:C,ex:`The slope is the predicted change in <i>y</i> (score) for each 1-unit increase in <i>x</i> (hours).`}}),
/* ===== M2 Q3 · percentages · Easy ===== */
S('M2-3',PS,1,'pct',()=>{const p=pick([5,12,15,24,35,45,64]),N0=ri(2,40)*20;const v=p*N0/100;if(!Number.isInteger(v))return null;
 return{q:`What is ${p}% of ${N0}?`,n:v,ex:`${p/100} × ${N0} = <b>${v}</b>.`}}),
S('M2-3',PS,1,'pct',()=>{const b=ri(2,20)*10,p=pick([10,15,20,30,35,40,60,75,80,90]),a=b*p/100;if(!Number.isInteger(a))return null;
 return{q:`In a survey of ${b} people, ${a} said they prefer to read in the morning. What percent of the people surveyed said they prefer to read in the morning?`,n:p,ex:`${a}/${b} = ${p/100} = <b>${p}%</b>.`}}),
S('M2-3',PS,1,'pct',()=>{const N0=ri(5,60)*20,p=pick([2,3,4,5,6,8]),f=N0*p/100;if(!Number.isInteger(f))return null;
 return{q:`A factory produced ${com(N0)} light bulbs, and ${p}% of them were faulty. How many of the bulbs were <u>not</u> faulty?`,n:N0-f,ex:`Faulty: ${p/100}·${N0} = ${f}. Not faulty: ${N0} − ${f} = <b>${N0-f}</b>.`}}),
/* ===== M2 Q4 · exponential functions from tables · Medium ===== */
S('M2-4',ADV,2,'nlf',()=>{const a=ri(2,9),b=ri(2,5);const xs=[0,1,2,3];const C=[`<i>f</i>(${X}) = ${a}(${b})<sup>${X}</sup>`,`<i>f</i>(${X}) = ${b}(${a})<sup>${X}</sup>`,`<i>f</i>(${X}) = ${a}${X} + ${b}`,`<i>f</i>(${X}) = ${a*b}${X}`];if(!dist(C))return null;
 return{p:tb([X,'<i>f</i>('+X+')'],xs.map(x=>[x,a*Math.pow(b,x)])),q:`The table shows values of an exponential function <i>f</i>. Which equation defines <i>f</i>?`,c:C,ex:`<i>f</i>(0) = ${a}, and each value is ${b} times the one before, so <i>f</i>(${X}) = ${a}(${b})<sup>${X}</sup>.`}}),
S('M2-4',ADV,2,'nlf',()=>{const a=ri(2,6)*Math.pow(2,ri(1,3)),r=pick([1/2,3/2]);const xs=[0,1,2];const v=x=>a*Math.pow(r,x);if(!Number.isInteger(v(3)))return null;
 return{p:tb([X,'<i>g</i>('+X+')'],xs.map(x=>[x,v(x)])),q:`For the exponential function <i>g</i>, the table shows three values of ${X} and their corresponding values of <i>g</i>(${X}). What is the value of <i>g</i>(3)?`,n:v(3),ex:`The ratio of consecutive values is ${v(1)}/${v(0)} = ${r}. So <i>g</i>(3) = ${v(2)}·${r} = <b>${v(3)}</b>.`}}),
S('M2-4',ADV,2,'nlf',()=>{const a=ri(2,9),b=ri(2,6);
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = <i>a</i>(<i>b</i>)<sup>${X}</sup>, where <i>a</i> and <i>b</i> are positive constants. If <i>f</i>(0) = ${a} and <i>f</i>(2) = ${a*b*b}, what is the value of <i>f</i>(1)?`,n:a*b,ex:`<i>a</i> = ${a}; ${a}<i>b</i><sup>2</sup> = ${a*b*b} → <i>b</i> = ${b}. <i>f</i>(1) = ${a}·${b} = <b>${a*b}</b>.`}}),
/* ===== M2 Q5 · scale an equation · Easy ===== */
S('M2-5',ALG,1,'le1',()=>{const a=ri(2,9),x=ri(2,12),m=ri(2,5);
 return{q:`If ${a}${X} = ${a*x}, what is the value of ${a*m}${X}?`,n:a*m*x,ex:`Multiply both sides by ${m}: ${a*m}${X} = ${a*x*m}. (Or ${X} = ${x}, so ${a*m}·${x}.)`}}),
S('M2-5',ALG,1,'le1',()=>{const a=ri(2,8),b=ri(2,9);
 return{q:`If ${X}/${a} = ${b}, what is the value of 3${X}?`,n:3*a*b,ex:`${X} = ${a*b}, so 3${X} = <b>${3*a*b}</b>.`}}),
S('M2-5',ALG,1,'le1',()=>{const a=ri(2,5),b=ri(1,9),v=ri(2,12);
 return{q:`If ${2*a}${X} + ${2*b} = ${2*v}, what is the value of ${a}${X} + ${b}?`,n:v,ex:`Divide both sides by 2: ${a}${X} + ${b} = <b>${v}</b>.`}}),
/* ===== M2 Q6 · exponent rules · Easy ===== */
S('M2-6',ADV,1,'eqx',()=>{const a=ri(2,9),b=ri(2,9),c=ri(1,6);
 return{q:`The expression (${X}<sup>${a}</sup>)(${X}<sup>${b}</sup>)/${X}<sup>${c}</sup> is equivalent to ${X}<sup><i>k</i></sup>, where ${X} > 0. What is the value of <i>k</i>?`,n:a+b-c,ex:`Add exponents when multiplying, subtract when dividing: ${a} + ${b} − ${c} = <b>${a+b-c}</b>.`}}),
S('M2-6',ADV,1,'eqx',()=>{const a=ri(2,5),b=ri(2,4),c=ri(1,5);if(a*b<=c)return null;const C=[`${X}<sup>${a*b-c}</sup>`,`${X}<sup>${a+b-c}</sup>`,`${X}<sup>${a*b+c}</sup>`,`${X}<sup>${a*b*c}</sup>`];if(!dist(C))return null;
 return{q:`Which expression is equivalent to (${X}<sup>${a}</sup>)<sup>${b}</sup>/${X}<sup>${c}</sup>, where ${X} > 0?`,c:C,ex:`(${X}<sup>${a}</sup>)<sup>${b}</sup> = ${X}<sup>${a*b}</sup>; dividing by ${X}<sup>${c}</sup> gives ${X}<sup>${a*b-c}</sup>.`}}),
S('M2-6',ADV,1,'eqx',()=>{const k=ri(2,5),a=ri(2,6);const C=[`${Math.pow(k,3)}${X}<sup>${3*a}</sup>`,`${3*k}${X}<sup>${3*a}</sup>`,`${Math.pow(k,3)}${X}<sup>${a+3}</sup>`,`${k}${X}<sup>${3*a}</sup>`];if(!dist(C))return null;
 return{q:`Which expression is equivalent to (${k}${X}<sup>${a}</sup>)<sup>3</sup>?`,c:C,ex:`Cube the coefficient and multiply the exponent by 3: ${Math.pow(k,3)}${X}<sup>${3*a}</sup>.`}}),
/* ===== M2 Q7 · inference and margin of error · Medium ===== */
S('M2-7',PS,2,'inf',()=>{const m=ri(40,90)/10,e=pick([.3,.4,.5,.6]),lo=+(m-e).toFixed(1),hi=+(m+e).toFixed(1);const C=[`It is plausible that the mean number of hours of sleep for all students at the school is between ${lo} and ${hi}.`,`Every student at the school sleeps between ${lo} and ${hi} hours per night.`,`The mean number of hours of sleep for all students at the school is exactly ${m}.`,`It is plausible that the mean number of hours of sleep for all students at the school is greater than ${+(hi+1).toFixed(1)} hours.`];
 return{q:`A random sample of students at a school reported a mean of ${m} hours of sleep per night, with an associated margin of error of ${e} hour. Which statement is the most appropriate conclusion?`,c:C,ex:`A margin of error gives a plausible range for the population mean: ${m} ± ${e}, or ${lo} to ${hi}. It says nothing about every individual.`}}),
S('M2-7',PS,2,'inf',()=>{const N0=ri(20,90)*100,p=ri(30,70),e=ri(2,5);const lo=N0*(p-e)/100,hi=N0*(p+e)/100;const ok=Math.round((lo+hi)/2/10)*10;const C=[ok,Math.round(lo*.7/10)*10,Math.round(hi*1.3/10)*10,Math.round(N0*e/100)].map(com);if(!dist(C))return null;
 return{q:`In a town of ${com(N0)} adults, a random sample showed that ${p}% favor building a new library, with a margin of error of ${e} percentage points. Which of the following is a plausible number of adults in the town who favor building a new library?`,c:C,ex:`Plausible range: ${p-e}% to ${p+e}% of ${com(N0)}, or ${com(lo)} to ${com(hi)}. Only ${com(ok)} is in that range.`}}),
S('M2-7',PS,2,'inf',()=>{const n=ri(2,6)*50;const C=[`The margin of error would likely be smaller.`,`The margin of error would likely be larger.`,`The margin of error would be exactly the same.`,`The sample mean would be guaranteed to equal the population mean.`];
 return{q:`A researcher estimated the average commute time of workers in a city using a random sample of ${n} workers. If the researcher had instead used a random sample of ${4*n} workers from the same city, which of the following would most likely be true?`,c:C,ex:`Larger random samples give more precise estimates, so the margin of error would likely shrink. It never guarantees an exact match.`}}),
/* ===== M2 Q8 · fractions around a repeated binomial · Medium ===== */
S('M2-8',ADV,2,'nle',()=>{const c=ri(2,6),u=ri(2,9),a=c*u,b=nz(-8,8);
 return{q:`If ${a}/(${X} ${b>0?'+':'−'} ${Math.abs(b)}) = ${c}, what is the value of ${X}?`,n:u-b,ex:`${X} ${pm(b)} = ${a}/${c} = ${u}, so ${X} = <b>${N(u-b)}</b>.`}}),
S('M2-8',ADV,2,'nle',()=>{const p=ri(1,4),q=ri(1,5),r=ri(1,3),a=ri(1,9);const s=p+q;if(s%r)return null;const u=s/r;
 return{q:`${p}/(${X} + ${a}) + ${q}/(${X} + ${a}) = ${r}<br><br>What value of ${X} satisfies the equation?`,n:u-a,ex:`Combine: ${s}/(${X} + ${a}) = ${r} → ${X} + ${a} = ${u} → ${X} = <b>${N(u-a)}</b>.`}}),
S('M2-8',ADV,2,'eqx',()=>{const a=ri(2,9),b=ri(2,9),c=ri(1,5);if(a===b)return null;const C=[`${a+b}/(${X} + ${c})`,`${a+b}/(2${X} + ${2*c})`,`${a*b}/(${X} + ${c})`,`${a+b}/(${X} + ${c})<sup>2</sup>`];
 return{q:`Which expression is equivalent to ${a}/(${X} + ${c}) + ${b}/(${X} + ${c}), for ${X} > 0?`,c:C,ex:`Same denominator: add the numerators to get ${a+b}/(${X} + ${c}).`}}),
/* ===== M2 Q9 · coefficients after multiplying polynomials · Hard ===== */
S('M2-9',ADV,3,'eqx',()=>{const a=ri(2,6),b=nz(-9,9),c=ri(2,6),d=nz(-9,9);const q=a*d+b*c;if(q===0)return null;
 return{q:`The expression (${a}${X} ${b>0?'+':'−'} ${Math.abs(b)})(${c}${X} ${d>0?'+':'−'} ${Math.abs(d)}) is equivalent to <i>p</i>${s2(X)} + <i>q</i>${X} + <i>r</i>, where <i>p</i>, <i>q</i>, and <i>r</i> are constants. What is the value of <i>q</i>?`,n:q,ex:`<i>q</i> = (outer) + (inner) = ${a}(${N(d)}) + ${N(b)}(${c}) = ${a*d} ${pm(b*c)} = <b>${N(q)}</b>.`}}),
S('M2-9',ADV,3,'eqx',()=>{const a=ri(1,9),k=ri(1,9);if(a===k)return null;
 return{q:`If (${X} + ${a})(${X} + <i>k</i>) = ${s2(X)} + ${a+k}${X} + <i>c</i> for all values of ${X}, where <i>k</i> and <i>c</i> are constants, what is the value of <i>c</i>?`,n:a*k,ex:`The ${X}-coefficient gives ${a} + <i>k</i> = ${a+k}, so <i>k</i> = ${k}. Then <i>c</i> = ${a}·${k} = <b>${a*k}</b>.`}}),
S('M2-9',ADV,3,'eqx',()=>{const m=ri(2,5),k=ri(2,9);
 return{q:`If (${m}${X} + <i>k</i>)<sup>2</sup> = ${m*m}${s2(X)} + <i>b</i>${X} + ${k*k} for all values of ${X}, where <i>k</i> > 0 and <i>b</i> are constants, what is the value of <i>b</i>?`,n:2*m*k,ex:`<i>k</i><sup>2</sup> = ${k*k}, so <i>k</i> = ${k}. Then <i>b</i> = 2(${m})(${k}) = <b>${2*m*k}</b>.`}}),
/* ===== M2 Q10 · parallel and perpendicular lines · Easy ===== */
S('M2-10',ALG,1,'lf',()=>{const m=nz(-6,6),b=nz(-9,9),x=ri(2,9);
 return{q:`Line <i>s</i> in the <i>xy</i>-plane passes through the origin and is parallel to the line <i>y</i> = ${co(m,X)} ${b>0?'+':'−'} ${Math.abs(b)}. If the point (${x}, <i>w</i>) lies on line <i>s</i>, what is the value of <i>w</i>?`,n:m*x,ex:`Parallel lines share slope ${N(m)}; through the origin, <i>s</i> is <i>y</i> = ${co(m,X)}. So <i>w</i> = ${N(m)}·${x} = <b>${N(m*x)}</b>.`}}),
S('M2-10',ALG,1,'lf',()=>{const p=nz(-6,6),q=ri(1,5);if(gcd(p,q)!==1||(Math.abs(p)===1&&q===1))return null;
 return{q:`Line <i>k</i> is defined by <i>y</i> = (${N(p)}/${q})${X} + 4. Line <i>j</i> is perpendicular to line <i>k</i> in the <i>xy</i>-plane. What is the slope of line <i>j</i>?`,...G(-q,p),ex:`Perpendicular slopes are negative reciprocals: −1 ÷ (${N(p)}/${q}) = <b>${fr(-q,p)}</b>.`}}),
S('M2-10',ALG,1,'lf',()=>{const m=nz(-5,5),b=nz(-8,8),c=nz(-8,8);if(b===c)return null;const C=[`<i>y</i> = ${co(m,X)} ${c>0?'+':'−'} ${Math.abs(c)}`,`<i>y</i> = ${co(-m,X)} ${b>0?'+':'−'} ${Math.abs(b)}`,`<i>y</i> = ${co(c,X)} ${m>0?'+':'−'} ${Math.abs(m)}`];
 const C2=[C[0],C[1],C[2],`<i>y</i> = ${co(m+(m>0?1:-1),X)} ${c>0?'+':'−'} ${Math.abs(c)}`];if(!dist(C2))return null;
 return{q:`Which equation represents a line that is parallel to the line <i>y</i> = ${co(m,X)} ${b>0?'+':'−'} ${Math.abs(b)} in the <i>xy</i>-plane?`,c:C2,ex:`Parallel lines have the same slope, ${N(m)}, and a different <i>y</i>-intercept.`}}),
/* ===== M2 Q11 · vertex of a parabola from its zeros · Medium ===== */
S('M2-11',ADV,2,'nlf',()=>{const a=nz(-9,9),b=nz(-9,9);if((a+b)%2||a===b)return null;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = (${X} ${a>0?'−':'+'} ${Math.abs(a)})(${X} ${b>0?'−':'+'} ${Math.abs(b)}). For what value of ${X} does <i>f</i>(${X}) reach its minimum?`,n:(a+b)/2,ex:`The vertex is halfway between the zeros ${N(a)} and ${N(b)}: (${N(a)} + ${N(b)})/2 = <b>${N((a+b)/2)}</b>.`}}),
S('M2-11',ADV,2,'nlf',()=>{const a=nz(-8,8),b=nz(-8,8);if((a+b)%2||a===b)return null;const h=(a+b)/2,v=(h-a)*(h-b);
 return{q:`What is the minimum value of the function <i>g</i>(${X}) = (${X} ${a>0?'−':'+'} ${Math.abs(a)})(${X} ${b>0?'−':'+'} ${Math.abs(b)})?`,n:v,ex:`The minimum is at ${X} = (${N(a)} + ${N(b)})/2 = ${N(h)}. <i>g</i>(${N(h)}) = (${N(h-a)})(${N(h-b)}) = <b>${N(v)}</b>.`}}),
S('M2-11',ADV,2,'nlf',()=>{const a=ri(1,5),b=ri(1,5);const f=x=>(x+a)*(x-b);const lo=Math.min(-6,(b-a)/2),v=f((b-a)/2);let F0=6,F1=-6;for(let t=-6;t<=6;t+=.05){if(f(t)<=12){F0=Math.min(F0,t);F1=Math.max(F1,t)}}if(v<-12)return null;
 const g=plot({x0:-6,x1:6,y0:-12,y1:12,xs:1,ys:2,xt:2,yt:4,fx0:F0,fx1:F1,fn:f,pts:[[-a,0],[b,0],[0,-a*b]],al:'parabola'});const C=[`<i>y</i> = (${X} + ${a})(${X} − ${b})`,`<i>y</i> = (${X} − ${a})(${X} + ${b})`,`<i>y</i> = −(${X} + ${a})(${X} − ${b})`,`<i>y</i> = (${X} + ${a})(${X} + ${b})`];if(!dist(C))return null;
 return{p:g,q:`The graph of a quadratic function is shown, with its <i>x</i>-intercepts and <i>y</i>-intercept marked at (−${a}, 0), (${b}, 0), and (0, −${a*b}). Which equation defines the function?`,c:C,ex:`Zeros −${a} and ${b} give factors (${X} + ${a})(${X} − ${b}); at ${X} = 0 this is −${a*b}, matching the <i>y</i>-intercept, and it opens upward.`}}),
/* ===== M2 Q12 · similar triangles and angles · Hard ===== */
S('M2-12',GEO,3,'lat',()=>{const ad=ri(2,9),db=ri(2,9),de=ri(3,12);const bc=de*(ad+db)/ad;if(!Number.isInteger(bc*10))return null;
 return{q:`In triangle <i>ABC</i>, point <i>D</i> lies on <i>AB</i> and point <i>E</i> lies on <i>AC</i> so that <i>DE</i> is parallel to <i>BC</i>. If <i>AD</i> = ${ad}, <i>DB</i> = ${db}, and <i>DE</i> = ${de}, what is the length of <i>BC</i>?`,...G(de*(ad+db),ad),ex:`Triangles <i>ADE</i> and <i>ABC</i> are similar with ratio <i>AB</i>/<i>AD</i> = ${ad+db}/${ad}. <i>BC</i> = ${de}·${ad+db}/${ad} = <b>${fr(de*(ad+db),ad)}</b>.`}}),
S('M2-12',GEO,3,'lat',()=>{const z=ri(20,70);
 return{q:`In triangle <i>XYZ</i>, angle <i>Y</i> is a right angle and the measure of angle <i>Z</i> is ${z}°. Point <i>P</i> lies on <i>XZ</i> so that <i>YP</i> is perpendicular to <i>XZ</i>. What is the measure, in degrees, of angle <i>XYP</i>?`,n:z,ex:`Angle <i>X</i> = 90 − ${z} = ${90-z}°. In right triangle <i>XYP</i>, angle <i>XYP</i> = 90 − ${90-z} = <b>${z}</b>°.`}}),
S('M2-12',GEO,3,'av',()=>{const a=ri(2,5),b=ri(a+1,9),A=ri(2,12)*a*a;
 return{q:`Triangle <i>PQR</i> is similar to triangle <i>STU</i>. The ratio of the lengths of corresponding sides of <i>PQR</i> to <i>STU</i> is ${a} to ${b}. If the area of triangle <i>PQR</i> is ${A} square units, what is the area, in square units, of triangle <i>STU</i>?`,...G(A*b*b,a*a),ex:`Areas scale by the square of the side ratio: ${A}·(${b}/${a})<sup>2</sup> = <b>${fr(A*b*b,a*a)}</b>.`}}),
/* ===== M2 Q13 · inequalities with integers · Medium ===== */
S('M2-13',ALG,2,'ineq',()=>{const n=ri(10,60),N0=3*n+3+ri(1,2);
 return{q:`The sum of three consecutive integers is less than ${N0}. What is the greatest possible value of the smallest of these integers?`,n:n,ex:`<i>n</i> + (<i>n</i>+1) + (<i>n</i>+2) < ${N0} → 3<i>n</i> < ${N0-3} → <i>n</i> < ${+((N0-3)/3).toFixed(3)}. The greatest integer is <b>${n}</b>.`}}),
S('M2-13',ALG,2,'ineq',()=>{const F=ri(10,40),c=ri(6,18),B=F+c*ri(4,15)+ri(1,c-1);const m=Math.floor((B-F)/c);
 return{q:`A school club has a budget of $${B} for a trip. The bus costs $${F}, and each museum ticket costs $${c}. What is the greatest number of museum tickets the club can buy without exceeding its budget?`,n:m,ex:`${F} + ${c}<i>t</i> ≤ ${B} → <i>t</i> ≤ ${+((B-F)/c).toFixed(3)}, so <b>${m}</b>.`}}),
S('M2-13',ALG,2,'ineq',()=>{const a=ri(2,7),b=nz(-10,10),c=ri(5,30);const t=(c+b)/a;const f=Math.floor(t);const ans=f+1;const C=[ans,f,f-1,f-3].map(N);if(!dist(C))return null;
 return{q:`Which of the following values of ${X} satisfies ${a}${X} ${b>0?'−':'+'} ${Math.abs(b)} > ${c}?`,c:C,ex:`${a}${X} > ${c+b} → ${X} > ${+t.toFixed(3)}. Only <b>${N(ans)}</b> is greater.`}}),
/* ===== M2 Q14 · systems with infinitely many / no solutions · Hard ===== */
S('M2-14',ALG,3,'sys',()=>{const a=ri(2,7),b=nz(-7,7),c=nz(-12,12),k=ri(2,5);
 return{q:`${a}${X} ${b>0?'+':'−'} ${Math.abs(b)}${Y} = ${N(c)}<br>${a*k}${X} + <i>m</i>${Y} = ${N(c*k)}<br><br>In the given system of equations, <i>m</i> is a constant. If the system has infinitely many solutions, what is the value of <i>m</i>?`,n:b*k,ex:`The second equation must be ${k} times the first: <i>m</i> = ${k}(${N(b)}) = <b>${N(b*k)}</b>.`}}),
S('M2-14',ALG,3,'sys',()=>{const a=ri(2,6),b=ri(2,8),p=ri(2,4);const c=nz(-10,10);
 return{q:`${a}${X} + ${b}${Y} = ${N(c)}<br><i>k</i>${X} + ${b*p}${Y} = ${N(c*p+ri(1,9))}<br><br>In the given system of equations, <i>k</i> is a constant. If the system has no solution, what is the value of <i>k</i>?`,n:a*p,ex:`No solution means parallel lines: same ratio of ${X} and ${Y} coefficients but a different constant. <i>k</i>/${a} = ${b*p}/${b} → <i>k</i> = <b>${a*p}</b>.`}}),
S('M2-14',ALG,3,'sys',()=>{const a=ri(2,6),b=ri(2,6),m=ri(2,5);if(a===b)return null;
 return{q:`<i>x</i>/${a} + <i>y</i>/${b} = 1<br>${m*b}<i>x</i> + ${m*a}<i>y</i> = <i>r</i><br><br>In the given system of equations, <i>r</i> is a constant. If the system has infinitely many solutions, what is the value of <i>r</i>?`,n:m*a*b,ex:`Multiply the first equation by ${a*b}: ${b}<i>x</i> + ${a}<i>y</i> = ${a*b}. The second is ${m} times that, so <i>r</i> = ${m}·${a*b} = <b>${m*a*b}</b>.`}}),
/* ===== M2 Q15 · linear relationships in tables · Hard ===== */
S('M2-15',ALG,3,'lf',()=>{const m=nz(-6,6),b=nz(-10,10),s=ri(2,9);const x0=1,x1=3,x2=5;
 const y=x=>m*x+b;const rows=[[x0,y(x0)],[x1,`<i>s</i> ${pm(y(x1)-s)}`],[x2,y(x2)]];if(y(x1)-s===0)return null;
 return{p:tb([X,Y],rows),q:`The table shows three values of ${X} and their corresponding values of ${Y}, where <i>s</i> is a constant. There is a linear relationship between ${X} and ${Y}. What is the value of <i>s</i>?`,n:s,ex:`Linear means equal steps: at ${X} = 3, ${Y} is the average of ${y(x0)} and ${y(x2)}, which is ${y(x1)}. So <i>s</i> ${pm(y(x1)-s)} = ${y(x1)} → <i>s</i> = <b>${s}</b>.`}}),
S('M2-15',ALG,3,'lf',()=>{const m=nz(-7,7),b=nz(-12,12),xs=[-2,1,4],tx=ri(6,12);
 return{p:tb([X,Y],xs.map(x=>[N(x),N(m*x+b)])),q:`The table shows three points on a line in the <i>xy</i>-plane. What is the ${Y}-coordinate of the point on the line where ${X} = ${tx}?`,n:m*tx+b,ex:`Slope = (${N(m*1+b)} − ${N(m*-2+b)})/(1 − (−2)) = ${N(m)}. <i>y</i>-intercept: ${N(b)}. At ${X} = ${tx}: ${N(m)}(${tx}) ${pm(b)} = <b>${N(m*tx+b)}</b>.`}}),
S('M2-15',ALG,3,'lf',()=>{const m=nz(-5,5),b=nz(-15,15),p=ri(1,4),q=ri(5,9),r=ri(10,15);
 return{q:`For a linear function <i>f</i>, <i>f</i>(${p}) = ${N(m*p+b)} and <i>f</i>(${q}) = ${N(m*q+b)}. What is the value of <i>f</i>(${r})?`,n:m*r+b,ex:`Slope = (${N(m*q+b)} − ${N(m*p+b)})/(${q} − ${p}) = ${N(m)}. <i>f</i>(${r}) = <i>f</i>(${q}) + ${N(m)}(${r-q}) = <b>${N(m*r+b)}</b>.`}}),
/* ===== M2 Q16 · line and parabola with one solution · Hard ===== */
S('M2-16',ADV,3,'nle',()=>{const h=nz(-6,6),k=nz(-20,20),b=-2*h,c=h*h+k;
 return{q:`<i>y</i> = ${s2(X)} ${b>0?'+':'−'} ${Math.abs(b)}${X} ${c>0?'+':'−'} ${Math.abs(c)}<br><i>y</i> = <i>k</i><br><br>In the given system of equations, <i>k</i> is a constant. If the system has exactly one real solution, what is the value of <i>k</i>?`,n:k,ex:`A horizontal line meets an upward parabola once only at its vertex. Vertex at ${X} = ${N(h)}: <i>y</i> = ${N(h*h)} ${pm(b*h)} ${pm(c)} = <b>${N(k)}</b>.`}}),
S('M2-16',ADV,3,'nle',()=>{const h=nz(-5,5),m=2*h;const k=-h*h;
 return{q:`<i>y</i> = ${s2(X)}<br><i>y</i> = ${co(m,X)} + <i>k</i><br><br>In the given system of equations, <i>k</i> is a constant. If the system has exactly one real solution, what is the value of <i>k</i>?`,n:k,ex:`${s2(X)} − ${co(m,X)} − <i>k</i> = 0 has one solution when its discriminant is 0: (${N(m)})<sup>2</sup> + 4<i>k</i> = 0 → <i>k</i> = <b>${N(k)}</b>.`}}),
S('M2-16',ADV,3,'nle',()=>{const a=ri(1,9),b=nz(-6,6);const D=b*b+4*a;const C=['Exactly two','Exactly one','Zero','Infinitely many'];
 return{q:`<i>y</i> = ${s2(X)} − ${a}<br><i>y</i> = ${co(b,X)}<br><br>How many real solutions does the given system of equations have?`,c:C,ex:`Set ${s2(X)} − ${a} = ${co(b,X)} → ${s2(X)} ${b>0?'−':'+'} ${Math.abs(b)}${X} − ${a} = 0. Discriminant = ${b*b} + ${4*a} = ${D} > 0, so exactly two solutions.`}}),
/* ===== M2 Q17 · evaluate a function with a fraction · Easy ===== */
S('M2-17',ALG,1,'lf',()=>{const a=ri(2,8),b=ri(1,12),v=ri(2,10),c=a*v-b;if(c<=0)return null;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = (1/${a})(${X} + ${b}). What is the value of <i>f</i>(${c})?`,n:v,ex:`<i>f</i>(${c}) = (${c} + ${b})/${a} = ${a*v}/${a} = <b>${v}</b>.`}}),
S('M2-17',ALG,1,'lf',()=>{const a=ri(2,6),b=ri(1,9),v=ri(1,10);
 return{q:`The function <i>g</i> is defined by <i>g</i>(${X}) = ${X}/${a} − ${b}. For what value of ${X} is <i>g</i>(${X}) = ${v}?`,n:a*(v+b),ex:`${X}/${a} − ${b} = ${v} → ${X}/${a} = ${v+b} → ${X} = <b>${a*(v+b)}</b>.`}}),
S('M2-17',ALG,1,'lf',()=>{const k=ri(1,6),b=nz(-9,9);
 return{q:`The function <i>h</i> is defined by <i>h</i>(${X}) = (2/3)${X} ${b>0?'+':'−'} ${Math.abs(b)}. What is the value of <i>h</i>(${3*k})?`,n:2*k+b,ex:`(2/3)(${3*k}) = ${2*k}; ${2*k} ${pm(b)} = <b>${N(2*k+b)}</b>.`}}),
/* ===== M2 Q18 · quadratic area models · Medium ===== */
S('M2-18',ADV,2,'nle',()=>{const w=ri(3,15),d=ri(2,9);
 return{q:`The length of a rectangle is ${d} inches more than its width. The area of the rectangle is ${w*(w+d)} square inches. What is the width, in inches, of the rectangle?`,n:w,ex:`<i>w</i>(<i>w</i> + ${d}) = ${w*(w+d)} → <i>w</i><sup>2</sup> + ${d}<i>w</i> − ${w*(w+d)} = 0 → (<i>w</i> − ${w})(<i>w</i> + ${w+d}) = 0, so <i>w</i> = <b>${w}</b>.`}}),
S('M2-18',ADV,2,'nle',()=>{const d=ri(2,9),A=ri(30,200);const C=[`<i>w</i><sup>2</sup> + ${d}<i>w</i> = ${A}`,`<i>w</i><sup>2</sup> + ${d} = ${A}`,`2<i>w</i> + ${d} = ${A}`,`4<i>w</i> + ${2*d} = ${A}`];
 return{q:`A rectangular garden has a length that is ${d} feet longer than its width, <i>w</i>, in feet. The area of the garden is ${A} square feet. Which equation represents this situation?`,c:C,ex:`Area = length × width = (<i>w</i> + ${d})<i>w</i> = <i>w</i><sup>2</sup> + ${d}<i>w</i> = ${A}.`}}),
S('M2-18',ADV,2,'nle',()=>{const x=ri(4,20),b=ri(1,4);
 return{q:`A square photo is surrounded by a frame that is ${b} inch${b>1?'es':''} wide on every side. The photo and frame together form a square with an area of ${(x+2*b)*(x+2*b)} square inches. What is the side length, in inches, of the photo?`,n:x,ex:`(<i>s</i> + ${2*b})<sup>2</sup> = ${(x+2*b)**2} → <i>s</i> + ${2*b} = ${x+2*b} → <i>s</i> = <b>${x}</b>.`}}),
/* ===== M2 Q19 · cones, cylinders, slant height · Hard ===== */
S('M2-19',GEO,3,'av',()=>{const r=ri(2,9),h=ri(2,12)*3;const V=r*r*h/3;
 return{q:`A right circular cone has a volume of ${V}π cubic centimeters and a base radius of ${r} centimeters. What is the height, in centimeters, of the cone?`,n:h,ex:`<i>V</i> = (1/3)π<i>r</i><sup>2</sup><i>h</i> → ${V}π = (1/3)π(${r*r})<i>h</i> → <i>h</i> = ${3*V}/${r*r} = <b>${h}</b>.`}}),
S('M2-19',GEO,3,'av',()=>{const B=ri(4,30)*3,V=B*ri(2,9);
 return{q:`A right circular cone has a base area of ${B} square inches and a volume of ${V} cubic inches. A right circular cylinder has the same base area and the same height as the cone. What is the volume, in cubic inches, of the cylinder?`,n:3*V,ex:`Cone: <i>V</i> = (1/3)<i>Bh</i>; cylinder: <i>Bh</i> = 3 × ${V} = <b>${3*V}</b>.`}}),
S('M2-19',GEO,3,'av',()=>{const tr=pick([[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15],[7,24,25]]);const [r,h,l]=tr;
 return{q:`A right circular cone has a base radius of ${r} meters and a height of ${h} meters. What is the slant height, in meters, of the cone? (The slant height is the distance from the vertex to any point on the edge of the base.)`,n:l,ex:`The radius, height, and slant height form a right triangle: √(${r}<sup>2</sup> + ${h}<sup>2</sup>) = √${r*r+h*h} = <b>${l}</b>.`}}),
/* ===== M2 Q20 · dependent systems / parametrized solutions · Hard ===== */
S('M2-20',ALG,3,'sys',()=>{const a=ri(2,9),b=ri(2,9),c=nz(-12,12),k=ri(2,4);if(gcd(a,b)!==1)return null;
 const f=(p,q)=>{const g=gcd(p,b);return(p/g===1&&b/g===1)?'':(b/g===1?N(p/g):`${N(p/g)}/${b/g}`)};
 const sol=`(<i>r</i>, −${a}<i>r</i>/${b} ${c>=0?'+':'−'} ${Math.abs(c)}/${b})`;
 const C=[sol,`(<i>r</i>, ${a}<i>r</i>/${b} ${c>=0?'+':'−'} ${Math.abs(c)}/${b})`,`(<i>r</i>, −${b}<i>r</i>/${a} ${c>=0?'+':'−'} ${Math.abs(c)}/${a})`,`(<i>r</i>, −${a}<i>r</i>/${b} ${c>=0?'−':'+'} ${Math.abs(c)}/${b})`];if(!dist(C))return null;
 return{q:`${a}${X} + ${b}${Y} = ${N(c)}<br>${a*k}${X} + ${b*k}${Y} = ${N(c*k)}<br><br>The given system has infinitely many solutions. Which of the following represents all solutions (${X}, ${Y}), where <i>r</i> is any real number?`,c:C,ex:`Both equations are the same line. Let ${X} = <i>r</i>: ${b}${Y} = ${N(c)} − ${a}<i>r</i>, so ${Y} = −${a}<i>r</i>/${b} ${c>=0?'+':'−'} ${Math.abs(c)}/${b}.`}}),
S('M2-20',ALG,3,'sys',()=>{const a=ri(2,6),b=ri(2,6),k=ri(2,4);const x=ri(-5,5),y=ri(-5,5);const c=a*x+b*y;const C=[`(${N(x)}, ${N(y)})`,`(${N(y)}, ${N(x)})`,`(${N(x+1)}, ${N(y)})`,`(${N(-x)}, ${N(-y)})`];if(!dist(C)||a*y+b*x===c||-a*x-b*y===c)return null;
 return{q:`${a}${X} + ${b}${Y} = ${N(c)}<br>${a*k}${X} + ${b*k}${Y} = ${N(c*k)}<br><br>Which ordered pair (${X}, ${Y}) is a solution to the given system of equations?`,c:C,ex:`Both equations describe the same line, so check the first: ${a}(${N(x)}) + ${b}(${N(y)}) = ${N(c)}. ✓`}}),
S('M2-20',ALG,3,'sys',()=>{const a=ri(2,6),b=nz(-6,6),c=nz(-9,9),k=ri(2,4),t=pick([0,1,2]);const c2=t===0?c*k:t===1?c*k+ri(1,5):c*k;const b2=t===2?b*k+1:b*k;const ans=['Infinitely many','Zero','Exactly one'][t];const C=[ans,...['Infinitely many','Zero','Exactly one','Exactly two'].filter(x=>x!==ans)];
 return{q:`${a}${X} ${b>0?'+':'−'} ${Math.abs(b)}${Y} = ${N(c)}<br>${a*k}${X} ${b2>0?'+':'−'} ${Math.abs(b2)}${Y} = ${N(c2)}<br><br>How many solutions does the given system of equations have?`,c:C,ex:t===0?`The second equation is ${k} times the first, so they are the same line: infinitely many solutions.`:t===1?`The left side of the second is ${k} times the first, but the constant isn't, so the lines are parallel: no solution.`:`The slopes differ, so the lines cross once: exactly one solution.`}}),
/* ===== M2 Q21 · first-day-plus-additional-days cost · Medium ===== */
S('M2-21',ALG,2,'lf',()=>{const F=ri(40,90),A=F-ri(5,25),d=ri(3,10);
 return{q:`A company charges $${F} to rent a kayak for the first day and $${A} for each additional day. What is the total cost, in dollars, to rent a kayak for ${d} days?`,n:F+A*(d-1),ex:`${F} + ${A}(${d} − 1) = ${F} + ${A*(d-1)} = <b>${F+A*(d-1)}</b>.`}}),
S('M2-21',ALG,2,'lf',()=>{const F=ri(30,80),A=ri(15,40),d=ri(3,12);if(A===F)return null;const Tt=F+A*(d-1);
 return{q:`A tool rental shop charges $${F} for the first day and $${A} for each day after that. Mateo paid $${Tt} in total. For how many days did Mateo rent the tool?`,n:d,ex:`${F} + ${A}(<i>d</i> − 1) = ${Tt} → <i>d</i> − 1 = ${d-1} → <i>d</i> = <b>${d}</b>.`}}),
S('M2-21',ALG,2,'lf',()=>{const F=ri(40,90),A=ri(15,40);if(A===F)return null;const C=[`<i>C</i>(<i>d</i>) = ${A}<i>d</i> + ${F-A}`,`<i>C</i>(<i>d</i>) = ${A}<i>d</i> + ${F}`,`<i>C</i>(<i>d</i>) = ${F}<i>d</i> + ${A}`,`<i>C</i>(<i>d</i>) = ${F+A}<i>d</i>`];if(!dist(C))return null;
 return{q:`A car rental costs $${F} for the first day and $${A} for each additional day. Which function gives the total cost <i>C</i>(<i>d</i>), in dollars, of renting the car for <i>d</i> days, where <i>d</i> ≥ 1?`,c:C,ex:`<i>C</i> = ${F} + ${A}(<i>d</i> − 1) = ${A}<i>d</i> + ${F-A}. (Check: <i>C</i>(1) = ${F}.)`}}),
/* ===== M2 Q22 · unit conversion · Hard ===== */
S('M2-22',PS,3,'rat',()=>{const a=ri(2,15);
 return{q:`An object accelerates at ${a} meters per second squared. What is this acceleration in meters per minute squared? (1 minute = 60 seconds)`,n:a*3600,ex:`1 s<sup>2</sup> = (1/60 min)<sup>2</sup> = 1/3600 min<sup>2</sup>, so ${a} m/s<sup>2</sup> = ${a}·3600 = <b>${com(a*3600)}</b> m/min<sup>2</sup>.`}}),
S('M2-22',PS,3,'rat',()=>{const a=ri(2,30);
 return{q:`A rug has an area of ${a} square feet. What is the area of the rug in square inches? (1 foot = 12 inches)`,n:a*144,ex:`1 ft<sup>2</sup> = 12 × 12 = 144 in<sup>2</sup>. ${a} × 144 = <b>${a*144}</b>.`}}),
S('M2-22',PS,3,'rat',()=>{const v=pick([18,36,54,72,90,108,126]);
 return{q:`A train travels at ${v} kilometers per hour. What is the train's speed in meters per second? (1 kilometer = 1,000 meters)`,n:v*1000/3600,ex:`${v} km/h = ${v*1000} m per 3,600 s = <b>${v*1000/3600}</b> m/s.`}})
];
})();
