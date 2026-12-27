/* Practice 7 math set, Module 1: three new templates for each of the 22 questions, at the original's difficulty.
   Each set mixes formats (word problem, table, graph, bare equation) and sometimes a neighboring skill.
   Numbers are randomized on every attempt. This file also defines window.MATH_SKILLS, so it must load first. */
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
const K={
 le1:'Linear equations in one variable',lf:'Linear functions',le2:'Linear equations in two variables',sys:'Systems of two linear equations in two variables',ineq:'Linear inequalities in one or two variables',
 nlf:'Nonlinear functions',nle:'Nonlinear equations in one variable and systems of equations in two variables',eqx:'Equivalent expressions',
 rat:'Ratios, rates, proportional relationships, and units',pct:'Percentages',d1:'One-variable data: distributions and measures of center and spread',d2:'Two-variable data: models and scatterplots',prob:'Probability and conditional probability',inf:'Inference from sample statistics and margin of error',eval:'Evaluating statistical claims: observational studies and experiments',
 av:'Area and volume',lat:'Lines, angles, and triangles',trig:'Right triangles and trigonometry',cir:'Circles'};
window.MATH_SKILLS=K;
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
const money=v=>v.toFixed(2);
window.MTP1=[
/* ===== M1 Q1 · linear equation from a purchase · Easy ===== */
S('M1-1',ALG,1,'le1',()=>{const F=ri(15,45),r=ri(6,14),c=ri(4,12),Tt=F+r*c;const C=[`${r}<i>c</i> + ${F} = ${Tt}`,`${F}<i>c</i> + ${r} = ${Tt}`,`${r}<i>c</i> − ${F} = ${Tt}`,`${r}(<i>c</i> + ${F}) = ${Tt}`];if(!dist(C))return null;
 return{q:`A climbing gym charges a one-time membership fee of $${F} plus $${r} for each class. Dev paid a total of $${Tt}. Which equation can be used to find <i>c</i>, the number of classes Dev paid for?`,c:C,ex:`Classes cost ${r}<i>c</i>; add the one-time $${F}: ${r}<i>c</i> + ${F} = ${Tt}. (So <i>c</i> = ${c}.)`}}),
S('M1-1',ALG,1,'le1',()=>{const F=pick([2.5,3,3.5,4]),r=pick([1.5,1.75,2,2.25,2.5]),m=ri(4,14),Tt=F+r*m;
 return{q:`A taxi ride costs $${money(F)} to start plus $${money(r)} for each mile driven. If a ride cost a total of $${money(Tt)}, how many miles was the ride?`,n:m,ex:`${money(F)} + ${money(r)}<i>m</i> = ${money(Tt)} → ${money(r)}<i>m</i> = ${money(Tt-F)} → <i>m</i> = <b>${m}</b>.`}}),
S('M1-1',ALG,1,'le2',()=>{const a=ri(2,6),b=ri(1,4)+.5,Tt=ri(30,80);if(a===b)return null;const B=money(b);const C=[`${a}<i>n</i> + ${B}<i>p</i> = ${Tt}`,`${B}<i>n</i> + ${a}<i>p</i> = ${Tt}`,`${a}<i>n</i> − ${B}<i>p</i> = ${Tt}`,`<i>n</i> + <i>p</i> = ${Tt}`];
 return{q:`Each notebook costs $${a} and each pen costs $${B}. Lina spends exactly $${Tt} on <i>n</i> notebooks and <i>p</i> pens. Which equation represents this situation?`,c:C,ex:`Notebooks cost ${a}<i>n</i> and pens cost ${B}<i>p</i>; together they total ${Tt}: ${a}<i>n</i> + ${B}<i>p</i> = ${Tt}.`}}),
/* ===== M1 Q2 · evaluate a linear function · Easy ===== */
S('M1-2',ALG,1,'lf',()=>{const m=ri(3,15),b=ri(10,60),x=-ri(2,6),v=-m*x+b;
 return{q:`The function <i>g</i> is defined by <i>g</i>(${X}) = −${m}${X} + ${b}. What is the value of <i>g</i>(${N(x)})?`,n:v,ex:`<i>g</i>(${N(x)}) = −${m}(${N(x)}) + ${b} = ${-m*x} + ${b} = <b>${v}</b>.`}}),
S('M1-2',ALG,1,'lf',()=>{const m=ri(3,12),b=ri(4,40),x=ri(2,9),v=m*x+b;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = ${m}${X} + ${b}. For what value of ${X} does <i>f</i>(${X}) = ${v}?`,n:x,ex:`${m}${X} + ${b} = ${v} → ${m}${X} = ${v-b} → ${X} = <b>${x}</b>.`}}),
S('M1-2',ALG,1,'lf',()=>{const r=ri(35,90),F=ri(40,120),h=ri(2,6),v=r*h+F;const C=[v,r*h,r+F,(r+F)*h].map(x=>'$'+x);if(!dist(C))return null;
 return{q:`An electrician charges according to the function <i>C</i>(<i>h</i>) = ${r}<i>h</i> + ${F}, where <i>C</i>(<i>h</i>) is the total charge, in dollars, for a job lasting <i>h</i> hours. What is the total charge for a ${h}-hour job?`,c:C,ex:`<i>C</i>(${h}) = ${r}(${h}) + ${F} = ${r*h} + ${F} = <b>$${v}</b>.`}}),
/* ===== M1 Q3 · interpret the y-intercept of a decay graph · Easy ===== */
S('M1-3',ADV,1,'nlf',()=>{const A=pick([40,60,80]),k=pick([.85,.8,.75]),Tm=8;const yt=A>=60?20:10;const g=plot({x0:0,x1:Tm,y0:0,y1:A+yt,xs:1,ys:yt,xt:2,fx0:0,fx1:Tm,fn:x=>A*Math.pow(k,x),xn:'Hours after dose',yn:'Amount (mg)',al:'decay curve'});
 const C=[`The amount of the medicine in the patient's bloodstream right after the dose was ${A} mg.`,`The amount of the medicine in the patient's bloodstream decreased by ${A} mg during each hour after the dose.`,`The amount of the medicine was ${A} mg ${Tm} hours after the dose.`,`It took ${A} minutes for the medicine to leave the patient's bloodstream.`];
 return{p:g,q:`The graph shows the amount, in milligrams, of a medicine in a patient's bloodstream as a function of the number of hours after a dose. What is the best interpretation of the <i>y</i>-intercept of the graph in this context?`,c:C,ex:`The <i>y</i>-intercept is where <i>x</i> = 0 hours, right after the dose: the amount then is ${A} mg.`}}),
S('M1-3',ADV,1,'nlf',()=>{const A=pick([320,400,480]),Tm=6,x=pick([2,4]);const v=A/Math.pow(2,x/2);if(!Number.isInteger(v))return null;const g=plot({x0:0,x1:Tm,y0:0,y1:A,xs:1,ys:80,fx0:0,fx1:Tm,fn:t=>A/Math.pow(2,t/2),pts:[[x,v]],xn:'Years after purchase',yn:'Value ($)',al:'value curve'});
 const C=[v,A-v,A/2,v/2].map(String);if(!dist(C))return null;
 return{p:g,q:`The graph shows the estimated value, in dollars, of a used bicycle as a function of the number of years since it was purchased. Based on the graph, what was the estimated value of the bicycle ${x} years after it was purchased? (The marked point lies on the graph.)`,c:C.map(c=>'$'+c),ex:`Read the marked point at <i>x</i> = ${x}: its <i>y</i>-value is <b>${v}</b>.`}}),
S('M1-3',ADV,1,'nlf',()=>{const P=ri(12,60)*100,r=pick([.9,.85,.8,.75]);const pr=Math.round((1-r)*100);
 const C=[`The value of the car, in dollars, when it was purchased`,`The decrease in the car's value, in dollars, each year`,`The value of the car, in dollars, after ${pr} years`,`The percent by which the car's value decreases each year`];
 return{q:`The function <i>V</i>(<i>t</i>) = ${com(P)}(${r})<sup><i>t</i></sup> estimates the value, in dollars, of a car <i>t</i> years after it was purchased. What does ${com(P)} represent in this context?`,c:C,ex:`At <i>t</i> = 0, (${r})<sup>0</sup> = 1, so <i>V</i>(0) = ${com(P)}: the value at purchase.`}}),
/* ===== M1 Q4 · absolute value equation · Easy ===== */
S('M1-4',ALG,1,'le1',()=>{const a=ri(2,15),b=a+ri(1,10);
 return{q:`What is the positive solution to |${X} − ${a}| = ${b}?`,n:a+b,ex:`${X} − ${a} = ${b} or ${X} − ${a} = −${b}, so ${X} = ${a+b} or ${X} = ${a-b}. The answer is <b>${a+b}</b>.`}}),
S('M1-4',ALG,1,'le1',()=>{const a=ri(2,12),b=a+ri(3,14),v=b-a;const C=[-v,b+a,-(b+a),a-b+1].map(N);if(!dist(C))return null;
 return{q:`Which of the following is a solution to |${X}| + ${a} = ${b}?`,c:C,ex:`|${X}| = ${v}, so ${X} = ${v} or ${X} = −${v}. Of the choices, <b>${N(-v)}</b> works.`}}),
S('M1-4',ALG,1,'le1',()=>{const a=ri(2,12),b=ri(2,10);
 return{q:`The equation |${X} − ${a}| = ${b} has two solutions. What is the sum of the two solutions?`,n:2*a,ex:`The solutions are ${a}+${b} = ${a+b} and ${a}−${b} = ${a-b}. Their sum is <b>${2*a}</b>.`}}),
/* ===== M1 Q5 · congruent / similar triangles · Easy ===== */
S('M1-5',GEO,1,'lat',()=>{const k=ri(2,4),a=ri(3,9),b=ri(4,11);
 return{q:`Triangle <i>ABC</i> is similar to triangle <i>DEF</i>, where <i>A</i>, <i>B</i>, and <i>C</i> correspond to <i>D</i>, <i>E</i>, and <i>F</i>, respectively. If <i>AB</i> = ${a}, <i>BC</i> = ${b}, and <i>DE</i> = ${a*k}, what is the length of <i>EF</i>?`,n:b*k,ex:`The scale factor is ${a*k}/${a} = ${k}, so <i>EF</i> = ${k}(${b}) = <b>${b*k}</b>.`}}),
S('M1-5',GEO,1,'lat',()=>{const A=ri(30,80),B=ri(30,80);if(A+B>=160)return null;
 return{q:`Triangle <i>PQR</i> is congruent to triangle <i>XYZ</i>, where <i>P</i>, <i>Q</i>, and <i>R</i> correspond to <i>X</i>, <i>Y</i>, and <i>Z</i>, respectively. The measure of angle <i>P</i> is ${A}° and the measure of angle <i>Q</i> is ${B}°. What is the measure, in degrees, of angle <i>Z</i>?`,n:180-A-B,ex:`Angle <i>R</i> = 180 − ${A} − ${B} = ${180-A-B}°, and angle <i>Z</i> corresponds to angle <i>R</i>: <b>${180-A-B}</b>.`}}),
S('M1-5',GEO,1,'lat',()=>{const v=ri(20,140);if(v%2)return null;
 return{q:`In isosceles triangle <i>JKL</i>, <i>JK</i> = <i>JL</i> and the measure of angle <i>J</i> is ${v}°. What is the measure, in degrees, of angle <i>K</i>?`,n:(180-v)/2,ex:`The base angles <i>K</i> and <i>L</i> are equal: (180 − ${v})/2 = <b>${(180-v)/2}</b>.`}}),
/* ===== M1 Q6 · shifts of graphs in context · Medium ===== */
S('M1-6',ADV,2,'nlf',()=>{const k=ri(3,12)*5;const C=[`The fee increased by $${k} for every number of guests.`,`The fee for each guest increased by $${k}.`,`The number of guests increased by ${k}.`,`The fee was multiplied by ${k} for every number of guests.`];
 return{q:`A caterer's fee, in dollars, for an event with <i>x</i> guests is given by <i>f</i>(<i>x</i>). Next year, the caterer's fee will be given by <i>g</i>(<i>x</i>) = <i>f</i>(<i>x</i>) + ${k}. Which statement best describes the change?`,c:C,ex:`Adding ${k} outside <i>f</i> raises every output by ${k}: the fee goes up $${k} no matter how many guests.`}}),
S('M1-6',ADV,2,'nlf',()=>{const xs=[0,1,2,3,4],m=ri(2,5),b=ri(1,6),ys=xs.map(x=>m*x*x-2*m*x+b+m);const k=ri(2,9),i=ri(1,4);
 return{p:tb([X,'<i>f</i>('+X+')'],xs.map((x,j)=>[x,ys[j]])),q:`The table shows values of the function <i>f</i>. The function <i>g</i> is defined by <i>g</i>(${X}) = <i>f</i>(${X}) − ${k}. What is the value of <i>g</i>(${i})?`,n:ys[i]-k,ex:`<i>g</i>(${i}) = <i>f</i>(${i}) − ${k} = ${ys[i]} − ${k} = <b>${ys[i]-k}</b>.`}}),
S('M1-6',ADV,2,'nlf',()=>{const b=nz(-8,8),k=ri(2,9);const C=[`(0, ${N(b+k)})`,`(0, ${N(b-k)})`,`(${N(k)}, ${N(b)})`,`(${N(-k)}, ${N(b)})`];if(!dist(C))return null;
 return{q:`The graph of <i>y</i> = <i>f</i>(${X}) has a <i>y</i>-intercept at (0, ${N(b)}). What is the <i>y</i>-intercept of the graph of <i>y</i> = <i>f</i>(${X}) + ${k}?`,c:C,ex:`Adding ${k} shifts the graph up ${k}: (0, ${N(b)}+${k}) = <b>(0, ${N(b+k)})</b>.`}}),
/* ===== M1 Q7 · ratios · Easy ===== */
S('M1-7',PS,1,'rat',()=>{const a=ri(2,9),b=ri(2,9),k=ri(3,12);if(gcd(a,b)!==1||a===b)return null;
 return{q:`The ratio of <i>x</i> to <i>y</i> is ${a} to ${b}. If <i>x</i> = ${a*k}, what is the value of <i>y</i>?`,n:b*k,ex:`<i>x</i>/<i>y</i> = ${a}/${b}, so <i>y</i> = ${a*k}·${b}/${a} = <b>${b*k}</b>.`}}),
S('M1-7',PS,1,'rat',()=>{const a=ri(2,5),b=ri(1,3),k=ri(2,6);if(a===b)return null;
 return{q:`A recipe uses ${a} cups of flour for every ${b} cup${b>1?'s':''} of sugar. How many cups of flour are needed if ${b*k} cups of sugar are used?`,n:a*k,ex:`${b*k} cups of sugar is ${k} times the recipe, so flour = ${k}·${a} = <b>${a*k}</b>.`}}),
S('M1-7',PS,1,'rat',()=>{const a=ri(2,7),b=ri(2,7),k=ri(3,10);if(gcd(a,b)!==1||a===b)return null;
 return{q:`In a club, the ratio of seventh graders to eighth graders is ${a} to ${b}. If the club has ${(a+b)*k} members, all of whom are seventh or eighth graders, how many are eighth graders?`,n:b*k,ex:`There are ${a+b} parts with ${(a+b)*k}/${a+b} = ${k} members each. Eighth graders: ${b}·${k} = <b>${b*k}</b>.`}}),
/* ===== M1 Q8 · interpret coefficients · Easy ===== */
S('M1-8',ALG,1,'le2',()=>{const a=ri(3,8),b=ri(9,15),Tt=a*b*ri(2,4);const C=[`The number of tickets needed for each game`,`The number of tickets needed for each ride`,`The total number of games played`,`The total number of tickets used`];
 return{q:`At a fair, Ezra uses tickets for rides and games. The equation ${a}<i>r</i> + ${b}<i>g</i> = ${Tt} represents the situation, where <i>r</i> is the number of rides and <i>g</i> is the number of games. What is the best interpretation of ${b} in this context?`,c:C,ex:`${b} multiplies <i>g</i>, the number of games, so it is the tickets per game.`}}),
S('M1-8',ALG,1,'lf',()=>{const r=ri(45,95),F=ri(30,90);const C=[`The plumber charges $${r} for each hour of work.`,`The plumber charges a one-time fee of $${r}.`,`The plumber works ${r} hours on each job.`,`The plumber charges a one-time fee of $${r} for every job, regardless of its length.`];
 return{q:`A plumber's total charge, <i>C</i>, in dollars, for a job that lasts <i>h</i> hours is given by <i>C</i> = ${r}<i>h</i> + ${F}. What is the best interpretation of ${r} in this context?`,c:C,ex:`${r} multiplies <i>h</i>: each extra hour adds $${r}. It is the hourly rate.`}}),
S('M1-8',ALG,1,'le2',()=>{const a=ri(3,9),b=ri(2,8),p=ri(3,10),q=ri(3,12),Tt=a*p+b*q;if(a===b)return null;
 return{q:`The equation ${a}<i>x</i> + ${b}<i>y</i> = ${Tt} gives the number of points a team scored, where <i>x</i> is the number of long shots and <i>y</i> is the number of short shots. If the team made ${p} long shots, how many short shots did it make?`,n:q,ex:`${a}(${p}) + ${b}<i>y</i> = ${Tt} → ${b}<i>y</i> = ${Tt-a*p} → <i>y</i> = <b>${q}</b>.`}}),
/* ===== M1 Q9 · rational equation with a canceling factor · Medium ===== */
S('M1-9',ADV,2,'nle',()=>{const a=ri(2,12),b=ri(3,20);
 return{q:`If (${s2(X)} − ${a*a})/(${X} + ${a}) = ${b}, what is the value of ${X}?`,n:b+a,ex:`${s2(X)} − ${a*a} = (${X} − ${a})(${X} + ${a}), so the left side is ${X} − ${a} (for ${X} ≠ −${a}). ${X} − ${a} = ${b} → ${X} = <b>${a+b}</b>.`}}),
S('M1-9',ADV,2,'nle',()=>{const a=ri(1,9),b=ri(1,9),c=ri(a+2,a+20);if(a===b)return null;
 return{q:`If (${s2(X)} + ${a+b}${X} + ${a*b})/(${X} + ${b}) = ${c}, what is the value of ${X}?`,n:c-a,ex:`The numerator factors as (${X} + ${a})(${X} + ${b}), so the expression equals ${X} + ${a}. ${X} + ${a} = ${c} → ${X} = <b>${c-a}</b>.`}}),
S('M1-9',ADV,2,'eqx',()=>{const a=ri(2,9);const C=[`${X} + ${a}`,`${X} − ${a}`,`${X} + ${a*a}`,`${X}`];
 return{q:`Which expression is equivalent to (${s2(X)} − ${a*a})/(${X} − ${a}) for ${X} ≠ ${a}?`,c:C,ex:`${s2(X)} − ${a*a} = (${X} − ${a})(${X} + ${a}). Cancel (${X} − ${a}) to get <b>${X} + ${a}</b>.`}}),
/* ===== M1 Q10 · isolate a variable or expression · Easy ===== */
S('M1-10',ALG,1,'le1',()=>{const C=['<i>t</i> = (<i>d</i> − <i>s</i>)/<i>r</i>','<i>t</i> = <i>d</i>/<i>r</i> − <i>s</i>','<i>t</i> = (<i>d</i> + <i>s</i>)/<i>r</i>','<i>t</i> = <i>r</i>(<i>d</i> − <i>s</i>)'];
 return{q:`The equation <i>d</i> = <i>rt</i> + <i>s</i> relates the distance <i>d</i> a runner is from the start line, the runner's speed <i>r</i>, the time <i>t</i>, and the runner's head start <i>s</i>. Which equation correctly expresses <i>t</i> in terms of <i>d</i>, <i>r</i>, and <i>s</i>?`,c:C,ex:`Subtract <i>s</i>: <i>d</i> − <i>s</i> = <i>rt</i>. Divide by <i>r</i>: <i>t</i> = (<i>d</i> − <i>s</i>)/<i>r</i>.`}}),
S('M1-10',ALG,1,'le1',()=>{const a=ri(2,6),b=ri(2,9),v=ri(3,12);
 return{q:`If ${a}${X} + ${a*b} = ${a*v}, what is the value of ${X} + ${b}?`,n:v,ex:`Factor: ${a}(${X} + ${b}) = ${a*v}, so ${X} + ${b} = <b>${v}</b>.`}}),
S('M1-10',ALG,1,'le1',()=>{const C=['<i>w</i> = (<i>P</i> − 2<i>l</i>)/2','<i>w</i> = (<i>P</i> + 2<i>l</i>)/2','<i>w</i> = (<i>P</i> − <i>l</i>)/2','<i>w</i> = 2(<i>P</i> − <i>l</i>)'];
 return{q:`The perimeter <i>P</i> of a rectangle with length <i>l</i> and width <i>w</i> is given by <i>P</i> = 2<i>l</i> + 2<i>w</i>. Which equation correctly gives <i>w</i> in terms of <i>P</i> and <i>l</i>?`,c:C,ex:`Subtract 2<i>l</i>: 2<i>w</i> = <i>P</i> − 2<i>l</i>. Divide by 2: <i>w</i> = (<i>P</i> − 2<i>l</i>)/2.`}}),
/* ===== M1 Q11 · x-intercepts of a factored polynomial · Medium ===== */
S('M1-11',ADV,2,'nlf',()=>{const a=ri(1,9),b=ri(1,9),c=ri(1,9);if(new Set([a,-b,c]).size<3)return null;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = (${X} − ${a})(${X} + ${b})(${X} − ${c}). What is the sum of the <i>x</i>-coordinates of the <i>x</i>-intercepts of the graph of <i>y</i> = <i>f</i>(${X})?`,n:a-b+c,ex:`The zeros are ${a}, −${b}, and ${c}. Sum: ${a} − ${b} + ${c} = <b>${a-b+c}</b>.`}}),
S('M1-11',ADV,2,'nlf',()=>{const a=ri(1,5),b=ri(1,5);if(a===b)return null;let F0=6,F1=-6;for(let t=-6;t<=6;t+=.05){if(.5*(t+a)*(t-b)<=10){F0=Math.min(F0,t);F1=Math.max(F1,t)}}const g=plot({x0:-6,x1:6,y0:-10,y1:10,xs:1,ys:2,xt:2,yt:4,fx0:F0,fx1:F1,fn:x=>.5*(x+a)*(x-b),pts:[[-a,0],[b,0]],al:'parabola'});
 const C=[`<i>f</i>(${X}) = (${X} + ${a})(${X} − ${b})`,`<i>f</i>(${X}) = (${X} − ${a})(${X} + ${b})`,`<i>f</i>(${X}) = (${X} + ${a})(${X} + ${b})`,`<i>f</i>(${X}) = (${X} − ${a})(${X} − ${b})`];
 return{p:g,q:`The graph of <i>y</i> = <i>f</i>(${X}) crosses the <i>x</i>-axis at the two marked points. Which of the following could define <i>f</i>?`,c:C,ex:`The intercepts are ${X} = −${a} and ${X} = ${b}, so the factors are (${X} + ${a}) and (${X} − ${b}).`}}),
S('M1-11',ADV,2,'nlf',()=>{const k=nz(-4,4),a=ri(1,7),b=ri(1,7);
 return{q:`The function <i>h</i> is defined by <i>h</i>(${X}) = ${k===1?'':k===-1?'−':N(k)}(${X} − ${a})(${X} + ${b}). What is the <i>y</i>-coordinate of the <i>y</i>-intercept of the graph of <i>y</i> = <i>h</i>(${X})?`,n:k*(-a)*b,ex:`Set ${X} = 0: ${N(k)}(−${a})(${b}) = <b>${N(k*(-a)*b)}</b>.`}}),
/* ===== M1 Q12 · vertex form · Medium ===== */
S('M1-12',ADV,2,'nlf',()=>{const a=ri(2,6),h=nz(-9,9),k=nz(-20,20);
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = ${a}(${X} ${h>0?'−':'+'} ${Math.abs(h)})<sup>2</sup> ${k>0?'+':'−'} ${Math.abs(k)}. What is the minimum value of <i>f</i>(${X})?`,n:k,ex:`Since ${a} > 0, the minimum happens when the squared term is 0, at ${X} = ${N(h)}. The minimum is <b>${N(k)}</b>.`}}),
S('M1-12',ADV,2,'nlf',()=>{const a=nz(-5,5),h=nz(-6,6),k=nz(-15,15);
 return{q:`The function <i>g</i> is defined by <i>g</i>(${X}) = ${a===1?'':a===-1?'−':N(a)}(${X} ${h>0?'−':'+'} ${Math.abs(h)})<sup>2</sup> ${k>0?'+':'−'} ${Math.abs(k)}. What is the value of <i>g</i>(${N(h+1)})?`,n:a+k,ex:`${N(h+1)} − ${N(h)} = 1, and 1<sup>2</sup> = 1, so <i>g</i> = ${N(a)}(1) + ${N(k)} = <b>${N(a+k)}</b>.`}}),
