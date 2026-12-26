/* Math bank, part 6: hard SAT-style templates in the style of the user's Practice 7 test,
   with new setups and twists. Every template is top difficulty (l:3). */
(()=>{
const K=window.MATH_SKILLS;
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
const deg='°',ol=s=>`<span style="text-decoration:overline">${s}</span>`;
const ALG='Algebra',ADV='Advanced Math',PS='Problem-Solving and Data Analysis',GEO='Geometry and Trigonometry';
const T=(d,k,g)=>({d,l:3,k:K[k],g});
window.MT6=[
/* ---------- Algebra ---------- */
T(ALG,'le1',()=>{const p=pick([2,3,4,5]),q=pick([3,4,6,8]);if(p===q)return null;const a=nz(-9,9),v=p*q*nz(-4,6);const r=v/p+v/q;
 return{q:`(${X}${pm(a)})/${p} + (${X}${pm(a)})/${q} = ${N(r)}<br>What is the value of ${X}${pm(a)}?`,n:v,ex:`Treat ${X}${pm(a)} as one quantity <i>u</i>: <i>u</i>/${p} + <i>u</i>/${q} = ${fr(p+q,p*q)}<i>u</i> = ${N(r)}, so <i>u</i> = <b>${N(v)}</b>. Solving for ${X} first wastes time.`}}),
T(ALG,'le1',()=>{const a=ri(2,7),b=ri(1,6),c=nz(-8,8),d=a+ri(1,5);const u=nz(-6,6),e=(a-d)*u+0;/* a·u + c = d·u + (c - (d-a)u) */const k=c-(d-a)*u;
 return{q:`If ${a}(${b}${X} − 7)${pm(c)} = ${d}(${b}${X} − 7)${pm(k)}, what is the value of ${b}${X} − 7?`,n:u,ex:`Let <i>u</i> = ${b}${X} − 7. Then ${a}<i>u</i>${pm(c)} = ${d}<i>u</i>${pm(k)}, so ${N(c-k)} = ${d-a}<i>u</i> and <i>u</i> = <b>${N(u)}</b>.`}}),
T(ALG,'lf',()=>{const m=ri(2,5),a=ri(1,6);let k,b;for(let t=0;t<40;t++){b=ri(10,40);if((b+m*a)%(m+1)===0){k=(b+m*a)/(m+1);if(k!==a)break}k=null}if(k==null)return null;
 return{q:`In the ${X}${Y}-plane, a line with slope ${m} passes through the points (${a}, <i>k</i>) and (<i>k</i>, ${b}). What is the value of <i>k</i>?`,n:k,ex:`Slope: (${b} − <i>k</i>)/(<i>k</i> − ${a}) = ${m}, so ${b} − <i>k</i> = ${m}<i>k</i> − ${m*a}, giving ${m+1}<i>k</i> = ${b+m*a} and <i>k</i> = <b>${k}</b>.`}}),
T(ALG,'lf',()=>{const A=ri(15,35),F=A+ri(6,30),D=ri(2,3);const it=pick(['kayak','camper','pressure washer','tent']);
 return{q:`The cost of renting a ${it} is $${F} per day for each of the first ${D} days and $${A} for each additional day. Which function gives the total cost <i>C</i>(<i>d</i>), in dollars, of renting the ${it} for <i>d</i> days, where <i>d</i> &gt; ${D}?`,
 c:[`<i>C</i>(<i>d</i>) = ${A}<i>d</i> + ${(F-A)*D}`,`<i>C</i>(<i>d</i>) = ${A}<i>d</i> + ${F*D}`,`<i>C</i>(<i>d</i>) = ${F}<i>d</i> + ${A*D}`,`<i>C</i>(<i>d</i>) = ${A}(<i>d</i> − ${D}) + ${F}`],
 ex:`The first ${D} days cost ${F*D}. The other <i>d</i> − ${D} days cost ${A}(<i>d</i> − ${D}). Total: ${F*D} + ${A}<i>d</i> − ${A*D} = ${A}<i>d</i> + ${(F-A)*D}.`}}),
T(ALG,'le2',()=>{const a=ri(2,6),b=ri(2,6);if(a===b)return null;const p=ri(1,4)*pick([1,-1]),c=ri(-9,9);
 return{q:`Line <i>t</i> in the ${X}${Y}-plane is perpendicular to the line ${a}${X} − ${b}${Y} = ${ri(1,20)} and passes through the point (0, ${N(c)}). What is the ${Y}-coordinate of the point on line <i>t</i> whose ${X}-coordinate is ${N(p*a)}?`,n:c-p*b,
 ex:`The given line has slope ${fr(a,b)}, so line <i>t</i> has slope −${fr(b,a)}. ${Y} = ${N(c)} + (−${fr(b,a)})(${N(p*a)}) = ${N(c)} ${p*b>0?'−':'+'} ${Math.abs(p*b)} = <b>${N(c-p*b)}</b>.`}}),
T(ALG,'sys',()=>{const a=ri(2,7),b=nz(-7,7),c=nz(-12,12),m=ri(2,6);if(gcd(gcd(a,Math.abs(b)),Math.abs(c))!==1)return null;
 return{q:`${a}${X}${pmv(b,Y)} = ${N(c)}<br><i>p</i>${X} + <i>q</i>${Y} = ${N(m*c)}<br>In the given system of equations, <i>p</i> and <i>q</i> are constants. If the system has infinitely many solutions, what is the value of <i>p</i> + <i>q</i>?`,n:m*(a+b),
 ex:`Infinitely many solutions means the second equation is a multiple of the first. ${N(m*c)}/${N(c)} = ${m}, so <i>p</i> = ${m*a} and <i>q</i> = ${N(m*b)}. Sum: <b>${N(m*(a+b))}</b>.`}}),
T(ALG,'sys',()=>{const x=ri(2,9),y=ri(2,9),a=ri(2,9),b=ri(2,9),c=ri(2,9),d=ri(2,9);if(a*d===b*c)return null;const w=pick(['p','q']);
 const P=a*x+b*y,Q=c*x+d*y;
 return{q:`A theater sold ${pick(['matinee','evening'])} tickets in two packages. Package A has ${a} adult and ${b} student tickets and costs $${P}. Package B has ${c} adult and ${d} student tickets and costs $${Q}. If every adult ticket has the same price and every student ticket has the same price, what is the price, in dollars, of one ${w==='p'?'adult':'student'} ticket?`,n:w==='p'?x:y,
 ex:`${a}<i>A</i> + ${b}<i>S</i> = ${P} and ${c}<i>A</i> + ${d}<i>S</i> = ${Q}. Solving gives <i>A</i> = ${x} and <i>S</i> = ${y}, so the answer is <b>${w==='p'?x:y}</b>.`}}),
T(ALG,'ineq',()=>{const m=ri(1,4),a=ri(-4,4),n=ri(1,3),b=ri(6,14);
 const pts=[];for(let t=0;t<400&&pts.length<1;t++){const x=ri(-3,5),y=ri(-6,14);if(y>m*x+a&&y<-n*x+b)pts.push([x,y])}if(!pts.length)return null;
 const bad=[];for(let t=0;t<600&&bad.length<3;t++){const x=ri(-3,5),y=ri(-6,14);const ok=y>m*x+a&&y<-n*x+b;const near=Math.abs(y-(m*x+a))<=3||Math.abs(y-(-n*x+b))<=3;if(!ok&&near&&!bad.some(p=>p[0]===x&&p[1]===y))bad.push([x,y])}if(bad.length<3)return null;
 const f=p=>`(${N(p[0])}, ${N(p[1])})`;
 return{q:`${Y} &gt; ${co(m,X)}${pm(a)}<br>${Y} &lt; ${co(-n,X)}${pm(b)}<br>Which point (${X}, ${Y}) is a solution to the given system of inequalities?`,c:[f(pts[0]),...bad.map(f)],
 ex:`Test each point in both inequalities. ${f(pts[0])}: ${N(pts[0][1])} &gt; ${N(m*pts[0][0]+a)} and ${N(pts[0][1])} &lt; ${N(-n*pts[0][0]+b)}, so both hold. Each other point fails at least one inequality.`}}),
/* ---------- Advanced Math ---------- */
T(ADV,'nlf',()=>{const k=ri(2,9)*pick([1,2,3]),b=pick([2,3,4]),n=pick([3,4]);
 return{q:`For the exponential function <i>f</i>, <i>f</i>(0) = ${k} and <i>f</i>(2) = ${k*b*b}. If <i>f</i>(${X}) = <i>a</i>(<i>b</i>)<sup>${X}</sup>, where <i>a</i> and <i>b</i> are positive constants, what is the value of <i>f</i>(${n})?`,n:k*Math.pow(b,n),
 ex:`<i>f</i>(0) = <i>a</i> = ${k}. Then ${k}<i>b</i><sup>2</sup> = ${k*b*b}, so <i>b</i> = ${b}. <i>f</i>(${n}) = ${k}(${b})<sup>${n}</sup> = <b>${com(k*Math.pow(b,n))}</b>.`}}),
T(ADV,'nlf',()=>{const v=pick([32,48,64,80,96]),s=ri(3,40);const mx=s+v*v/64;
 return{q:`A ball is thrown upward from a platform. Its height above the ground, in feet, <i>t</i> seconds after it is thrown is modeled by <i>h</i>(<i>t</i>) = −16<i>t</i><sup>2</sup> + ${v}<i>t</i> + ${s}. What is the maximum height, in feet, the ball reaches?`,n:mx,
 ex:`The vertex is at <i>t</i> = −${v}/(2·−16) = ${v/32}. <i>h</i>(${v/32}) = −16(${(v/32)**2}) + ${v}(${v/32}) + ${s} = <b>${mx}</b>.`}}),
T(ADV,'nlf',()=>{const h=ri(1,7),k=ri(-5,8),c=nz(-5,5),d=nz(-8,8);const B=-2*h,C=h*h+k;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = ${s2(X)}${pmv(B,X)}${pm(C)}. The function <i>g</i> is defined by <i>g</i>(${X}) = <i>f</i>(${X}${pm(c)})${pm(d)}. What is the minimum value of <i>g</i>(${X})?`,n:k+d,
 ex:`Complete the square: <i>f</i>(${X}) = (${X} − ${h})<sup>2</sup>${pm(k)}, minimum ${N(k)}. A horizontal shift doesn't change the minimum, and ${pm(d).trim()} shifts it vertically: <b>${N(k+d)}</b>.`}}),
T(ADV,'nlf',()=>{const P=ri(2,9)*1000,p=pick([4,5,8,10,12,15,20]),q=pick([2,3,4,5,6,10]);const r=(1-p/100).toFixed(2);
 return{q:`The value of a machine is ${com(P)} dollars when it is purchased, and the value decreases by ${p}% every ${q} years. Which function gives the value <i>V</i>, in dollars, of the machine <i>t</i> years after it is purchased?`,
 c:[`<i>V</i>(<i>t</i>) = ${com(P)}(${r})<sup><i>t</i>/${q}</sup>`,`<i>V</i>(<i>t</i>) = ${com(P)}(${r})<sup>${q}<i>t</i></sup>`,`<i>V</i>(<i>t</i>) = ${com(P)}(0.${String(p).padStart(2,'0')})<sup><i>t</i>/${q}</sup>`,`<i>V</i>(<i>t</i>) = ${com(P)}(1 − ${p}<i>t</i>/${q})`],
 ex:`Each ${q}-year period multiplies the value by 1 − ${p/100} = ${r}. After <i>t</i> years there are <i>t</i>/${q} periods, so the exponent is <i>t</i>/${q}.`}}),
T(ADV,'nle',()=>{const b=ri(1,6),r=b+ri(2,8);const a=(r-b)*(r-b)-r;if(a<1)return null;
 return{q:`√(${X} + ${a}) = ${X} − ${b}<br>What is the solution to the given equation?`,n:r,
 ex:`Square both sides: ${X} + ${a} = ${s2(X)} − ${2*b}${X} + ${b*b}, so ${s2(X)} − ${2*b+1}${X} ${pm(b*b-a).trim()} = 0, giving ${X} = ${r} or ${X} = ${2*b+1-r}. Check: ${X} = ${2*b+1-r} makes the right side negative, so it's extraneous. The solution is <b>${r}</b>.`}}),
T(ADV,'nle',()=>{const a=pick([1,2,4,5]),b=nz(-6,6),c=ri(1,4);if(a===3)return null;const x=(-3*c-b)/(a-3);if(!Number.isInteger(x)||x===0)return null;
 return{q:`2<sup>${a===1?'':a}${X}${pm(b)}</sup> = 8<sup>${X} − ${c}</sup><br>What value of ${X} is the solution to the given equation?`,n:x,
 ex:`Write 8 as 2<sup>3</sup>: 2<sup>${a===1?'':a}${X}${pm(b)}</sup> = 2<sup>3${X} − ${3*c}</sup>. Set the exponents equal: ${a===1?'':a}${X}${pm(b)} = 3${X} − ${3*c}, so ${X} = <b>${N(x)}</b>.`}}),
T(ADV,'nle',()=>{const r=ri(1,6),s=ri(1,6),m=ri(1,4);const B=r+s,Cc=r*s;/* line y=mx+k tangent to y=x^2 - Bx ... use y=x^2+px+q, y=mx+k one solution */
 const p=-2*ri(1,5),q=ri(0,20);const disc=(p-m);if((p-m)%2!==0)return null;const k=q-(p-m)*(p-m)/4;
 return{q:`${Y} = ${s2(X)}${pmv(p,X)}${pm(q)}<br>${Y} = ${co(m,X)} + <i>k</i><br>In the given system of equations, <i>k</i> is a constant. The system has exactly one distinct real solution. What is the value of <i>k</i>?`,n:k,
 ex:`Set equal: ${s2(X)}${pmv(p-m,X)} + (${q} − <i>k</i>) = 0. Exactly one solution means the discriminant is 0: (${N(p-m)})<sup>2</sup> − 4(${q} − <i>k</i>) = 0, so <i>k</i> = ${q} − ${(p-m)*(p-m)/4} = <b>${N(k)}</b>.`}}),
T(ADV,'eqx',()=>{const a=ri(1,3),b=ri(2,4),c=ri(1,3),d=ri(2,5);if(b===d)return null;const nn=a*d+c*b,dd=b*d,g=gcd(nn,dd);const n2=nn/g,d2=dd/g;if(d2===1)return null;
 const rad=(n,d)=>d===2?`(√${X})<sup>${n}</sup>`:`(<sup>${d}</sup>√${X})<sup>${n}</sup>`;
 return{q:`Which expression is equivalent to ${X}<sup>${a}/${b}</sup> · ${X}<sup>${c}/${d}</sup>, where ${X} &gt; 0?`,c:[rad(n2,d2),rad(a+c,b+d),rad(a*c,b*d),rad(d2,n2)],
 ex:`Add the exponents: ${a}/${b} + ${c}/${d} = ${n2}/${d2}. A rational exponent <i>m</i>/<i>n</i> means the <i>n</i>th root raised to the <i>m</i>th power.`}}),
T(ADV,'eqx',()=>{const r=nz(-4,4),a=ri(1,12);const b=-(r*r*r-a*r);
 return{q:`The polynomial <i>p</i>(${X}) = ${X}<sup>3</sup> − ${a}${X} + <i>b</i>, where <i>b</i> is a constant, has a factor of (${X}${pm(-r)}). What is the value of <i>b</i>?`,n:b,
 ex:`(${X}${pm(-r)}) is a factor, so <i>p</i>(${N(r)}) = 0: ${N(r*r*r)} − ${a*r<0?'('+N(a*r)+')':a*r} + <i>b</i> = 0, giving <i>b</i> = <b>${N(b)}</b>.`}}),
T(ADV,'eqx',()=>{const a=ri(2,5),b=nz(-7,7),c=ri(2,5),d=nz(-7,7);const k=a*d+b*c;if(k===0)return null;
 return{q:`If (${a}${X}${pm(b)})(${c}${X}${pm(d)}) = ${a*c}${s2(X)} + <i>k</i>${X}${pm(b*d)} for all values of ${X}, what is the value of <i>k</i>?`,n:k,
 ex:`The ${X}-term of the product is ${a}·${N(d)}${X} + ${N(b)}·${c}${X} = ${N(k)}${X}, so <i>k</i> = <b>${N(k)}</b>.`}}),
/* ---------- Problem-Solving and Data Analysis ---------- */
T(PS,'rat',()=>{const d=pick([2.5,4,5,8,10]),w=ri(2,6),h=ri(2,5),L=ri(3,12);const m=d*w*h*L;
 return{q:`A metal has a density of ${d} grams per cubic centimeter. A rectangular block of this metal has a width of ${w} centimeters, a height of ${h} centimeters, and a mass of ${m} grams. What is the length, in centimeters, of the block?`,n:L,
 ex:`Volume = mass ÷ density = ${m}/${d} = ${m/d} cm<sup>3</sup>. Length = ${m/d}/(${w} × ${h}) = <b>${L}</b>.`}}),
T(PS,'rat',()=>{const s=pick([22,44,66,88]);/* ft/s to mph: ×3600/5280 = ×15/22 */const mph=s*15/22;
 return{q:`An object travels at a constant speed of ${s} feet per second. What is this speed in miles per hour? (1 mile = 5,280 feet)`,n:mph,
 ex:`${s} ft/s × 3,600 s/h ÷ 5,280 ft/mi = <b>${mph}</b> mph.`}}),
T(PS,'pct',()=>{const p=pick([20,25,40,50,60,75,80,150]),q=pick([20,25,40,50,60,80,120]);const v=p*q/100;
 return{q:`The number <i>a</i> is ${p}% of <i>b</i>, and <i>b</i> is ${q}% of <i>c</i>. The number <i>a</i> is what percent of <i>c</i>?`,n:v,
 ex:`<i>a</i> = ${p/100}<i>b</i> = ${p/100}(${q/100}<i>c</i>) = ${+(v/100).toFixed(4)}<i>c</i>, which is <b>${v}%</b>. Multiply the percents; don't add them.`}}),
T(PS,'pct',()=>{const p=pick([8,12,15,20,25,30,40]),o=ri(4,40)*10;const nw=o*(1+p/100);if(!Number.isInteger(nw))return null;
 return{q:`After a ${p}% increase, the price of a bicycle is $${com(nw)}. What was the price, in dollars, before the increase?`,n:o,
 ex:`New price = original × ${1+p/100}, so original = ${nw}/${1+p/100} = <b>${o}</b>. Subtracting ${p}% of ${nw} is the classic trap.`}}),
T(PS,'d1',()=>{const n=ri(8,15),m=ri(70,88),x=ri(40,100);if(x===m)return null;const tot=n*m;const nm=(tot-x)/(n-1);if(!Number.isInteger(nm))return null;
 return{q:`The mean of ${n} test scores is ${m}. When one score is removed, the mean of the remaining scores is ${nm}. What is the score that was removed?`,n:x,
 ex:`Sum of all ${n} scores: ${n} × ${m} = ${tot}. Sum of the other ${n-1}: ${n-1} × ${nm} = ${tot-x}. The removed score is ${tot} − ${tot-x} = <b>${x}</b>.`}}),
T(PS,'d1',()=>{const n1=ri(10,30),n2=ri(10,30),m1=ri(60,80),m2=ri(80,95);const tot=n1*m1+n2*m2,M=tot/(n1+n2);
 return{q:`In a class, ${n1} students in section A had a mean score of ${m1} on a test, and ${n2} students in section B had a mean score of ${m2}. What is the mean score of all ${n1+n2} students? (Round to the nearest tenth if necessary.)`,n:Math.round(M*10)/10,show:String(Math.round(M*10)/10),
 ex:`Combined mean = (${n1}·${m1} + ${n2}·${m2})/${n1+n2} = ${tot}/${n1+n2} ≈ <b>${Math.round(M*10)/10}</b>. Averaging ${m1} and ${m2} directly is wrong because the groups have different sizes.`}}),
T(PS,'d2',()=>{const a=ri(20,60),m1=ri(2,6),b=a+ri(10,60),m2=m1-ri(1,3);if(m2<=0)return null;const x=(b-a)/(m1-m2);if(!Number.isInteger(x))return null;
 return{q:`Two models predict the number of visitors to a park, where ${X} is the number of weeks since opening. Model A predicts ${a} + ${m1}${X} visitors and model B predicts ${b} + ${m2}${X} visitors. For what value of ${X} do the models predict the same number of visitors?`,n:x,
 ex:`${a} + ${m1}${X} = ${b} + ${m2}${X} → ${m1-m2}${X} = ${b-a} → ${X} = <b>${x}</b>.`}}),
T(PS,'prob',()=>{const a=ri(8,30),b=ri(8,30),c=ri(8,30),d=ri(8,30);const it=pick([['Owns a pet','Does not own a pet'],['Plays a sport','Does not play a sport']]);
 return{p:tb(['',it[0],it[1],'Total'],[['Grade 9',a,b,a+b],['Grade 10',c,d,c+d],['Total',a+c,b+d,a+b+c+d]]),q:`The table summarizes survey responses from students in two grades. If a student who answered "${it[1].toLowerCase()}" is selected at random, what is the probability that the student is in grade 10?`,...G(d,b+d),
 ex:`Condition on the column: ${b+d} students answered "${it[1].toLowerCase()}," and ${d} of them are in grade 10. Probability = <b>${fr(d,b+d)}</b>.`}}),
T(PS,'inf',()=>{const p=ri(30,70);
 return{q:`Two researchers each surveyed a random sample of adults in the same city about a proposal. Researcher A surveyed 400 adults and reported that ${p}% support it, with a margin of error of 5%. Researcher B surveyed 1,600 adults. If the samples were selected the same way, which is most likely true about researcher B's margin of error?`,
 c:['It is smaller than 5%.','It is greater than 5%.','It is equal to 5%.','It cannot be compared with researcher A\'s margin of error.'],
 ex:`A larger random sample from the same population gives a smaller margin of error. (Quadrupling the sample size roughly halves it.)`}}),
/* ---------- Geometry and Trigonometry ---------- */
T(GEO,'av',()=>{const r=ri(2,7);const V=2*r*r*r;
 return{q:`A right circular cylinder has a volume of ${V}π cubic inches. The height of the cylinder is twice its radius. What is the radius, in inches, of the cylinder?`,n:r,
 ex:`V = π<i>r</i><sup>2</sup>(2<i>r</i>) = 2π<i>r</i><sup>3</sup> = ${V}π, so <i>r</i><sup>3</sup> = ${r*r*r} and <i>r</i> = <b>${r}</b>.`}}),
T(GEO,'av',()=>{const r=ri(1,5)*3,k=pick([2,3]);const V=4*r*r*r/3*k*k*k;
 return{q:`A sphere has a radius of ${r} centimeters. A second sphere has a radius ${k} times as long. The volume of the second sphere is <i>n</i>π cubic centimeters. What is the value of <i>n</i>?`,n:V,
 ex:`Second radius = ${r*k}. V = (4/3)π(${r*k})<sup>3</sup> = ${com(V)}π, so <i>n</i> = <b>${com(V)}</b>. (Equivalently, the volume grows by ${k}<sup>3</sup> = ${k**3}.)`}}),
T(GEO,'lat',()=>{const a=ri(2,9),b=ri(2,9),c=a*ri(1,4);const BC=c*(a+b)/a;
 return{q:`In triangle <i>ABC</i>, point <i>D</i> lies on ${ol('<i>AB</i>')} and point <i>E</i> lies on ${ol('<i>AC</i>')} such that ${ol('<i>DE</i>')} is parallel to ${ol('<i>BC</i>')}. If <i>AD</i> = ${a}, <i>DB</i> = ${b}, and <i>DE</i> = ${c}, what is the length of ${ol('<i>BC</i>')}?`,...G(c*(a+b),a),
 ex:`Triangle <i>ADE</i> ~ triangle <i>ABC</i>, with ratio <i>AD</i>/<i>AB</i> = ${a}/${a+b}. So <i>BC</i> = ${c} × ${a+b}/${a} = <b>${fr(c*(a+b),a)}</b>. Using <i>DB</i> instead of <i>AB</i> is the trap.`}}),
T(GEO,'trig',()=>{const a=ri(2,5),c=ri(2,5),b=ri(-10,20),d=ri(-10,20);const k=(90-b-d)/(a+c);if(!Number.isInteger(k)||k<=0||a*k+b<=0||c*k+d<=0||a*k+b>=90)return null;
 return{q:`In a right triangle, the two acute angles measure (${a}<i>k</i>${pm(b)})${deg} and (${c}<i>k</i>${pm(d)})${deg}. If sin((${a}<i>k</i>${pm(b)})${deg}) = cos((${c}<i>k</i>${pm(d)})${deg}), what is the value of <i>k</i>?`,n:k,
 ex:`sin θ = cos φ when θ + φ = 90${deg}: ${a+c}<i>k</i>${pm(b+d)} = 90, so <i>k</i> = <b>${k}</b>.`}}),
T(GEO,'trig',()=>{const tr=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),s=ri(2,4);const [o,a,h]=tr.map(v=>v*s);
 return{q:`In right triangle <i>PQR</i>, angle <i>R</i> is a right angle and tan <i>P</i> = ${FR(o,a)}. If <i>PQ</i> = ${h}, what is the length of ${ol('<i>QR</i>')}?`,n:o,
 ex:`tan <i>P</i> = <i>QR</i>/<i>PR</i> = ${tr[0]}/${tr[1]}, so the sides are in the ratio ${tr[0]} : ${tr[1]} : ${tr[2]}. The hypotenuse ${h} = ${tr[2]} × ${s}, so <i>QR</i> = ${tr[0]} × ${s} = <b>${o}</b>.`}}),
T(GEO,'cir',()=>{const h=nz(-7,7),k=nz(-7,7),r=ri(2,9);const D=-2*h,E=-2*k,C=h*h+k*k-r*r;
 return{q:`The graph of ${s2(X)}${pmv(D,X)} + ${s2(Y)}${pmv(E,Y)} + <i>c</i> = 0 in the ${X}${Y}-plane is a circle with radius ${r}. What is the value of <i>c</i>?`,n:C,
 ex:`Complete the squares: (${X}${pm(-h)})<sup>2</sup> + (${Y}${pm(-k)})<sup>2</sup> = ${h*h+k*k} − <i>c</i>. Radius ${r} means ${h*h+k*k} − <i>c</i> = ${r*r}, so <i>c</i> = <b>${N(C)}</b>.`}}),
T(GEO,'cir',()=>{const h=nz(-6,6),k=nz(-6,6),r=ri(2,7);
 return{q:`A circle in the ${X}${Y}-plane has center (${N(h)}, ${N(k)}) and radius ${r}. Which of the following is an equation of a line tangent to the circle?`,
 c:[`${Y} = ${N(k+r)}`,`${Y} = ${N(k+r+1)}`,`${X} = ${N(h+r-1)}`,`${Y} = ${N(k)}`],
 ex:`A horizontal tangent line is exactly ${r} units above or below the center: ${Y} = ${N(k)} ± ${r}, so ${Y} = ${N(k+r)} works. ${Y} = ${N(k)} goes through the center.`}}),
T(GEO,'cir',()=>{const r=ri(2,9),num=pick([1,2,3,4,5]),den=pick([2,3,4,6]);if(gcd(num,den)!==1)return null;const A=r*r*num/den/2;
 return{q:`A sector of a circle has a central angle of <sup>${num===1?'':num}π</sup>⁄<sub>${den}</sub> radians and an area of ${fr(r*r*num,2*den)}π square units. What is the radius of the circle?`,n:r,
 ex:`Sector area = ½<i>r</i><sup>2</sup>θ = ½<i>r</i><sup>2</sup>(${num===1?'':num}π/${den}) = ${fr(r*r*num,2*den)}π, so <i>r</i><sup>2</sup> = ${r*r} and <i>r</i> = <b>${r}</b>.`}})
];
})();
