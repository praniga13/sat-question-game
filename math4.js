/* Math bank, part 4: "Practice 7 Twins".
   One template per question in a full digital-SAT practice test (2 modules × 22 questions), in test order.
   Each twin tests the same skill with the same setup and traps, but with new numbers every time, so the answer changes.
   Wording and numbers are original. Graphs are drawn as inline SVG. */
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

window.MT4=[
/* ================= MODULE 1 ================= */
/* M1-1 write a linear equation from a purchase */
T(ALG,1,'le1',()=>{const it=pick([['a loaf of bread','apples'],['a bag of rice','grapes'],['a jar of honey','cherries'],['a carton of eggs','tomatoes']]);
 const a=ri(2,6),r=pick([1.4,1.6,1.8,2.1,2.4,2.6,3.2]),p=ri(2,5),tot=+(a+r*p).toFixed(2),R=r.toFixed(2),Tt=tot.toFixed(2);
 return{q:`Priya bought ${it[0]} and some ${it[1]}. She paid $${a} for ${it[0]} and $${R} per pound for the ${it[1]}. If she paid a total of $${Tt}, which equation can be used to find <i>p</i>, the number of pounds of ${it[1]} she bought? (Assume there is no sales tax.)`,
 c:[`${R}<i>p</i> + ${a} = ${Tt}`,`${R}<i>p</i> − ${a} = ${Tt}`,`${R} + ${a}<i>p</i> = ${Tt}`,`${R} − ${a}<i>p</i> = ${Tt}`],
 ex:`The ${it[1]} cost ${R} for each of <i>p</i> pounds, which is ${R}<i>p</i>. Add the fixed $${a}: ${R}<i>p</i> + ${a} = ${Tt}. (Here <i>p</i> = ${p}.)`}}),
/* M1-2 evaluate a linear function */
T(ALG,1,'lf',()=>{const m=ri(12,40),b=ri(5,45),x=ri(2,5),v=m*x+b;const c=[v,m+b,m*x,b*x+m];if(!dist(c))return null;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = ${m}${X} + ${b}. What is the value of <i>f</i>(${X}) when ${X} = ${x}?`,c:c.map(String),
 ex:`Substitute ${x} for ${X}: ${m}(${x}) + ${b} = ${m*x} + ${b} = <b>${v}</b>.`}}),
/* M1-3 interpret the y-intercept of a decay graph */
T(ADV,1,'nlf',()=>{const V=pick([175,200,225,250,275]),k=pick([.05,.06,.07]),it=pick(['tablet','laptop','camera','phone']);
 const g=plot({x0:0,x1:24,y0:0,y1:350,xs:2,ys:25,xt:4,yt:50,fn:x=>V*Math.exp(-k*x),fx0:0,fx1:24,xn:'Number of months after purchase',yn:'Value (dollars)',w:320,h:250,al:'decreasing curve'});
 const pc=(V/100).toFixed(2);
 return{p:g,q:`The graph gives the estimated value, in dollars, of a ${it} as a function of the number of months since it was purchased. What is the best interpretation of the ${Y}-intercept of the graph in this context?`,
 c:[`The estimated value of the ${it} was $${V} when it was purchased.`,`The estimated value of the ${it} 24 months after it was purchased was $${V}.`,`The estimated value of the ${it} decreased by $${V} in the 24 months after it was purchased.`,`The estimated value of the ${it} decreased by about ${pc}% each year after it was purchased.`],
 ex:`The ${Y}-intercept is where ${X} = 0, which is 0 months after purchase. The graph meets the ${Y}-axis at ${V}, so the ${it} was worth about $${V} when it was purchased.`}}),
/* M1-4 absolute value equation */
T(ALG,1,'le1',()=>{const a=ri(30,90),s=ri(3,12),b=a+s;const c=[String(s),FR(b,a),String(a+b),String(2*b)];if(!dist(c))return null;
 return{q:`|<i>p</i>| + ${a} = ${b}<br>Which value is a solution to the given equation?`,c,
 ex:`Subtract ${a}: |<i>p</i>| = ${s}, so <i>p</i> = ${s} or <i>p</i> = −${s}. Only <b>${s}</b> is a choice.`}}),
/* M1-5 congruent triangles: corresponding angles */
T(GEO,1,'lat',()=>{const a=ri(25,80),b=ri(15,70);if(a===b||a+b>150)return null;const ask=pick(['J','K','L']),v=ask==='J'?a:ask==='K'?b:180-a-b;
 const c=[v,ask==='J'?b:a,180-v,ask==='L'?a+b:180-a-b];if(!dist(c))return null;
 return{q:`Triangles <i>EFG</i> and <i>JKL</i> are congruent, where <i>E</i>, <i>F</i>, and <i>G</i> correspond to <i>J</i>, <i>K</i>, and <i>L</i>, respectively. The measure of angle <i>E</i> is ${a}${deg} and the measure of angle <i>F</i> is ${b}${deg}. What is the measure of angle <i>${ask}</i>?`,c:c.map(x=>x+deg),
 ex:`Angle <i>${ask}</i> corresponds to angle <i>${ask==='J'?'E':ask==='K'?'F':'G'}</i>.${ask==='L'?` Angle <i>G</i> = 180${deg} − ${a}${deg} − ${b}${deg} = ${v}${deg}.`:''} Corresponding angles of congruent triangles are equal, so angle <i>${ask}</i> = <b>${v}${deg}</b>.`}}),
/* M1-6 vertical shift of a graph in context */
T(ADV,2,'nlf',()=>{const h=ri(5,8),d=ri(2,4),up=Math.random()<.4,v=ri(6,10),f=s=>x=>s+v*x-16*x*x,land=s=>(v+Math.sqrt(v*v+64*s))/32;
 const gr=s=>plot({x0:0,x1:2,y0:0,y1:16,xs:1,ys:1,yt:2,fn:f(s),fx0:0,fx1:land(s),w:210,h:200,al:'arc starting at '+s+' feet'});
 const s0=up?h+d:h-d,others=[up?h-d:h+d,h+d+4,Math.max(1,h-d-2)].filter(x=>x!==s0&&x>0&&x<15);const opts=[s0,...[...new Set(others)]].slice(0,4);if(opts.length<4)return null;
 return{p:`During the first part of an experiment, a ball was launched from a ${h}-foot-tall platform. The graph shows the height ${Y}, in feet, of the ball ${X} seconds after it was launched.<br>${gr(h)}`,
 q:`During the second part, the ball was launched the same way, but from a platform that is ${d} feet ${up?'taller':'shorter'} than the first platform. Which graph could represent the height ${Y}, in feet, of the ball ${X} seconds after it was launched during the second part?`,
 c:opts.map(gr),
 ex:`Launching "the same way" keeps the shape of the path. Only the starting height changes, so the whole graph shifts ${up?'up':'down'} ${d} feet. The new graph starts at ${Y} = ${h} ${up?'+':'−'} ${d} = <b>${s0}</b> and keeps the same arch.`}}),
/* M1-7 ratio */
T(PS,1,'rat',()=>{const a=ri(5,13),b=ri(3,11);if(gcd(a,b)>1||a===b)return null;const m=ri(8,25),x=a*m;
 return{q:`The ratio ${X} to ${Y} is equivalent to the ratio ${a} to ${b}. If the value of ${X} is ${x}, what is the value of ${Y}?`,n:b*m,
 ex:`${X}/${Y} = ${a}/${b}, so ${Y} = ${x} · ${b}/${a} = ${m} · ${b} = <b>${b*m}</b>.`}}),
/* M1-8 interpret coefficients */
T(ALG,1,'le2',()=>{const p=ri(5,15)*5,q=p+ri(1,4)*5,S=ri(3,9),C=ri(3,9),tot=p*S+q*C;const sh=pick([['star','moon'],['red','blue'],['bronze','silver']]);
 const c=[q-p,q,p,tot-p-q];if(!dist(c))return null;
 return{q:`At a carnival, players win tickets worth different numbers of points depending on color. One player won <i>A</i> ${sh[0]} tickets and <i>B</i> ${sh[1]} tickets worth a total of ${com(tot)} points. The equation ${p}<i>A</i> + ${q}<i>B</i> = ${com(tot)} represents this situation. How many more points is a ${sh[1]} ticket worth than a ${sh[0]} ticket?`,c:c.map(String),
 ex:`The coefficient of each variable is the value of one ticket: a ${sh[0]} ticket is worth ${p} and a ${sh[1]} ticket is worth ${q}. The difference is ${q} − ${p} = <b>${q-p}</b>.`}}),
/* M1-9 rational equation with a canceling factor */
T(ADV,2,'nle',()=>{const a=ri(3,12),b=ri(2,12);if(a===b)return null;const c=[a+b,b,a,a*b];if(!dist(c))return null;
 return{q:`<sup>(${X} + ${a})(${X} − ${a})</sup>⁄<sub>${X} + ${a}</sub> = ${b}<br>What is the solution to the given equation?`,c:c.map(String),
 ex:`For ${X} ≠ −${a}, the factor (${X} + ${a}) cancels, leaving ${X} − ${a} = ${b}, so ${X} = <b>${a+b}</b>. Check that it does not make the denominator 0: ${a+b} + ${a} ≠ 0.`}}),
/* M1-10 isolate an expression */
T(ALG,1,'le2',()=>{const m=ri(5,15);
 return{q:`The equation ${m}<i>t</i> + <i>b</i> = <i>c</i> relates the variables <i>t</i>, <i>b</i>, and <i>c</i>. Which of the following correctly expresses the value of <i>c</i> − <i>b</i> in terms of <i>t</i>?`,
 c:[`${m}<i>t</i>`,`<sup><i>t</i></sup>⁄<sub>${m}</sub>`,`<i>t</i>`,`<i>t</i> + <sup>1</sup>⁄<sub>${m}</sub>`],
 ex:`Subtract <i>b</i> from both sides: ${m}<i>t</i> = <i>c</i> − <i>b</i>. So <i>c</i> − <i>b</i> = <b>${m}<i>t</i></b>. No solving for <i>t</i> is needed.`}}),
/* M1-11 x-intercepts of a factored polynomial */
T(ADV,2,'nlf',()=>{const k=ri(2,6),a=ri(8,20),b=ri(2,9),c=ri(2,9);if(b===c)return null;const ans=pick([['a',a],['b',-b],['c',-c]]);
 const opts=[ans[1],-a,k,b===-ans[1]?c:b];if(!dist(opts))return null;
 return{q:`What is an ${X}-coordinate of an ${X}-intercept of the graph of ${Y} = ${k}(${X} − ${a})(${X} + ${b})(${X} + ${c}) in the ${X}${Y}-plane?`,c:opts.map(N),
 ex:`${Y} = 0 when a factor is 0: ${X} = ${a}, ${X} = −${b}, or ${X} = −${c}. The constant ${k} never makes ${Y} = 0. Of the choices, <b>${N(ans[1])}</b> works. Watch the signs: (${X} + ${b}) = 0 gives −${b}, not ${b}.`}}),
/* M1-12 evaluate where the squared term vanishes */
T(ADV,2,'nlf',()=>{const a=ri(2,9),q=pick([3,4,5,7]),p=ri(1,q-1),r=ri(5,19);if(gcd(p,q)>1||gcd(r,q)>1)return null;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = ${a}(<sup>${p}</sup>⁄<sub>${q}</sub> − ${X})<sup>2</sup> + <sup>${r}</sup>⁄<sub>${q}</sub>. What is the value of <i>f</i>(<sup>${p}</sup>⁄<sub>${q}</sub>)?`,...G(r,q),
 ex:`When ${X} = ${p}/${q}, the squared term is (0)<sup>2</sup> = 0, so <i>f</i>(${p}/${q}) = ${a}(0) + ${r}/${q} = <b>${r}/${q}</b>. Don't expand.`}}),
