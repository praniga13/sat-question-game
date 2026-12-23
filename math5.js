/* Math bank, part 5: new SAT-style templates that replace the original two math banks.
   Every College Board skill is covered. Questions follow the digital SAT's wording: real contexts, "which equation
   represents", interpretation of constants, tables and graphs, and student-produced responses.
   Also defines window.MATH_SKILLS, the official skill names used by every math bank. */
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
const pmv=(a,v)=>a===0?'':(a>0?' + ':' − ')+(Math.abs(a)===1?'':Math.abs(a))+v;
const s2=v=>v+'<sup>2</sup>';
const G=(p,q=1)=>{if(q<0){p=-p;q=-q}const n=p/q;return Number.isInteger(n)?{n}:{n,show:fr(p,q)+' (or '+(+n.toFixed(4))+')'}};
const com=n=>n.toLocaleString('en-US');
const tb=(h,rows)=>'<table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table>';
const dist=a=>new Set(a.map(String)).size===a.length;
const deg='°';
const ALG='Algebra',ADV='Advanced Math',PS='Problem-Solving and Data Analysis',GEO='Geometry and Trigonometry';
const K={
 le1:'Linear equations in one variable',lf:'Linear functions',le2:'Linear equations in two variables',sys:'Systems of two linear equations in two variables',ineq:'Linear inequalities in one or two variables',
 nlf:'Nonlinear functions',nle:'Nonlinear equations in one variable and systems of equations in two variables',eqx:'Equivalent expressions',
 rat:'Ratios, rates, proportional relationships, and units',pct:'Percentages',d1:'One-variable data: distributions and measures of center and spread',d2:'Two-variable data: models and scatterplots',prob:'Probability and conditional probability',inf:'Inference from sample statistics and margin of error',eval:'Evaluating statistical claims: observational studies and experiments',
 av:'Area and volume',lat:'Lines, angles, and triangles',trig:'Right triangles and trigonometry',cir:'Circles'};
window.MATH_SKILLS=K;
const T=(d,l,k,g)=>({d,l,k:K[k],g});
function plot(o){const W=o.w||300,H=o.h||230,L=44,B=34,R=12,Tp=12,pw=W-L-R,ph=H-B-Tp;const sx=x=>L+(x-o.x0)/(o.x1-o.x0)*pw,sy=y=>Tp+ph-(y-o.y0)/(o.y1-o.y0)*ph;
 let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;background:#fff;border-radius:6px;font:11px Outfit,sans-serif" role="img" aria-label="graph">`;
 for(let x=o.x0;x<=o.x1+1e-9;x+=o.xs)s+=`<line x1="${sx(x)}" y1="${Tp}" x2="${sx(x)}" y2="${Tp+ph}" stroke="#ddd"/>`;
 for(let y=o.y0;y<=o.y1+1e-9;y+=o.ys)s+=`<line x1="${L}" y1="${sy(y)}" x2="${L+pw}" y2="${sy(y)}" stroke="#ddd"/>`;
 const ax=Math.min(Math.max(0,o.y0),o.y1),ay=Math.min(Math.max(0,o.x0),o.x1);
 s+=`<line x1="${L}" y1="${sy(ax)}" x2="${L+pw}" y2="${sy(ax)}" stroke="#222" stroke-width="1.4"/><line x1="${sx(ay)}" y1="${Tp}" x2="${sx(ay)}" y2="${Tp+ph}" stroke="#222" stroke-width="1.4"/>`;
 for(let x=o.x0;x<=o.x1+1e-9;x+=o.xt||o.xs)if(Math.abs(x)>1e-9||o.x0===0)s+=`<text x="${sx(x)}" y="${Math.min(Tp+ph+14,sy(ax)+14)}" text-anchor="middle">${+x.toFixed(3)}</text>`;
 for(let y=o.y0;y<=o.y1+1e-9;y+=o.yt||o.ys)if(Math.abs(y)>1e-9||o.y0===0)s+=`<text x="${Math.max(L-5,sx(ay)-5)}" y="${sy(y)+4}" text-anchor="end">${+y.toFixed(3)}</text>`;
 if(o.xn)s+=`<text x="${L+pw/2}" y="${H-3}" text-anchor="middle">${o.xn}</text>`;
 if(o.yn)s+=`<text x="11" y="${Tp+ph/2}" text-anchor="middle" transform="rotate(-90 11 ${Tp+ph/2})">${o.yn}</text>`;
 (o.fns||[]).forEach(fn=>{let d='',pen=false,st=(o.x1-o.x0)/160;for(let x=o.x0;x<=o.x1+1e-9;x+=st){const y=fn(x);if(y<o.y0||y>o.y1){pen=false;continue}d+=(pen?'L':'M')+sx(x).toFixed(1)+','+sy(y).toFixed(1);pen=true}s+=`<path d="${d}" fill="none" stroke="#1f4fa8" stroke-width="2.4"/>`});
 (o.pts||[]).forEach(([x,y])=>s+=`<circle cx="${sx(x)}" cy="${sy(y)}" r="3.4" fill="#222"/>`);
 (o.line?[o.line]:[]).forEach(([m,b])=>s+=`<line x1="${sx(o.x0)}" y1="${sy(m*o.x0+b)}" x2="${sx(o.x1)}" y2="${sy(m*o.x1+b)}" stroke="#222" stroke-width="2"/>`);
 return s+'</svg>'}

