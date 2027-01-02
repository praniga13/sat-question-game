/* Question-bank set: Equivalent expressions */
(()=>{const{ri,pick,nz,N,com,FR,G,V,x,y,sum,why,MC,SP,T,add,gcd,tb,plot,money,name}=QL;const L='eqx';
const X=(n,v)=>{v=v||x;return n===0?'':n===1?v:v+'<sup>'+n+'</sup>'};
/* polynomial from coefficient array, highest degree first */
const Pn=(a,v)=>sum(a.map((c,i)=>[c,X(a.length-1-i,v)]));
const pm=(a,b)=>{const r=Array(a.length+b.length-1).fill(0);a.forEach((p,i)=>b.forEach((q,j)=>r[i+j]+=p*q));return r};
const pad=(a,n)=>Array(n-a.length).fill(0).concat(a);
const padd=(a,b,s)=>{const n=Math.max(a.length,b.length);a=pad(a,n);b=pad(b,n);return a.map((v,i)=>v+(s||1)*b[i])};
const bin=(p,v)=>`(${v||x} ${p<0?'−':'+'} ${Math.abs(p)})`;

/* ---- combine like terms / add & subtract polynomials ---- */
const comb3=(src,l)=>[
T(src,l,L,()=>{const A=[nz(-9,9),nz(-9,9),nz(-9,9)],B=[nz(-9,9),nz(-9,9),nz(-9,9)];const sub=l>1||pick([true,false]);const C=padd(A,B,sub?-1:1);const W1=sub?[A[0]-B[0],A[1]+B[1],A[2]+B[2]]:[A[0]+B[0],A[1]+B[1],A[2]-B[2]];const W2=sub?padd(A,B,1):[A[0]*B[0],A[1]+B[1],A[2]+B[2]];const W3=sub?[A[0]-B[0],A[1]-B[1],A[2]+B[2]]:[A[0]+B[0],A[1]-B[1],A[2]+B[2]];return MC(`Which expression is equivalent to (${Pn(A)}) ${sub?'−':'+'} (${Pn(B)})?`,[Pn(C),Pn(W1),Pn(W2),Pn(W3)],why(sub?`Distribute the minus sign to every term of the second polynomial, then combine like terms.`:`Combine like terms.`,sub?[`Only negates the first term.`,`Adds instead of subtracting.`,`Forgets to negate the constant.`]:[`Sign error on the constant.`,`Multiplies the leading coefficients.`,`Sign error on the ${x}-term.`]))}),
T(src,l,L,()=>{const a=ri(2,15),b=ri(2,15),c=ri(2,15),d=ri(2,15),e=ri(1,9);return MC(`Which expression is equivalent to ${a}${x} + ${b}${x} + ${c}${y} + ${d}${y} + ${e}?`,[`${a+b}${x} + ${c+d}${y} + ${e}`,`${a+b+c+d}${x}${y} + ${e}`,`${a+b}${x} + ${c+d+e}${y}`,`${a*b}${x} + ${c*d}${y} + ${e}`],why(`Only like terms combine: ${x}-terms and ${y}-terms separately.`,[`${x} and ${y} terms aren't like terms.`,`The constant isn't a ${y}-term.`,`Multiplies coefficients.`]))}),
T(src,l,L,()=>{const a=nz(-9,9),b=nz(-12,12),c=nz(-9,9),d=nz(-12,12),n=pick([2,3,4]);const ask=pick(['k','s']);return SP(`(${Pn([a,0,b].slice(3-n<0?0:0)).replace(/.*/,'')}${sum([[a,X(n)],[b,'']])}) − (${sum([[c,X(n)],[d,'']])})<br>The given expression is equivalent to ${V('k')}${X(n)} + ${V('m')}, where ${V('k')} and ${V('m')} are constants. What is the value of ${ask==='k'?V('k'):V('k')+' + '+V('m')}?`,ask==='k'?a-c:a-c+b-d,`${V('k')} = ${N(a)} − (${N(c)}) = ${N(a-c)}; ${V('m')} = ${N(b)} − (${N(d)}) = ${N(b-d)}.`)})];

/* ---- distribute ---- */
const dist3=(src,l)=>[
T(src,l,L,()=>{const k=ri(2,25),c=nz(-12,12),n=pick([1,2,3]);return MC(`Which expression is equivalent to ${k}(${sum([[1,X(n)],[c,'']])})?`,[sum([[k,X(n)],[k*c,'']]),sum([[k,X(n)],[c,'']]),sum([[k,X(n)],[k+c,'']]),sum([[k,X(n)],[c-k,'']])],why(`Multiply both terms by ${k}.`,[`Multiplies only the first term.`,`Adds ${k} instead of multiplying.`,`Subtracts ${k}.`]))}),
T(src,l,L,()=>{const k=ri(2,6),c=nz(-9,9),e=pick([1,2]);const a=V('a');return MC(`Which expression is equivalent to ${k}${X(e,a)}(${a} ${c<0?'−':'+'} ${Math.abs(c)})?`,[sum([[k,X(e+1,a)],[k*c,X(e,a)]]),sum([[k,X(e+1,a)],[c,'']]),`${N(k+Math.abs(c)+1)}${X(e+1,a)}`,sum([[k,X(2*e,a)],[k*c,X(e,a)]])],why(`${k}${X(e,a)} · ${a} = ${k}${X(e+1,a)}; ${k}${X(e,a)} · ${N(c)} = ${N(k*c)}${X(e,a)}.`,[`Doesn't distribute to ${N(c)}.`,`Adds unlike terms.`,`Multiplies exponents instead of adding.`]))}),
T(src,l,L,()=>{const a=ri(2,9),b=nz(-12,12),k=ri(2,6),c=nz(-9,9);return SP(`The expression ${k}(${a}${x} ${b<0?'−':'+'} ${Math.abs(b)}) ${c<0?'−':'+'} ${Math.abs(c)} is equivalent to ${V('p')}${x} + ${V('q')}, where ${V('p')} and ${V('q')} are constants. What is the value of ${V('q')}?`,k*b+c,`${k}(${N(b)}) + (${N(c)}) = ${N(k*b+c)}.`)})];

/* ---- factor out a GCF ---- */
const gcf3=(src,l)=>[
T(src,l,L,()=>{const g=ri(2,9),p=ri(1,12),q=ri(1,12);if(gcd(p,q)!==1||p===1)return null;const a=g*p,b=g*q;return MC(`Which expression is equivalent to ${a}${X(2)} + ${b}${x}?`,[`${g}${x}(${p}${x} + ${q})`,`${g}${x}(${p}${x} + ${b})`,`${x}(${a}${x} + ${q})`,`${g}${X(2)}(${p} + ${q}${x})`],why(`GCF ${g}${x}: ${g}${x}·${p}${x} = ${a}${X(2)}, ${g}${x}·${q} = ${b}${x}.`,[`Doesn't divide ${b} by ${g}.`,`Doesn't divide ${a} by ${g}.`,`${g}${X(2)} · ${q}${x} = ${g*q}${X(3)}, not ${b}${x}.`]))}),
T(src,l,L,()=>{const k=ri(2,15),m=nz(-12,12),n=pick([2,3,4]);return SP(`The expression ${sum([[k,X(n)],[k*m,'']])} is equivalent to ${V('k')}(${sum([[1,X(n)],[m,'']])}), where ${V('k')} is a constant. What is the value of ${V('k')}?`,k,`${V('k')} · ${X(n)} = ${k}${X(n)} → ${V('k')} = ${k}.`)}),
T(src,l,L,()=>{const g=pick([2,3,5,7]),p=ri(1,9),q=ri(1,20),r=ri(1,9);if(gcd(gcd(p,q),r)!==1||g*q===g||g*r===g)return null;return MC(`Which expression is a factor of ${g*p}${X(2)} + ${g*q}${x} + ${g*r}?`,[N(g),`${g*q}${x}`,`${g*p}${X(2)}`,`${g*r}${x}`],why(`Every coefficient is divisible by ${g}: ${g}(${Pn([p,q,r])}).`,[`The constant ${g*r} has no ${x}.`,`The other terms have no ${X(2)} factor.`,`The constant has no ${x}.`]))})];

/* ---- products ---- */
const prod3=(src,l)=>[
T(src,l,L,()=>{const p=nz(-9,9),a=ri(2,9),q=nz(-9,9);const C=pm([1,p],[a,0,q]);return MC(`Which expression is equivalent to ${bin(p)}(${sum([[a,X(2)],[q,'']])})?`,[Pn(C),Pn([a,a*p+q,0,p*q]),Pn([a,0,q,p*q]),Pn([a,a*p,0,p*q])],why(`${x}·${a}${X(2)} + ${x}·${N(q)} + ${N(p)}·${a}${X(2)} + ${N(p)}·${N(q)} = ${Pn(C)}.`,[`Adds the unlike terms ${N(a*p)}${X(2)} and ${N(q)}${x}.`,`Skips the ${N(a*p)}${X(2)} term.`,`Skips the ${N(q)}${x} term.`]))}),
T(src,l,L,()=>{const m=nz(-9,9),n=nz(-30,30),r=nz(-20,20),s=nz(-9,9);const C=pm([m,n],[r,s]);return SP(`The expression (${sum([[m,x],[n,'']])})(${sum([[r,x],[s,'']])}) is equivalent to ${V('a')}${X(2)} + ${V('b')}${x} + ${V('c')}, where ${V('a')}, ${V('b')}, and ${V('c')} are constants. What is the value of ${V('b')}?`,C[1],`${V('b')} = ${N(m)}(${N(s)}) + ${N(n)}(${N(r)}) = ${N(C[1])}.`)}),
T(src,l,L,()=>{const p=ri(2,7),q=nz(-6,6),r=ri(2,7),s=nz(-6,6),t=nz(-9,9),u=nz(-9,9);const C=padd(pm([p,q],[r,s]),[t,u],-1);return MC(`${V('f')}(${x}) = ${sum([[p,x],[q,'']])}<br>${V('g')}(${x}) = ${sum([[r,x],[s,'']])}<br>${V('h')}(${x}) = ${sum([[t,x],[u,'']])}<br>If ${V('f')}(${x})·${V('g')}(${x}) − ${V('h')}(${x}) = ${V('a')}${X(2)} + ${V('b')}${x} + ${V('c')}, where ${V('a')}, ${V('b')}, and ${V('c')} are constants, what is the value of ${V('b')}?`,[N(C[1]),N(C[1]+2*t),N(p*s+q*r),N(p*r-t)],why(`${V('f')}·${V('g')} has ${x}-coefficient ${N(p*s+q*r)}; subtract ${N(t)}: ${N(C[1])}.`,[`Adds ${V('h')} instead of subtracting.`,`Forgets to subtract ${V('h')}.`,`Uses the ${X(2)} coefficients.`]))})];

/* ---- factoring quadratics ---- */
const factQ3=(src,l)=>[
T(src,l,L,()=>{const r=nz(-12,12),s=nz(-12,12);if(r===s||r===-s)return null;return MC(`Which expression is equivalent to ${Pn([1,-(r+s),r*s])}?`,[`${bin(-r)}${bin(-s)}`,`${bin(r)}${bin(s)}`,`${bin(-r)}${bin(s)}`,`${bin(r)}${bin(-s)}`],why(`Need two numbers with product ${N(r*s)} and sum ${N(-(r+s))}: ${N(-r)} and ${N(-s)}.`,[`Expands to a middle term of ${N(r+s)}${x}: the signs are reversed.`,`Expands to a constant of ${N(-r*s)}.`,`Expands to a constant of ${N(-r*s)}.`]))}),
T(src,l,L,()=>{const a=ri(2,20),b=ri(2,30);if(gcd(a,b)!==1)return null;const k=pick([1,2]);const w=V('w');return MC(`Which expression is equivalent to ${a*a*k*k}${X(2,w)} − ${b*b*k*k}?`,[`(${a*k}${w} − ${b*k})(${a*k}${w} + ${b*k})`,`(${a*k}${w} − ${b*k})(${a*k}${w} − ${b*k})`,`(${a*k}${w} + ${b*k})(${a*k}${w} + ${b*k})`,`(${a*k*k}${w} − ${b})(${a}${w} + ${b*k*k})`],why(`Difference of squares: (${a*k}${w})<sup>2</sup> − ${b*k}<sup>2</sup>.`,[`That's (${a*k}${w} − ${b*k})<sup>2</sup>.`,`That's (${a*k}${w} + ${b*k})<sup>2</sup>.`,`Middle terms don't cancel.`]))}),
T(src,l,L,()=>{const a=pick([2,3,5]),p=nz(-9,9),k=nz(-9,9);if(gcd(a,Math.abs(p))!==1)return null;const C=pm([a,p],[1,k]);return SP(`${Pn(C)}<br>If the given expression is rewritten in the form (${sum([[a,x],[p,'']])})(${x} + ${V('k')}), where ${V('k')} is a constant, what is the value of ${V('k')}?`,k,`Constant term: ${N(p)}·${V('k')} = ${N(p*k)} → ${V('k')} = ${N(k)}.`)})];

/* ---- exponents & radicals ---- */
const exp3=(src,l)=>[
T(src,l,L,()=>{const[m,q,z]=['m','q','z'].map(V);const e=[nz(-5,6),nz(-5,6),nz(-5,6)],f=[nz(-5,6),nz(-5,6),nz(-5,6)];const ex=(v,n)=>n===0?'':n===1?v:`${v}<sup>${N(n)}</sup>`;const mono=a=>ex(m,a[0])+ex(q,a[1])+ex(z,a[2])||'1';if(e.some((v,i)=>v+f[i]===0))return null;return MC(`Which expression is equivalent to (${mono(e)})(${mono(f)}), where ${m}, ${q}, and ${z} are positive?`,[mono(e.map((v,i)=>v+f[i])),mono(e.map((v,i)=>v*f[i])),mono(e.map((v,i)=>v-f[i])),mono(e.map((v,i)=>Math.abs(v)+Math.abs(f[i])))],why(`Add exponents of the same base.`,[`Multiplies exponents.`,`Subtracts exponents.`,`Ignores negative signs.`]))}),
T(src,l,L,()=>{const[h,q]=['h','q'].map(V);const a=ri(6,20),c=ri(1,a-1),b=ri(1,10),d=b+ri(1,12);return MC(`Which expression is equivalent to <sup>${h}<sup>${a}</sup>${q}<sup>${b}</sup></sup>⁄<sub>${h}<sup>${c}</sup>${q}<sup>${d}</sup></sub>, where ${h} > 0 and ${q} > 0?`,[`<sup>${h}<sup>${a-c}</sup></sup>⁄<sub>${q}<sup>${d-b}</sup></sub>`,`${h}<sup>${a-c}</sup>${q}<sup>${d-b}</sup>`,`<sup>${h}<sup>${a+c}</sup></sup>⁄<sub>${q}<sup>${d+b}</sup></sub>`,`<sup>${h}<sup>${a*c}</sup></sup>⁄<sub>${q}<sup>${d*b}</sup></sub>`].filter((v,i,A)=>A.indexOf(v)===i).length===4?[`<sup>${h}<sup>${a-c}</sup></sup>⁄<sub>${q}<sup>${d-b}</sup></sub>`,`${h}<sup>${a-c}</sup>${q}<sup>${d-b}</sup>`,`<sup>${h}<sup>${a+c}</sup></sup>⁄<sub>${q}<sup>${d+b}</sup></sub>`,`<sup>${h}<sup>${a-c}</sup></sup>⁄<sub>${q}<sup>${d*b}</sup></sub>`]:null,why(`Subtract exponents: ${h}<sup>${a-c}</sup> and ${q}<sup>${b-d}</sup> = 1/${q}<sup>${d-b}</sup>.`,[`The ${q} power is negative, so it belongs in the denominator.`,`Adds exponents.`,`Multiplies the ${q} exponents.`]))}),
T(src,l,L,()=>{const a=ri(2,9),p=pick([2,3,4]),b=ri(1,9),q=pick([2,3,4,5].filter(v=>v!==p));/* x^{a/p} / x^{b/q} */const num=a*q-b*p,den=p*q;if(num===0)return null;const rt=(n,e)=>n===2?`√(${x}<sup>${e}</sup>)`:`<sup>${n}</sup>√(${x}<sup>${e}</sup>)`;return SP(`If <sup>${rt(p,a)}</sup>⁄<sub>${rt(q,b)}</sub> = ${x}<sup>${V('a')}/${V('b')}</sup> for all positive values of ${x}, what is the value of <sup>${V('a')}</sup>⁄<sub>${V('b')}</sub>?`,G(num,den),`${FR(a,p)} − ${FR(b,q)} = ${FR(num,den)}.`)})];

/* ---- rational expressions ---- */
const rat3=(src,l)=>[
T(src,l,L,()=>{const a=ri(2,9),b=nz(-12,12),c=ri(2,12);const r=b+a*c;return MC(`Which expression is equivalent to <sup>${sum([[a,x],[b,'']])}</sup>⁄<sub>${x} − ${c}</sub>, where ${x} > ${c}?`,[`${a} + <sup>${N(r)}</sup>⁄<sub>${x} − ${c}</sub>`,`${a} + <sup>${N(b)}</sup>⁄<sub>${x} − ${c}</sub>`,`${a} + <sup>${N(b-a*c)}</sup>⁄<sub>${x} − ${c}</sub>`,`${a} − <sup>${N(Math.abs(b))}</sup>⁄<sub>${x} − ${c}</sub>`],why(`${a}(${x} − ${c}) = ${a}${x} − ${a*c}; remainder ${N(b)} + ${a*c} = ${N(r)}.`,[`Forgets the ${a*c}.`,`Sign error.`,`Wrong remainder.`]))}),
T(src,l,L,()=>{const a=ri(1,4),d=nz(-9,9),r=nz(-9,9);const C=pm([1,r],[a,d]);return SP(`The equation <sup>${Pn(C)}</sup>⁄<sub>${x} ${r<0?'−':'+'} ${Math.abs(r)}</sub> = ${V('a')}${x} + ${V('d')} is true for all ${x} ≠ ${N(-r)}, where ${V('a')} and ${V('d')} are integers. What is the value of ${V('a')} + ${V('d')}?`,a+d,`Numerator = ${bin(r)}(${sum([[a,x],[d,'']])}); ${V('a')} + ${V('d')} = ${N(a+d)}.`)}),
T(src,l,L,()=>{const a=ri(1,9),b=ri(1,9),p=ri(1,9),q=ri(1,9);/* a/(x−p) + b/(x+q) = ((a+b)x + aq − bp)/(...) */const r=a+b,t=a*q-b*p;if(t<=0)return null;return SP(`<sup>${a}</sup>⁄<sub>${x} − ${p}</sub> + <sup>${b}</sup>⁄<sub>${x} + ${q}</sub> = <sup>${V('r')}${x} + ${V('t')}</sup>⁄<sub>(${x} − ${p})(${x} + ${q})</sub><br>The equation is true for all ${x} > ${p}, where ${V('r')} and ${V('t')} are positive constants. What is the value of ${V('r')}${V('t')}?`,r*t,`${a}(${x} + ${q}) + ${b}(${x} − ${p}) = ${r}${x} + ${t}; ${r}·${t} = ${r*t}.`)})];

add(
...['0536ad4f','075b29b0','127b2759','18c7c3e0','253985c2','60fdb4d4','67e866b5','70482e20','8452c42b','91aa9aa9','974d33dc','9ed9f54d','dd61df23','e312081b','e597050f','fd4b2aa0','fd65f47f'].flatMap(s=>comb3(s,1)),
...['1dd13816','24016dee','5805e747','7348f046','8838a672','c3a72da5','f237ccfc','1e7a1deb','b47419f4'].flatMap(s=>comb3(s,2)),
...['c8a5c221','911c415b'].flatMap(s=>comb3(s,3)),
...['02489d55','1d3fee25','508344ac','6e06a0a7','7f89638c','8f82ad81','fb96a5b3','4ac59df6','49efde89'].flatMap(s=>dist3(s,1)),
...['0354c7de','294db8ec','499cb491','4a5af623','50338a48','5ba187d4','5dd53f73','72ebc024','772de699','8ab51c14','bdb0aa23','beb86a0c','d1a9db8a','d4d513ff','dc67c130'].flatMap(s=>gcf3(s,1)),
...['050c375c','26eb61c1','3206b905','b4a6ed81'].flatMap(s=>gcf3(s,2)),...gcf3('5355c0ef',3),
...['5b6af6b1','df0ef054'].flatMap(s=>prod3(s,1)),
...['04887c7b','26e83bbc','42c71eb5','482a445b','83193ebb','a391ed22','b8caaf84','c602140f','cc776a04','f8871ccd','fde6f3bb','3e9cc0c2','a255ae72'].flatMap(s=>prod3(s,2)),
...['371cbf6b','ea6d05bb','efc469c4','c81b6c57','ad038c19','f89e1d6f'].flatMap(s=>prod3(s,3)),
...['1e8d7183','5d93c782','df747160'].flatMap(s=>factQ3(s,1)),
...['16de54c7','a05bd3a4','a1bf1c4e','ad2ec615','dd4ab4c4'].flatMap(s=>factQ3(s,2)),
...['00165291','c3b116d7','e51bf5b1','ffdbcad4','42f8e4b4','a0b4103e','7355b9d9','d8789a4c'].flatMap(s=>factQ3(s,3)),
...exp3('f5c3e3b8',1),
...['0b3d25c5','1be909aa','290cdc2c','42f19012','463eec13','4eaf0a3a','a520ba07'].flatMap(s=>exp3(s,2)),
...['137cc6fd','2289b199','2c88af4d','40c09d66','565428e1','b74f2feb','c6e85cd7','d9137a84','e117d3b8'].flatMap(s=>exp3(s,3)),
...['52931bfa','6d04c89d','abc61109'].flatMap(s=>rat3(s,2)),
...['12e7faf8','20291f47','22fd3e1f','34847f8a','38c90632','433184f1','89fc23af','967ef685'].flatMap(s=>rat3(s,3))
);
})();