/* M1-13 circle equation: center and radius */
T(GEO,1,'cir',()=>{const h=ri(3,19),r=ri(3,12),R2=r*r;
 return{q:`A circle in the ${X}${Y}-plane has the equation (${X} − ${h})<sup>2</sup> + (${Y} − <i>k</i>)<sup>2</sup> = ${R2}. Which of the following gives the center of the circle and its radius?`,
 c:[`The center is at (${h}, <i>k</i>) and the radius is ${r}.`,`The center is at (<i>k</i>, ${h}) and the radius is ${r}.`,`The center is at (<i>k</i>, ${h}) and the radius is ${R2}.`,`The center is at (${h}, <i>k</i>) and the radius is ${R2}.`],
 ex:`(${X} − <i>h</i>)<sup>2</sup> + (${Y} − <i>k</i>)<sup>2</sup> = <i>r</i><sup>2</sup> has center (<i>h</i>, <i>k</i>) and radius <i>r</i>. Here the center is (${h}, <i>k</i>) and <i>r</i> = √${R2} = <b>${r}</b>.`}}),
/* M1-14 area of a circle with a decimal radius */
T(GEO,1,'cir',()=>{const r=ri(11,39)/10;if(Number.isInteger(r))return null;const b=+(r*r).toFixed(2);
 return{q:`A circle has a radius of ${r} inches. The area of the circle is <i>b</i>π square inches, where <i>b</i> is a constant. What is the value of <i>b</i>?`,n:b,
 ex:`A = π<i>r</i><sup>2</sup> = π(${r})<sup>2</sup> = ${b}π, so <i>b</i> = <b>${b}</b>.`}}),