S('M1-12',ADV,2,'nlf',()=>{const a=nz(-4,4),h=nz(-8,8),k=nz(-12,12);if(Math.abs(h)===Math.abs(k))return null;const C=[`(${N(h)}, ${N(k)})`,`(${N(-h)}, ${N(k)})`,`(${N(k)}, ${N(h)})`,`(${N(-h)}, ${N(-k)})`];if(!dist(C))return null;
 return{q:`What is the vertex of the graph of <i>y</i> = ${a===1?'':a===-1?'−':N(a)}(${X} ${h>0?'−':'+'} ${Math.abs(h)})<sup>2</sup> ${k>0?'+':'−'} ${Math.abs(k)} in the <i>xy</i>-plane?`,c:C,ex:`In <i>y</i> = <i>a</i>(<i>x</i> − <i>h</i>)<sup>2</sup> + <i>k</i>, the vertex is (<i>h</i>, <i>k</i>) = <b>(${N(h)}, ${N(k)})</b>.`}}),
/* ===== M1 Q13 · circle equations · Easy ===== */
S('M1-13',GEO,1,'cir',()=>{const h=nz(-9,9),k=nz(-9,9),r=ri(2,13);
 return{q:`A circle in the <i>xy</i>-plane has equation (${X} ${h>0?'−':'+'} ${Math.abs(h)})<sup>2</sup> + (${Y} ${k>0?'−':'+'} ${Math.abs(k)})<sup>2</sup> = ${r*r}. What is the length of the circle's radius?`,n:r,ex:`<i>r</i><sup>2</sup> = ${r*r}, so <i>r</i> = <b>${r}</b>.`}}),
