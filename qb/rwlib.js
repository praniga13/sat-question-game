/* Shared helpers for the Reading & Writing question-bank sets.
   Each set adds records to window.RWX in the same shape as the other R&W files:
   [domain, level, passage, question, choices (correct first), explanation, skill, source id].
   Every passage is original; people and places not otherwise identified are fictional. */
(()=>{
window.RWX=window.RWX||[];
let seed=20270102;
const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
const pick=a=>a[Math.floor(rnd()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const W=(right,wrong)=>'<b>Why it\'s right:</b> '+right+'<br><b>Why the others are wrong:</b><br>'+wrong.map(w=>'• '+w).join('<br>');
const add=(src,dom,lvl,skill,p,q,ch,ex)=>{window.RWX.push([dom,lvl,p,q,ch,ex,skill,src])};
/* assign authored items to sources: ids = [[id,level],...]; pools = {1:[...],2:[...],3:[...]} of builders (src,level)=>void
   each source takes the next 3 unused items from its level's pool, falling back to a neighboring level. */
const assign=(ids,pools,make)=>{const at={1:0,2:0,3:0};const take=l=>{for(const k of [l,l===3?2:l+1,l===1?3:l-1]){const P=pools[k];if(P&&at[k]<P.length)return P[at[k]++]}return null};
  ids.forEach(([s,l])=>{for(let i=0;i<3;i++){const it=take(l);if(it)make(s,l,it)}})};
window.RX={rnd,pick,shuffle,W,add,assign};
})();
