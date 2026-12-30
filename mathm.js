/* Practice 7 missed-question set, Math: three new templates for each math question missed on SAT Practice 7
   (Algebra Q21, Geometry Q12, Algebra Q13, Algebra Q15, Advanced Math Q16, Advanced Math Q18, Algebra Q20).
   Each template keeps the original's skill, answer type, difficulty and trap; numbers change on every attempt.
   _v holds the raw numbers so tests can re-solve each question a second, independent way.
   Needs mathp1.js loaded first (it defines window.MATH_SKILLS). */
(()=>{
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const N=x=>x<0?'−'+(-x):String(x);
const fr=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q);p/=g;q/=g;return q===1?N(p):N(p)+'/'+q};
const FR=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q);p/=g;q/=g;if(q===1)return N(p);return (p<0?'−':'')+'<sup>'+Math.abs(p)+'</sup>⁄<sub>'+q+'</sub>'};
const G=(p,q=1)=>{if(q<0){p=-p;q=-q}const n=p/q;return Number.isInteger(n)?{n}:{n,show:fr(p,q)+' (or '+(+n.toFixed(4))+')'}};
const com=n=>n.toLocaleString('en-US');
const tb=(h,rows)=>'<table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table>';
const dist=a=>new Set(a.map(String)).size===a.length;
const K=window.MATH_SKILLS;
const ALG='Algebra',ADV='Advanced Math',GEO='Geometry and Trigonometry';
const S=(src,d,l,k,g)=>({d,l,k:K[k],g,src});
const X='<i>x</i>',Y='<i>y</i>',R='<i>r</i>',Sv='<i>s</i>',deg='°';
const why=(right,wrong)=>right+'<br><b>Why the others are wrong:</b><br>'+wrong.map(w=>'• '+w).join('<br>');
/* coefficient·variable, with fractions: term(-6,7,R) → −⁶⁄₇r */
const term=(p,q,v)=>{if(p===0)return '';const f=FR(p,q);return (f==='1'?'':f==='−1'?'−':f)+v};
/* a·r/b + c/d written the way the SAT writes it */
const lin=(p,q,c,d,v)=>{const t=term(p,q,v);if(c===0)return t||'0';const cf=FR(Math.abs(c),d);return t?t+(c*d>0?' + ':' − ')+cf:FR(c,d)};
const lin2=(ax,v1,by,v2)=>`${ax===1?'':ax===-1?'−':N(ax)}${v1}${by<0?' − ':' + '}${Math.abs(by)===1?'':Math.abs(by)}${v2}`;
window.MTM=[
/* ===== Missed Algebra Q21 · interpreting an x-intercept · trap: picking the slope or y-intercept meaning ===== */
S('P7-M21',ALG,2,'lf',()=>{const a=ri(2,9),b=ri(3,30);if(gcd(a,b)===a)return null;const xi=FR(-b,a);
 const C=[`When <i>f</i>(<i>x</i>) = 0, the number is ${xi}.`,`When the number is 0, <i>f</i>(<i>x</i>) = ${b}.`,`<i>f</i>(<i>x</i>) increases by ${b} for each increase of 1 in the number.`,`<i>f</i>(<i>x</i>) increases by ${a} for each increase of 1 in the number.`];
 return{q:`The function <i>f</i> is defined as ${b} more than ${a} times a number <i>x</i>. If <i>y</i> = <i>f</i>(<i>x</i>) is graphed in the <i>xy</i>-plane, what is the best interpretation of the <i>x</i>-intercept of the graph?`,c:C,_v:{t:'xint',a,b},
  ex:why(`<i>f</i>(<i>x</i>) = ${a}<i>x</i> + ${b}. The <i>x</i>-intercept is where the graph crosses the <i>x</i>-axis, so <i>y</i> = <i>f</i>(<i>x</i>) = 0: ${a}<i>x</i> + ${b} = 0 → <i>x</i> = ${xi}.`,
  [`"When the number is 0, <i>f</i>(<i>x</i>) = ${b}": that's the <i>y</i>-intercept (where <i>x</i> = 0), not the <i>x</i>-intercept.`,`"increases by ${b}": ${b} is the constant term, not a rate, so it doesn't describe how <i>f</i> changes.`,`"increases by ${a}": that's the slope, not the <i>x</i>-intercept.`])}}),
S('P7-M21',ALG,2,'lf',()=>{const a=ri(2,8),b=ri(5,40);if(b%a===0)return null;const xi=FR(b,a);
 const C=[`When <i>g</i>(<i>x</i>) = 0, the number is ${xi}.`,`When the number is 0, <i>g</i>(<i>x</i>) = ${N(-b)}.`,`<i>g</i>(<i>x</i>) decreases by ${b} for each increase of 1 in the number.`,`<i>g</i>(<i>x</i>) increases by ${a} for each increase of 1 in the number.`];
 return{q:`The function <i>g</i> is defined as ${b} less than ${a} times a number <i>x</i>. If <i>y</i> = <i>g</i>(<i>x</i>) is graphed in the <i>xy</i>-plane, what is the best interpretation of the <i>x</i>-intercept of the graph?`,c:C,_v:{t:'xint',a,b:-b},
  ex:why(`"${b} less than ${a} times <i>x</i>" means <i>g</i>(<i>x</i>) = ${a}<i>x</i> − ${b}. At the <i>x</i>-intercept, <i>g</i>(<i>x</i>) = 0: ${a}<i>x</i> = ${b} → <i>x</i> = ${xi}.`,
  [`"When the number is 0…": that's the <i>y</i>-intercept, where <i>x</i> = 0.`,`"decreases by ${b}": the graph goes up, not down, and ${b} isn't the rate of change.`,`"increases by ${a}": that's the slope's meaning, not the <i>x</i>-intercept's.`])}}),
S('P7-M21',ALG,2,'lf',()=>{const r=ri(3,12),t=ri(6,25),h=r*t;
 const C=[`The tank is empty after ${t} minutes.`,`The tank held ${h} liters when it began draining.`,`The tank loses ${r} liters each minute.`,`After 1 minute, the tank holds ${h-r} liters.`];
 return{q:`A tank is being drained at a constant rate. The function <i>V</i>(<i>t</i>) = ${h} − ${r}<i>t</i> gives the volume of water, in liters, in the tank <i>t</i> minutes after draining began. If <i>y</i> = <i>V</i>(<i>t</i>) is graphed in the <i>ty</i>-plane, what is the best interpretation of the <i>t</i>-intercept of the graph?`,c:C,_v:{t:'tank',r,h},
  ex:why(`The <i>t</i>-intercept is where <i>V</i>(<i>t</i>) = 0, so the tank holds 0 liters: ${h} − ${r}<i>t</i> = 0 → <i>t</i> = ${t}. The tank is empty after ${t} minutes.`,
  [`"held ${h} liters when it began": that's the <i>y</i>-intercept (<i>t</i> = 0).`,`"loses ${r} liters each minute": that's the slope.`,`"After 1 minute…": that's just one point on the graph, not where it crosses the <i>t</i>-axis.`])}}),
/* ===== Missed Geometry Q12 · parallel line in a right triangle · fill-in · trap: stopping at the acute angle instead of its supplement ===== */
S('P7-G12',GEO,3,'lat',()=>{const th=ri(25,72),L=pick([['A','B','C','D','E'],['J','K','L','M','N'],['R','S','T','U','V']]);const[a,b,c,p,q]=L;
 return{q:`In triangle ${a}${b}${c}, angle ${b} is a right angle, point ${p} lies on <span style="text-decoration:overline">${a}${c}</span>, and point ${q} lies on <span style="text-decoration:overline">${b}${c}</span> such that <span style="text-decoration:overline">${p}${q}</span> is parallel to <span style="text-decoration:overline">${a}${b}</span>. If the measure of angle ${a}${c}${b} is ${th}${deg}, what is the measure, in degrees, of angle ${a}${p}${q}?`,n:90+th,_v:{t:'tri1',th},
  ex:`Angle ${b} = 90${deg} and angle ${c} = ${th}${deg}, so angle ${a} = ${90-th}${deg}. Because ${p}${q} ∥ ${a}${b}, angle ${c}${p}${q} = angle ${c}${a}${b} = ${90-th}${deg} (corresponding angles). Angles ${a}${p}${q} and ${c}${p}${q} sit on the straight line ${a}${c}, so angle ${a}${p}${q} = 180 − ${90-th} = <b>${90+th}</b>. Trap: ${90-th} is the angle on the other side of ${p}; the question asks for the obtuse one.`}}),
S('P7-G12',GEO,3,'lat',()=>{const al=ri(20,68);
 return{q:`In right triangle FGH, angle G is a right angle. Point P lies on <span style="text-decoration:overline">FH</span> and point Q lies on <span style="text-decoration:overline">GH</span> such that <span style="text-decoration:overline">PQ</span> is parallel to <span style="text-decoration:overline">FG</span>. If the measure of angle GFH is ${al}${deg}, what is the measure, in degrees, of angle FPQ?`,n:180-al,_v:{t:'tri2',al},
  ex:`Because PQ ∥ FG, angle HPQ = angle HFG = ${al}${deg} (corresponding angles). Angles FPQ and HPQ form a straight line along FH, so angle FPQ = 180 − ${al} = <b>${180-al}</b>. Trap: ${al} is the angle on the other side of P.`}}),
S('P7-G12',GEO,3,'lat',()=>{const th=ri(22,70);
 return{q:`In triangle KLM, angle L is a right angle. Point P lies on <span style="text-decoration:overline">KM</span> and point Q lies on <span style="text-decoration:overline">KL</span> such that <span style="text-decoration:overline">PQ</span> is parallel to <span style="text-decoration:overline">LM</span>. If the measure of angle KML is ${th}${deg}, what is the measure, in degrees, of angle MPQ?`,n:180-th,_v:{t:'tri3',th},
  ex:`Because PQ ∥ LM, angle KPQ = angle KML = ${th}${deg} (corresponding angles). Angles MPQ and KPQ form a straight line along KM, so angle MPQ = 180 − ${th} = <b>${180-th}</b>. Trap: stopping at ${th}.`}}),
/* ===== Missed Algebra Q13 · inequality from consecutive odd/even integers · trap: steps of 1 instead of 2, and "at most / less than" ===== */
...[['odd',4,[1,3],'at most','less than'],['even',4,[2,4],'at most','less than'],['odd',3,[1,2],'at least','more than']].map(([kind,n,[i,j],am,lm])=>S('P7-A13',ALG,3,'ineq',()=>{
 const m=ri(3,15),d=ri(8,40),last=n,off=k=>2*(k-1),off1=k=>k-1,ordw=['first','second','third','fourth'];
 const op=am==='at most'?'≤':'≥',opR=op==='≤'?'≥':'≤',sg=lm==='less than'?'−':'+';
 const T=(o,k)=>o(k)===0?X:`(${X} + ${o(k)})`,sumS=o=>`${T(o,i)===X?X:T(o,i).replace(/[()]/g,'')} + ${T(o,j)}`.replace(/^/, '');
 const L=o=>`${m}(${X} + ${o(last)})`,Rt=o=>`${X} + ${T(o,j)}`;
 const rhs=o=>i===1?`${X} + ${T(o,j)}`:`${T(o,i)} + ${T(o,j)}`;
 const right=`${L(off)} ${op} ${rhs(off)} ${sg} ${d}`;
 const flip=sg==='−'?`${L(off)} ${opR} ${d} − (${rhs(off)})`:`${L(off)} ${opR} ${d} + (${rhs(off)})`;
 const C=[right,flip,`${L(off1)} ${op} ${rhs(off1)} ${sg} ${d}`,sg==='−'?`${L(off1)} ${opR} ${d} − (${rhs(off1)})`:`${L(off1)} ${opR} ${d} + (${rhs(off1)})`];if(!dist(C))return null;
 return{q:`In a set of ${n} consecutive ${kind} integers, ordered from least to greatest, the first integer is represented by ${X}. The product of ${m} and the ${ordw[last-1]} ${kind} integer is ${am} ${d} ${lm} the sum of the ${ordw[i-1]} and ${ordw[j-1]} ${kind} integers. Which inequality represents this situation?`,c:C,_v:{t:'cons',m,d,i,j,last,op,sg},
  ex:why(`Consecutive ${kind} integers go up by 2: ${X}, ${X} + 2, ${X} + 4${n>3?`, ${X} + 6`:''}. So the ${ordw[last-1]} is ${X} + ${off(last)} and the product is ${L(off)}. "${d} ${lm} the sum" is (sum) ${sg} ${d}, and "${am}" means ${op}. Result: ${right}.`,
  [`"${flip}": "${d} ${lm} the sum" means you ${sg==='−'?'subtract '+d+' from':'add '+d+' to'} the sum, not ${sg==='−'?'subtract the sum from '+d:'the other way around'}, and the inequality sign is reversed.`,`The one with ${X} + ${off1(last)}: ${kind} integers go up by 2, not 1, so the ${ordw[last-1]} is ${X} + ${off(last)}.`,`The last one makes both mistakes: steps of 1 and a reversed translation.`])}})),
/* ===== Missed Algebra Q15 · linear relationship from a table with a constant s · trap: swapping s and the slope number ===== */
S('P7-A15',ALG,3,'le2',()=>{const p=ri(2,7),c=ri(10,40);if(p===c)return null;const xs=[-2,-1,1],ys=xs.map(a=>c-p*a);
 const C=[`${p}${X} + ${Sv}${Y} = ${c}${Sv}`,`${Sv}${X} + ${p}${Y} = ${c}${Sv}`,`${p}${X} + ${Sv}${Y} = ${c}`,`${Sv}${X} + ${p}${Y} = ${c}`];
 return{q:`${tb([X,Y],xs.map((a,k)=>[a===-1?'−'+Sv:a===1?Sv:N(a)+Sv,ys[k]]))}The table shows three values of ${X} and their corresponding values of ${Y}, where ${Sv} is a positive constant. There is a linear relationship between ${X} and ${Y}. Which of the following equations represents this relationship?`,c:C,_v:{t:'tab',xs,ys,p,c,sign:1},
  ex:why(`Slope = (${ys[1]} − ${ys[0]}) / (−${Sv} − (−2${Sv})) = ${N(-p)}/${Sv}. At ${X} = 0 (halfway between −${Sv} and ${Sv}), ${Y} = ${c}. So ${Y} = −(${p}/${Sv})${X} + ${c}. Multiply by ${Sv}: ${Sv}${Y} = −${p}${X} + ${c}${Sv} → ${p}${X} + ${Sv}${Y} = ${c}${Sv}.`,
  [`"${Sv}${X} + ${p}${Y} = ${c}${Sv}": swaps ${Sv} and ${p}. That gives slope −${Sv}/${p}, not −${p}/${Sv}.`,`"…= ${c}": forgets to multiply ${c} by ${Sv} too when clearing the fraction.`,`"${Sv}${X} + ${p}${Y} = ${c}": both mistakes at once.`])}}),
S('P7-A15',ALG,3,'le2',()=>{const p=ri(2,8),c=ri(4,30);if(p===c)return null;const xs=[-1,1,3],ys=xs.map(a=>c+p*a);
 const C=[`${Sv}${Y} − ${p}${X} = ${c}${Sv}`,`${p}${Y} − ${Sv}${X} = ${c}${Sv}`,`${Sv}${Y} − ${p}${X} = ${c}`,`${p}${Y} − ${Sv}${X} = ${c}`];
 return{q:`${tb([X,Y],xs.map((a,k)=>[a===-1?'−'+Sv:a===1?Sv:N(a)+Sv,ys[k]]))}For the values in the table, ${Sv} is a positive constant, and the relationship between ${X} and ${Y} is linear. Which equation represents this relationship?`,c:C,_v:{t:'tab',xs,ys,p,c,sign:-1},
  ex:why(`From ${X} = −${Sv} to ${X} = ${Sv}, ${Y} rises ${2*p} over a run of 2${Sv}, so slope = ${p}/${Sv}. Halfway (${X} = 0), ${Y} = ${c}. So ${Y} = (${p}/${Sv})${X} + ${c} → ${Sv}${Y} = ${p}${X} + ${c}${Sv} → ${Sv}${Y} − ${p}${X} = ${c}${Sv}.`,
  [`"${p}${Y} − ${Sv}${X} = ${c}${Sv}": swaps ${Sv} and ${p}, giving slope ${Sv}/${p}.`,`"${Sv}${Y} − ${p}${X} = ${c}": the ${c} also has to be multiplied by ${Sv}.`,`"${p}${Y} − ${Sv}${X} = ${c}": both mistakes.`])}}),
S('P7-A15',ALG,3,'le2',()=>{const p=ri(2,6),c=ri(12,45);if(p===c)return null;const xs=[1,2,4],ys=xs.map(a=>c-p*a);
 const C=[`${p}${X} + ${Sv}${Y} = ${c}${Sv}`,`${Sv}${X} + ${p}${Y} = ${c}${Sv}`,`${p}${X} + ${Sv}${Y} = ${c}`,`${Sv}${X} + ${p}${Y} = ${c}`];
 return{q:`${tb([X,Y],xs.map((a,k)=>[a===1?Sv:a+Sv,ys[k]]))}In the table, ${Sv} is a positive constant, and ${Y} is a linear function of ${X}. Which equation represents the relationship between ${X} and ${Y}?`,c:C,_v:{t:'tab',xs,ys,p,c,sign:1},
  ex:why(`From ${X} = ${Sv} to ${X} = 2${Sv}, ${Y} drops by ${p}, so slope = −${p}/${Sv}. Going back one more step of ${Sv} to ${X} = 0 adds ${p}: ${Y}-intercept = ${ys[0]} + ${p} = ${c}. So ${Y} = −(${p}/${Sv})${X} + ${c} → ${p}${X} + ${Sv}${Y} = ${c}${Sv}.`,
  [`"${Sv}${X} + ${p}${Y} = ${c}${Sv}": swaps ${Sv} and ${p}.`,`"…= ${c}": forgets to multiply ${c} by ${Sv}.`,`"${Sv}${X} + ${p}${Y} = ${c}": both mistakes.`])}}),
/* ===== Missed Advanced Math Q16 · line and parabola with exactly one solution · fill-in · trap: not eliminating y and setting the discriminant to 0 ===== */
S('P7-V16',ADV,3,'nle',()=>{const a=ri(5,40),b=-ri(2,9);const kn=(b-1)**2+4*a,k=G(kn,8);
 return Object.assign({q:`<i>y</i> + <i>k</i> = <i>x</i> + ${a}<br><i>y</i> − <i>k</i> = <i>x</i><sup>2</sup> − ${-b}<i>x</i><br><br>In the given system of equations, <i>k</i> is a constant. The system has exactly one distinct real solution. What is the value of <i>k</i>?`,_v:{t:'disc',A:1,B:b-1,C0:-a,Ck:2,y1:(x,k)=>x+a-k,y2:(x,k)=>x*x+b*x+k},
  ex:`Solve both for <i>y</i>: <i>y</i> = <i>x</i> + ${a} − <i>k</i> and <i>y</i> = <i>x</i><sup>2</sup> − ${-b}<i>x</i> + <i>k</i>. Set them equal: <i>x</i><sup>2</sup> − ${1-b}<i>x</i> + 2<i>k</i> − ${a} = 0. Exactly one solution means the discriminant is 0: ${(1-b)**2} − 4(2<i>k</i> − ${a}) = 0 → 8<i>k</i> = ${kn} → <i>k</i> = <b>${k.show||k.n}</b>.<br><b>Desmos:</b> type both equations with <i>k</i> as a slider, then drag <i>k</i> until the line just touches the parabola at one point.`},k)}),
S('P7-V16',ADV,3,'nle',()=>{const b=ri(-9,9),c=ri(-12,12),m=ri(-6,6);if(b===m)return null;const kn=4*c-(b-m)**2,k=G(kn,4);
 const t=(v,s)=>v===0?'':(v>0?' + ':' − ')+(Math.abs(v)===1&&s?'':Math.abs(v))+s;
 return Object.assign({q:`<i>y</i> = <i>x</i><sup>2</sup>${t(b,'<i>x</i>')}${t(c,'')}<br><i>y</i> = ${m===0?'':(m===1?'':m===-1?'−':N(m))+'<i>x</i> + '}<i>k</i><br><br>In the system of equations above, <i>k</i> is a constant. If the system has exactly one real solution, what is the value of <i>k</i>?`,_v:{t:'disc',A:1,B:b-m,C0:c,Ck:-1,y1:(x,k)=>m*x+k,y2:(x,k)=>x*x+b*x+c},
  ex:`Set the two expressions for <i>y</i> equal: <i>x</i><sup>2</sup>${t(b-m,'<i>x</i>')} + ${c<0?'('+N(c)+')':c} − <i>k</i> = 0. One real solution means discriminant = 0: (${b-m})<sup>2</sup> − 4(${c} − <i>k</i>) = 0 → 4<i>k</i> = ${kn} → <i>k</i> = <b>${k.show||k.n}</b>.<br><b>Desmos:</b> graph both with a <i>k</i> slider and find where the line is tangent to the parabola.`},k)}),
S('P7-V16',ADV,3,'nle',()=>{const a=ri(3,30),b=ri(2,10),q=pick([2,3]);const kn=4*q*a-(b+1)**2,kd=8*q,k=G(kn,kd);
 return Object.assign({q:`<i>y</i> − <i>k</i> = −<i>x</i> − ${a}<br><i>y</i> + <i>k</i> = ${q}<i>x</i><sup>2</sup> + ${b}<i>x</i><br><br>In the given system of equations, <i>k</i> is a constant. The system has exactly one distinct real solution. What is the value of <i>k</i>?`,_v:{t:'disc',A:q,B:b+1,C0:a,Ck:-2,y1:(x,k)=>-x-a+k,y2:(x,k)=>q*x*x+b*x-k},
  ex:`Solve for <i>y</i>: <i>y</i> = −<i>x</i> − ${a} + <i>k</i> and <i>y</i> = ${q}<i>x</i><sup>2</sup> + ${b}<i>x</i> − <i>k</i>. Set equal: ${q}<i>x</i><sup>2</sup> + ${b+1}<i>x</i> + ${a} − 2<i>k</i> = 0. Discriminant = 0: ${(b+1)**2} − 4(${q})(${a} − 2<i>k</i>) = 0 → ${(b+1)**2} − ${4*q*a} + ${8*q}<i>k</i> = 0 → ${8*q}<i>k</i> = ${N(kn)} → <i>k</i> = <b>${k.show||k.n}</b>.<br><b>Desmos:</b> enter both equations, add a <i>k</i> slider, and drag until the line touches the parabola once.`},k)}),
/* ===== Missed Advanced Math Q18 · quadratic from a rectangle's area · trap: x is the longer side, so the other side is x − d ===== */
S('P7-V18',ADV,2,'nle',()=>{const d=ri(6,30),A=ri(400,3200);
 const C=[`0 = ${X}<sup>2</sup> − ${d}${X} − ${com(A)}`,`0 = ${X}<sup>2</sup> − ${d}${X} + ${com(A)}`,`0 = ${X}<sup>2</sup> + ${d}${X} − ${com(A)}`,`0 = ${X}<sup>2</sup> + ${d}${X} + ${com(A)}`];
 return{q:`The area of a rectangular rug is ${com(A)} square inches. The rug's length ${X}, in inches, is ${d} inches longer than its width, in inches. Which equation represents this situation?`,c:C,_v:{t:'rect',sgn:-1,d,A,mult:1},
  ex:why(`${X} is the length, the <i>longer</i> side, so the width is ${X} − ${d}. Area: ${X}(${X} − ${d}) = ${com(A)} → ${X}<sup>2</sup> − ${d}${X} − ${com(A)} = 0.`,
  [`"+ ${com(A)}": subtracting the area to one side gives −${com(A)}, not +.`,`"+ ${d}${X} − ${com(A)}": uses ${X} + ${d} for the width. That would make the width longer than the length.`,`"+ ${d}${X} + ${com(A)}": both sign mistakes.`])}}),
S('P7-V18',ADV,2,'nle',()=>{const d=ri(4,25),A=ri(150,2400);
 const C=[`0 = <i>w</i><sup>2</sup> + ${d}<i>w</i> − ${com(A)}`,`0 = <i>w</i><sup>2</sup> − ${d}<i>w</i> − ${com(A)}`,`0 = <i>w</i><sup>2</sup> + ${d}<i>w</i> + ${com(A)}`,`0 = <i>w</i><sup>2</sup> − ${d}<i>w</i> + ${com(A)}`];
 return{q:`A rectangular garden has an area of ${com(A)} square feet. Its length is ${d} feet longer than its width <i>w</i>, in feet. Which equation represents this situation?`,c:C,_v:{t:'rect',sgn:1,d,A,mult:1},
  ex:why(`This time the variable is the <i>shorter</i> side, so the length is <i>w</i> + ${d}. Area: <i>w</i>(<i>w</i> + ${d}) = ${com(A)} → <i>w</i><sup>2</sup> + ${d}<i>w</i> − ${com(A)} = 0. Always check which side the variable names.`,
  [`"− ${d}<i>w</i> − ${com(A)}": uses <i>w</i> − ${d} for the length, but the length is longer than <i>w</i>.`,`"+ ${com(A)}": moving the area to the other side makes it −${com(A)}.`,`"− ${d}<i>w</i> + ${com(A)}": both mistakes.`])}}),
S('P7-V18',ADV,2,'nle',()=>{const d=ri(5,24),A=ri(300,2800);
 const C=[`0 = ${X}<sup>2</sup> − ${d}${X} − ${com(A)}`,`0 = ${X}<sup>2</sup> + ${d}${X} − ${com(A)}`,`0 = ${X}<sup>2</sup> − ${d}${X} + ${com(A)}`,`0 = ${X}<sup>2</sup> + ${d}${X} + ${com(A)}`];
 return{q:`A rectangular poster has an area of ${com(A)} square centimeters. Its width is ${d} centimeters less than its length ${X}, in centimeters. Which equation represents this situation?`,c:C,_v:{t:'rect',sgn:-1,d,A,mult:1},
  ex:why(`Width = ${X} − ${d}. Area: ${X}(${X} − ${d}) = ${com(A)} → ${X}<sup>2</sup> − ${d}${X} − ${com(A)} = 0.`,
  [`"+ ${d}${X}": that uses ${X} + ${d} for the width, but the width is <i>less</i> than ${X}.`,`"+ ${com(A)}": moving the area over makes it −${com(A)}.`,`"+ ${d}${X} + ${com(A)}": both mistakes.`])}}),
/* ===== Missed Algebra Q20 · same line twice, point for every r · trap: x/y order, and only testing r = 0 ===== */
...[0,1,2].map(v=>S('P7-A20',ALG,3,'sys',()=>{
 const a=ri(2,9),b=ri(2,9),c=ri(1,12),k=ri(2,5);if(a===b||gcd(a,b)>1)return null;
 /* the right point puts y=r (form 0) or x=r (form 1) */
 const f=v===1?1:0;
 const right=f===0?`(${lin(-b,a,c,a,R)}, ${R})`:`(${R}, ${lin(-a,b,c,b,R)})`;
 const swapped=f===0?`(${R}, ${lin(-b,a,c,a,R)})`:`(${lin(-a,b,c,b,R)}, ${R})`;
 const signFlip=f===0?`(${R}, ${lin(a,b,c,b,R)})`:`(${lin(b,a,c,a,R)}, ${R})`;
 const junk=`(${R}/${k} + ${c}, −${R}/${k} + ${k*c})`;
 const C=[right,swapped,signFlip,junk];if(!dist(C))return null;
 const e1=`${lin2(a,X,b,Y)} = ${c}`,e2=v===2?`${k*b}${Y} = ${k*c} − ${k*a}${X}`:`${lin2(k*a,X,k*b,Y)} = ${k*c}`;
 return{q:`${e1}<br>${e2}<br><br>For each real number ${R}, which of the following points lies on the graph of each equation in the <i>xy</i>-plane for the given system?`,c:C,_v:{t:'dep',a,b,c,k,f},
  ex:why(`The second equation is just the first multiplied by ${k}${v===2?' (and rearranged)':''}, so both are the same line and every point on ${e1} works. ${f===0?`Let ${Y} = ${R}: ${a}${X} = ${c} − ${b}${R} → ${X} = ${lin(-b,a,c,a,R)}.`:`Let ${X} = ${R}: ${b}${Y} = ${c} − ${a}${R} → ${Y} = ${lin(-a,b,c,b,R)}.`} Check with two values of ${R}, not just ${R} = 0.`,
  [`"${swapped}": the right expression, but in the wrong coordinate. It solves for ${f===0?X:Y} and then puts it in the ${f===0?Y:X} slot.`,`"${signFlip}": passes the ${R} = 0 check, but the slope has the wrong sign and size, so it fails for ${R} = 1.`,`"${junk}": plug in ${R} = 0 and it doesn't satisfy ${e1}.`])}}))
];
})();