S('M1-13',GEO,1,'cir',()=>{const h=nz(-8,8),k=nz(-8,8),r=ri(2,9);const e=(H,K,R)=>`(${X} ${H>0?'−':'+'} ${Math.abs(H)})<sup>2</sup> + (${Y} ${K>0?'−':'+'} ${Math.abs(K)})<sup>2</sup> = ${R}`;const C=[e(h,k,r*r),e(-h,-k,r*r),e(h,k,r),e(-h,-k,r)];if(!dist(C))return null;
 return{q:`A circle in the <i>xy</i>-plane has center (${N(h)}, ${N(k)}) and radius ${r}. Which equation represents this circle?`,c:C,ex:`(<i>x</i> − <i>h</i>)<sup>2</sup> + (<i>y</i> − <i>k</i>)<sup>2</sup> = <i>r</i><sup>2</sup> with <i>h</i> = ${N(h)}, <i>k</i> = ${N(k)}, <i>r</i><sup>2</sup> = ${r*r}.`}}),
S('M1-13',GEO,1,'cir',()=>{const h=nz(-7,7),k=nz(-7,7),r=ri(2,10);
 return{q:`A circle in the <i>xy</i>-plane has center (${N(h)}, ${N(k)}) and radius ${r}. The point (${N(h)}, <i>b</i>) lies on the circle, where <i>b</i> > ${N(k)}. What is the value of <i>b</i>?`,n:k+r,ex:`The point is directly above the center, one radius away: <i>b</i> = ${N(k)} + ${r} = <b>${N(k+r)}</b>.`}}),
