/* 3D battle arena and 3D glyph models (three.js r128, loaded before this file).
   Every glyph is built from simple shapes with toon shading and ink outlines, so all 160 species
   (20 forms x 8 type colors) are generated in code. If WebGL or three.js is unavailable,
   the game keeps its flat SVG sprites. */
(()=>{
const GL=window.GLYPH;
window.G3={ok:false,foe(){},me(){},anim(){},biome(){}};
if(!window.THREE||!GL)return;
try{const c=document.createElement('canvas');if(!(c.getContext('webgl')||c.getContext('experimental-webgl')))return}catch(e){return}
const T3=THREE,PI=Math.PI;

/* ---------- shared materials and shapes ---------- */
const grad=(()=>{const d=new Uint8Array([90,90,90,175,175,175,255,255,255]);const t=new T3.DataTexture(d,3,1,T3.RGBFormat);t.minFilter=t.magFilter=T3.NearestFilter;t.needsUpdate=true;return t})();
const INK=0x0d0b1a;
const geo={s:new T3.SphereGeometry(1,28,20),h:new T3.SphereGeometry(1,28,14,0,PI*2,0,PI/2),c:new T3.CylinderGeometry(1,1,1,18),
 k:new T3.ConeGeometry(1,1,18),b:new T3.BoxGeometry(1,1,1,2,2,2),arc:new T3.TorusGeometry(1,.09,8,24,PI),ring:new T3.TorusGeometry(1,.08,8,36)};
const outMat=new T3.MeshBasicMaterial({color:INK,side:T3.BackSide});
function pal(o){const c=o.gild?{m:'#ffd34a',d:'#c9930f',l:'#fff4c8'}:GL.TYPES[Math.floor(o.sp/20)].c;
 const M=(col,x={})=>new T3.MeshToonMaterial(Object.assign({color:new T3.Color(col),gradientMap:grad},x));
 return{m:M(c.m),d:M(c.d),l:M(c.l),k:M('#1a1726'),w:M('#ffffff'),y:M('#ffc93c'),p:M('#ff9db5'),
  glow:M(c.l,{emissive:new T3.Color(c.m),emissiveIntensity:.5}),gm:M(c.m,{emissive:new T3.Color(c.d),emissiveIntensity:.3}),
  tm:M(c.l,{transparent:true,opacity:.55,side:T3.DoubleSide}),tb:M(c.m,{transparent:true,opacity:.82}),
  gold:M('#ffcf4a',{emissive:new T3.Color('#a87d0c'),emissiveIntensity:.25}),hex:c}}
/* add a part: geometry key, material, position, scale, rotation, outline? */
function P(par,g,mat,p,s,r,ol=true){
  const m=new T3.Mesh(typeof g==='string'?geo[g]:g,mat);m.position.set(...p);
  if(typeof s==='number')m.scale.setScalar(s);else m.scale.set(...s);if(r)m.rotation.set(...r);
  if(ol&&!mat.transparent){const o=new T3.Mesh(m.geometry,outMat);o.scale.setScalar(1.07);m.add(o)}
  par.add(m);return m}
function G(par,p,r){const g=new T3.Group();if(p)g.position.set(...p);if(r)g.rotation.set(...r);par.add(g);return g}
function eye(par,M,x,y,z,r){const g=G(par,[x,y,z]);P(g,'s',M.w,[0,0,0],[r,r*1.15,r*.75]);P(g,'s',M.k,[x>0?r*.12:-r*.12,-r*.05,r*.5],r*.55,null,false);P(g,'s',M.w,[x>0?r*.3:-r*.05,r*.32,r*.85],r*.2,null,false);g.userData.blink=1;return g}
function eyes(par,M,x,y,z,r){eye(par,M,-x,y,z,r);eye(par,M,x,y,z,r)}
function smile(par,M,y,z,w){P(par,'arc',M.k,[0,y,z],[w,w*.8,w],[PI,0,0],false)}
const wingShape=(()=>{const s=new T3.Shape();s.moveTo(0,0);s.lineTo(1.1,.55);s.lineTo(1.25,-.05);s.quadraticCurveTo(1.0,-.05,.9,-.3);s.quadraticCurveTo(.65,-.2,.55,-.45);s.quadraticCurveTo(.35,-.25,.2,-.35);s.lineTo(0,-.1);return new T3.ShapeGeometry(s)})();

/* ---------- the 20 forms: each returns the head-top point used for crowns and crests ---------- */
const FORM=[
/* pup */(g,M)=>{P(g,'s',M.m,[0,.78,0],[.55,.45,.75]);P(g,'s',M.l,[0,.66,.2],[.38,.3,.5]);[[.3,.4],[-.3,.4],[.3,-.4],[-.3,-.4]].forEach(([x,z])=>P(g,'c',M.d,[x,.25,z],[.13,.5,.13]));
 const t=G(g,[0,.95,-.7],[-.7,0,0]);P(t,'s',M.d,[0,.3,0],[.12,.38,.12]);t.userData.wag=1;
 P(g,'s',M.m,[0,1.3,.6],.44);P(g,'s',M.l,[0,1.17,.98],[.22,.17,.2]);P(g,'s',M.k,[0,1.24,1.16],.07,null,false);
 P(g,'k',M.d,[.27,1.72,.5],[.15,.34,.1],[0,0,-.35]);P(g,'k',M.d,[-.27,1.72,.5],[.15,.34,.1],[0,0,.35]);eyes(g,M,.17,1.4,.93,.12);return[0,1.78,.55]},
/* owl */(g,M)=>{P(g,'s',M.m,[0,.88,0],[.62,.76,.58]);P(g,'s',M.l,[0,.75,.3],[.45,.5,.36]);
 P(g,'k',M.d,[.3,1.62,0],[.12,.32,.12],[0,0,-.35]);P(g,'k',M.d,[-.3,1.62,0],[.12,.32,.12],[0,0,.35]);
 [-1,1].forEach(s=>{const w=G(g,[s*.55,1.15,0]);P(w,'s',M.d,[s*.08,-.32,-.05],[.15,.48,.38]);w.userData.flap=s*.25});
 P(g,'s',M.l,[.22,1.15,.44],[.23,.23,.1]);P(g,'s',M.l,[-.22,1.15,.44],[.23,.23,.1]);eyes(g,M,.22,1.15,.52,.14);
 P(g,'k',M.y,[0,.97,.6],[.08,.15,.08],[PI,0,0]);P(g,'s',M.y,[.2,.1,.2],[.13,.06,.16]);P(g,'s',M.y,[-.2,.1,.2],[.13,.06,.16]);return[0,1.62,0]},
/* moth */(g,M)=>{const b=G(g,[0,.12,0]);b.userData.float=1;
 [-1,1].forEach(s=>{const w=G(b,[s*.15,1.1,-.12]);P(w,'s',M.m,[s*.55,.18,0],[.55,.42,.04],[0,0,s*.35]);P(w,'s',M.l,[s*.6,.22,.04],[.18,.16,.03],null,false);P(w,'s',M.d,[s*.38,-.42,0],[.33,.28,.04],[0,0,-s*.3]);w.userData.flapY=s*.5});
 P(b,'s',M.d,[0,1.0,0],[.28,.5,.28]);P(b,'s',M.l,[0,1.35,.04],[.38,.17,.38]);P(b,'s',M.m,[0,1.58,.1],.3);
 [-1,1].forEach(s=>{P(b,'c',M.k,[s*.15,1.98,.12],[.025,.38,.025],[0,0,-s*.4],false);P(b,'s',M.d,[s*.29,2.15,.12],.07)});eyes(b,M,.13,1.62,.33,.1);return[0,2.3,.1]},
/* toad */(g,M)=>{P(g,'s',M.m,[0,.5,0],[.85,.5,.7]);P(g,'s',M.l,[0,.42,.3],[.62,.32,.46]);
 [-1,1].forEach(s=>{P(g,'s',M.m,[s*.38,.95,.22],.22);P(g,'s',M.d,[s*.68,.3,-.2],[.3,.22,.4]);P(g,'s',M.d,[s*.38,.08,.52],[.18,.07,.2]);P(g,'s',M.d,[s*.35,.82,-.35],.09,null,false)});
 eyes(g,M,.38,1.02,.36,.15);smile(g,M,.62,.66,.34);return[0,1.2,.1]},
/* fox */(g,M)=>{P(g,'s',M.m,[0,.82,0],[.42,.4,.72]);P(g,'s',M.l,[0,.72,.25],[.3,.28,.42]);[[.22,.42],[-.22,.42],[.22,-.42],[-.22,-.42]].forEach(([x,z])=>P(g,'c',M.d,[x,.27,z],[.08,.55,.08]));
 const t=G(g,[0,1.0,-.65],[-.55,0,0]);P(t,'s',M.m,[0,.1,-.3],[.28,.28,.58]);P(t,'s',M.l,[0,.22,-.78],.2);t.userData.wag=1;
 P(g,'s',M.m,[0,1.32,.62],.38);P(g,'k',M.l,[0,1.24,1.02],[.17,.36,.17],[PI/2,0,0]);P(g,'s',M.k,[0,1.24,1.2],.06,null,false);
 [-1,1].forEach(s=>{P(g,'k',M.m,[s*.22,1.74,.55],[.15,.34,.1],[0,0,-s*.25]);P(g,'k',M.l,[s*.22,1.72,.6],[.08,.22,.05],[0,0,-s*.25],false)});eyes(g,M,.16,1.4,.92,.11);return[0,1.8,.55]},
/* bat */(g,M)=>{const b=G(g,[0,.15,0]);b.userData.float=1;P(b,'s',M.m,[0,1.1,0],.46);P(b,'s',M.l,[0,1.02,.26],[.3,.3,.25]);
 [-1,1].forEach(s=>{P(b,'k',M.d,[s*.22,1.6,0],[.14,.34,.1],[0,0,-s*.25]);const w=G(b,[s*.38,1.15,-.05]);const m=new T3.Mesh(wingShape,new T3.MeshToonMaterial({color:new T3.Color(M.hex.d),gradientMap:grad,side:T3.DoubleSide}));m.scale.set(s*.95,.95,1);w.add(m);w.userData.flapY=s*.6;
  P(b,'k',M.w,[s*.08,.92,.42],[.035,.08,.035],[PI,0,0],false)});eyes(b,M,.16,1.2,.38,.12);return[0,1.7,0]},
/* crab */(g,M)=>{P(g,'s',M.m,[0,.58,0],[.75,.36,.55]);P(g,'s',M.l,[0,.48,.22],[.5,.2,.32]);
 [-1,1].forEach(s=>{P(g,'c',M.d,[s*.22,.98,.3],[.04,.32,.04]);eye(g,M,s*.22,1.17,.33,.12);
  P(g,'c',M.d,[s*.72,.66,.35],[.07,.4,.07],[0,0,-s*1.0]);const c=G(g,[s*1.0,.9,.5]);P(c,'s',M.m,[0,0,0],[.26,.22,.2]);P(c,'k',M.d,[s*.05,.18,.12],[.1,.22,.08],[.4,0,-s*.3]);c.userData.snap=s;
  [-.3,0,.3].forEach(z=>P(g,'c',M.d,[s*.72,.3,z],[.045,.45,.045],[0,0,-s*.9]))});smile(g,M,.55,.52,.15);return[0,1.35,0]},
/* snail */(g,M)=>{P(g,'s',M.l,[0,.22,.15],[.38,.22,.95]);
 const sh=G(g,[0,.86,-.2],[0,PI/2,0]);P(sh,new T3.TorusGeometry(.42,.26,14,30),M.m,[0,0,0],1);P(sh,new T3.TorusGeometry(.2,.16,12,24),M.d,[0,0,.12],1);P(sh,'s',M.l,[0,0,.2],.12);
 P(g,'s',M.l,[0,.6,.85],.27);[-1,1].forEach(s=>{P(g,'c',M.l,[s*.12,.95,.9],[.04,.34,.04],[0,0,-s*.15]);eye(g,M,s*.15,1.15,.93,.1)});smile(g,M,.52,1.1,.1);return[0,1.4,-.2]},
/* golem */(g,M)=>{P(g,'b',M.m,[0,1.02,0],[.92,.82,.62]);P(g,'b',M.d,[0,1.66,.05],[.52,.44,.46]);
 [-1,1].forEach(s=>{const a=G(g,[s*.64,1.32,0]);P(a,'b',M.d,[0,-.36,0],[.28,.75,.3]);P(a,'b',M.m,[0,-.86,.04],[.35,.3,.36]);a.userData.swing=s;P(g,'b',M.d,[s*.25,.3,0],[.3,.5,.36])});
 P(g,'s',M.glow,[0,1.05,.32],[.17,.17,.03],null,false);[-1,1].forEach(s=>{const e=G(g,[s*.13,1.7,.29]);e.userData.blink=1;P(e,'b',M.glow,[0,0,0],[.11,.07,.02],null,false)});return[0,1.9,.05]},
/* wyrm */(g,M)=>{const seg=[];for(let i=0;i<7;i++){const r=.17+i*.035;seg.push(P(g,'s',i%2?M.d:M.m,[Math.sin(i*1.1)*.3,.25+i*.1,-1.05+i*.3],r))}g.userData.segs=seg;
 const h=G(g,[Math.sin(7.7)*.3,1.35,.95]);P(h,'s',M.m,[0,0,0],.4);P(h,'s',M.l,[0,-.12,.3],[.24,.16,.2]);[-1,1].forEach(s=>{P(h,'k',M.d,[s*.2,.4,-.1],[.07,.32,.07],[-.5,0,-s*.25])});
 P(h,'k',M.l,[0,.35,-.3],[.1,.28,.05],[-.6,0,0]);eyes(h,M,.16,.08,.3,.11);return[h.position.x,1.82,.95]},
/* slime */(g,M)=>{const b=G(g);b.userData.squish=1;P(b,'s',M.tb,[0,.6,0],[.78,.6,.78]);P(b,'s',M.m,[0,.55,0],[.6,.45,.6],null,false);P(b,'s',M.w,[-.3,.95,.45],[.12,.08,.05],null,false);
 P(b,'s',M.tb,[.42,.12,.45],.12);P(b,'k',M.d,[0,1.28,0],[.07,.22,.07]);P(b,'s',M.l,[.12,1.38,0],[.14,.06,.08],[0,0,.5]);eyes(b,M,.22,.75,.64,.14);smile(b,M,.55,.72,.12);return[0,1.35,0]},
/* sprite */(g,M)=>{const b=G(g,[0,.12,0]);b.userData.float=1;P(b,'k',M.m,[0,.85,0],[.3,.6,.3]);P(b,'s',M.l,[0,1.42,0],.36);P(b,'s',M.m,[0,1.6,-.06],[.42,.3,.42]);
 [-1,1].forEach(s=>{P(b,'c',M.l,[s*.24,.95,.05],[.04,.36,.04],[0,0,s*.5]);const w=G(b,[s*.1,1.1,-.2]);P(w,'s',M.tm,[s*.38,.2,0],[.38,.26,.03],[0,0,s*.5]);P(w,'s',M.tm,[s*.3,-.18,0],[.25,.18,.03],[0,0,-s*.5]);w.userData.flapY=s*.6;
  P(b,'c',M.k,[s*.12,1.86,0],[.02,.25,.02],[0,0,-s*.3],false);P(b,'s',M.glow,[s*.18,1.98,0],.06,null,false)});eyes(b,M,.13,1.44,.31,.1);P(b,'s',M.p,[.22,1.36,.28],[.06,.04,.02],null,false);P(b,'s',M.p,[-.22,1.36,.28],[.06,.04,.02],null,false);return[0,2.1,0]},
/* beetle */(g,M)=>{P(g,'s',M.m,[0,.62,-.12],[.66,.46,.82]);P(g,'b',M.k,[0,1.06,-.12],[.03,.03,.78],null,false);P(g,'s',M.l,[.3,.85,.1],[.12,.08,.1],null,false);
 P(g,'s',M.d,[0,.6,.68],.3);const h=G(g,[0,.82,.85],[.45,0,0]);P(h,'k',M.d,[0,.25,0],[.09,.5,.09]);
 [-1,1].forEach(s=>[-.35,0,.35].forEach(z=>P(g,'c',M.k,[s*.6,.25,z],[.04,.45,.04],[0,0,-s*.7],false)));eyes(g,M,.15,.7,.92,.1);return[0,1.15,.7]},
/* hare */(g,M)=>{P(g,'s',M.m,[0,.62,0],[.46,.5,.55]);P(g,'s',M.l,[0,.55,.25],[.3,.36,.32]);P(g,'s',M.w,[0,.62,-.55],.18);
 P(g,'s',M.m,[0,1.18,.3],.35);[-1,1].forEach(s=>{const e=G(g,[s*.14,1.45,.2],[0,0,-s*.12]);P(e,'s',M.m,[0,.38,0],[.1,.4,.07]);P(e,'s',M.p,[0,.38,.05],[.05,.3,.03],null,false);e.userData.ear=s;
  P(g,'s',M.l,[s*.22,.1,.32],[.14,.08,.3])});eyes(g,M,.14,1.24,.58,.11);P(g,'s',M.p,[0,1.12,.65],.05,null,false);return[0,1.55,.3]},
/* turtle */(g,M)=>{P(g,'s',M.l,[0,.34,0],[.72,.2,.72]);P(g,'h',M.d,[0,.4,0],[.74,.55,.74]);
 [[0,.9,0],[.32,.72,.32],[-.32,.72,.32],[.32,.72,-.32],[-.32,.72,-.32]].forEach(p=>P(g,'s',M.m,p,[.2,.08,.2],null,false));
 [[.5,.45],[-.5,.45],[.5,-.45],[-.5,-.45]].forEach(([x,z])=>P(g,'s',M.m,[x,.2,z],[.18,.15,.2]));
 const h=G(g,[0,.62,.82]);P(h,'s',M.m,[0,0,0],.3);eyes(h,M,.13,.08,.24,.1);smile(h,M,-.08,.27,.08);h.userData.bob=1;return[0,1.15,0]},
/* jelly */(g,M)=>{const b=G(g,[0,.15,0]);b.userData.float=1;P(b,'h',M.tb,[0,1.0,0],[.62,.62,.62]);P(b,'s',M.glow,[0,1.15,0],[.3,.25,.3],null,false);P(b,'ring',M.d,[0,1.0,0],[.62,.62,.62],[PI/2,0,0]);
 const ten=[];for(let i=0;i<7;i++){const a=i/7*PI*2;ten.push(P(b,'c',M.tm,[Math.cos(a)*.38,.55,Math.sin(a)*.38],[.045,.9,.045]))}b.userData.ten=ten;eyes(b,M,.18,1.28,.48,.11);smile(b,M,1.12,.55,.1);return[0,1.7,0]},
/* drake */(g,M)=>{P(g,'s',M.m,[0,.82,0],[.5,.46,.7]);P(g,'s',M.l,[0,.72,.3],[.34,.32,.42]);[[.25,.35],[-.25,.35],[.25,-.35],[-.25,-.35]].forEach(([x,z])=>P(g,'c',M.d,[x,.28,z],[.1,.55,.1]));
 const t=G(g,[0,.75,-.65],[-.3,0,0]);P(t,'k',M.m,[0,0,-.4],[.18,.8,.18],[-PI/2,0,0]);P(t,'k',M.d,[0,.1,-.85],[.14,.22,.05],[0,0,0]);t.userData.wag=1;
 P(g,'c',M.m,[0,1.25,.45],[.18,.55,.18],[.5,0,0]);const h=G(g,[0,1.58,.62]);P(h,'s',M.m,[0,0,0],.32);P(h,'s',M.l,[0,-.08,.3],[.2,.15,.22]);
 [-1,1].forEach(s=>{P(h,'k',M.d,[s*.17,.32,-.12],[.07,.32,.07],[-.6,0,-s*.2]);const w=G(g,[s*.3,1.12,-.05]);const m=new T3.Mesh(wingShape,new T3.MeshToonMaterial({color:new T3.Color(M.hex.d),gradientMap:grad,side:T3.DoubleSide}));m.scale.set(s*1.15,1.05,1);m.rotation.y=-s*.35;w.add(m);w.userData.flapY=s*.45});
 eyes(h,M,.13,.08,.25,.1);return[0,1.95,.62]},
/* bloom */(g,M)=>{P(g,'s',M.d,[0,.42,0],[.4,.42,.4]);P(g,'c',M.d,[0,.95,0],[.1,.5,.1]);const f=G(g,[0,1.38,.05]);f.userData.sway=1;
 for(let i=0;i<8;i++){const a=i/8*PI*2;P(f,'s',M.m,[Math.cos(a)*.42,Math.sin(a)*.42,-.04],[.22,.12,.06],[0,0,a])}
 P(f,'s',M.l,[0,0,.04],[.34,.34,.16]);eyes(f,M,.12,.04,.15,.08);smile(f,M,-.08,.18,.07);
 [-1,1].forEach(s=>P(g,'s',M.m,[s*.38,.85,.05],[.28,.08,.14],[0,0,s*.5]));return[0,1.9,.05]},
/* imp */(g,M)=>{const b=G(g,[0,.15,0]);b.userData.float=1;P(b,'s',M.m,[0,.85,0],.5);P(b,'s',M.l,[0,.75,.28],[.32,.32,.25]);
 [-1,1].forEach(s=>{P(b,'k',M.d,[s*.24,1.38,0],[.09,.32,.09],[0,0,-s*.45]);const w=G(b,[s*.4,1.0,-.2]);P(w,'s',M.d,[s*.25,.05,0],[.28,.2,.04],[0,0,s*.4]);w.userData.flapY=s*.5;P(b,'s',M.d,[s*.22,.32,.1],[.13,.09,.17])});
 const t=G(b,[0,.6,-.45],[-.9,0,0]);P(t,'c',M.d,[0,.3,0],[.04,.6,.04]);P(t,'k',M.d,[0,.65,0],[.1,.18,.05]);t.userData.wag=1;
 eyes(b,M,.17,.98,.42,.12);P(b,'arc',M.w,[0,.78,.45],[.16,.12,.16],[PI,0,0],false);return[0,1.45,0]},
/* wisp */(g,M)=>{const b=G(g,[0,.15,0]);b.userData.float=1;b.userData.flicker=1;P(b,'s',M.gm,[0,.8,0],.46);P(b,'k',M.gm,[0,1.25,-.06],[.3,.55,.3],[-.25,0,0]);P(b,'k',M.m,[.25,1.0,-.05],[.13,.3,.13],[0,0,-.6]);P(b,'k',M.m,[-.25,1.0,-.05],[.13,.3,.13],[0,0,.6]);P(b,'s',M.glow,[0,.82,.12],.26,null,false);
 const o=G(b,[0,.9,0]);o.userData.orbit=1;[0,1,2].forEach(i=>{const a=i/3*PI*2;P(o,'s',M.glow,[Math.cos(a)*.75,Math.sin(a*2)*.15,Math.sin(a)*.75],.07,null,false)});eyes(b,M,.16,.88,.4,.11);return[0,1.85,0]}
];

/* build a whole glyph: o = {sp, gild, evo, boss} */
function build(o){
  const M=pal(o),root=new T3.Group(),body=G(root);const top=FORM[o.sp%20](body,M);
  if(o.evo){[-.16,0,.16].forEach((x,i)=>P(body,'k',M.l,[top[0]+x,top[1]+(i===1?.12:.04),top[2]-.05],[.07,i===1?.3:.2,.07]));P(root,'ring',M.gm,[0,.02,0],[.8,.8,.5],[PI/2,0,0],false)}
  if(o.boss){const c=G(body,[top[0],top[1]+.08,top[2]]);P(c,'c',M.gold,[0,0,0],[.28,.14,.28]);for(let i=0;i<5;i++){const a=i/5*PI*2;P(c,'k',M.gold,[Math.cos(a)*.22,.16,Math.sin(a)*.22],[.06,.2,.06])}}
  if(o.gild){const sp=G(root);sp.userData.orbit=1;for(let i=0;i<4;i++){const a=i/4*PI*2;P(sp,'k',M.gold,[Math.cos(a)*.95,1+Math.sin(a*3)*.3,Math.sin(a)*.95],[.06,.12,.06],null,false)}}
  root.userData={M,body,t0:Math.random()*10};
  const box=new T3.Box3().setFromObject(body),h=box.max.y;root.userData.h=h;
  return root}
function animate(root,t,still){
  root.traverse(n=>{const u=n.userData;if(!u||still&&!u.blink)return;
    if(u.float)n.position.y=(n.userData.y0??(n.userData.y0=n.position.y))+Math.sin(t*2.2)*.08;
    if(u.flap)n.rotation.z=Math.sin(t*6)*u.flap;
    if(u.flapY)n.rotation.y=Math.sin(t*9)*u.flapY;
    if(u.wag)n.rotation.y=Math.sin(t*5)*.5;
    if(u.ear)n.rotation.x=Math.sin(t*2+u.ear)*.12;
    if(u.snap)n.rotation.x=Math.max(0,Math.sin(t*3+u.snap))*.4;
    if(u.swing)n.rotation.x=Math.sin(t*1.8)*.12*u.swing;
    if(u.sway)n.rotation.z=Math.sin(t*1.6)*.12;
    if(u.bob)n.position.y=.62+Math.sin(t*2)*.04;
    if(u.squish){const k=Math.sin(t*3)*.06;n.scale.set(1+k,1-k,1+k)}
    if(u.flicker){const k=1+Math.sin(t*13)*.03+Math.sin(t*7.3)*.03;n.scale.set(k,1/k,k)}
    if(u.orbit)n.rotation.y=t*1.6;
    if(u.blink&&!still)n.scale.y=(t%3.7)<.12?.12:1;
    if(u.ten)u.ten.forEach((m,i)=>{m.rotation.x=Math.sin(t*3+i)*.18;m.rotation.z=Math.cos(t*2.6+i)*.18});
    if(u.segs)u.segs.forEach((m,i)=>{m.position.x=Math.sin(i*1.1+t*2.2)*.3});
  })}

/* ---------- portraits for menus, party cards, Glyphdex ---------- */
const PR={r:null,scene:null,cam:null,cache:{},q:[],busy:false};
function prInit(){
  const r=new T3.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(220,220);r.setClearColor(0,0);
  const s=new T3.Scene();s.add(new T3.HemisphereLight(0xffffff,0x554477,.75));const d=new T3.DirectionalLight(0xffffff,.9);d.position.set(2,4,5);s.add(d);
  PR.r=r;PR.scene=s;PR.cam=new T3.PerspectiveCamera(30,1,.1,50)}
function portrait(o){
  if(!PR.r)prInit();const m=build(o);m.rotation.y=-.45;PR.scene.add(m);
  const b=new T3.Box3().setFromObject(m),c=b.getCenter(new T3.Vector3()),sz=b.getSize(new T3.Vector3()),R=b.getBoundingSphere(new T3.Sphere()).radius*.8,D=R/Math.sin(15*PI/180);
  const sh=new T3.Mesh(new T3.CircleGeometry(.85,28),new T3.MeshBasicMaterial({color:0,transparent:true,opacity:.22}));sh.rotation.x=-PI/2;sh.position.y=.005;PR.scene.add(sh);
  PR.cam.position.copy(c).add(new T3.Vector3(.32,.38,1).normalize().multiplyScalar(D));PR.cam.lookAt(c);PR.r.render(PR.scene,PR.cam);
  const url=PR.r.domElement.toDataURL('image/png');PR.scene.remove(m);PR.scene.remove(sh);sh.geometry.dispose();
  m.traverse(n=>{if(n.material&&n.material!==outMat&&n.material.dispose)n.material.dispose()});return url}
const BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
function pump(){PR.busy=false;let n=0;while(PR.q.length&&n<5){const k=PR.q.shift();if(PR.cache[k])continue;const [sp,gild,evo,boss]=k.split('|').map(Number);
  try{PR.cache[k]=portrait({sp,gild:!!gild,evo:!!evo,boss:!!boss})}catch(e){PR.cache[k]=BLANK}n++;document.querySelectorAll(`img[data-pk="${k}"]`).forEach(i=>i.src=PR.cache[k])}
  if(PR.q.length){PR.busy=true;requestAnimationFrame(pump)}}
const svgSprite=GL.sprite;
GL.sprite=function(sp,o={}){const k=[sp,o.gild?1:0,o.evo?1:0,o.boss?1:0].join('|');
  if(!PR.cache[k]&&!PR.q.includes(k)){PR.q.push(k);if(!PR.busy){PR.busy=true;requestAnimationFrame(pump)}}
  return `<img class="g3p${o.small?' sm':''}" data-pk="${k}" src="${PR.cache[k]||BLANK}" alt="">`};
GL.svgSprite=svgSprite;

/* ---------- battle arena ---------- */
let A=null;
function arenaInit(){
  const host=document.getElementById('arena');if(!host)return false;
  const wrap=document.createElement('div');wrap.id='a3d';host.prepend(wrap);host.classList.add('g3');
  const r=new T3.WebGLRenderer({antialias:true});r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));wrap.appendChild(r.domElement);
  const s=new T3.Scene();s.fog=new T3.Fog(0x2a2252,12,30);
  const hemi=new T3.HemisphereLight(0xffffff,0x3b2f72,.7);s.add(hemi);const sun=new T3.DirectionalLight(0xfff2dd,.95);sun.position.set(-3,6,5);s.add(sun);
  const cam=new T3.PerspectiveCamera(40,2,.1,80);
  const gm=new T3.MeshToonMaterial({color:0x3b2f72,gradientMap:grad});const ground=new T3.Mesh(new T3.CircleGeometry(40,48),gm);ground.rotation.x=-PI/2;s.add(ground);
  const pm=new T3.MeshToonMaterial({color:0x5a4aa8,gradientMap:grad}),rimM=new T3.MeshToonMaterial({color:0x7a68d0,gradientMap:grad});
  const plat=(x,z,r)=>{const g=G(s,[x,0,z]);P(g,new T3.CylinderGeometry(r,r*1.05,.22,40),pm,[0,.08,0],1);P(g,new T3.TorusGeometry(r*.98,.05,8,48),rimM,[0,.2,0],1,[PI/2,0,0],false);return g};
  const pP=plat(-2.1,1.6,1.3),pE=plat(2.3,-2.6,1.35);
  /* background: rolling hills and floating ink motes */
  const hillM=new T3.MeshToonMaterial({color:0x2e2560,gradientMap:grad}),hills=[];
  for(let i=0;i<9;i++){const h=P(s,'s',hillM,[-14+i*3.6+Math.random(),-.6,-13-Math.random()*4],[2.4+Math.random()*1.5,1.6+Math.random()*1.8,1.6],null,false);hills.push(h)}
  const moteM=new T3.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}),motes=[];
  for(let i=0;i<34;i++){const m=new T3.Mesh(geo.s,moteM);m.scale.setScalar(.03+Math.random()*.04);m.position.set(-10+Math.random()*20,.5+Math.random()*5,-12+Math.random()*12);m.userData.v=.2+Math.random()*.4;s.add(m);motes.push(m)}
  const shadow=()=>{const m=new T3.Mesh(new T3.CircleGeometry(.75,28),new T3.MeshBasicMaterial({color:0,transparent:true,opacity:.28}));m.rotation.x=-PI/2;return m};
  A={host,wrap,r,s,cam,ground,gm,pm,rimM,hillM,hemi,pP,pE,motes,slots:{},fx:[],shake:0,run:true,clock:new T3.Clock()};
  const mk=(name,plat,yaw,scale)=>{const g=G(s,[plat.position.x,.2,plat.position.z]);const sh=shadow();sh.position.y=.01;g.add(sh);A.slots[name]={g,yaw,scale,model:null,mkey:null,key:null,state:'empty',t:0,sh}};
  mk('foe',pE,-.55,1.3);mk('me',pP,1.15,1.25);
  const size=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;
    /* keep both glyphs in frame on narrow screens */
    const narrow=w/h<1.3;cam.fov=narrow?52:40;cam.position.set(narrow?.2:-.3,narrow?3.3:2.7,narrow?9.6:8.2);cam.lookAt(narrow?.15:.1,.95,-.6);cam.updateProjectionMatrix()};
  new ResizeObserver(size).observe(host);size();
  new IntersectionObserver(e=>{A.run=e[0].isIntersecting}).observe(host);
  r.setAnimationLoop(loop);return true}
