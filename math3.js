/* Math bank, part 3: hard, multi-step templates modeled on the top difficulty band of the digital SAT.
   Each combines two or more ideas (e.g. a system plus a discriminant, a model plus a percent).
   Also re-rates older templates: a "hard" label stays only on templates that need several steps. */
(()=>{
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const nz=(a,b)=>{let v;do v=ri(a,b);while(v===0);return v};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const P=x=>x<0?'('+(x<0?'−'+(-x):x)+')':String(x);
const N=x=>x<0?'−'+(-x):String(x);
const fr=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q);p/=g;q/=g;return q===1?N(p):N(p)+'/'+q};
const X='<i>x</i>',Y='<i>y</i>';
const co=(a,v)=>a===1?v:a===-1?'−'+v:N(a)+v;
const pm=b=>b===0?'':b>0?' + '+b:' − '+(-b);
const pmv=(a,v)=>a===0?'':(a>0?' + ':' − ')+(Math.abs(a)===1?'':Math.abs(a))+v;
const s2=v=>v+'<sup>2</sup>';
const G=(p,q=1)=>{if(q<0){p=-p;q=-q}const n=p/q;return Number.isInteger(n)?{n}:{n,show:fr(p,q)+' (or '+(+n.toFixed(4))+')'}};
const tb=(h,rows)=>'<table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table>';
const K=window.MATH_SKILLS;
const ALG='Algebra',ADV='Advanced Math',PS='Problem-Solving and Data Analysis',GEO='Geometry and Trigonometry';
const T=(d,k,g)=>({d,l:3,k:K[k],g});