/* M1-15 average rate of change from a scatterplot */
T(PS,2,'d2',()=>{let ys=[],y=ri(2,5);for(let i=1;i<=7;i++){y+=ri(0,5)-(i===4?3:0);ys.push(Math.max(1,y))}if(Math.max(...ys)>29)return null;const a=ri(2,5),b=a+2,ch=ys[b-1]-ys[a-1];if(ch<=0||ch%2)return null;
 const g=plot({x0:0,x1:8,y0:0,y1:30,xs:1,ys:2,yt:4,pts:ys.map((v,i)=>[i+1,v]),xn:'Time (minutes)',yn:'Temperature (°C)',w:300,h:250,al:'scatterplot'});
 return{p:`During a study, the temperature, in degrees Celsius (°C), of the air in a chamber was recorded to the nearest integer at certain times. The scatterplot shows the recorded temperature ${Y} ${X} minutes after the start of the study.<br>${g}`,
 q:`What was the average rate of change, in °C per minute, of the recorded temperature from ${X} = ${a} to ${X} = ${b}?`,n:ch/2,
 ex:`Read the points: at ${X} = ${a}, ${Y} = ${ys[a-1]}; at ${X} = ${b}, ${Y} = ${ys[b-1]}. Rate = (${ys[b-1]} − ${ys[a-1]}) / (${b} − ${a}) = ${ch}/2 = <b>${ch/2}</b>.`}}),
/* M1-16 system by elimination, then scale */
T(ALG,2,'sys',()=>{const a=ri(2,5),b=ri(2,6),d=ri(3,9),s=b+d,x0=nz(-4,4),c=ri(5,25),e=c+s*x0;const m=s*pick([2,3]),v=m*x0;
 const ch=[v,-v,v/(m/s),-v/(m/s)];if(!dist(ch))return null;
 return{q:`${a}${Y} = ${b}${X} + ${c}<br>−${a}${Y} = ${d}${X} − ${e}<br>The solution to the given system of equations is (${X}, ${Y}). What is the value of ${m}${X}?`,c:ch.map(N),
 ex:`Add the equations: 0 = ${s}${X} + ${c} − ${e}, so ${s}${X} = ${e-c}. Multiply by ${m/s}: ${m}${X} = <b>${N(v)}</b>.`}}),
/* M1-17 doubling time from an exponential */
T(ADV,2,'nlf',()=>{const P=ri(2,9)*10000,Tm=ri(20,95)*10;const c=[Tm,2,2*Tm,P];
 return{q:`The function <i>f</i>(<i>t</i>) = ${com(P)}(2)<sup><i>t</i>/${Tm}</sup> gives the number of bacteria in a population <i>t</i> minutes after an initial observation. How much time, in minutes, does it take for the number of bacteria to double?`,c:c.map(com),
 ex:`The population doubles each time the exponent <i>t</i>/${Tm} increases by 1, which happens every <b>${Tm}</b> minutes.`}}),
/* M1-18 treat a repeated expression as one unknown */
T(ALG,2,'le1',()=>{const u=nz(-12,14),bb=ri(3,9),dd=bb+ri(1,4),a=ri(2,20),c=a+(dd-bb)*u;const k=ri(2,5),j=ri(2,7);
 return{q:`If ${a} − ${bb}(${j} − ${k}${X}) = ${c} − ${dd}(${j} − ${k}${X}), what is the value of ${j} − ${k}${X}?`,n:u,
 ex:`Let <i>u</i> = ${j} − ${k}${X}. Then ${a} − ${bb}<i>u</i> = ${c} − ${dd}<i>u</i>, so ${dd-bb}<i>u</i> = ${c-a} and <i>u</i> = <b>${N(u)}</b>. No need to find ${X}.`}}),