/* ===== M1 Q14 · area and circumference of a circle · Easy ===== */
S('M1-14',GEO,1,'cir',()=>{const r=ri(3,15);
 return{q:`A circle has area ${r*r}π square centimeters. What is the length, in centimeters, of the circle's radius?`,n:r,ex:`π<i>r</i><sup>2</sup> = ${r*r}π → <i>r</i><sup>2</sup> = ${r*r} → <i>r</i> = <b>${r}</b>.`}}),
S('M1-14',GEO,1,'cir',()=>{const r=ri(2,12);
 return{q:`A circle has circumference ${2*r}π inches. The area of the circle is <i>k</i>π square inches. What is the value of <i>k</i>?`,n:r*r,ex:`2π<i>r</i> = ${2*r}π → <i>r</i> = ${r}. Area = π(${r})<sup>2</sup> = ${r*r}π, so <i>k</i> = <b>${r*r}</b>.`}}),
S('M1-14',GEO,1,'cir',()=>{const r=pick([1.5,2.5,3.5,4.5,5.5,6.5]);const A=r*r;
 return{q:`A circular rug has a diameter of ${2*r} feet. Its area is <i>a</i>π square feet. What is the value of <i>a</i>?`,n:A,ex:`Radius = ${2*r}/2 = ${r}. Area = π(${r})<sup>2</sup> = ${A}π, so <i>a</i> = <b>${A}</b>.`}}),