window.MT3=[
/* 1 line and parabola tangent: discriminant */
T(ADV,'nle',()=>{const b=ri(-8,8),m=ri(-6,6),c=ri(-10,10),h=(b-m);if(h%2||h===0)return null;const n=c-h*h/4;
 return{q:`In the ${X}${Y}-plane, the graph of ${Y} = ${s2(X)}${pmv(b,X)}${pm(c)} and the line ${Y} = ${m===0?'':co(m,X)+' + '}<i>k</i> intersect at exactly one point. What is the value of the constant <i>k</i>?`,n,
 ex:`Set them equal: ${s2(X)}${pmv(b,X)}${pm(c)} = ${m===0?'':co(m,X)+' + '}<i>k</i>, so ${s2(X)}${pmv(b-m,X)} + (${c} − <i>k</i>) = 0. One intersection means the discriminant is 0: (${b-m})<sup>2</sup> − 4(${c} − <i>k</i>) = 0, so ${h*h} = 4(${c} − <i>k</i>), ${c} − <i>k</i> = ${h*h/4}, and <i>k</i> = <b>${N(n)}</b>.`}}),
/* 2 sum of squares of roots */
T(ADV,'nle',()=>{const r=nz(-7,7),s=nz(-7,7);if(r===s)return null;const S=r+s,P=r*s;if(S===0)return null;
 return{q:`If <i>a</i> and <i>b</i> are the two solutions to the equation ${s2(X)}${pmv(-S,X)}${pm(P)} = 0, what is the value of <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>?`,n:r*r+s*s,
 ex:`For ${s2(X)} + <i>Bx</i> + <i>C</i> = 0, the sum of the solutions is −<i>B</i> = ${N(S)} and the product is <i>C</i> = ${N(P)}. Then <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> = (<i>a</i> + <i>b</i>)<sup>2</sup> − 2<i>ab</i> = ${S*S} − 2(${N(P)}) = <b>${r*r+s*s}</b>. (Check: the solutions are ${N(r)} and ${N(s)}.)`}}),
/* 3 exponential: find initial value from two points */
T(ADV,'nlf',()=>{const a=ri(2,12)*pick([1,5]),b=pick([2,3,4]);const p=a*b,q=a*b**3;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = <i>a</i>(<i>b</i>)<sup>${X}</sup>, where <i>a</i> and <i>b</i> are positive constants. If <i>f</i>(1) = ${p} and <i>f</i>(3) = ${q}, what is the value of <i>f</i>(0)?`,n:a,
 ex:`<i>f</i>(3)/<i>f</i>(1) = <i>b</i><sup>2</sup> = ${q}/${p} = ${b*b}, so <i>b</i> = ${b}. Then <i>f</i>(1) = <i>ab</i> = ${p} gives <i>a</i> = ${a}. <i>f</i>(0) = <i>a</i> = <b>${a}</b>.`}}),
/* 4 shifted parabola minimum */
T(ADV,'nlf',()=>{const r=ri(-8,8),s=ri(-8,8);if((s-r)%2||r===s)return null;const k=ri(-9,9),h=nz(-5,5);const m=-(((s-r)/2)**2)+k;
 return{q:`The function <i>f</i> is defined by <i>f</i>(${X}) = (${X}${pm(-r)})(${X}${pm(-s)}). The function <i>g</i> is defined by <i>g</i>(${X}) = <i>f</i>(${X}${pm(-h)})${pm(k)}. What is the minimum value of <i>g</i>(${X})?`,n:m,
 ex:`<i>f</i> has zeros ${N(r)} and ${N(s)}, so its vertex is halfway between them at ${X} = ${N((r+s)/2)}, where <i>f</i> = (${N((r+s)/2-r)})(${N((r+s)/2-s)}) = ${N(-(((s-r)/2)**2))}. Shifting right or left doesn't change the minimum value; adding ${N(k)} does: ${N(-(((s-r)/2)**2))}${pm(k)} = <b>${N(m)}</b>.`}}),
/* 5 rational expression remainder */
T(ADV,'eqx',()=>{const a=nz(-6,6),b=ri(-20,20),c=nz(-9,9);const R=b-a*c;if(R===0)return null;
 return{q:`The expression (${co(a,X)}${pm(b)})/(${X}${pm(c)}) is equivalent to ${N(a)} + <i>R</i>/(${X}${pm(c)}) for all ${X} ≠ ${N(-c)}. What is the value of the constant <i>R</i>?`,n:R,
 ex:`Write the numerator in terms of ${X}${pm(c)}: ${co(a,X)}${pm(b)} = ${N(a)}(${X}${pm(c)})${pm(b-a*c)}. Dividing by ${X}${pm(c)} gives ${N(a)} + (${N(R)})/(${X}${pm(c)}), so <i>R</i> = <b>${N(R)}</b>.`}}),
/* 6 product of binomials, find constant */
T(ADV,'eqx',()=>{const p=ri(2,6),q=nz(-9,9),A=2*p,M=p*q+6,r=3*q;
 return{q:`For constants <i>p</i> and <i>q</i>, (<i>p</i>${X} + 3)(2${X} + <i>q</i>) = ${A}${s2(X)}${pmv(M,X)} + <i>r</i> for all values of ${X}. What is the value of <i>r</i>?`,n:r,
 ex:`Expanding gives 2<i>p</i>${s2(X)} + (<i>pq</i> + 6)${X} + 3<i>q</i>. Matching: 2<i>p</i> = ${A}, so <i>p</i> = ${p}. Then ${p}<i>q</i> + 6 = ${N(M)}, so <i>q</i> = ${N(q)}. So <i>r</i> = 3<i>q</i> = <b>${N(r)}</b>.`}}),
/* 7 mixture system */
T(ALG,'sys',()=>{const p=pick([10,20,30]),q=pick([50,60,70,80]),Tt=pick([10,20,30,40]),x=ri(1,Tt-1),y=Tt-x;const tot=p*x+q*y;if(tot%Tt)return null;const r=tot/Tt;if(r===p||r===q)return null;
 return{q:`A chemist mixes a ${p}% acid solution with a ${q}% acid solution to make ${Tt} liters of a ${r}% acid solution. How many liters of the ${p}% solution does the chemist use?`,n:x,
 ex:`Let <i>a</i> = liters of ${p}% and <i>b</i> = liters of ${q}%. Then <i>a</i> + <i>b</i> = ${Tt} and 0.${String(p).padStart(2,'0')}<i>a</i> + 0.${q}<i>b</i> = 0.${String(r).padStart(2,'0')}(${Tt}) = ${r*Tt/100}. Substituting <i>b</i> = ${Tt} − <i>a</i>: ${p}<i>a</i> + ${q}(${Tt} − <i>a</i>) = ${r*Tt}, so ${q-p}<i>a</i> = ${q*Tt-r*Tt}, and <i>a</i> = <b>${x}</b>.`}}),
/* 8 perpendicular line intercept */
T(ALG,'le2',()=>{const p=nz(-6,6),q=nz(-6,6),c=ri(-12,12),a=nz(-6,6),b=ri(-9,9);
 const bnum=b*p-q*a,bden=p;
 return Object.assign({q:`Line ℓ passes through the point (${N(a)}, ${N(b)}) and is perpendicular to the graph of ${co(p,X)}${pmv(q,Y)} = ${N(c)} in the ${X}${Y}-plane. What is the ${Y}-coordinate of the ${Y}-intercept of line ℓ?`,
 ex:`Solving for ${Y}, the given line has slope ${fr(-p,q)}. A perpendicular slope is the negative reciprocal: ${fr(q,p)}. Using the point: ${N(b)} = ${fr(q,p)}(${N(a)}) + <i>b</i>, so <i>b</i> = ${N(b)} − (${fr(q*a,p)}) = <b>${fr(bnum,bden)}</b>.`},G(bnum,bden))}),
/* 9 linear function composition */
T(ALG,'lf',()=>{const m=nz(-5,5),b=ri(-10,10),x1=ri(-5,5),x2=x1+ri(1,6),k=ri(-6,6),c=nz(-9,9);
 const f=x=>m*x+b;
 return{q:`For the linear function <i>f</i>, <i>f</i>(${N(x1)}) = ${N(f(x1))} and <i>f</i>(${N(x2)}) = ${N(f(x2))}. The function <i>g</i> is defined by <i>g</i>(${X}) = <i>f</i>(2${X})${pm(c)}. What is the value of <i>g</i>(${N(k)})?`,n:f(2*k)+c,
 ex:`Slope = (${N(f(x2))} − ${P(f(x1))})/(${N(x2)} − ${P(x1)}) = ${N(m)}. Then <i>f</i>(${X}) = ${co(m,X)}${pm(b)}. <i>g</i>(${N(k)}) = <i>f</i>(${N(2*k)})${pm(c)} = ${N(f(2*k))}${pm(c)} = <b>${N(f(2*k)+c)}</b>.`}}),
/* 10 inequality word problem with two constraints */
T(ALG,'ineq',()=>{const sw=ri(3,8),lw=sw+ri(4,10),cap=ri(25,60),wmax=ri(200,400);
 let best=-1;for(let L=0;L<=cap;L++){const S=cap-L;if(S*sw+L*lw<=wmax)best=L}if(best<1)return null;
 if((cap-best)*sw+best*lw>wmax)return null;
 return{q:`A shelf can hold at most ${cap} boxes and at most ${wmax} pounds. Small boxes weigh ${sw} pounds each and large boxes weigh ${lw} pounds each. If the shelf is filled with exactly ${cap} boxes, what is the greatest number of large boxes it can hold?`,n:best,
 ex:`Let <i>L</i> = large boxes, so there are ${cap} − <i>L</i> small boxes. Weight: ${sw}(${cap} − <i>L</i>) + ${lw}<i>L</i> ≤ ${wmax}, so ${sw*cap} + ${lw-sw}<i>L</i> ≤ ${wmax}, and <i>L</i> ≤ ${fr(wmax-sw*cap,lw-sw)}. The greatest whole number is <b>${best}</b>.`}}),
/* 11 successive percent change, find original */
T(PS,'pct',()=>{const o=ri(4,40)*25,up=pick([10,20,25,40,50]),dn=pick([10,20,25,30,40]);const f=o*(100+up)*(100-dn)/10000;if(!Number.isInteger(f*100))return null;
 return{q:`The price of a painting increased by ${up}% and then decreased by ${dn}%. The final price was $${f.toLocaleString('en-US',{maximumFractionDigits:2})}. What was the original price, in dollars?`,n:o,
 ex:`Original × ${(100+up)/100} × ${(100-dn)/100} = ${f}. The combined multiplier is ${((100+up)*(100-dn)/10000).toFixed(4).replace(/0+$/,'')}, so the original price is ${f} ÷ ${((100+up)*(100-dn)/10000).toFixed(4).replace(/0+$/,'')} = <b>${o}</b>.`}}),
/* 12 percent of a percent with "what percent" */
T(PS,'pct',()=>{const a=pick([20,25,40,50,60,75,80]),b=pick([120,125,150,160,200,250]);const ans=a*b/100;
 return{q:`The number <i>m</i> is ${b}% of <i>n</i>, and <i>n</i> is ${a}% of <i>p</i>. The number <i>m</i> is what percent of <i>p</i>?`,...G(a*b,100),
 ex:`<i>m</i> = ${b/100}<i>n</i> and <i>n</i> = ${a/100}<i>p</i>, so <i>m</i> = ${b/100} × ${a/100}<i>p</i> = ${a*b/10000}<i>p</i>. That is <b>${fr(a*b,100)}%</b> of <i>p</i>.`}}),
/* 13 rate unit conversion */
T(PS,'rat',()=>{const g=ri(2,12),L=3.785;const lph=+(g*L*60).toFixed(1);
 return{q:`A pump moves water at a rate of ${g} gallons per minute. If 1 gallon is approximately 3.785 liters, how many liters does the pump move in one hour? (Round your answer to the nearest tenth.)`,n:lph,show:String(lph),
 ex:`${g} gal/min × 3.785 L/gal = ${(g*L).toFixed(2)} L/min. × 60 min/hr = ${(g*L*60).toFixed(2)} L/hr, which rounds to <b>${lph}</b>.`}}),
/* 14 mean after removing a value */
T(PS,'d1',()=>{const n=ri(6,15),m=ri(20,90),m2=m+nz(-6,6);const x=n*m-(n-1)*m2;if(x<=0)return null;
 return{q:`The mean of ${n} numbers is ${m}. When one of the numbers is removed, the mean of the remaining ${n-1} numbers is ${m2}. What number was removed?`,n:x,
 ex:`Sum of all ${n} = ${n} × ${m} = ${n*m}. Sum of the remaining ${n-1} = ${n-1} × ${m2} = ${(n-1)*m2}. Removed number = ${n*m} − ${(n-1)*m2} = <b>${x}</b>.`}}),
/* 15 conditional probability from table, reversed condition */
T(PS,'prob',()=>{const a=ri(10,60),b=ri(10,60),c=ri(10,60),d=ri(10,60);
 return Object.assign({q:`A survey asked students whether they prefer studying in the morning or at night.${tb(['','Morning','Night','Total'],[['Juniors',a,b,a+b],['Seniors',c,d,c+d],['Total',a+c,b+d,a+b+c+d]])}If a student who prefers studying at night is selected at random, what is the probability that the student is a senior?`,
 ex:`\"Given\" a night preference, only the Night column counts: ${b+d} students. Of those, ${d} are seniors. Probability = ${d}/${b+d} = <b>${fr(d,b+d)}</b>. (A common mistake is dividing by the number of seniors, ${c+d}.)`},G(d,b+d))}),
/* 16 margin of error to population count */
T(PS,'inf',()=>{const Np=pick([2000,4000,5000,8000,10000]),pc=ri(30,70),moe=pick([3,4,5,6]);const lo=Np*(pc-moe)/100,hi=Np*(pc+moe)/100;
 const inside=Math.round((lo+hi)/2/10)*10+pick([-1,1])*Math.round((hi-lo)/4/10)*10;const out1=Math.round((hi+Np*0.04)/10)*10,out2=Math.round((lo-Np*0.04)/10)*10,out3=Math.round(Np*pc/100*0.5/10)*10;
 if(inside<lo||inside>hi)return null;
 return{q:`A random sample of residents from a town of ${Np.toLocaleString('en-US')} adults found that ${pc}% support a new park, with a margin of error of ${moe} percentage points. Which of the following is a plausible number of adults in the town who support the park?`,c:[inside.toLocaleString('en-US'),out1.toLocaleString('en-US'),out2.toLocaleString('en-US'),out3.toLocaleString('en-US')],
 ex:`The plausible percentage range is ${pc-moe}% to ${pc+moe}%. Of ${Np.toLocaleString('en-US')} adults, that is ${lo.toLocaleString('en-US')} to ${hi.toLocaleString('en-US')}. Only <b>${inside.toLocaleString('en-US')}</b> falls in that range.`}}),
/* 17 cylinder minus hemisphere */
T(GEO,'av',()=>{const r=pick([3,6,9]),h=r+ri(2,12);const k=r*r*h-2*r**3/3;
 return{q:`A solid is made by hollowing out a hemisphere from the top of a right circular cylinder. The hemisphere and the cylinder both have radius ${r}, and the cylinder has height ${h}. The volume of the remaining solid is <i>k</i>π cubic units. What is the value of <i>k</i>?`,n:k,
 ex:`Cylinder: π<i>r</i><sup>2</sup><i>h</i> = ${r*r*h}π. Hemisphere: half of (4/3)π<i>r</i><sup>3</sup> = (2/3)π(${r**3}) = ${2*r**3/3}π. Remaining: ${r*r*h}π − ${2*r**3/3}π = ${k}π, so <i>k</i> = <b>${k}</b>.`}}),
/* 18 similar triangles with parallel segment */
T(GEO,'lat',()=>{const ad=ri(2,9),db=ri(2,9),de=ri(3,12);const bc=de*(ad+db)/ad;
 return Object.assign({q:`In triangle <i>ABC</i>, point <i>D</i> lies on side <i>AB</i> and point <i>E</i> lies on side <i>AC</i> so that segment <i>DE</i> is parallel to side <i>BC</i>. If <i>AD</i> = ${ad}, <i>DB</i> = ${db}, and <i>DE</i> = ${de}, what is the length of <i>BC</i>?`,
 ex:`Because <i>DE</i> ∥ <i>BC</i>, triangle <i>ADE</i> is similar to triangle <i>ABC</i>. <i>AB</i> = ${ad} + ${db} = ${ad+db}, so the scale factor is ${ad+db}/${ad}. <i>BC</i> = ${de} × ${ad+db}/${ad} = <b>${fr(de*(ad+db),ad)}</b>. (Using <i>DB</i> instead of <i>AB</i> is the common trap.)`},G(de*(ad+db),ad))}),
/* 19 right triangle trig perimeter */
T(GEO,'trig',()=>{const t=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),k=ri(2,5),H=t[2]*k;
 return{q:`In right triangle <i>PQR</i>, angle <i>R</i> is a right angle and sin <i>P</i> = ${t[0]}/${t[2]}. If <i>PQ</i> = ${H}, what is the perimeter of triangle <i>PQR</i>?`,n:(t[0]+t[1]+t[2])*k,
 ex:`<i>PQ</i> is the hypotenuse (opposite the right angle). sin <i>P</i> = opposite/hypotenuse, so <i>QR</i> = ${t[0]}/${t[2]} × ${H} = ${t[0]*k}. By the Pythagorean theorem, <i>PR</i> = √(${H}<sup>2</sup> − ${t[0]*k}<sup>2</sup>) = ${t[1]*k}. Perimeter = ${H} + ${t[0]*k} + ${t[1]*k} = <b>${(t[0]+t[1]+t[2])*k}</b>.`}}),
/* 20 inscribed angle arc length */
T(GEO,'cir',()=>{const r=ri(3,18),th=pick([15,20,30,36,40,45,60,72,80,90]);const arc=2*th;const k=2*r*arc/360;
 return Object.assign({q:`Points <i>A</i>, <i>B</i>, and <i>C</i> lie on a circle with radius ${r}. Inscribed angle <i>ABC</i> measures ${th}°. The length of minor arc <i>AC</i> is <i>k</i>π. What is the value of <i>k</i>?`,
 ex:`An inscribed angle is half its intercepted arc, so arc <i>AC</i> measures ${arc}°. Arc length = (${arc}/360) × 2π(${r}) = ${/\//.test(fr(2*r*arc,360))?'('+fr(2*r*arc,360)+')':fr(2*r*arc,360)}π, so <i>k</i> = <b>${fr(2*r*arc,360)}</b>.`},G(2*r*arc,360))}),
/* 21 tangent length */
T(GEO,'cir',()=>{const t=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]),k=ri(1,4),sw=Math.random()<.5;const r=(sw?t[1]:t[0])*k,pq=(sw?t[0]:t[1])*k,oq=t[2]*k;
 return{q:`Line ℓ is tangent to a circle with center <i>O</i> at point <i>P</i>. The radius of the circle is ${r}. Point <i>Q</i> lies on line ℓ, and the distance from <i>O</i> to <i>Q</i> is ${oq}. What is the distance from <i>P</i> to <i>Q</i>?`,n:pq,
 ex:`A tangent line is perpendicular to the radius at the point of tangency, so triangle <i>OPQ</i> has a right angle at <i>P</i>, with hypotenuse <i>OQ</i>. <i>PQ</i> = √(${oq}<sup>2</sup> − ${r}<sup>2</sup>) = √${oq*oq-r*r} = <b>${pq}</b>.`}}),