/* M1-19 reverse a percent increase */
T(PS,2,'pct',()=>{const p=pick([12.5,20,25,37.5,40,60]),base=pick([8,16,24,40,48,56,64,72,80,88]),fin=base*(1+p/100);if(!Number.isInteger(fin))return null;const an=pick(['dragonflies','frogs','herons','turtles']);
 const c=[base,Math.round(fin*(1-p/100)),Math.round(p),fin-base];if(!dist(c))return null;
 return{q:`A scientist counted the number of ${an} in a certain habitat each day for 46 days. On February 15, there were ${fin} ${an} in the habitat. The percent increase in the number from January 1 to February 15 was ${p.toFixed(2)}%. How many ${an} were in the habitat on January 1?`,c:c.map(String),
 ex:`February 15 = January 1 × ${(1+p/100)}. So January 1 = ${fin} ÷ ${1+p/100} = <b>${base}</b>. Taking ${p}% off ${fin} is a trap: the percent is of the starting amount, not the ending one.`}}),
/* M1-20 quadratic formula: identify the radicand */
T(ADV,3,'nle',()=>{const a=ri(2,5),b=ri(2,6)*2,c=ri(1,11),k=b*b+4*a*c;if(Number.isInteger(Math.sqrt(k)))return null;
 return{q:`${a}${s2(X)} − ${b}${X} − ${c} = 0<br>One solution to the given equation can be written as <sup>${b} − √<i>k</i></sup>⁄<sub>${2*a}</sub>, where <i>k</i> is a constant. What is the value of <i>k</i>?`,n:k,
 ex:`By the quadratic formula, ${X} = [${b} ± √((−${b})<sup>2</sup> − 4(${a})(−${c}))]/(2·${a}). So <i>k</i> = ${b*b} + ${4*a*c} = <b>${k}</b>.`}}),
/* M1-21 interpret an x-intercept */
T(ALG,2,'lf',()=>{const m=ri(3,9),c=ri(7,29);if(c%m===0)return null;
 return{q:`The function <i>f</i>(${X}) is defined as ${c} more than ${m} times a number ${X}. If ${Y} = <i>f</i>(${X}) is graphed in the ${X}${Y}-plane, what is the best interpretation of the ${X}-intercept?`,
 c:[`When <i>f</i>(${X}) = 0, the number is −<sup>${c}</sup>⁄<sub>${m}</sub>.`,`When the number is 0, <i>f</i>(${X}) = ${c}.`,`The value of <i>f</i>(${X}) increases by 1 for each increase of ${m} in the number.`,`For each increase of 1 in the number, <i>f</i>(${X}) increases by ${m}.`],
 ex:`<i>f</i>(${X}) = ${m}${X} + ${c}. The ${X}-intercept is where <i>f</i>(${X}) = 0: ${m}${X} + ${c} = 0, so ${X} = −${c}/${m}. The other choices describe the ${Y}-intercept or the slope.`}}),
/* M1-22 cofunction identity */
T(GEO,3,'trig',()=>{const a=ri(11,39),b=90-a;
 return{q:`Which of the following expressions is equivalent to (sin ${a}${deg})(cos ${b}${deg}) + (cos ${a}${deg})(sin ${b}${deg})?`,
 c:[`(cos ${b}${deg})<sup>2</sup> + (cos ${a}${deg})<sup>2</sup>`,`2(cos ${b}${deg})(sin ${a}${deg})`,`2(cos ${b}${deg}) + 2(cos ${a}${deg})`,`(cos ${b}${deg})<sup>2</sup> + (sin ${a}${deg})<sup>2</sup>`],
 ex:`${a}${deg} and ${b}${deg} are complementary, so sin ${a}${deg} = cos ${b}${deg} and sin ${b}${deg} = cos ${a}${deg}. The expression becomes (cos ${b}${deg})(cos ${b}${deg}) + (cos ${a}${deg})(cos ${a}${deg}) = (cos ${b}${deg})<sup>2</sup> + (cos ${a}${deg})<sup>2</sup>, which also equals 1.`}}),

/* ================= MODULE 2 ================= */
/* M2-1 read a bar graph */
T(PS,1,'d1',()=>{const vals=[0,...[5,6,8,9,11,13,16,19,23].sort(()=>Math.random()-.5).slice(0,5).sort((a,b)=>a-b)];const cnt=vals.map(()=>ri(1,6));const tot=cnt.reduce((a,b)=>a+b,0);const i=ri(0,5),v=cnt[i];
 const wrong=[...new Set([0,1,2,3,4,5,6,7].filter(x=>x!==v))].sort(()=>Math.random()-.5).slice(0,3);
 const g=plot({x0:-1,x1:6,y0:0,y1:7,xs:1,ys:1,bars:cnt.map((c,j)=>[j,c]),xlab:x=>x>=0&&x<=5?vals[x]:'',xn:'Charge (kWh)',yn:'Number of days',w:320,h:230,al:'bar graph'});
 return{p:`The bar graph summarizes the charge, in kilowatt-hours (kWh), a battery received each day for ${tot} days. <br>${g}`,
 q:`For how many of these ${tot} days did the battery receive a charge of ${vals[i]} kWh?`,c:[v,...wrong].map(String),
 ex:`Find the bar labeled ${vals[i]} kWh. Its height is <b>${v}</b>. The height is the number of days, not the charge.`}}),