const ease=x=>1-Math.pow(1-x,3);
function loop(){
  if(!A||!A.run||document.hidden)return;const dt=Math.min(.05,A.clock.getDelta()),t=A.clock.elapsedTime;
  for(const k in A.slots){const S=A.slots[k],g=S.g;if(!S.model){continue}const m=S.model;S.t+=dt;
    animate(m,t+m.userData.t0,false);
    let sc=S.scale,px=0,py=0,pz=0,rz=0;const tt=S.t;
    if(S.state==='enter'){const e=Math.min(1,tt/.45);sc*=ease(e)*(1+.15*Math.sin(e*PI));if(e>=1)S.state='idle'}
    if(S.state==='lunge'){const e=Math.min(1,tt/.4),w=Math.sin(e*PI),d=new T3.Vector3().subVectors(A.slots[S.other].g.position,g.position).normalize();px=d.x*w*1.1;pz=d.z*w*1.1;py=w*.3;if(e>=1)S.state='idle'}
    if(S.state==='hit'){const e=Math.min(1,tt/.45);px=Math.sin(e*PI*6)*.18*(1-e);if(e>=1)S.state='idle'}
    if(S.state==='faint'){const e=Math.min(1,tt/.7);py=-e*.9;rz=e*1.2*(k==='me'?1:-1);sc*=1-e*.3}
    if(S.state==='in'){const e=Math.min(1,tt/.35);sc*=1-e;py=-e*.4}
    if(S.state==='gone'||S.state==='empty')sc=0;
    m.position.set(px,py,pz);m.rotation.set(0,S.yaw,rz);m.scale.setScalar(Math.max(.0001,sc));S.sh.scale.setScalar(Math.max(.0001,sc/S.scale)*(S.model.userData.wide||1));
    if(S.flash>0){S.flash-=dt;const f=Math.max(0,S.flash)/.3;m.userData.M&&['m','d','l'].forEach(n=>{m.userData.M[n].emissive.setRGB(f,f,f)})}
    if(S.state==='faint'&&tt>.7){S.state='gone'}
  }
  A.motes.forEach(m=>{m.position.y+=m.userData.v*dt;if(m.position.y>6)m.position.y=.3});
  A.fx=A.fx.filter(p=>{p.life-=dt;p.m.position.addScaledVector(p.v,dt);p.v.y-=6*dt;p.m.scale.setScalar(Math.max(.001,p.life*.25));if(p.life<=0){A.s.remove(p.m);p.m.material.dispose();return false}return true});
  const sh=A.shake>0?(A.shake-=dt,A.shake*.25):0;const cx=A.cam.position.x,cy=A.cam.position.y;A.cam.position.x+=Math.sin(t*.4)*.12+(Math.random()-.5)*sh;A.cam.position.y+=(Math.random()-.5)*sh;
  A.r.render(A.s,A.cam);A.cam.position.x=cx;A.cam.position.y=cy;
}
function burst(slot,col,n=14){const g=A.slots[slot].g;for(let i=0;i<n;i++){const m=new T3.Mesh(geo.s,new T3.MeshBasicMaterial({color:new T3.Color(col)}));m.position.set(g.position.x,g.position.y+1,g.position.z);
  A.s.add(m);A.fx.push({m,life:.5+Math.random()*.3,v:new T3.Vector3((Math.random()-.5)*5,2+Math.random()*3,(Math.random()-.5)*5)})}}
