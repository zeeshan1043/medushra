/* Storage layer. Every screen reads and writes through S, so moving from this
   database to Supabase means rewriting this file only.
   Each student's records are separate documents under data/users/<id>:
   profile, srs-<topic>, log-<date>, notes, cards, test-<time>, pal-<time>,
   aiq-<time>, chat-<time>, live (a test in progress). */
var S=(()=>{
  const docs=new Map(),dirty=new Set(),subs=new Set();
  let col=null,db=null,uid=null,mode='loading',busy=false,timer=0,err='';
  const LK='smriti-local-v1';
  const MK=LK+'-unsaved';
  /* If the account refuses a save (for example a signed-out visitor), keep the work on this device. */
  const mirror=()=>{try{dirty.size?localStorage.setItem(MK,JSON.stringify(Object.fromEntries([...dirty].filter(k=>docs.has(k)).map(k=>[k,docs.get(k)])))):localStorage.removeItem(MK)}catch(e){}};
  const emit=()=>subs.forEach(f=>f());
  const clean=o=>JSON.parse(JSON.stringify(o));
  function local(){try{const j=JSON.parse(localStorage.getItem(LK)||'{}');for(const k in j)docs.set(k,j[k])}catch(e){}}
  function saveLocal(){try{localStorage.setItem(LK,JSON.stringify(Object.fromEntries(docs)))}catch(e){err='This browser is not keeping data.'}}
  async function flush(){
    clearTimeout(timer);
    if(mode==='local'){saveLocal();dirty.clear();return emit()}
    if(mode!=='cloud'||busy)return;
    busy=true;
    for(const id of[...dirty]){
      dirty.delete(id);
      try{docs.has(id)?await col.doc(id).set(docs.get(id)):await col.doc(id).delete();err=''}
      catch(e){dirty.add(id);err='Saved on this device only. Retrying.';break}
    }
    busy=false;mirror();emit();
    if(dirty.size)timer=setTimeout(flush,err?6000:50);
  }
  return{
    on:f=>subs.add(f),
    get mode(){return mode},get err(){return err},get pending(){return dirty.size>0||busy},get db(){return db},get uid(){return uid},
    get:(id,d)=>docs.has(id)?clean(docs.get(id)):d,
    list:p=>[...docs.keys()].filter(k=>k.startsWith(p)).sort().map(k=>({_id:k,...clean(docs.get(k))})),
    put(id,v){docs.set(id,clean(v));dirty.add(id);clearTimeout(timer);timer=setTimeout(flush,400)},
    del(id){docs.delete(id);dirty.add(id);clearTimeout(timer);timer=setTimeout(flush,50)},
    flush,
    async start(){
      const fall=()=>{if(mode==='loading'){local();mode='local';emit()}};
      if(!window.claude||!claude.use)return fall();
      const t=setTimeout(fall,12000);
      try{
        const[d,u]=await Promise.all([claude.use('db'),claude.use('user')]);
        uid=u&&await u.id();
        if(!d||!uid){clearTimeout(t);return fall()}
        db=d;const c=d.collection('data/users/'+uid);
        c.onSnapshot(s=>{
          if(mode==='local')return;               // the student already began offline
          if(mode==='loading'&&s.metadata&&s.metadata.fromCache)return;
          const seen=new Set();
          s.docs.forEach(x=>{seen.add(x.id);if(!dirty.has(x.id))docs.set(x.id,clean(x.data()))});
          if(!(s.metadata&&s.metadata.fromCache)&&!busy)for(const k of[...docs.keys()])if(!seen.has(k)&&!dirty.has(k))docs.delete(k);
          if(mode==='loading'){clearTimeout(t);col=c;mode='cloud';try{const j=JSON.parse(localStorage.getItem(MK)||'{}');for(const k in j)if(!docs.has(k)){docs.set(k,j[k]);dirty.add(k)}}catch(e){}emit();if(dirty.size)flush()}
        },()=>{clearTimeout(t);fall()});
      }catch(e){clearTimeout(t);fall()}
    }
  };
})();