/* ===== M1 Q15 · average rate of change · Medium ===== */
S('M1-15',PS,2,'d2',()=>{const t=[0,2,4,6,8],T0=ri(40,60),ys=t.map(x=>T0+x*ri(2,5));const i=ri(0,2),j=ri(i+1,4);const r=(ys[j]-ys[i])/(t[j]-t[i]);
 return{p:tb(['Time (hours)','Temperature (°F)'],t.map((x,k)=>[x,ys[k]])),q:`The table shows the temperature at a weather station over 8 hours. What is the average rate of change, in degrees Fahrenheit per hour, of the temperature from hour ${t[i]} to hour ${t[j]}?`,...G(ys[j]-ys[i],t[j]-t[i]),ex:`(${ys[j]} − ${ys[i]})/(${t[j]} − ${t[i]}) = ${ys[j]-ys[i]}/${t[j]-t[i]} = <b>${+r.toFixed(4)}</b>.`}}),
S('M1-15',PS,2,'d2',()=>{const b=ri(2,8)*10,m=ri(3,9);const g=plot({x0:0,x1:10,y0:0,y1:b+10*m+10,xs:1,ys:10,xt:2,yt:20,line:[m,b],pts:[[0,b],[10,b+10*m]],xn:'Weeks',yn:'Height (cm)',al:'line'});
 const C=[`The plant's height increased by ${m} centimeters each week.`,`The plant's height was ${m} centimeters when it was first measured.`,`The plant grew a total of ${m} centimeters during the 10 weeks.`,`The plant's height increased by ${m} percent each week.`];
 return{p:g,q:`The graph shows the height of a plant over 10 weeks; the marked points are (0, ${b}) and (10, ${b+10*m}). What is the best interpretation of the slope of the line?`,c:C,ex:`Slope = (${b+10*m} − ${b})/10 = ${m} cm per week: the height rises ${m} cm each week.`}}),