/* M2-2 slope of a line of best fit */
T(PS,1,'d2',()=>{const m=pick([.5,1,2]),b=m===2?1:ri(1,3);const pts=[];for(let x=.5;x<=6.5;x+=.75){const y=m*x+b+(Math.random()*2.4-1.2);if(y>.5&&y<14)pts.push([+x.toFixed(2),+y.toFixed(2)])}
 const g=plot({x0:0,x1:7,y0:0,y1:14,xs:1,ys:1,yt:2,pts,line:[m,b],w:280,h:250,al:'scatterplot with line'});
 return{p:g,q:`Which of the following is closest to the slope of the line of best fit shown?`,c:[m===.5?'<sup>1</sup>⁄<sub>2</sub>':String(m),...['0','<sup>1</sup>⁄<sub>2</sub>','1','2'].filter(s=>s!==(m===.5?'<sup>1</sup>⁄<sub>2</sub>':String(m)))],
 ex:`Pick two points on the line: (0, ${b}) and (2, ${2*m+b}). Slope = (${2*m+b} − ${b}) / 2 = <b>${m}</b>.`}}),
/* M2-3 part is a percent of the whole */
T(PS,1,'pct',()=>{const p=pick([20,25,40,60,75,80]),tot=ri(4,30)*(100/gcd(100,p)),part=tot*p/100;if(tot>400)return null;
 return{q:`In a sample, ${p}% of the items are faulty. There are ${part} faulty items in the sample. How many total items are in the sample?`,n:tot,
 ex:`${p}% of the total is ${part}: ${p/100}<i>T</i> = ${part}, so <i>T</i> = ${part}/${p/100} = <b>${tot}</b>.`}}),
/* M2-4 exponential function from a table */
T(ADV,2,'nlf',()=>{const b=pick([2,3,4,5,6]),bb=b*b,inv=Math.random()<.5;const val=x=>{const e=inv?-x:x;return e>=0?String(Math.pow(bb,e)):'<sup>1</sup>⁄<sub>'+Math.pow(bb,-e)+'</sub>'};
 const A=`${bb}<sup>${X}</sup>`,Bf=`(<sup>1</sup>⁄<sub>${bb}</sub>)<sup>${X}</sup>`;
 return{p:tb([X,'<i>g</i>('+X+')'],[-1,0,1,2].map(x=>[N(x),val(x)])),q:`For the exponential function <i>g</i>, the table shows four values of ${X} and their corresponding values of <i>g</i>(${X}). Which equation defines <i>g</i>?`,
 c:[`<i>g</i>(${X}) = ${inv?Bf:A}`,`<i>g</i>(${X}) = ${inv?A:Bf}`,`<i>g</i>(${X}) = −${inv?Bf:A}`,`<i>g</i>(${X}) = −${inv?A:Bf}`],
 ex:`<i>g</i>(0) = 1, so there is no negative sign out front. From ${X} = 0 to ${X} = 1 the value is ${inv?'divided':'multiplied'} by ${bb}, so <i>g</i>(${X}) = ${inv?Bf:A}.`}}),
/* M2-5 scale an equation */
T(ALG,1,'le1',()=>{const a=ri(3,9),b=ri(2,9),m=ri(4,12);if(gcd(a,b)>1)return null;const v=b*m;const c=[v,b+m*a-a,m+b,b];if(!dist(c))return null;
 return{q:`If ${a}${X} = ${b}, what is the value of ${a*m}${X}?`,c:c.map(String),
 ex:`${a*m}${X} = ${m}(${a}${X}) = ${m}(${b}) = <b>${v}</b>. No need to find ${X}.`}}),
/* M2-6 exponent rules */
T(ADV,1,'eqx',()=>{const a=ri(9,18),c=ri(2,7),b=ri(2,8),d=b+ri(5,15),e1=a-c,e2=d-b;
 const w1=Math.max(2,Math.round(a/c)),w2=Math.max(2,Math.round(d/b));if(w1===e1&&w2===e2)return null;
 const p=(x,y)=>`<i>h</i><sup>${x}</sup><i>q</i><sup>${y}</sup>`,f=(x,y)=>`<sup><i>h</i><sup>${x}</sup></sup>⁄<sub><i>q</i><sup>${y}</sup></sub>`;
 return{q:`Which expression is equivalent to <sup><i>h</i><sup>${a}</sup><i>q</i><sup>${b}</sup></sup>⁄<sub><i>h</i><sup>${c}</sup><i>q</i><sup>${d}</sup></sub>, where <i>h</i> &gt; 0 and <i>q</i> &gt; 0?`,
 c:[f(e1,e2),f(w1,w2),p(e1,e2),p(w1,w2)],
 ex:`Subtract exponents: <i>h</i><sup>${a}−${c}</sup> = <i>h</i><sup>${e1}</sup> and <i>q</i><sup>${b}−${d}</sup> = <i>q</i><sup>−${e2}</sup> = 1/<i>q</i><sup>${e2}</sup>. Result: <i>h</i><sup>${e1}</sup>/<i>q</i><sup>${e2}</sup>. Dividing exponents is the trap.`}}),
/* M2-7 margin of error */
T(PS,2,'inf',()=>{const it=pick([['boxes of oranges','pounds',23],['bags of flour','pounds',10],['bottles of juice','ounces',32],['bags of rice','pounds',20]]);const est=+(it[2]+ri(-2,2)/10).toFixed(1),moe=ri(11,29)/100,n=ri(150,480);
 const lo=(est-moe).toFixed(2),hi=(est+moe).toFixed(2),ml=(est-.09).toFixed(2);
 return{q:`A company fills ${it[0]} with approximately ${it[2]} ${it[1]}. To test the filling process, ${n} ${it[0]} were selected at random and weighed. Based on the sample, the average weight of all ${it[0]} filled in an 8-hour period is estimated to be ${est} ${it[1]}, with an associated margin of error of ${moe} ${it[1]}. Which of the following is the best interpretation of this estimate?`,
 c:[`Plausible values for the average weight of all ${it[0]} filled by the company are between ${lo} and ${hi} ${it[1]}.`,`Plausible values for the average weight of all ${it[0]} filled by the company are less than ${lo} or greater than ${hi} ${it[1]}.`,`The average weight of all ${it[0]} filled by the company is less than ${ml} ${it[1]}.`,`The average weight of all ${it[0]} filled by the company is greater than ${ml} ${it[1]}.`],
 ex:`A margin of error gives a range of plausible values for the population mean: ${est} ± ${moe}, which is ${lo} to ${hi}. It does not say the true mean is certainly above or below any one value.`}}),