/* 22 scatterplot residual with interpretation */
T(PS,'d2',()=>{const m=pick([1.5,2,2.5,3,3.5,4]),b=ri(5,30),x=ri(4,20),res=nz(-9,9);const pred=+(m*x+b).toFixed(1),act=+(pred+res).toFixed(1);
 return{q:`A line of best fit for a scatterplot is ${Y} = ${m}${X} + ${b}, where ${X} is the number of hours a plant receives artificial light per day and ${Y} is its height, in centimeters, after six weeks. One plant received ${x} hours of light per day and reached a height of ${act} centimeters. What is the difference, in centimeters, between this plant's actual height and the height predicted by the line of best fit? (Actual minus predicted.)`,n:res,
 ex:`Predicted: ${m}(${x}) + ${b} = ${pred}. Residual = actual − predicted = ${act} − ${pred} = <b>${N(res)}</b>.`}})
,
/* 23 scope of conclusions: sampling vs. assignment */
T(PS,'eval',()=>{const ctx=pick([
  ['a new stretching routine','reduces back pain','adults who work at desks in a large city','office workers'],
  ['a vocabulary app','improves test scores','high school students in a large school district','students'],
  ['a high-fiber diet','lowers cholesterol','adults enrolled in a national health plan','adults'],
  ['a mindfulness program','reduces stress','nurses at hospitals in one state','nurses']]);
 const rs=Math.random()<.5,ra=Math.random()<.5,n=pick([200,300,400,600]);
 const how=(rs?`randomly selected ${n} ${ctx[2]}`:`recruited ${n} volunteers from among ${ctx[2]}`)+(ra?`, then randomly assigned half to use ${ctx[0]} and half not to`:`, then let each participant choose whether to use ${ctx[0]}`);
 const S=[`${ctx[0][0].toUpperCase()+ctx[0].slice(1)} ${ctx[1]} for ${ctx[2]}.`,`${ctx[0][0].toUpperCase()+ctx[0].slice(1)} ${ctx[1]} for the participants in the study, but the result may not apply to all ${ctx[2]}.`,`Among ${ctx[2]}, using ${ctx[0]} is associated with the better outcome, but it can't be concluded that it causes the improvement.`,`Among the participants in the study, using ${ctx[0]} is associated with the better outcome, but cause and effect can't be concluded, and the result may not apply to all ${ctx[2]}.`];
 const ci=ra?(rs?0:1):(rs?2:3);const c=[S[ci],...S.filter((_,i)=>i!==ci)];
 return{q:`Researchers ${how}. Those who used ${ctx[0]} showed significantly better results than those who did not. Which conclusion is best supported by the study's design?`,c,
 ex:`Two separate questions: <b>Random assignment</b> to groups (${ra?'yes':'no'}) is what allows a cause-and-effect conclusion. <b>Random selection</b> from the population (${rs?'yes':'no'}) is what allows generalizing to all ${ctx[2]}. ${ra?'Cause and effect is supported':'Only an association is supported'}, and the result ${rs?'can':'cannot'} be generalized to all ${ctx[2]}.`}})
];
/* only hard multi-step older templates keep level 3 */
const keep=new Set([4,5,20,31,32,34,41,48,50,55,62,73,80,81,84,93,96,106,126,145]);
(window.MT||[]).concat(window.MT2||[]).forEach((t,i)=>{if(t.l===3&&!keep.has(i))t.l=2});
})();