S('M1-15',PS,2,'d2',()=>{const m=pick([1.2,1.5,2.5,3.5,0.8]),b=ri(5,30),n=ri(3,10);
 return{q:`A biologist models the mass, in grams, of a growing seedling with the equation <i>y</i> = ${m}<i>x</i> + ${b}, where <i>x</i> is the number of days since the seed sprouted. According to the model, by how many grams does the seedling's mass increase over a ${n}-day period?`,n:+(m*n).toFixed(4),ex:`The slope ${m} is the increase per day. Over ${n} days: ${m}·${n} = <b>${+(m*n).toFixed(4)}</b>.`}}),
/* ===== M1 Q16 · systems of linear equations · Medium ===== */
S('M1-16',ALG,2,'sys',()=>{const x=nz(-6,9),y=nz(-6,9),a=ri(2,5),b=ri(1,6),d=ri(1,5);if(a===d)return null;
 return{q:`${a}${X} + ${b}${Y} = ${a*x+b*y}<br>${d}${X} − ${b}${Y} = ${d*x-b*y}<br><br>The solution to the given system of equations is (${X}, ${Y}). What is the value of ${X}?`,n:x,ex:`Add the equations: ${a+d}${X} = ${(a+d)*x}, so ${X} = <b>${N(x)}</b>.`}}),
S('M1-16',ALG,2,'sys',()=>{const x=nz(-5,9),y=nz(-5,9),a=ri(2,4);
 return{q:`${a}${X} + ${a+1}${Y} = ${a*x+(a+1)*y}<br>${co(a-1,X)} + ${a}${Y} = ${(a-1)*x+a*y}<br><br>If (${X}, ${Y}) is the solution to the system, what is the value of ${X} + ${Y}?`,n:x+y,ex:`Subtract the second equation from the first: ${X} + ${Y} = ${a*x+(a+1)*y} − ${(a-1)*x+a*y} = <b>${N(x+y)}</b>.`}}),
S('M1-16',ALG,2,'sys',()=>{const A=ri(8,16),C=ri(3,7),a=ri(10,40),c=ri(10,40);
 return{q:`A theater sold ${a+c} tickets for a show. Adult tickets cost $${A} each and child tickets cost $${C} each. If the theater collected $${A*a+C*c} in ticket sales, how many adult tickets were sold?`,n:a,ex:`<i>a</i> + <i>c</i> = ${a+c} and ${A}<i>a</i> + ${C}<i>c</i> = ${A*a+C*c}. Substitute <i>c</i> = ${a+c} − <i>a</i>: ${A-C}<i>a</i> = ${A*a+C*c-C*(a+c)}, so <i>a</i> = <b>${a}</b>.`}}),
/* ===== M1 Q17 · exponential growth (doubling) · Medium ===== */
S('M1-17',ADV,2,'nlf',()=>{const P=ri(2,9)*100,T=ri(2,8),m=pick([4,8,16]),e=Math.log2(m);
 return{q:`The function <i>f</i>(<i>t</i>) = ${P}(2)<sup><i>t</i>/${T}</sup> gives the number of bacteria in a sample <i>t</i> hours after observation began. How many hours after observation began will the sample contain ${m*P} bacteria?`,n:e*T,ex:`${P}(2)<sup><i>t</i>/${T}</sup> = ${m*P} → 2<sup><i>t</i>/${T}</sup> = ${m} = 2<sup>${e}</sup> → <i>t</i> = ${e}·${T} = <b>${e*T}</b>.`}}),