/* M2-8 fractions around a repeated binomial */
T(ALG,2,'le1',()=>{const p=pick([2,3,4]),q=pick([3,4,5,6]);if(p>=q)return null;const a=ri(2,9),L=p*q/gcd(p,q),cf=(q-p)/(p*q),r=-ri(2,9);const u=r/cf;if(!Number.isInteger(u))return null;const x=u-a;
 return{q:`<sup>1</sup>⁄<sub>${p}</sub>(${X} + ${a}) − <sup>1</sup>⁄<sub>${q}</sub>(${X} + ${a}) = ${N(r)}<br>What value of ${X} is the solution to the given equation?`,n:x,
 ex:`Let <i>u</i> = ${X} + ${a}. Then (1/${p} − 1/${q})<i>u</i> = ${N(r)}, so (${q-p}/${p*q})<i>u</i> = ${N(r)} and <i>u</i> = ${N(u)}. Then ${X} = ${N(u)} − ${a} = <b>${N(x)}</b>.`}}),
/* M2-9 match a coefficient after multiplying polynomials */
T(ADV,3,'eqx',()=>{const A=ri(2,9),B=A*ri(2,5),bn=ri(1,5),bd=pick([A,2*A,3]);if(gcd(bn,bd)>1)return null;const b=bn/bd,c3=A*b-B,c2=-B*b;if(!Number.isInteger(c3)||!Number.isInteger(c2))return null;
 const C=[FR(bn,bd),N(c3),FR(c3,A),String(A)];if(!dist(C))return null;
 return{q:`<i>f</i>(${X}) = ${s2(X)} + <i>b</i>${X}<br><i>g</i>(${X}) = ${A}${s2(X)} − ${B}${X}<br>Functions <i>f</i> and <i>g</i> are given, and in function <i>f</i>, <i>b</i> is a constant. If <i>f</i>(${X}) · <i>g</i>(${X}) = ${A}${X}<sup>4</sup> − ${-c3}${X}<sup>3</sup> − ${-c2}${s2(X)}, what is the value of <i>b</i>?`,c:C,
 ex:`(${s2(X)} + <i>b</i>${X})(${A}${s2(X)} − ${B}${X}) = ${A}${X}<sup>4</sup> + (${A}<i>b</i> − ${B})${X}<sup>3</sup> − ${B}<i>b</i>${s2(X)}. Match the ${X}<sup>3</sup> terms: ${A}<i>b</i> − ${B} = ${c3}, so <i>b</i> = ${fr(bn,bd)}. Check: ${B}(${fr(bn,bd)}) = ${-c2}. ✓`}}),
/* M2-10 parallel line through the origin */
T(ALG,1,'lf',()=>{const m=ri(5,20),c=ri(2,9),a=ri(3,6);const ch=[m*a,m,c,m*a+c];if(!dist(ch))return null;
 return{q:`In the ${X}${Y}-plane, line <i>s</i> passes through the point (0, 0) and is parallel to the line represented by ${Y} = ${m}${X} + ${c}. If line <i>s</i> also passes through the point (${a}, <i>d</i>), what is the value of <i>d</i>?`,c:ch.map(String),
 ex:`Parallel means the same slope, ${m}. Through the origin, line <i>s</i> is ${Y} = ${m}${X}. So <i>d</i> = ${m}(${a}) = <b>${m*a}</b>. The +${c} belongs to the other line.`}}),
/* M2-11 vertex of a parabola from its zeros */
T(ADV,2,'nlf',()=>{const a=ri(10,60),b=a+2*ri(1,4),v=(a+b)/2;
 return{q:`<i>f</i>(${X}) = (${X} − ${a})(${X} − ${b})<br>The function <i>f</i> is defined by the given equation. For what value of ${X} does <i>f</i>(${X}) reach its minimum?`,c:[v,a,b,-1].map(N),
 ex:`A parabola's vertex is halfway between its zeros: (${a} + ${b})/2 = <b>${v}</b>. It opens up, so that's the minimum.`}}),
/* M2-12 parallel segments in a right triangle */
T(GEO,3,'lat',()=>{const t=ri(25,70);
 return{q:`In triangle <i>XYZ</i>, angle <i>Y</i> is a right angle, point <i>P</i> lies on <span style="text-decoration:overline"><i>XZ</i></span>, and point <i>Q</i> lies on <span style="text-decoration:overline"><i>YZ</i></span> such that <span style="text-decoration:overline"><i>PQ</i></span> is parallel to <span style="text-decoration:overline"><i>XY</i></span>. If the measure of angle <i>XZY</i> is ${t}${deg}, what is the measure, in degrees, of angle <i>XPQ</i>?`,n:90+t,
 ex:`PQ ∥ XY and XY ⟂ YZ, so angle PQZ = 90${deg}. In triangle PQZ, angle QPZ = 180 − 90 − ${t} = ${90-t}${deg}. Angle XPQ is supplementary to it: 180 − ${90-t} = <b>${90+t}</b>.`}}),
