/* Questions that come with the full notes. They are added last, so earlier question numbers never change. */
(()=>{for(const id in FULL){const t=TOPICS.find(x=>x.id===id);if(t)for(const a of FULL[id].q||[])t.qs.push({s:a[0],o:a.slice(1,5),why:[a[5],'','',''],d:2})}})();