function setSlot(name,key,o){
  const S=A.slots[name];if(!o){if(S.model){S.g.remove(S.model)}S.model=null;S.mkey=null;S.key=null;S.state='empty';S.sh.visible=false;return}
  if(S.key===key&&S.model)return;S.key=key;if(o.down&&S.model&&S.mkey===[o.sp,o.gild?1:0,o.evo?1:0,o.boss?1:0].join('|')){if(S.state!=='faint')S.state='gone';return}const mk=[o.sp,o.gild?1:0,o.evo?1:0,o.boss?1:0].join('|');
  if(mk!==S.mkey||!S.model){if(S.model){S.g.remove(S.model);S.model.traverse(n=>{if(n.material&&n.material!==outMat&&n.material.dispose)n.material.dispose()})}S.model=build(o);S.g.add(S.model);S.mkey=mk;S.state='enter';S.t=0}
  else if(S.state!=='idle'){S.state='enter';S.t=0}
  S.sh.visible=true}
function act(name,state){const S=A.slots[name];if(!S||!S.model)return;if(state==='out'){S.state='enter';S.t=0;return}if(S.state==='gone'&&state!=='enter')return;S.state=state;S.t=0;
  if(state==='hit'){S.flash=.3;A.shake=.3;burst(name,S.model.userData.M.hex.l)}}