S('M1-17',ADV,2,'nlf',()=>{const P=ri(2,9)*1000,T=ri(3,12);const C=[`<i>f</i>(<i>t</i>) = ${com(P)}(1/2)<sup><i>t</i>/${T}</sup>`,`<i>f</i>(<i>t</i>) = ${com(P)}(1/2)<sup>${T}<i>t</i></sup>`,`<i>f</i>(<i>t</i>) = ${com(P)}(2)<sup><i>t</i>/${T}</sup>`,`<i>f</i>(<i>t</i>) = ${com(P)}(1 − 1/2)<sup>${T}<i>t</i></sup>`];
 return{q:`A radioactive sample has an initial mass of ${com(P)} milligrams, and its mass is halved every ${T} years. Which function gives the mass, in milligrams, of the sample <i>t</i> years from now?`,c:C,ex:`Halving every ${T} years means a factor of 1/2 for each ${T} years: (1/2)<sup><i>t</i>/${T}</sup>.`}}),
S('M1-17',ADV,2,'nlf',()=>{const P=ri(2,12)*10,T=ri(2,6),m=ri(2,3);
 return{q:`The function <i>g</i>(<i>t</i>) = ${P}(3)<sup><i>t</i>/${T}</sup> models the number of members of an online group <i>t</i> weeks after it was created. According to the model, how many members did the group have ${m*T} weeks after it was created?`,n:P*Math.pow(3,m),ex:`<i>g</i>(${m*T}) = ${P}(3)<sup>${m}</sup> = ${P}·${Math.pow(3,m)} = <b>${P*Math.pow(3,m)}</b>.`}}),
/* ===== M1 Q18 · treat a repeated expression as one unknown · Medium ===== */
S('M1-18',ALG,2,'le1',()=>{const u=nz(-9,12),a=ri(5,12),d=ri(2,a-1),c=nz(-20,20),e=a*u+c-d*u;const b=ri(2,9);
 return{q:`${a}(${X} + ${b}) ${c<0?'−':'+'} ${Math.abs(c)} = ${d}(${X} + ${b}) ${e<0?'−':'+'} ${Math.abs(e)}<br><br>What value of ${X} + ${b} satisfies the given equation?`,n:u,ex:`Let <i>u</i> = ${X} + ${b}: ${a}<i>u</i> ${pm(c)} = ${d}<i>u</i> ${pm(e)} → ${a-d}<i>u</i> = ${e-c} → <i>u</i> = <b>${N(u)}</b>.`}}),
S('M1-18',ALG,2,'le1',()=>{const a=ri(2,6),b=ri(2,9),m=ri(2,4);
 return{q:`If (2${X} − ${b})/${a} = ${m}, what is the value of 4${X} − ${2*b}?`,n:2*a*m,ex:`2${X} − ${b} = ${a*m}. Then 4${X} − ${2*b} = 2(2${X} − ${b}) = <b>${2*a*m}</b>.`}}),
S('M1-18',ALG,2,'le1',()=>{const k=ri(2,7),a=ri(2,9),v=nz(-8,12);
 return{q:`If ${k}(<i>y</i> + ${a}) + 3 = ${k*v+3}, what is the value of 5(<i>y</i> + ${a})?`,n:5*v,ex:`${k}(<i>y</i> + ${a}) = ${k*v}, so <i>y</i> + ${a} = ${N(v)} and 5(<i>y</i> + ${a}) = <b>${N(5*v)}</b>.`}}),
/* ===== M1 Q19 · reverse a percent change · Medium ===== */
S('M1-19',PS,2,'pct',()=>{const p=pick([10,15,20,25,30,40,50]),o=ri(4,30)*20,n=o*(100+p)/100;if(!Number.isInteger(n))return null;
 return{q:`After a ${p}% increase, the price of a jacket is $${n}. What was the price, in dollars, before the increase?`,n:o,ex:`${n} = ${(100+p)/100}<i>x</i> → <i>x</i> = ${n}/${(100+p)/100} = <b>${o}</b>.`}}),
S('M1-19',PS,2,'pct',()=>{const p=pick([10,20,25,30,40,60]),o=ri(3,25)*20,n=o*(100-p)/100;if(!Number.isInteger(n))return null;
 return{q:`A store reduced the price of a lamp by ${p}%. The sale price is $${n}. What was the original price, in dollars?`,n:o,ex:`${n} = ${(100-p)/100}<i>x</i> → <i>x</i> = ${n}/${(100-p)/100} = <b>${o}</b>.`}}),
S('M1-19',PS,2,'pct',()=>{const p=pick([10,20,25,50]),q=pick([10,20,25,40]);const net=Math.round(((1+p/100)*(1-q/100)-1)*10000)/100;const f=v=>v>=0?`${v}% increase`:`${-v}% decrease`;const C=[f(net),f(p-q),f(net+5),f(-(net))];if(!dist(C)||net===0)return null;
 return{q:`The price of a stock increased by ${p}% on Monday and then decreased by ${q}% on Tuesday. Which of the following describes the overall change in the price from the start of Monday to the end of Tuesday?`,c:C,ex:`Multiply the factors: ${(1+p/100)}·${(1-q/100)} = ${+((1+p/100)*(1-q/100)).toFixed(4)}, a <b>${f(net)}</b>. You can't just subtract ${q} from ${p}.`}}),
