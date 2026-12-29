/* Questions that come with the full notes. They are added last, so earlier question numbers never change. */
(()=>{for(const id in FULL){const t=TOPICS.find(x=>x.id===id);if(t)for(const a of FULL[id].q||[])t.qs.push({s:a[0],o:a.slice(1,5),why:[a[5],'','',''],d:2})}})();
/* Numbers in the full notes that were compared with published studies. */
var FCHK=[
["gluteal-an","Sciatic nerve leaves below piriformis as one trunk in about 90%: meta-analysis of 44 studies.","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7746330/"],
["cord-an","Artery of Adamkiewicz: left in 77%, T8 to L1 in 89%: meta-analysis of 60 studies. Corrected from T8 to L2.","https://link.springer.com/article/10.1007/s00234-019-02207-y"],
["shoulder-an","Axillary nerve 5 to 7 cm below the acromion, closer with the arm lifted. Safe split revised.","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2840821/"],
["shoulder-an","Medial clavicular epiphysis: textbook ages and CT ages now both given.","https://link.springer.com/doi/10.1007/s003300050518"],
["thorax-an","Left internal thoracic graft open at 10 years: 85% against 61% for vein (Veterans Affairs study).","https://experts.arizona.edu/en/publications/long-term-patency-of-saphenous-vein-and-left-internal-mammary-art/"],
["gutsupply-an","Right hepatic artery from the superior mesenteric: range widened after comparing studies.","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7825368/"]];
if(typeof CHANGES!=='undefined')for(const x of FCHK)CHANGES.push(x);