function setBiome(b){if(!A)return;const sky=new T3.Color(b[1]),gr=new T3.Color(b[2]);A.r.setClearColor(sky);A.s.fog.color.copy(sky);A.gm.color.copy(gr);
  A.pm.color.copy(gr).offsetHSL(0,.05,.1);A.rimM.color.copy(gr).offsetHSL(0,.08,.22);A.hillM.color.copy(sky).lerp(gr,.5);A.hemi.groundColor.copy(gr)}

const start=()=>{try{if(!arenaInit())return;A.slots.foe.other='me';A.slots.me.other='foe';setBiome(['','#2a2252','#3b2f72']);
  window.G3={ok:true,
    foe:(key,f)=>setSlot('foe',key,f&&{sp:f.sp,gild:f.gild,evo:f.evo,boss:f.boss}),
    me:(key,m)=>setSlot('me',key,m&&{sp:m.sp,gild:m.gild,evo:m.evo,down:m.hp<=0}),
    anim:(id,c)=>{const n=id==='pS'?'me':'foe';const map={hit:'hit',faint:'faint',lunge:'lunge',lungeE:'lunge',in:'in',out:'out'};if(map[c])act(n,map[c])},
    biome:setBiome}}catch(e){console.warn('3D arena off:',e)}};
if(document.getElementById('arena'))start();else document.addEventListener('DOMContentLoaded',start);
})();
