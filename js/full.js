/* Questions that come with the full notes. They are added last, so earlier question numbers never change. */
(()=>{for(const id in FULL){const t=TOPICS.find(x=>x.id===id);if(t)for(const a of FULL[id].q||[])t.qs.push({s:a[0],o:a.slice(1,5),why:[a[5],'','',''],d:2})}})();
/* Numbers in the full notes that were compared with published studies. */
var FCHK=[
["gluteal-an","Sciatic nerve leaves below piriformis as one trunk in about 90%: meta-analysis of 44 studies.","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7746330/"],
["cord-an","Artery of Adamkiewicz: left in 77%, T8 to L1 in 89%: meta-analysis of 60 studies. Corrected from T8 to L2.","https://link.springer.com/article/10.1007/s00234-019-02207-y"],
["shoulder-an","Axillary nerve 5 to 7 cm below the acromion, closer with the arm lifted. Safe split revised to about 4 cm.","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2840821/"],
["shoulder-an","Medial clavicular epiphysis: textbook ages and CT ages now both given.","https://link.springer.com/doi/10.1007/s003300050518"],
["thorax-an","Left internal thoracic graft open at 10 years: 85% against 61% for vein (Veterans Affairs study).","https://experts.arizona.edu/en/publications/long-term-patency-of-saphenous-vein-and-left-internal-mammary-art/"],
["gutsupply-an","Right hepatic artery from the superior mesenteric: range widened after comparing studies.","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7825368/"],
["raas","Who to screen for primary aldosteronism: 2025 guideline added beside the older list.","https://www.endocrine.org/clinical-practice-guidelines/primary-aldosteronism-2"],
["mech-ph","Bronchodilator response: 2022 ERS/ATS rule given beside the 12% and 200 mL rule.","https://publications.ersnet.org/content/erj/60/1/2101499.full"],
["repro-ph","Semen limits follow the WHO manual, sixth edition (2021).","https://pmc.ncbi.nlm.nih.gov/articles/PMC10929669"],
["repro-ph","Mean age at menopause in India about 46 to 47 years: review of house-to-house surveys.","https://www.pubmed.gov/33524647/"],
["senses-ph","Colour vision loss: Indian range added beside the usual 8%.","https://pmc.ncbi.nlm.nih.gov/articles/PMC6150100"],
["vitfat-bc","Rickets treatment doses match the Global Consensus table.","https://pmc.ncbi.nlm.nih.gov/articles/PMC4880117/table/T3"],
["gluco-bc","Potassium limit before insulin: 3.5 mmol/L in the 2024 consensus, 3.3 in the 2009 one.","https://www.ccjm.org/content/92/3/152/tab-figures-data"],
["cholest-bc","Indian LDL goal under 50 mg/dL in very high risk: Lipid Association of India.","https://pesquisa.bvsalud.org/bvsvs/resource/pt/mdl-39163073"],
["haem-bc","Lead: succimer from 45 µg/dL, two drugs from 70 µg/dL. Some centres now pair succimer with calcium EDTA.","https://www.nyc.gov/assets/doh/downloads/pdf/lead/lead-chelation.pdf"],
["iron-def","Iron doses match the Anemia Mukt Bharat schedule; WHO 2024 limits added.","https://www.who.int/publications-detail-redirect/9789240088542"],
["thal-sickle","Crizanlizumab lost its European licence in 2023; voxelotor was suspended in 2024.","https://www.ema.europa.eu/en/news/ema-recommends-suspension-sickle-cell-disease-medicine-oxbryta"],
["rhd-ie","Penicillin duration after rheumatic fever set to the ICMR workflow.","https://icmr.gov.in/icmrobject/uploads/STWs/1726651147_1_acute_rheumatic_fever.pdf"],
["transfusion","Blood donor limits match national criteria.","https://eraktkosh.mohfw.gov.in"],
["lung-ca","Share of EGFR mutation in Indian adenocarcinoma: 23 to 33% in two studies.","https://pmc.ncbi.nlm.nih.gov/articles/PMC3790706"],
["nephritic","First steroid course in children matches the 2021 Indian guideline.","https://indianpediatrics.net/may2021/461.pdf"],
["cirrhosis","Obeticholic acid: European licence revoked; note added.","https://www.ema.europa.eu/en/medicines/human/referrals/ocaliva"],
["antianginal","Beta blocker after infarct: no gain when EF is 50% or more (five pooled trials, 2025).","https://pubmed.ncbi.nlm.nih.gov/41211954/"],
["asthma","COPD groups set to GOLD 2026: one flare is enough for group E.","https://www.pharmacy.umn.edu/optimizing-copd-care-updates-2026-gold-report"],
["ulcer","H. pylori: bismuth quadruple for 14 days first, as in ACG 2024.","https://pubmed.ncbi.nlm.nih.gov/39626064/"],
["gout-ra","Rheumatoid steps follow the EULAR 2025 update.","https://scholarlypublications.universiteitleiden.nl/access/item%3A4308295/view"],
["tb-dr","India: 2HRZE + 4HRE daily, and BPaLM for resistant TB.","https://tbcindia.mohfw.gov.in/wp-content/uploads/2025/01/National-Guidelines-for-Management-of-DR-TB_Final.pdf"],
["worm","Malaria treatment follows the national drug policy.","https://ncvbdc.mohfw.gov.in/WriteReadData/l892s/National-Drug-Policy-2013.pdf"],
["hiv","Lenacapavir twice a year for prevention: WHO 2025.","https://who.int/news/item/14-07-2025-who-recommends-injectable-lenacapavir-for-hiv-prevention"]];
if(typeof CHANGES!=='undefined')for(const x of FCHK)CHANGES.push(x);
