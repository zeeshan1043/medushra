/* Everything here is plain rules. Nothing in this app calls an AI service. */
var AUTO=(()=>{
  const rng=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,h|1);h^=h+Math.imul(h^h>>>7,h|61);return((h^h>>>14)>>>0)/4294967296}};
  const take=(a,n,r)=>{a=[...a];const o=[];while(a.length&&o.length<n)o.push(a.splice(r()*a.length|0,1)[0]);return o};
  /* New questions built from the comparison tables and sequences in the notes. */
  function keys(t){const k=[];if(t.cmp)t.cmp[1].forEach((_,i)=>k.push(`gen:${t.id}:c:${i}:0`,`gen:${t.id}:c:${i}:1`));if(t.flow)t.flow[1].slice(0,-1).forEach((_,i)=>k.push(`gen:${t.id}:f:${i}`));return k}
  function build(key){const[,id,ty,i,c]=key.split(':'),t=TOPIC[id],r=rng(key);if(!t)return null;const base={key,tp:id,gen:1,subj:t.subj,name:t.name,ref:t.ref,d:2,card:null};
    if(ty==='c'&&t.cmp){const[A,B]=c==='0'?t.cmp[0]:[...t.cmp[0]].reverse(),R=t.cmp[1].map(x=>c==='0'?x:[x[0],x[2],x[1]]),x=R[+i],w=take(R.filter(y=>y!==x),3,r),f=y=>`${y[0]}: ${y[2]}`;if(!x||w.length<3)return null;
      return{...base,s:`Which statement is true of ${A}, and not of ${B}?`,o:[`${x[0]}: ${x[1]}`,...w.map(f)],why:[`${A}: ${x[1]}. ${B}: ${x[2]}.`,...w.map(y=>`This describes ${B}. For ${A} it is: ${y[1]}.`)]}}
    if(ty==='f'&&t.flow){const S=t.flow[1],n=+i,o=take(S.map((_,j)=>j).filter(j=>j!==n&&j!==n+1),3,r);if(!S[n+1]||o.length<3)return null;
      return{...base,s:`${t.flow[0]}. What comes straight after this?\n\n${S[n]}`,o:[S[n+1],...o.map(j=>S[j])],why:[`This is step ${n+2} of ${S.length}.`,...o.map(j=>`This is step ${j+1} of ${S.length}.`)]}}
    return null}
  /* Marks a typed answer by matching key words, allowing British or American spelling and word endings. */
  // short forms
  const SW=new Set('the and for with from that this into are not its has have was were than then also may can only which each more less very both same main mainly usually often about after before when where who how why all any one two out off per via does did'.split(' '));
  const norm=s=>s.toLowerCase().replace(/ae|oe/g,'e').replace(/our\b/g,'or').replace(/\bk\+?\b/g,'potassium').replace(/\bna\+?\b/g,'sodium').replace(/\bbp\b/g,'blood pressure').replace(/\bang\b/g,'angiotensin').replace(/[^a-z0-9.%]+/g,' ').split(' ').map(w=>w.replace(/^\.+|\.+$/g,'')).filter(w=>w&&(/\d/.test(w)||/^[ivx]+$/.test(w)||w.length>2)&&!SW.has(w)).map(w=>/\d/.test(w)?w:w.slice(0,5));
  const hit=(ans,key)=>{const A=new Set(norm(ans)),K=[...new Set(norm(key))];return K.length>0&&K.filter(w=>A.has(w)).length/K.length>=.6};
  const links=s=>(s.match(/\b(because|so|therefore|causes?|caused|leads?|led|results?|hence|thus|due to|which means|that is why)\b/gi)||[]).length;
  return{keys,build,mark:(ans,ks)=>ks.map((k,i)=>hit(ans,k)?i:-1).filter(i=>i>=0),links}
})();