/* M2-13 consecutive odd integers inequality */
T(ALG,2,'ineq',()=>{const m=ri(5,15),c=ri(10,40),even=Math.random()<.4,w=even?'even':'odd';
 return{q:`In a set of four consecutive ${w} integers, ordered from least to greatest, the first integer is represented by ${X}. The product of ${m} and the fourth ${w} integer is at most ${c} less than the sum of the first and third ${w} integers. Which inequality represents this situation?`,
 c:[`${m}(${X} + 6) ≤ ${X} + (${X} + 4) − ${c}`,`${m}(${X} + 6) ≥ ${c} − (${X} + (${X} + 4))`,`${m}(${X} + 4) ≤ ${X} + (${X} + 3) − ${c}`,`${m}(${X} + 4) ≥ ${c} − (${X} + (${X} + 3))`],
 ex:`Consecutive ${w} integers go up by 2: ${X}, ${X} + 2, ${X} + 4, ${X} + 6. "At most ${c} less than the sum" means ≤ (sum) − ${c}: ${m}(${X} + 6) ≤ ${X} + (${X} + 4) − ${c}.`}}),
/* M2-14 infinitely many solutions: ratio of coefficients */
T(ALG,3,'sys',()=>{const a=ri(1,6),c=ri(2,9),d=pick([3,5,7,9]);if(a===c||gcd(a,d)>1||gcd(c,d)>1)return null;const e=ri(1,5),f=pick([3,7,11]),r=ri(1,9),r2=pick([2,3]);
 return{q:`<sup>${a}</sup>⁄<sub>${d}</sub>${X} + <sup>${c}</sup>⁄<sub>${d}</sub>${Y} = <sup>${e}</sup>⁄<sub>${f}</sub><br><i>g</i>${X} + <i>k</i>${Y} = <sup>${r}</sup>⁄<sub>${r2}</sub><br>In the given system, <i>g</i> and <i>k</i> are constants. The system has infinitely many solutions. What is the value of <sup><i>g</i></sup>⁄<sub><i>k</i></sub>?`,...G(a,c),
 ex:`Infinitely many solutions means the second equation is a multiple of the first, so <i>g</i> : <i>k</i> = ${a}/${d} : ${c}/${d}. Then <i>g</i>/<i>k</i> = (${a}/${d}) ÷ (${c}/${d}) = <b>${fr(a,c)}</b>. The right-hand sides don't matter for this ratio.`}}),
/* M2-15 linear relationship with a parameter in a table */
T(ALG,3,'lf',()=>{const d=ri(2,6),Y0=ri(10,25),C=[`${d}${X} + <i>s</i>${Y} = ${Y0}<i>s</i>`,`<i>s</i>${X} + ${d}${Y} = ${Y0}<i>s</i>`,`${d}${X} + <i>s</i>${Y} = ${Y0}`,`<i>s</i>${X} + ${d}${Y} = ${Y0}`];
 return{p:tb([X,Y],[['−2<i>s</i>',Y0+2*d],['−<i>s</i>',Y0+d],['<i>s</i>',Y0-d]]),q:`The table shows three values of ${X} and their corresponding values of ${Y}, where <i>s</i> is a nonzero constant. There is a linear relationship between ${X} and ${Y}. Which of the following equations represents this relationship?`,c:C,
 ex:`From ${X} = −<i>s</i> to ${X} = <i>s</i>, ${Y} drops by ${2*d}, so slope = −${2*d}/(2<i>s</i>) = −${d}/<i>s</i>. At ${X} = −<i>s</i>, ${Y} = ${Y0+d}, so ${Y} = ${Y0} − (${d}/<i>s</i>)${X}. Multiply by <i>s</i>: ${d}${X} + <i>s</i>${Y} = ${Y0}<i>s</i>. Check with (<i>s</i>, ${Y0-d}): ${d}<i>s</i> + ${Y0-d}<i>s</i> = ${Y0}<i>s</i>. ✓`}}),
/* M2-16 line and parabola with exactly one solution */
T(ADV,3,'nle',()=>{const b=pick([1,3,5,7,9]),a=ri(10,30),k=((b+1)*(b+1)/4+a)/2;
 return{q:`${Y} + <i>k</i> = ${X} + ${a}<br>${Y} − <i>k</i> = ${s2(X)} − ${b}${X}<br>In the given system of equations, <i>k</i> is a constant. The system has exactly one distinct real solution. What is the value of <i>k</i>?`,...G(Math.round(k*4),4),
 ex:`Subtract the second equation from the first: 2<i>k</i> = ${X} + ${a} − ${s2(X)} + ${b}${X}, so ${s2(X)} − ${b+1}${X} + (2<i>k</i> − ${a}) = 0. One solution means discriminant 0: ${(b+1)*(b+1)} − 4(2<i>k</i> − ${a}) = 0, so 2<i>k</i> − ${a} = ${(b+1)*(b+1)/4} and <i>k</i> = <b>${k}</b>.`}}),
/* M2-17 evaluate a function with a fraction */
T(ALG,1,'lf',()=>{const a=pick([2,3,4,5]),b=ri(2,12),x=a*ri(1,5)-b;if(x<=0)return null;const v=(x+b)/a;const c=[v,x+b,v*a*a,x/a+b];if(!dist(c))return null;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = <sup>1</sup>⁄<sub>${a}</sub>(${X} + ${b}). What is the value of <i>f</i>(${x})?`,c:c.map(x=>String(+x.toFixed(2))),
 ex:`<i>f</i>(${x}) = (1/${a})(${x} + ${b}) = ${x+b}/${a} = <b>${v}</b>.`}}),
/* M2-18 write a quadratic for area */
T(ADV,2,'nle',()=>{const d=ri(8,30),w=ri(20,60),A=w*(w+d),it=pick(['banner','garden','rug','poster']);
 return{q:`The area of a rectangular ${it} is ${com(A)} square inches. The ${it}'s length ${X}, in inches, is ${d} inches longer than its width, in inches. Which equation represents this situation?`,
 c:[`0 = ${s2(X)} − ${d}${X} − ${com(A)}`,`0 = ${s2(X)} − ${d}${X} + ${com(A)}`,`0 = ${s2(X)} + ${d}${X} − ${com(A)}`,`0 = ${s2(X)} + ${d}${X} + ${com(A)}`],
 ex:`${X} is the length, so the width is ${X} − ${d}. Area: ${X}(${X} − ${d}) = ${com(A)}, so ${s2(X)} − ${d}${X} − ${com(A)} = 0. Careful: ${X} is the length, not the width.`}}),