/* ===== M1 Q20 · quadratic formula / discriminant · Hard ===== */
S('M1-20',ADV,3,'nle',()=>{const a=ri(2,7),b=nz(-11,11),c=nz(-9,9);const D=b*b-4*a*c;if(D<=0)return null;const r=Math.sqrt(D);if(Number.isInteger(r))return null;
 return{q:`The solutions to ${a}${s2(X)} ${b>0?'+':'−'} ${Math.abs(b)}${X} ${c>0?'+':'−'} ${Math.abs(c)} = 0 can be written as (${N(-b)} ± √<i>k</i>)/${2*a}, where <i>k</i> is a constant. What is the value of <i>k</i>?`,n:D,ex:`By the quadratic formula, <i>k</i> = <i>b</i><sup>2</sup> − 4<i>ac</i> = ${b*b} − 4(${a})(${N(c)}) = <b>${D}</b>.`}}),
S('M1-20',ADV,3,'nle',()=>{const a=nz(-5,5),b=nz(-10,10),c=nz(-10,10);const D=b*b-4*a*c;const ans=D>0?'Exactly two':D===0?'Exactly one':'Zero';const C=['Exactly two','Exactly one','Zero','Infinitely many'];
 return{q:`How many distinct real solutions does the equation ${a===1?'':a===-1?'−':N(a)}${s2(X)} ${b>0?'+':'−'} ${Math.abs(b)}${X} ${c>0?'+':'−'} ${Math.abs(c)} = 0 have?`,c:[ans,...C.filter(x=>x!==ans)],ex:`The discriminant is ${b*b} − 4(${N(a)})(${N(c)}) = ${D}, which is ${D>0?'positive (two solutions)':D===0?'zero (one solution)':'negative (no real solutions)'}.`}}),
S('M1-20',ADV,3,'nle',()=>{const h=nz(-9,9),b=2*h,k=ri(2,5);
 return{q:`In the equation ${k}${s2(X)} ${b>0?'+':'−'} ${Math.abs(k*b)}${X} + <i>c</i> = 0, <i>c</i> is a constant. If the equation has exactly one real solution, what is the value of <i>c</i>?`,n:k*h*h,ex:`One solution means the discriminant is 0: (${k*b})<sup>2</sup> − 4(${k})<i>c</i> = 0 → <i>c</i> = ${k*k*b*b}/${4*k} = <b>${k*h*h}</b>.`}}),
/* ===== M1 Q21 · interpret an intercept · Medium ===== */
S('M1-21',ALG,2,'lf',()=>{const r=ri(4,15),A=r*ri(10,40);const C=[`It takes ${A/r} minutes for the tank to empty.`,`The tank initially holds ${A/r} gallons.`,`The tank drains ${A/r} gallons each minute.`,`After ${A/r} minutes, the tank holds ${A} gallons.`];
 return{q:`The function <i>W</i>(<i>t</i>) = ${A} − ${r}<i>t</i> gives the number of gallons of water in a tank <i>t</i> minutes after it starts draining. The graph of <i>y</i> = <i>W</i>(<i>t</i>) crosses the <i>t</i>-axis at (${A/r}, 0). What is the best interpretation of this point?`,c:C,ex:`On the <i>t</i>-axis the water level is 0, so after ${A/r} minutes the tank is empty.`}}),
S('M1-21',ALG,2,'lf',()=>{const m=ri(2,9),x=nz(-8,10),b=m*x;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = −${m}${X} ${b>=0?'+':'−'} ${Math.abs(b)}. What is the <i>x</i>-coordinate of the <i>x</i>-intercept of the graph of <i>y</i> = <i>f</i>(${X})?`,n:x,ex:`Set <i>f</i>(${X}) = 0: ${m}${X} = ${N(b)} → ${X} = <b>${N(x)}</b>.`}}),
S('M1-21',ALG,2,'lf',()=>{const s=ri(20,80)*10,r=ri(15,60);const C=[`The amount Rosa had saved when she started tracking her savings`,`The amount Rosa saves each week`,`The number of weeks Rosa has been saving`,`The amount Rosa will have saved in her account after one full year of saving`];
 return{q:`The equation <i>S</i> = ${r}<i>w</i> + ${s} models the amount, in dollars, in Rosa's savings account <i>w</i> weeks after she started tracking it. What is the best interpretation of ${s} in this context?`,c:C,ex:`When <i>w</i> = 0, <i>S</i> = ${s}: the starting amount.`}}),
/* ===== M1 Q22 · trigonometry · Hard ===== */
S('M1-22',GEO,3,'trig',()=>{const a=ri(5,30),x=ri(15,25),b=5*x+a-90;if(b<3||b>60)return null;
 return{q:`In a right triangle, the two acute angles measure (2<i>x</i> + ${a})° and (3<i>x</i> − ${b})°. If sin((2<i>x</i> + ${a})°) = cos((3<i>x</i> − ${b})°), what is the value of <i>x</i>?`,n:x,ex:`sin θ = cos φ when θ + φ = 90: 5<i>x</i> + ${a-b} = 90 → <i>x</i> = <b>${x}</b>.`}}),
S('M1-22',GEO,3,'trig',()=>{const tr=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]),k=ri(1,3);const [p,q,h]=tr.map(v=>v*k);const C=[FR(p,h),FR(q,h),FR(p,q),FR(q,p)];if(!dist(C))return null;
 return{q:`In right triangle <i>ABC</i>, angle <i>C</i> is the right angle, <i>BC</i> = ${p}, <i>AC</i> = ${q}, and <i>AB</i> = ${h}. What is the value of cos <i>B</i>?`,c:C,ex:`cos <i>B</i> = adjacent/hypotenuse = <i>BC</i>/<i>AB</i> = ${p}/${h} = ${fr(p,h)}. (This also equals sin <i>A</i>.)`}}),
S('M1-22',GEO,3,'trig',()=>{const tr=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);const [p,q,h]=tr;
 return{q:`In right triangle <i>PQR</i>, angle <i>R</i> is the right angle, and sin <i>P</i> = ${p}/${h}. What is the value of cos <i>Q</i>?`,...G(p,h),ex:`<i>P</i> and <i>Q</i> are complementary, so cos <i>Q</i> = sin <i>P</i> = <b>${p}/${h}</b>.`}})
];
})();
