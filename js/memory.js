/* Memory engine. FSRS schedules every fact; everything is computed from the
   student's own saved reviews. Item ids: c-<topic>-<n> fact, r-<topic> retest
   (a different question on a topic answered wrongly), u-<id> own card, k-<topic>-<n> sentence
   from the notes with its key word hidden (Revision Mountain). */
var DAY=864e5;
var TOPIC=Object.fromEntries(TOPICS.map(t=>[t.id,t]));
var TECH={concept:'Concept',flow:'Flowchart',mnemonic:'Mnemonic',compare:'Comparison',story:'Story',palace:'Memory palace'};
/* Exam formats live here only. Check each against the official bulletin before every cycle. */
var EXAMS={
  neetpg:{n:'NEET PG',q:180,min:210,right:4,wrong:-1,sec:[5,42],mini:[36,42],by:'NBEMS',note:'2026 pattern: 5 locked sections of 36 questions, 42 minutes each.'},
  inicet:{n:'INI-CET',q:200,min:180,right:1,wrong:-1/3,sec:[4,45],mini:[50,45],by:'AIIMS',note:'4 locked sections of 50 questions, 45 minutes each.'},
  fmge:{n:'FMGE',q:300,min:300,right:1,wrong:0,sec:[2,150],mini:[50,50],pass:150,by:'NBEMS',note:'Held as two 150-minute parts. Pass mark 150 of 300.'},
  univ:{n:'University MBBS',q:100,min:100,right:1,wrong:0,sec:[1,100],mini:[25,25],by:'your university',note:'Generic format. Formats differ between universities.'}
};
var M=(()=>{
  const dkey=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  const midnight=(t=Date.now())=>{const d=new Date(t);d.setHours(0,0,0,0);return+d};
  const prof=()=>({name:'',exam:'neetpg',date:'',goalQ:20,goalR:30,ret:.9,level:'MBBS',goalT:0,...S.get('profile',{})});
  const daysLeft=()=>{const p=prof();if(!p.date)return null;const[y,m,d]=p.date.split('-').map(Number);return Math.round((new Date(y,m-1,d)-midnight())/DAY)};
  /* Intervals never run past the exam, and target recall rises in the last 30 days. */
  function engine(){
    const d=daysLeft(),p=prof(),near=d!==null&&d>0;
    return FSRS.fsrs({request_retention:near&&d<=30?Math.max(p.ret,.93):p.ret,maximum_interval:near?Math.max(1,Math.min(365,d-1)):365,enable_fuzz:true,enable_short_term:false});
  }
  const topicOf=id=>id[0]==='u'?'u':id.slice(2).replace(/-\d+$/,'');
  const rec=id=>(S.get('srs-'+topicOf(id),{items:{}}).items||{})[id];
  function setRec(id,r){const k='srs-'+topicOf(id),d=S.get(k,{items:{}});if(r)d.items[id]=r;else delete d.items[id];S.put(k,d)}
  const all=()=>S.list('srs-').flatMap(d=>Object.entries(d.items||{}).map(([id,r])=>({id,...r})));
  const fresh=(te)=>{const c=FSRS.createEmptyCard(new Date());return{c:pack(c),te:te||null,at:Date.now(),h:[]}};
  const pack=c=>({...c,due:+new Date(c.due),last_review:c.last_review?+new Date(c.last_review):null});
  const unpack=c=>({...c,due:new Date(c.due),last_review:c.last_review?new Date(c.last_review):undefined});
  function log(row){const k='log-'+dkey(),d=S.get(k,{rows:[]});d.rows.push({t:Date.now(),...row});S.put(k,d)}
  const logs=()=>S.list('log-').flatMap(d=>d.rows||[]);
  function add(id,te){if(!rec(id))setRec(id,fresh(te))}
  function learnTopic(tid,te){TOPIC[tid].cards.slice(0,CORE).forEach((_,i)=>{const id='c-'+tid+'-'+i,r=rec(id);if(!r)add(id,te);else if(!r.te){r.te=te;setRec(id,r)}});log({k:'l',tp:tid,te})}
  function preview(id){const r=rec(id)||fresh();const e=engine(),o=e.repeat(unpack(r.c),new Date());return[1,2,3,4].map(g=>Math.max(1,Math.round((o[g].card.due-Date.now())/DAY)))}
  function rate(id,g,ms,src){
    const r=rec(id)||fresh(),before=JSON.parse(JSON.stringify(r)),now=Date.now();
    const gap=r.c.last_review?(now-r.c.last_review)/DAY:null;
    r.c=pack(engine().next(unpack(r.c),new Date(now),g).card);
    r.h=[...(r.h||[]),[now,g]].slice(-12);
    setRec(id,r);
    const tp=topicOf(id);
    log({k:'r',id,tp,g,e:gap===null?null:+gap.toFixed(2),te:r.te||null,ms:Math.min(ms||0,12e4),src:src||'rev'});
    return before;
  }
  function undo(id,before){setRec(id,before);const k='log-'+dkey(),d=S.get(k,{rows:[]});for(let i=d.rows.length-1;i>=0;i--)if(d.rows[i].k==='r'&&d.rows[i].id===id){d.rows.splice(i,1);break}S.put(k,d)}
  const R=(r,t=Date.now())=>r.c.last_review?FSRS.fsrs().get_retrievability(unpack(r.c),new Date(t),false):null;
  const endToday=()=>midnight()+DAY;
  const weight=x=>{const t=TOPIC[topicOf(x.id)];return t?t.hy:2};
  /* Most at risk first, weighted by how high-yield the topic is; then interleave topics. */
  function due(){
    const q=all().filter(x=>x.c.due<endToday()).sort((a,b)=>((1-(R(b)??.5))*weight(b))-((1-(R(a)??.5))*weight(a)));
    let nd=0;for(let i=0;i<q.length;i++)if(q[i].id[0]==='d'&&++nd>8)q.splice(i--,1);
    const out=[];while(q.length){const last=out.length?topicOf(out[out.length-1].id):'';let i=q.findIndex(x=>topicOf(x.id)!==last);out.push(q.splice(i<0?0:i,1)[0])}
    return out;
  }
  const overdue=()=>all().filter(x=>x.c.last_review&&x.c.due<midnight());
  function answer(q,ok,o){ // q:{key,tp,card}
    log({k:'q',id:q.key,tp:q.tp,ok:ok?1:0,ms:Math.min(o.ms||0,3e5),src:o.src||'qb',...(o.cf==null?{}:{cf:o.cf})});
    /* cf: 2 sure, 1 think so, 0 guessing. A lucky guess is asked again tomorrow, like a wrong answer. */
    if((ok&&o.cf!==0)||!TOPIC[q.tp])return;if(o.src==='dis'||o.src==='same'){if(!ok&&q.card!=null)rate('c-'+q.tp+'-'+q.card,1,0,'mcq');return}
    if(!ok&&q.card!=null){const id='c-'+q.tp+'-'+q.card;rate(id,1,0,'mcq')}
    const id='r-'+q.tp,r=rec(id)||fresh();       // retest tomorrow with a different question
    const c=FSRS.createEmptyCard(new Date());c.due=new Date(midnight()+DAY);r.c=pack(c);r.avoid=q.key;setRec(id,r);
  }
  /* A fact that comes back as another patient: after 4 days if it was known, tomorrow if only the options gave it away. */
  function later(q,soon){if(!TOPIC[q.tp]||q.key.startsWith('gen:')||q.key.startsWith('dis:'))return;const[t,i]=q.key.split(':'),two=DIS[t]&&DIS[t][i]||DIS2[q.key];if(!two&&!soon)return;const id='d-'+t+'-'+i,r=rec(id);if(r&&(r.h||[]).length&&!soon)return;const n=r||fresh(),c=FSRS.createEmptyCard(new Date());c.due=new Date(midnight()+(soon?1:4)*DAY);n.c=pack(c);setRec(id,n)}
  function topicStats(tid){
    const it=all().filter(x=>topicOf(x.id)===tid&&x.id[0]==='c'),L=logs().filter(l=>l.tp===tid);
    const rv=L.filter(l=>l.k==='r'),del=rv.filter(l=>l.e!==null&&l.e>=.8&&l.src!=='mcq'),qs=L.filter(l=>l.k==='q');
    const rs=it.map(x=>R(x)).filter(x=>x!==null);
    return{n:it.length,first:it.length?Math.min(...it.map(x=>x.at)):null,sessions:new Set(rv.map(l=>dkey(l.t))).size,
      lastOk:rv.filter(l=>l.g>1).map(l=>l.t).pop()||null,del:del.length,delOk:del.filter(l=>l.g>1).length,
      est:rs.length?rs.reduce((a,b)=>a+b,0)/rs.length:null,next:it.length?Math.min(...it.map(x=>x.c.due)):null,
      forgot:rv.filter(l=>l.g===1).length,q:qs.length,qOk:qs.filter(l=>l.ok).length};
  }
  function subjStats(){const L=logs().filter(l=>l.k==='q'&&TOPIC[l.tp]);return SUBJECTS.map(s=>{const r=L.filter(l=>TOPIC[l.tp].subj===s),tp=TOPICS.filter(t=>t.subj===s);return{s,n:r.length,ok:r.filter(l=>l.ok).length,topics:tp.length,done:tp.filter(t=>all().some(x=>x.id==='c-'+t.id+'-0')).length}})}
  function streak(){const has=new Set(S.list('log-').filter(d=>(d.rows||[]).length).map(d=>d._id.slice(4)));let t=midnight(),n=0;if(!has.has(dkey(t)))t-=DAY/2;while(has.has(dkey(t))){n++;t=midnight(t)-DAY/2}return n}
  /* Coach: compares delayed recall only (a gap of about a day or more). */
  function coach(){
    const g={};logs().filter(l=>l.k==='r'&&l.te&&l.e!==null&&l.e>=.8&&l.src!=='mcq').forEach(l=>{const t=TOPIC[l.tp];if(!t)return;for(const k of['*',t.subj]){const o=((g[k]=g[k]||{})[l.te]=g[k][l.te]||{n:0,ok:0});o.n++;if(l.g>1)o.ok++}});
    return g;
  }
  function suggestTech(t){ // use the leader once there is evidence, otherwise try the least-tested method
    const av=['concept','mnemonic'].concat(t.flow?['flow']:[],t.cmp?['compare']:[],['palace']);
    const g=coach(),own=g[t.subj]||{},any=g['*']||{},pick=Object.entries(own).filter(([k,o])=>o.n>=10&&av.includes(k)).sort((a,b)=>b[1].ok/b[1].n-a[1].ok/a[1].n);
    if(pick.length>=2)return{te:pick[0][0],why:`You recall ${t.subj} best this way so far (${pick[0][1].ok} of ${pick[0][1].n} delayed reviews).`};
    const used={};all().forEach(x=>{if(x.te)used[x.te]=(used[x.te]||0)+1});
    const te=av.filter(k=>k!=='palace').sort((a,b)=>((any[a]||{n:0}).n+(used[a]||0))-((any[b]||{n:0}).n+(used[b]||0)))[0];
    return{te,why:'Suggested so the coach can compare methods for you. It needs 10 delayed reviews per method.'};
  }
  /* 14-day average estimated recall, with and without doing today's reviews. */
  function curve(){
    const a=all().filter(x=>x.c.last_review);if(!a.length)return null;
    const now=Date.now(),e=engine(),dueIds=new Set(due().map(x=>x.id));
    const av=f=>Array.from({length:15},(_,d)=>a.reduce((s,x)=>s+f(x,now+d*DAY),0)/a.length);
    const after={};a.forEach(x=>{if(dueIds.has(x.id))after[x.id]={c:pack(e.next(unpack(x.c),new Date(now),3).card)}});
    return{skip:av((x,t)=>R(x,t)),keep:av((x,t)=>R(after[x.id]||x,t)),n:a.length,due:Object.keys(after).length};
  }
  function newTopic(){ // the course being followed comes first, then highest yield, pulled towards weak subjects
    const o=PATH.all(),c=PATH.cur(),only=pace().only,p=c&&only&&PATH.order(c).find(t=>!o[t.id].l&&t.hy===3)||PATH.next();if(p&&(!only||p.hy===3))return p;
    const learned=new Set(all().filter(x=>x.te).map(x=>topicOf(x.id))),ss=Object.fromEntries(subjStats().map(x=>[x.s,x])),w=t=>{const s=ss[t.subj];return t.hy+(s.n>=2?2*(1-s.ok/s.n):0)};
    return TOPICS.filter(t=>!learned.has(t.id)).sort((a,b)=>w(b)-w(a))[0]||null}
  /* How many new topics a day the exam date asks for. The last fifth of the time (1 to 6 weeks) is kept for revision and tests.
     If all topics do not fit at 6 a day, only the high-yield ones are counted, and the student is told so. */
  function pace(){
    const o=PATH.all(),mid=midnight(),L=logs().filter(l=>l.k==='l'&&TOPIC[l.tp]),today=new Set(L.filter(l=>l.t>=mid).map(l=>l.tp)).size;
    const left=TOPICS.filter(t=>!o[t.id].l),hy=left.filter(t=>t.hy===3),n=left.length+today,h=hy.length+Math.min(today,1)*today,d=daysLeft(),own=prof().goalT;
    const wk=new Set(L.filter(l=>l.t>=mid-6*DAY).map(l=>l.tp)).size;
    let rev=0,st=null,only=0,need=3;
    if(d!==null&&d>0){rev=Math.min(42,Math.max(Math.min(7,d-1),Math.round(d/5)));st=Math.max(1,d-rev);need=Math.ceil(n/st);if(need>6){only=1;need=Math.ceil(h/st)}}
    const tight=need>8,goal=n?Math.min(n,own||Math.min(8,Math.max(1,need))):0,scope=only?h:n,fin=goal?Math.ceil(scope/goal):0;
    return{goal,need,today,left:left.length,hyLeft:hy.length,only,tight,d,rev,st,own,wk,scope,fin,late:st!==null&&fin>st}}
  const PQ=10; // mixed questions in the daily plan
  function plan(){ // today's three steps
    const pc=pace(),L=logs().filter(l=>l.t>=midnight()),d=due().length,n=newTopic(),q=L.filter(l=>l.k==='q'&&l.src!=='lesson'&&!/^(retest|dis|same)$/.test(l.src)).length;
    return[{k:'rev',done:!d,n:d},{k:'learn',done:pc.today>=pc.goal||!n,t:n,n:pc.today,of:pc.goal},{k:'mcq',done:q>=PQ,n:Math.min(q,PQ),of:PQ}]}
  function week(){const has=new Set(S.list('log-').filter(d=>(d.rows||[]).length).map(d=>d._id.slice(4)));return Array.from({length:7},(_,i)=>{const t=midnight()-(6-i)*DAY+DAY/2;return{t,on:has.has(dkey(t))}})}
  function next(){ // the single most useful thing to do now
    const D=due(),L=logs(),wk=Date.now()-21*DAY,forg={};
    const seen=new Set(); // one recall exercise rates several facts but counts as one miss
    L.filter(l=>l.k==='r'&&l.g===1&&l.t>wk&&TOPIC[l.tp]&&l.id[0]!=='i').forEach(l=>{const k=l.tp+(l.src==='recall'?'':l.id)+dkey(l.t);if(!seen.has(k)){seen.add(k);forg[l.tp]=(forg[l.tp]||0)+1}});
    const bad=Object.entries(forg).sort((a,b)=>b[1]-a[1])[0];
    if(bad&&bad[1]>=3&&!L.some(l=>l.k==='l'&&l.tp===bad[0]&&l.t>midnight()))return{h:TOPIC[bad[0]].name,p:`You have missed facts here ${bad[1]} times in three weeks. Relearn it with a different method before more questions.`,go:'topic-'+bad[0],b:'Relearn topic'};
    if(D.length)return{h:`Revise ${D.length} item${D.length>1?'s':''}`,p:`About ${Math.max(1,Math.round(D.length*.3))} min. The ones you are most likely to forget come first.`,go:'revise',b:'Start revision'};
    const learned=new Set(all().filter(x=>x.id[0]!=='k'&&x.id[0]!=='d').map(x=>topicOf(x.id))),ss=Object.fromEntries(subjStats().map(x=>[x.s,x]));
    const n=TOPICS.filter(t=>!learned.has(t.id)).sort((a,b)=>{const w=t=>{const s=ss[t.subj];return t.hy+(s.n>=2?2*(1-s.ok/s.n):0)};return w(b)-w(a)})[0];
    if(n){const s=ss[n.subj];return{h:n.name,p:s.n>=2&&s.ok/s.n<.6?`${n.subj} is a weak area: ${s.ok} of ${s.n} correct so far.`:`New ${n.subj} topic. Nothing is due, so this is a good time to learn.`,go:'topic-'+n.id,b:'Learn a topic'}}
    return{h:'Mixed questions',p:'Every topic is in your revision schedule and nothing is due today.',go:'qbank',b:'Practise'};
  }
  return{dkey,midnight,prof,daysLeft,rec,setRec,all,add,learnTopic,preview,rate,undo,R,due,overdue,answer,later,topicOf,topicStats,subjStats,streak,coach,suggestTech,curve,next,newTopic,pace,plan,week,log,logs};
})();