/* M2-19 cone slant height */
T(GEO,3,'av',()=>{const tr=pick([[7,24,25],[20,21,29],[12,35,37],[9,40,41],[28,45,53],[33,56,65],[36,77,85],[48,55,73]]);const sw=Math.random()<.5,r=sw?tr[1]:tr[0],h=sw?tr[0]:tr[1],l=tr[2];const V=r*r*h/3;if(!Number.isInteger(V))return null;
 const c=[l,h,r,Math.round(Math.sqrt(Math.abs(h*h-r*r)))||l+r];if(!dist(c))return null;
 return{q:`A right circular cone has a volume of ${com(V)}π cubic centimeters and the area of its base is ${com(r*r)}π square centimeters. What is the slant height, in centimeters, of this cone?`,c:c.map(String),
 ex:`Base: π<i>r</i><sup>2</sup> = ${r*r}π, so <i>r</i> = ${r}. Volume: (1/3)(${r*r}π)<i>h</i> = ${V}π, so <i>h</i> = ${h}. Slant height = √(${r}<sup>2</sup> + ${h}<sup>2</sup>) = √${r*r+h*h} = <b>${l}</b>.`}}),
/* M2-20 dependent system: parametrize the solutions */
T(ALG,3,'sys',()=>{const a=ri(3,9),b=ri(2,9),c=ri(2,11),m=pick([3,4,5]);if(a===b||gcd(a,b)>1)return null;
 return{q:`${a}${X} + ${b}${Y} = ${c}<br>${m*a}${X} + ${m*b}${Y} = ${m*c}<br>For each real number <i>r</i>, which of the following points lies on the graph of each equation in the ${X}${Y}-plane for the given system?`,
 c:[`(−<sup>${b}<i>r</i></sup>⁄<sub>${a}</sub> + <sup>${c}</sup>⁄<sub>${a}</sub>, <i>r</i>)`,`(<i>r</i>, −<sup>${b}<i>r</i></sup>⁄<sub>${a}</sub> + <sup>${c}</sup>⁄<sub>${a}</sub>)`,`(<i>r</i>, <sup>${a}<i>r</i></sup>⁄<sub>${b}</sub> + <sup>${c}</sup>⁄<sub>${b}</sub>)`,`(<sup><i>r</i></sup>⁄<sub>${m}</sub> + ${c}, −<sup><i>r</i></sup>⁄<sub>${m}</sub> + ${m*c})`],
 ex:`The second equation is ${m} times the first, so both are the same line. Let ${Y} = <i>r</i>: ${a}${X} = ${c} − ${b}<i>r</i>, so ${X} = −${b}<i>r</i>/${a} + ${c}/${a}. That point is (−${b}<i>r</i>/${a} + ${c}/${a}, <i>r</i>). Choice "(<i>r</i>, −${b}<i>r</i>/${a} + …)" swaps the roles, so it fails.`}}),
/* M2-21 first-day-plus-additional-days cost */
T(ALG,2,'lf',()=>{const A=ri(12,40),F=A+ri(5,30),it=pick(['carpet cleaner','pressure washer','tile saw','kayak']);if(F===2*A)return null;
 return{q:`The cost of renting a ${it} is $${F} for the first day and $${A} for each additional day. Which of the following functions gives the cost <i>C</i>(<i>d</i>), in dollars, of renting the ${it} for <i>d</i> days, where <i>d</i> is a positive integer?`,
 c:[`<i>C</i>(<i>d</i>) = ${A}<i>d</i> + ${F-A}`,`<i>C</i>(<i>d</i>) = ${A}<i>d</i> + ${F}`,`<i>C</i>(<i>d</i>) = ${F}<i>d</i> − ${A}`,`<i>C</i>(<i>d</i>) = ${F}<i>d</i> + ${F+A}`],
 ex:`After the first day there are <i>d</i> − 1 more days: <i>C</i> = ${F} + ${A}(<i>d</i> − 1) = ${A}<i>d</i> + ${F-A}. Check: <i>d</i> = 1 gives $${F}. ✓`}}),
/* M2-22 unit conversion with squared time */
T(PS,3,'rat',()=>{const a=ri(25,95)/10,v=a*3600/1609,r=Math.round(v*10)/10;const c=[r,Math.round(a*60/1609*10)/10,Math.round(a*3600/1609*60*10)/10,Math.round(a*3600*1609/1e6*10)/10];if(!dist(c))return null;
 return{q:`The speed of a vehicle is increasing at a rate of ${a} meters per second squared. What is this rate, in <b>miles per minute squared</b>, rounded to the nearest tenth? (Use 1 mile = 1,609 meters.)`,c:c.map(x=>x.toFixed(1)),
 ex:`Seconds are squared, so convert them twice: 1 s<sup>2</sup> = (1/60 min)<sup>2</sup>, which multiplies by 60<sup>2</sup> = 3,600. ${a} × 3,600 ÷ 1,609 ≈ <b>${r.toFixed(1)}</b>. Multiplying by 60 only once is the trap.`}})
];
})();