window.MT5=[
/* ===== Linear equations in one variable ===== */
T(ALG,1,'le1',()=>{const a=ri(3,9),b=ri(2,20),x=ri(2,12),c=a*x+b,k=ri(2,5);
 return{q:`If ${a}${X} + ${b} = ${c}, what is the value of ${k*a}${X} + ${k*b}?`,n:k*c,ex:`${k*a}${X} + ${k*b} = ${k}(${a}${X} + ${b}) = ${k}(${c}) = <b>${k*c}</b>. You never need ${X} itself.`}}),
T(ALG,2,'le1',()=>{const a=ri(2,6),b=ri(2,5),c=ri(1,8),d=ri(2,9);if(a*b===d)return null;const x=nz(-9,12),e=(a*b-d)*x+a*c;
 return{q:`${a}(${b}${X} + ${c}) = ${d}${X} + ${e}<br>What value of ${X} is the solution to the given equation?`,n:x,ex:`Distribute: ${a*b}${X} + ${a*c} = ${d}${X} + ${e}. Subtract ${d}${X} and ${a*c}: ${a*b-d}${X} = ${e-a*c}, so ${X} = <b>${N(x)}</b>.`}}),
T(ALG,3,'le1',()=>{const a=ri(2,7),b=ri(1,9),r=ri(2,9);const kind=pick(['no','inf']);
 const lhs=`${a}(${X} + ${b})`,rhs0=`${a*r}${X}/${r}`;
 if(kind==='no'){const c=a*b+ri(1,9);return{q:`In the equation ${lhs} = <i>k</i>${X} + ${c}, <i>k</i> is a constant. The equation has no solution. What is the value of <i>k</i>?`,n:a,ex:`Expanding gives ${a}${X} + ${a*b} = <i>k</i>${X} + ${c}. No solution means the ${X}-terms cancel but the constants don't: <i>k</i> = <b>${a}</b>, leaving ${a*b} = ${c}, which is false.`}}
 return{q:`In the equation ${lhs} = ${a}${X} + <i>c</i>, <i>c</i> is a constant. The equation has infinitely many solutions. What is the value of <i>c</i>?`,n:a*b,ex:`Expanding gives ${a}${X} + ${a*b} = ${a}${X} + <i>c</i>. Infinitely many solutions means both sides are identical, so <i>c</i> = <b>${a*b}</b>.`}}),
/* ===== Linear functions ===== */
T(ALG,1,'lf',()=>{let f=ri(15,60),r=ri(8,30);if(f===r)f+=7;const it=pick([['plumber','hour'],['tutor','session'],['dog walker','walk']]);
 return{q:`A ${it[0]} charges a flat fee of $${f} plus $${r} per ${it[1]}. Which function <i>C</i> gives the total charge, in dollars, for <i>n</i> ${it[1]}s?`,c:[`<i>C</i>(<i>n</i>) = ${r}<i>n</i> + ${f}`,`<i>C</i>(<i>n</i>) = ${f}<i>n</i> + ${r}`,`<i>C</i>(<i>n</i>) = ${r+f}<i>n</i>`,`<i>C</i>(<i>n</i>) = ${r}(<i>n</i> + ${f})`],ex:`The per-${it[1]} rate multiplies <i>n</i>, and the flat fee is added once: <i>C</i>(<i>n</i>) = ${r}<i>n</i> + ${f}.`}}),
T(ALG,2,'lf',()=>{const m=ri(2,9)*pick([1,-1]),x1=ri(1,4),x2=x1+ri(2,5);let b=ri(-10,20);if(b===0||Math.abs(b)===Math.abs(m)||m*x1+b===b)b=Math.abs(m)+3;
 return{p:tb([X,'<i>f</i>('+X+')'],[[x1,N(m*x1+b)],[x2,N(m*x2+b)]]),q:`For the linear function <i>f</i>, the table shows two values of ${X} and their corresponding values of <i>f</i>(${X}). Which equation defines <i>f</i>?`,
 c:[`<i>f</i>(${X}) = ${co(m,X)}${pm(b)}`,`<i>f</i>(${X}) = ${co(-m,X)}${pm(b)}`,`<i>f</i>(${X}) = ${co(m,X)}${pm(m*x1+b)}`,`<i>f</i>(${X}) = ${co(b,X)}${pm(m)}`],
 ex:`Slope = (${N(m*x2+b)} − ${N(m*x1+b)})/(${x2} − ${x1}) = ${N(m)}. Then ${N(m*x1+b)} = ${N(m)}(${x1}) + <i>b</i> gives <i>b</i> = ${N(b)}. So <i>f</i>(${X}) = ${co(m,X)}${pm(b)}.`}}),
T(ALG,2,'lf',()=>{const v0=ri(40,90)*10,r=ri(15,45);const it=pick(['water tank','fuel tank','reservoir']);
 return{q:`The function <i>V</i>(<i>t</i>) = ${v0} − ${r}<i>t</i> gives the volume, in liters, of water remaining in a ${it} <i>t</i> minutes after it begins draining. What is the best interpretation of ${r} in this context?`,
 c:[`The volume decreases by ${r} liters each minute.`,`The ${it} is empty after ${r} minutes.`,`The ${it} held ${r} liters when it began draining.`,`The volume decreases by ${r}% each minute.`],
 ex:`${r} is the coefficient of <i>t</i>, the rate of change: each minute, ${r} liters are subtracted. ${v0} is the starting volume.`}}),
/* ===== Linear equations in two variables ===== */
T(ALG,2,'le2',()=>{const a=ri(3,12),b=ri(3,12);if(a===b)return null;const tot=a*ri(4,12)+b*ri(4,12);const it=pick([['adult tickets','child tickets'],['large candles','small candles'],['hardcover books','paperback books']]);
 return{q:`A school sold ${it[0]} for $${a} each and ${it[1]} for $${b} each, earning a total of $${tot}. If <i>p</i> represents the number of ${it[0]} sold and <i>q</i> represents the number of ${it[1]} sold, which equation represents this situation?`,
 c:[`${a}<i>p</i> + ${b}<i>q</i> = ${tot}`,`${b}<i>p</i> + ${a}<i>q</i> = ${tot}`,`${a+b}(<i>p</i> + <i>q</i>) = ${tot}`,`<i>p</i> + <i>q</i> = ${tot}`],ex:`Revenue from ${it[0]} is ${a}<i>p</i>, and from ${it[1]} it is ${b}<i>q</i>. Their sum is ${tot}.`}}),
T(ALG,2,'le2',()=>{const a=nz(-6,6),b=ri(2,6),c=ri(-20,20);if(Math.abs(a)===b)return null;
 return{q:`What is the slope of the line in the ${X}${Y}-plane given by the equation ${co(a,X)} + ${b}${Y} = ${N(c)}?`,...G(-a,b),ex:`Solve for ${Y}: ${b}${Y} = ${co(-a,X)}${pm(c)}, so ${Y} = (${N(-a)}/${b})${X} + ${fr(c,b)}. The slope is <b>${fr(-a,b)}</b>.`}}),
T(ALG,3,'le2',()=>{const m=nz(-5,5),x0=ri(-6,6),y0=ri(-8,8),xs=x0+ri(2,6),k=ri(2,4);
 return{q:`Line <i>k</i> passes through (${N(x0)}, ${N(y0)}) and is perpendicular to the line ${Y} = ${co(m,X)} + ${ri(1,9)}. What is the ${Y}-coordinate of the point on line <i>k</i> where ${X} = ${N(x0+m*k)}?`,...G(y0*1-k,1),ex:`Perpendicular slope = −1/${N(m)}. Moving ${N(m*k)} in ${X} changes ${Y} by (−1/${N(m)})(${N(m*k)}) = −${k}. So ${Y} = ${N(y0)} − ${k} = <b>${N(y0-k)}</b>.`}}),
/* ===== Systems ===== */
T(ALG,2,'sys',()=>{const x=ri(4,20),y=ri(4,20),a=ri(2,9),b=ri(2,9);if(a===b)return null;const tot=x+y,val=a*x+b*y;const it=pick([['quarters and dimes','coins'],['two-point and three-point baskets','baskets']]);
 const A=ri(5,15),B=A+ri(3,12),n1=ri(5,15),n2=ri(5,15),T1=n1+n2,V=A*n1+B*n2;
 return{q:`A florist sold ${T1} bouquets: some small bouquets for $${A} each and the rest large bouquets for $${B} each. The total sales were $${com(V)}. How many large bouquets were sold?`,n:n2,
 ex:`Let <i>s</i> + <i>L</i> = ${T1} and ${A}<i>s</i> + ${B}<i>L</i> = ${V}. Substitute <i>s</i> = ${T1} − <i>L</i>: ${A*T1} + ${B-A}<i>L</i> = ${V}, so <i>L</i> = ${V-A*T1}/${B-A} = <b>${n2}</b>.`}}),
T(ALG,3,'sys',()=>{const a=ri(2,6),b=nz(-6,6),m=ri(2,5),c=ri(1,12);const k=m*a,c2=m*c+ri(1,9);
 return{q:`${a}${X}${pmv(b,Y)} = ${c}<br>${k}${X} + <i>r</i>${Y} = ${c2}<br>In the given system of equations, <i>r</i> is a constant. If the system has no solution, what is the value of <i>r</i>?`,n:m*b,
 ex:`No solution means parallel lines: the ${X} and ${Y} coefficients are in the same ratio but the constants aren't. ${k}/${a} = ${m}, so <i>r</i> = ${m}(${N(b)}) = <b>${N(m*b)}</b>.`}}),
T(ALG,2,'sys',()=>{const x=nz(-6,8),y=nz(-6,8),a=nz(-4,5),b=ri(1,5),c=ri(1,5),d=nz(-4,5);if(a*d-b*c===0)return null;const want=pick(['x+y','x-y']);const v=want==='x+y'?x+y:x-y;
 return{q:`${co(a,X)}${pmv(b,Y)} = ${N(a*x+b*y)}<br>${co(c,X)}${pmv(d,Y)} = ${N(c*x+d*y)}<br>The solution to the given system is (${X}, ${Y}). What is the value of ${X} ${want==='x+y'?'+':'−'} ${Y}?`,n:v,ex:`Solving (by elimination or substitution) gives ${X} = ${N(x)} and ${Y} = ${N(y)}. So ${X} ${want==='x+y'?'+':'−'} ${Y} = <b>${N(v)}</b>.`}}),
/* ===== Inequalities ===== */
T(ALG,2,'ineq',()=>{const w=ri(60,120)*10,b=ri(150,250),k=ri(20,45);const n=Math.floor((w-b)/k);if((w-b)%k===0)return null;
 return{q:`An elevator can carry at most ${com(w)} pounds. A worker weighing ${b} pounds is loading boxes that weigh ${k} pounds each. What is the maximum number of boxes the worker can load if the worker also rides in the elevator?`,n,ex:`${b} + ${k}<i>b</i> ≤ ${w}, so <i>b</i> ≤ ${fr(w-b,k)} ≈ ${(+(w-b)/k).toFixed(2)}. The maximum whole number is <b>${n}</b>.`}}),
T(ALG,3,'ineq',()=>{const h=ri(8,20),s=h+ri(2,12),need=ri(150,400),it=pick(['tutoring','babysitting','lifeguarding']);
 return{q:`Maya earns $${h} per hour ${it} and $${s} per hour giving music lessons. She wants to earn at least $${need} this week. Which inequality represents this situation, where <i>t</i> is the number of hours spent ${it} and <i>m</i> is the number of hours giving music lessons?`,
 c:[`${h}<i>t</i> + ${s}<i>m</i> ≥ ${need}`,`${h}<i>t</i> + ${s}<i>m</i> ≤ ${need}`,`${s}<i>t</i> + ${h}<i>m</i> ≥ ${need}`,`<i>t</i> + <i>m</i> ≥ ${need}`],ex:`Earnings are ${h}<i>t</i> + ${s}<i>m</i>, and "at least" means ≥ ${need}.`}}),
/* ===== Nonlinear functions ===== */
T(ADV,2,'nlf',()=>{const P=ri(5,40)*100,r=pick([3,4,5,6,8,10,12]),it=pick(['population of a town','number of members of a club','value of an investment']);
 return{q:`The ${it} is modeled by <i>f</i>(<i>t</i>) = ${com(P)}(${(1+r/100).toFixed(2)})<sup><i>t</i></sup>, where <i>t</i> is the number of years since 2020. What is the best interpretation of ${(1+r/100).toFixed(2)} in this context?`,
 c:[`The ${it.split(' of ')[0]} increases by ${r}% each year.`,`The ${it.split(' of ')[0]} increases by ${(1+r/100).toFixed(2)} each year.`,`The ${it.split(' of ')[0]} was ${(1+r/100).toFixed(2)} in 2020.`,`The ${it.split(' of ')[0]} increases by ${r} each year.`],
 ex:`A growth factor of ${(1+r/100).toFixed(2)} means each year's value is ${(1+r/100).toFixed(2)} times the previous one, an increase of ${r}%. ${com(P)} is the 2020 value.`}}),
T(ADV,3,'nlf',()=>{const h=nz(-6,6),k=ri(-9,9),a=pick([1,2,-1,-2,3]);
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = ${a===1?'':a===-1?'−':a}(${X}${pm(-h)})<sup>2</sup>${pm(k)}. In the ${X}${Y}-plane, the graph of ${Y} = <i>f</i>(${X}) has its vertex at (<i>h</i>, <i>k</i>). What is the value of <i>h</i> + <i>k</i>?`,n:h+k,ex:`In vertex form <i>a</i>(${X} − <i>h</i>)<sup>2</sup> + <i>k</i>, the vertex is (${N(h)}, ${N(k)}). Watch the sign: (${X}${pm(-h)}) means <i>h</i> = ${N(h)}. Sum: <b>${N(h+k)}</b>.`}}),
T(ADV,2,'nlf',()=>{const r1=nz(-6,6),r2=nz(-6,6);if(r1===r2)return null;const a=pick([1,-1]);const f=x=>a*(x-r1)*(x-r2);const ys=[...Array(13)].map((_,i)=>f(i-6));if(Math.max(...ys.map(Math.abs))>40)return null;
 const g=plot({x0:-8,x1:8,y0:-40,y1:40,xs:1,ys:5,xt:2,yt:10,fns:[f],w:300,h:260});
 return{p:g,q:`The graph of ${Y} = <i>f</i>(${X}) is shown, where <i>f</i> is a quadratic function. Which of the following could define <i>f</i>?`,
 c:[`<i>f</i>(${X}) = ${a<0?'−':''}(${X}${pm(-r1)})(${X}${pm(-r2)})`,`<i>f</i>(${X}) = ${a<0?'−':''}(${X}${pm(r1)})(${X}${pm(r2)})`,`<i>f</i>(${X}) = ${a<0?'':'−'}(${X}${pm(-r1)})(${X}${pm(-r2)})`,`<i>f</i>(${X}) = ${a<0?'':'−'}(${X}${pm(r1)})(${X}${pm(r2)})`],
 ex:`The graph crosses the ${X}-axis at ${N(r1)} and ${N(r2)}, so the factors are (${X}${pm(-r1)}) and (${X}${pm(-r2)}). The parabola opens ${a<0?'down, so the leading coefficient is negative':'up, so the leading coefficient is positive'}.`}}),
T(ADV,3,'nlf',()=>{const a=ri(2,5),b=ri(1,6),c=ri(2,9);
 return{q:`The function <i>g</i> is defined by <i>g</i>(${X}) = ${a}${X}<sup>2</sup> − ${b}. If <i>g</i>(<i>t</i> + ${c}) = <i>ht</i><sup>2</sup> + <i>jt</i> + <i>k</i> for all values of <i>t</i>, where <i>h</i>, <i>j</i>, and <i>k</i> are constants, what is the value of <i>j</i>?`,n:2*a*c,ex:`<i>g</i>(<i>t</i> + ${c}) = ${a}(<i>t</i> + ${c})<sup>2</sup> − ${b} = ${a}<i>t</i><sup>2</sup> + ${2*a*c}<i>t</i> + ${a*c*c-b}. So <i>j</i> = <b>${2*a*c}</b>.`}}),
T(ADV,2,'nlf',()=>{const P=ri(2,9)*1000,half=pick([2,3,4,5,6]),it=pick(['a medication in the bloodstream','a radioactive sample','a chemical in a pond']);
 return{q:`The amount, in milligrams, of ${it} is modeled by <i>A</i>(<i>t</i>) = ${com(P)}(<sup>1</sup>⁄<sub>2</sub>)<sup><i>t</i>/${half}</sup>, where <i>t</i> is the time in hours. How many milligrams remain after ${3*half} hours?`,n:P/8,ex:`${3*half}/${half} = 3, so <i>A</i> = ${com(P)}(1/2)<sup>3</sup> = ${com(P)}/8 = <b>${P/8}</b>.`}}),
/* ===== Nonlinear equations and systems ===== */
T(ADV,2,'nle',()=>{const r=ri(2,9),s=ri(1,9);if(r===s)return null;
 return{q:`What is the positive solution to the equation ${s2(X)}${pmv(s-r,X)} − ${r*s} = 0?`,n:r,ex:`Factor: (${X} − ${r})(${X} + ${s}) = 0, so ${X} = ${r} or ${X} = −${s}. The positive solution is <b>${r}</b>.`}}),
T(ADV,3,'nle',()=>{const a=ri(1,4),b=ri(-8,8),c=ri(1,30);
 return{q:`${Y} = ${a===1?'':a}${s2(X)}${pmv(b,X)}${pm(c)}<br>${Y} = <i>k</i><br>In the given system of equations, <i>k</i> is a constant. The system has exactly one distinct real solution. What is the value of <i>k</i>?`,...G(4*a*c-b*b,4*a),ex:`The line ${Y} = <i>k</i> must touch the parabola only at its vertex. The vertex ${X} = ${fr(-b,2*a)}, and its ${Y}-value is ${c} − ${b*b}/${4*a} = <b>${fr(4*a*c-b*b,4*a)}</b>.`}}),
T(ADV,2,'nle',()=>{const x=ri(2,12),a=ri(2,6),b=a*x*x;const c=ri(1,30);
 return{q:`√(${a}${X}<sup>2</sup> + ${c}) = √(${b+c})<br>What is the positive solution to the given equation?`,n:x,ex:`Square both sides: ${a}${s2(X)} + ${c} = ${b+c}, so ${s2(X)} = ${x*x} and the positive solution is <b>${x}</b>.`}}),
T(ADV,3,'nle',()=>{const r=ri(2,7),k=ri(2,6);const c=r*r*k;
 return{q:`The equation ${k}${s2(X)} = ${c} has solutions <i>a</i> and <i>b</i>. What is the value of |<i>a</i> − <i>b</i>|?`,n:2*r,ex:`${s2(X)} = ${r*r}, so ${X} = ${r} or ${X} = −${r}. The distance between them is <b>${2*r}</b>.`}}),
/* ===== Equivalent expressions ===== */
T(ADV,2,'eqx',()=>{const a=ri(2,6),b=nz(-7,7),c=ri(2,6),d=nz(-7,7);if(a*d-b*c===0||a*d+b*c===0)return null;
 return{q:`Which expression is equivalent to (${a}${X}${pm(b)})(${c}${X}${pm(d)})?`,c:[`${a*c}${s2(X)}${pmv(a*d+b*c,X)}${pm(b*d)}`,`${a*c}${s2(X)}${pm(b*d)}`,`${a*c}${s2(X)}${pmv(a*d-b*c,X)}${pm(b*d)}`,`${a+c}${s2(X)}${pmv(a*d+b*c,X)}${pm(b+d)}`],ex:`FOIL: ${a*c}${s2(X)} + ${a*d}${X} + ${b*c}${X} + ${b*d} = ${a*c}${s2(X)}${pmv(a*d+b*c,X)}${pm(b*d)}.`}}),
T(ADV,3,'eqx',()=>{const a=ri(2,9);
 return{q:`Which expression is equivalent to (${s2(X)} − ${a*a}) ÷ (${X} + ${a}) + (${a}${X} ÷ ${X}), where ${X} &gt; 0?`,c:[`${X}`,`${X} + ${2*a}`,`${X} − ${2*a}`,`${s2(X)}`],ex:`(${s2(X)} − ${a*a})/(${X} + ${a}) = ${X} − ${a}, and ${a}${X}/${X} = ${a}. Sum: ${X} − ${a} + ${a} = <b>${X}</b>.`}}),
T(ADV,2,'eqx',()=>{const p=ri(2,9),q=ri(2,9);if(p===q||p+q===p*q||Math.abs(p-q)===p+q)return null;
 return{q:`Which expression is equivalent to <i>a</i><sup>${p}</sup> · <i>a</i><sup>${q}</sup>, where <i>a</i> &gt; 0?`,c:[`<i>a</i><sup>${p+q}</sup>`,`<i>a</i><sup>${p*q}</sup>`,`${2}<i>a</i><sup>${p+q}</sup>`,`<i>a</i><sup>${Math.abs(p-q)}</sup>`],ex:`Multiplying powers with the same base adds exponents: <i>a</i><sup>${p}+${q}</sup> = <i>a</i><sup>${p+q}</sup>.`}}),
/* ===== Ratios, rates, units ===== */
T(PS,1,'rat',()=>{const s=ri(45,75),h=ri(2,6);
 return{q:`A train travels at a constant speed of ${s} miles per hour. How many miles does the train travel in ${h} hours and 30 minutes?`,n:s*h+s/2,ex:`${h} hours 30 minutes = ${h}.5 hours. Distance = ${s} × ${h}.5 = <b>${s*h+s/2}</b>.`}}),
T(PS,2,'rat',()=>{const r=pick([12,15,18,20,24,25,30]),u=pick([['liters','minute','hours',60],['pages','minute','hours',60]]),t=ri(2,5);
 return{q:`A machine fills bottles at a rate of ${r} bottles per minute. At this rate, how many bottles does the machine fill in ${t} hours?`,n:r*60*t,ex:`${t} hours = ${60*t} minutes. ${r} × ${60*t} = <b>${com(r*60*t)}</b>.`}}),
T(PS,3,'rat',()=>{const d=ri(3,9),c=pick([2.5,3,3.5,4]),p=ri(6,12)/2;
 return{q:`A recipe uses ${d} cups of flour to make ${d*4} muffins. A baker wants to make ${d*4*3} muffins and buys flour in bags that each hold ${c*4} cups. What is the minimum number of bags of flour the baker must buy?`,n:Math.ceil(d*3/(c*4)),ex:`${d*4*3} muffins is 3 times the recipe, so ${d*3} cups are needed. ${d*3}/${c*4} ≈ ${(d*3/(c*4)).toFixed(2)} bags, so round up to <b>${Math.ceil(d*3/(c*4))}</b>.`}}),
/* ===== Percentages ===== */
T(PS,2,'pct',()=>{const p=pick([120,150,180,200,240,250,300,360,400,450]),d=pick([10,15,20,25,30,40]),t=pick([5,6,8]);const sale=p*(1-d/100),fin=+(sale*(1+t/100)).toFixed(2);
 return{q:`A jacket originally priced at $${p} is on sale for ${d}% off. A sales tax of ${t}% is applied to the sale price. What is the total cost, in dollars, of the jacket?`,n:fin,ex:`Sale price: ${p}(1 − ${d/100}) = ${sale}. With tax: ${sale}(1.0${t}) = <b>${fin}</b>.`}}),
T(PS,3,'pct',()=>{const a=pick([10,20,25,50]),b=pick([10,20,25,40,50]);const net=(1+a/100)*(1-b/100);const pc=+((net-1)*100).toFixed(2);
 return{q:`The price of a stock increased by ${a}% on Monday and then decreased by ${b}% on Tuesday. The price at the end of Tuesday was <i>p</i>% ${net>=1?'greater':'less'} than the price at the start of Monday. What is the value of <i>p</i>?`,n:Math.abs(pc),ex:`Multiply the factors: ${(1+a/100)} × ${(1-b/100)} = ${+net.toFixed(4)}. That's a ${Math.abs(pc)}% ${net>=1?'increase':'decrease'}, so <i>p</i> = <b>${Math.abs(pc)}</b>. Percent changes don't simply add.`}}),
T(PS,2,'pct',()=>{const n=ri(4,12)*25,p=pick([12,16,24,28,36,44]),k=n*p/100;
 return{q:`Of the ${n} students surveyed at a school, ${k} said they walk to school. What percent of the students surveyed walk to school?`,n:p,ex:`${k}/${n} = ${p/100} = <b>${p}%</b>.`}}),
/* ===== One-variable data ===== */
T(PS,2,'d1',()=>{const v=[...Array(ri(6,8))].map(()=>ri(10,30)).sort((a,b)=>a-b);const big=ri(70,120);const m1=v.reduce((a,b)=>a+b,0)/v.length,v2=[...v,big];const m2=v2.reduce((a,b)=>a+b,0)/v2.length;
 const med=a=>{const s=[...a].sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2};
 return{q:`A data set consists of the values ${v.join(', ')}. The value ${big} is added to the data set. Which statement best describes how the mean and median change?`,
 c:['The mean increases more than the median does.','The median increases more than the mean does.','The mean and median increase by the same amount.','The mean decreases and the median increases.'],
 ex:`The mean goes from ${+m1.toFixed(2)} to ${+m2.toFixed(2)}; the median goes from ${med(v)} to ${med(v2)}. A large outlier pulls the mean much more than the median.`}}),
T(PS,2,'d1',()=>{const vals=[ri(1,3),ri(4,5),ri(6,7),ri(8,9),ri(10,12)],fq=vals.map(()=>ri(2,8));const tot=fq.reduce((a,b)=>a+b,0);let c=0,mid=null;const arr=[];vals.forEach((v,i)=>{for(let j=0;j<fq[i];j++)arr.push(v)});const md=arr.length%2?arr[(arr.length-1)/2]:(arr[arr.length/2-1]+arr[arr.length/2])/2;
 return{p:tb(['Number of books read','Frequency'],vals.map((v,i)=>[v,fq[i]])),q:`The frequency table summarizes the number of books read over the summer by ${tot} students. What is the median number of books read?`,n:md,ex:`List all ${tot} values in order. The median is the ${tot%2?`${(tot+1)/2}th value`:`average of the ${tot/2}th and ${tot/2+1}th values`}: <b>${md}</b>.`}}),
T(PS,3,'d1',()=>{const a=ri(70,85),d=ri(3,8);const A=[a-2*d,a-d,a,a+d,a+2*d],B=[a-d,a,a,a,a+d];
 return{q:`Data set A consists of the values ${A.join(', ')}. Data set B consists of the values ${B.join(', ')}. Which statement correctly compares the standard deviations of the two data sets?`,
 c:['The standard deviation of A is greater than that of B.','The standard deviation of B is greater than that of A.','The standard deviations are equal.','There is not enough information to compare them.'],
 ex:`Both sets have mean ${a}, but A's values are spread farther from the mean (up to ${2*d} away), while most of B's equal the mean. More spread means a larger standard deviation.`}}),
/* ===== Two-variable data ===== */
T(PS,2,'d2',()=>{const m=pick([1.5,2,2.5,3]),b=ri(5,20);const it=pick([['hours studied','test score'],['temperature (°F)','drinks sold'],['years of experience','hourly wage (dollars)']]);
 return{q:`A line of best fit for data on ${it[0]}, ${X}, and ${it[1]}, ${Y}, is ${Y} = ${m}${X} + ${b}. Which statement is the best interpretation of ${m} in this context?`,
 c:[`For each additional unit of ${it[0]}, the predicted ${it[1]} increases by ${m}.`,`The predicted ${it[1]} is ${m} when ${it[0]} is 0.`,`For each additional unit of ${it[1]}, the predicted ${it[0]} increases by ${m}.`,`The predicted ${it[1]} is always ${m} times the ${it[0]}.`],
 ex:`${m} is the slope: the predicted change in ${Y} for each 1-unit increase in ${X}. ${b} is the predicted value when ${X} = 0.`}}),
T(PS,3,'d2',()=>{const a=ri(2,6)*100,r=pick([0.8,0.85,0.9,1.1,1.2,1.25]);const pts=[0,1,2,3,4,5].map(x=>[x,+(a*Math.pow(r,x)).toFixed(0)]);
 return{p:tb([X,Y],pts.map(p=>[p[0],p[1]])),q:`Which type of model best fits the data in the table?`,c:[r>1?'Increasing exponential':'Decreasing exponential',r>1?'Increasing linear':'Decreasing linear',r>1?'Decreasing exponential':'Increasing exponential',r>1?'Decreasing linear':'Increasing linear'],
 ex:`Each ${Y}-value is about ${r} times the previous one (a constant ratio, not a constant difference), so the model is exponential, ${r>1?'increasing':'decreasing'}.`}}),
/* ===== Probability ===== */
T(PS,2,'prob',()=>{const a=ri(10,40),b=ri(10,40),c=ri(10,40),d=ri(10,40);const R=[['Yes',a,b],['No',c,d]];
 return{p:tb(['','Grade 10','Grade 11'],R.map(r=>[r[0],r[1],r[2]])),q:`The table shows the results of a survey asking students whether they plan to attend a school event. If a student is selected at random from those in grade 11, what is the probability that the student plans to attend?`,...G(b,b+d),ex:`Only grade 11 students count: ${b} said yes out of ${b+d}. Probability = <b>${fr(b,b+d)}</b>.`}}),
T(PS,3,'prob',()=>{const r=ri(3,9),bl=ri(3,9),g=ri(2,8),t=r+bl+g;
 return{q:`A bag contains ${r} red, ${bl} blue, and ${g} green marbles. One marble is selected at random. What is the probability that the marble is <b>not</b> blue?`,...G(r+g,t),ex:`Not blue = red or green: ${r} + ${g} = ${r+g} out of ${t}. Probability = <b>${fr(r+g,t)}</b>.`}}),
/* ===== Inference ===== */
T(PS,2,'inf',()=>{const n=ri(4,12)*100,p=ri(30,70),e=ri(2,5),pop=pick(['residents of a city','students at a university','voters in a county']);
 return{q:`A survey of ${n} randomly selected ${pop} found that ${p}% support a proposal, with a margin of error of ${e} percentage points. Which conclusion is best supported?`,
 c:[`It is plausible that between ${p-e}% and ${p+e}% of all ${pop} support the proposal.`,`Exactly ${p}% of all ${pop} support the proposal.`,`Between ${p-e}% and ${p+e}% of all people in the country support the proposal.`,`${e}% of the ${pop} surveyed were undecided about the proposal.`],
 ex:`The margin of error gives a plausible range for the population the sample came from: ${p} ± ${e}. It doesn't give an exact value or apply beyond that population.`}}),
T(PS,3,'inf',()=>{const N1=ri(3,8)*1000,n=ri(2,5)*100,k=ri(10,60);
 return{q:`A biologist captured ${n} fish at random from a lake and found that ${k} of them had a certain parasite. If the lake contains ${com(N1)} fish, which is the best estimate of the number of fish in the lake with the parasite?`,n:N1*k/n,ex:`Sample proportion: ${k}/${n}. Estimate: ${com(N1)} × ${k}/${n} = <b>${com(N1*k/n)}</b>.`}}),
/* ===== Evaluating claims ===== */
T(PS,3,'eval',()=>{const it=pick([['a new study method','test scores'],['a sleep app','reported sleep quality'],['a daily walking program','blood pressure']]);
 return{q:`Researchers selected 400 volunteers and randomly assigned half to use ${it[0]} and half not to. The group using ${it[0]} showed a significant improvement in ${it[1]}. Which conclusion is best supported?`,
 c:[`${it[0][0].toUpperCase()+it[0].slice(1)} likely caused the improvement for people similar to the volunteers.`,`${it[0][0].toUpperCase()+it[0].slice(1)} will cause the same improvement for everyone in the country.`,`There is only an association, because the participants were volunteers.`,`No conclusion is possible, because only 400 people participated.`],
 ex:`Random assignment supports a cause-and-effect conclusion. Because the participants were volunteers, not a random sample, the result applies only to people like them.`}}),
T(PS,2,'eval',()=>{
 return{q:`A researcher surveyed people at a gym and found that those who drank more water also reported exercising more hours per week. Which conclusion is best supported?`,
 c:['Among the people surveyed, water intake and exercise were positively associated.','Drinking more water causes people to exercise more.','Exercising more causes people to drink more water.','The same association will hold for all adults in the country.'],
 ex:`This is an observational study with a non-random sample: it shows an association among the people surveyed, not cause and effect, and it can't be generalized to all adults.`}}),
/* ===== Area and volume ===== */
T(GEO,2,'av',()=>{const r=ri(2,9),h=ri(3,12);
 return{q:`A right circular cylinder has a radius of ${r} centimeters and a height of ${h} centimeters. The volume of the cylinder is <i>k</i>π cubic centimeters. What is the value of <i>k</i>?`,n:r*r*h,ex:`V = π<i>r</i><sup>2</sup><i>h</i> = π(${r*r})(${h}) = ${r*r*h}π, so <i>k</i> = <b>${r*r*h}</b>.`}}),
T(GEO,3,'av',()=>{const k=pick([2,3,4,5]),A=ri(5,30);
 return{q:`Two similar rectangular prisms have corresponding edge lengths in a ratio of 1 to ${k}. The volume of the smaller prism is ${A} cubic inches. What is the volume, in cubic inches, of the larger prism?`,n:A*k*k*k,ex:`Volume scales by the cube of the length ratio: ${A} × ${k}<sup>3</sup> = ${A} × ${k*k*k} = <b>${A*k*k*k}</b>.`}}),
T(GEO,2,'av',()=>{const s=ri(4,15),w=ri(2,s-1);
 return{q:`A square has a side length of ${s} meters. A rectangle has the same perimeter as the square and a width of ${w} meters. What is the area, in square meters, of the rectangle?`,n:w*(2*s-w),ex:`Perimeter = 4(${s}) = ${4*s}. Rectangle length = (${4*s} − 2·${w})/2 = ${2*s-w}. Area = ${w} × ${2*s-w} = <b>${w*(2*s-w)}</b>.`}}),
/* ===== Lines, angles, triangles ===== */
T(GEO,2,'lat',()=>{const a=ri(25,80),b=ri(25,80);if(a+b>=170)return null;
 return{q:`In triangle <i>ABC</i>, the measure of angle <i>A</i> is ${a}${deg} and the measure of angle <i>B</i> is ${b}${deg}. Side <span style="text-decoration:overline"><i>BC</i></span> is extended past <i>C</i> to point <i>D</i>. What is the measure, in degrees, of angle <i>ACD</i>?`,n:a+b,ex:`An exterior angle equals the sum of the two remote interior angles: ${a} + ${b} = <b>${a+b}</b>.`}}),
T(GEO,3,'lat',()=>{const k=pick([2,3,4]),a=ri(3,9),b=ri(3,9);
 return{q:`Triangle <i>PQR</i> is similar to triangle <i>STU</i>, where <i>P</i>, <i>Q</i>, and <i>R</i> correspond to <i>S</i>, <i>T</i>, and <i>U</i>. The length of <span style="text-decoration:overline"><i>PQ</i></span> is ${a}, the length of <span style="text-decoration:overline"><i>QR</i></span> is ${b}, and the length of <span style="text-decoration:overline"><i>ST</i></span> is ${a*k}. What is the length of <span style="text-decoration:overline"><i>TU</i></span>?`,n:b*k,ex:`Scale factor = ${a*k}/${a} = ${k}. TU corresponds to QR: ${b} × ${k} = <b>${b*k}</b>.`}}),
T(GEO,2,'lat',()=>{const a=ri(35,140),x=ri(3,9);if(a===90)return null;const b=180-a;
 return{q:`Two parallel lines are cut by a transversal. Two same-side interior angles formed measure ${a}${deg} and (${x}<i>w</i>${pm(b%x===0?0:b-x*Math.floor(b/x))})${deg}. What is the value of <i>w</i>?`,n:Math.floor(b/x),ex:`Same-side interior angles are supplementary: ${a} + ${x}<i>w</i>${pm(b%x===0?0:b-x*Math.floor(b/x))} = 180, so ${x}<i>w</i> = ${x*Math.floor(b/x)} and <i>w</i> = <b>${Math.floor(b/x)}</b>.`}}),
/* ===== Right triangles and trig ===== */
T(GEO,2,'trig',()=>{const tr=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]),k=ri(1,3);const [a,b,c]=tr.map(v=>v*k);
 return{q:`In right triangle <i>ABC</i>, angle <i>C</i> is a right angle, <i>BC</i> = ${a}, and <i>AC</i> = ${b}. What is the value of sin <i>A</i>?`,...G(a,c),ex:`Hypotenuse <i>AB</i> = √(${a}<sup>2</sup> + ${b}<sup>2</sup>) = ${c}. sin <i>A</i> = opposite/hypotenuse = ${a}/${c} = <b>${fr(a,c)}</b>.`}}),
T(GEO,3,'trig',()=>{const s=ri(2,12);
 return{q:`In a 30${deg}-60${deg}-90${deg} triangle, the side opposite the 30${deg} angle has length ${s}. What is the length of the hypotenuse?`,n:2*s,ex:`In a 30-60-90 triangle, the hypotenuse is twice the side opposite 30${deg}: 2 × ${s} = <b>${2*s}</b>.`}}),
T(GEO,3,'trig',()=>{const a=ri(10,80);
 return{q:`In right triangle <i>XYZ</i>, angle <i>Z</i> is a right angle, and sin <i>X</i> = <i>k</i>. Which expression is equal to cos <i>Y</i>?`,c:['<i>k</i>','1 − <i>k</i>','<sup>1</sup>⁄<sub><i>k</i></sub>','√(1 − <i>k</i><sup>2</sup>)'],ex:`<i>X</i> and <i>Y</i> are complementary, so cos <i>Y</i> = sin <i>X</i> = <i>k</i>.`}}),
/* ===== Circles ===== */
T(GEO,2,'cir',()=>{const h=nz(-8,8),k=nz(-8,8),r=ri(2,9);const D=-2*h,E=-2*k,F=h*h+k*k-r*r;
 return{q:`The equation ${s2(X)}${pmv(D,X)} + ${s2(Y)}${pmv(E,Y)} = ${N(-F)} defines a circle in the ${X}${Y}-plane. What is the radius of the circle?`,n:r,ex:`Complete the squares: (${X}${pm(-h)})<sup>2</sup> + (${Y}${pm(-k)})<sup>2</sup> = ${N(-F)} + ${h*h} + ${k*k} = ${r*r}. Radius = <b>${r}</b>.`}}),
T(GEO,3,'cir',()=>{const r=ri(3,12),a=pick([30,40,45,60,72,90,120,135,150]);const L=r*a/180;
 return{q:`A circle has a radius of ${r} inches. An arc of the circle is intercepted by a central angle of ${a}${deg}. The length of the arc is <i>k</i>π inches. What is the value of <i>k</i>?`,...G(r*a,180),ex:`Arc length = (${a}/360) × 2π(${r}) = ${fr(r*a,180)}π, so <i>k</i> = <b>${fr(r*a,180)}</b>.`}}),
T(GEO,2,'cir',()=>{const d=pick([30,45,60,90,120,135,150,180,210,240,270,300,315]);
 return{q:`What is the measure, in radians, of an angle that measures ${d}${deg}?`,c:[`<sup>${fr(d,180).split('/')[0]==='1'?'':fr(d,180).split('/')[0]}π</sup>⁄<sub>${fr(d,180).split('/')[1]||1}</sub>`.replace('⁄<sub>1</sub>',''),`<sup>${fr(180,d).split('/')[0]}π</sup>⁄<sub>${fr(180,d).split('/')[1]||1}</sub>`.replace('⁄<sub>1</sub>',''),`${d}π`,`<sup>π</sup>⁄<sub>${d}</sub>`],ex:`Multiply by π/180: ${d} × π/180 = ${fr(d,180)}π.`}})
];
})();
