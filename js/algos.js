/* Decision flowcharts. Lines: S start, B step, D question | answer to the side | what to do | answer that goes on, E end. Draft, awaiting doctor review. */
var ALGO=(()=>{const o={};let c;`
@dka DKA: what to do next
S Start intravenous fluids
B Measure potassium
D Potassium below 3.5? | Yes | Replace potassium first. Hold insulin. | No
D Potassium above 5.0? | Yes | Start insulin without potassium. Recheck in 2 hours. | No
B Start insulin, with 10 to 20 mmol potassium in each litre
D Glucose below 250? | No | Continue. Check glucose every hour. | Yes
B Add dextrose and lower the insulin rate
E Ketones cleared: give long-acting insulin, stop the infusion 1 to 2 hours later
@gpc Catalase positive: which staphylococcus?
S Gram-positive cocci, catalase positive
D Coagulase positive? | Yes | S. aureus | No
D Resistant to novobiocin? | Yes | S. saprophyticus | No
E S. epidermidis
@gpc Catalase negative: which streptococcus?
S Gram-positive cocci, catalase negative
D Alpha haemolysis? | Yes | Optochin sensitive: pneumococcus. Resistant: viridans. | No
D Beta haemolysis? | Yes | Bacitracin sensitive: S. pyogenes. Resistant: S. agalactiae. | No
E No haemolysis: Enterococcus, if it grows in 6.5% salt
@hyperk Emergency treatment of high potassium
S Potassium 6.5 or more, or ECG changes
D Broken-down sample, normal ECG? | Yes | Repeat the test first | No
D ECG changes? | Yes | Calcium gluconate now, then go on | No
B Insulin with glucose, and nebulised salbutamol
D Passing urine well? | Yes | Loop diuretic and binders | No
E Arrange dialysis
@cholinergic Organophosphate poisoning
S Wet chest, small pupils, slow pulse
B Protect staff, wash the skin, open the airway, give atropine
D Chest clear, good pulse? | No | Double the atropine dose every 5 minutes | Yes
B Atropine infusion. Give pralidoxime early.
D Weak neck at 24 to 96 hours? | Yes | Intermediate syndrome: ventilate | No
E Reduce atropine slowly and keep watching
@antiep Status epilepticus
S Seizure for more than 5 minutes
B Airway, oxygen, check glucose, give IV lorazepam
D Seizure stopped? | Yes | Find the cause. Start regular treatment. | No
B Levetiracetam, fosphenytoin or valproate by vein
D Seizure stopped? | Yes | Continue that drug | No
E Ventilate. Midazolam, propofol or thiopental infusion.
@asthma Severe asthma attack
S Cannot finish a sentence
B Oxygen, salbutamol with ipratropium, systemic steroid
D Better within an hour? | Yes | Observe. Start an inhaled steroid plan. | No
B Intravenous magnesium sulphate
D Drowsy, silent chest or CO2 not low? | Yes | Call intensive care. Ventilate. | No
E Repeat nebulisers and monitor closely
@antiarr Fast heart rate with a pulse
S Heart rate above 150
D Shock, chest pain or fainting? | Yes | Synchronised cardioversion | No
D Wide QRS? | Yes | Treat as ventricular tachycardia: procainamide or amiodarone | No
D Irregular? | Yes | Likely atrial fibrillation: control rate, consider anticoagulation | No
B Vagal manoeuvres, then adenosine
E Still fast: beta blocker or diltiazem
@nsaid Paracetamol overdose
S Took too much paracetamol
D Within 1 to 2 hours? | Yes | Activated charcoal, then go on | No
B Blood level at 4 hours or later
D Above the line, or time unknown? | No | No antidote. Observe. | Yes
B N-acetylcysteine
D pH below 7.3, or liver failure? | Yes | Speak to a transplant centre | No
E Continue until INR and liver enzymes recover
@tb-dr Choosing treatment for tuberculosis
S Tuberculosis found on NAAT
D Resistant to rifampicin? | No | 2 months HRZE, then 4 months HRE | Yes
D Eligible for BPaLM? | Yes | BPaLM for 26 weeks | No
E Longer regimen, chosen by drug sensitivity
@oad Type 2 diabetes: which drug next?
S Diet, exercise and metformin
D Heart failure or kidney disease? | Yes | SGLT2 inhibitor | No
D Artery disease or obesity? | Yes | GLP-1 agonist | No
D Cost is the main limit? | Yes | Sulfonylurea or pioglitazone | No
E DPP-4 inhibitor or SGLT2 inhibitor
@adrenergic Low blood pressure: what kind of shock?
S Shock. Give oxygen, get IV access.
D Hives or wheeze after exposure? | Yes | Anaphylaxis: adrenaline 0.5 mg IM | No
D Raised neck veins? | Yes | Heart failure, tamponade, tension pneumothorax or lung clot | No
D Fever and warm skin? | Yes | Sepsis: antibiotics, fluids, noradrenaline | No
E Volume loss: fluids, blood, stop the bleeding
@anticoag High INR on warfarin
S INR is too high
D Major bleeding? | Yes | Prothrombin complex and IV vitamin K | No
D INR above 10? | Yes | Stop warfarin. Oral vitamin K. | No
D INR 4.5 to 10? | Yes | Hold one or two doses. Recheck. | No
E Lower the dose slightly and recheck
@antidotes Snake bite
S Reassure, splint the limb, reach hospital
B 20-minute whole blood clotting test
D Blood does not clot, or bleeding? | Yes | Antivenom, 10 vials | No
D Drooping lids or weak breathing? | Yes | Antivenom, neostigmine with atropine, ventilate | No
D Swelling spreading fast? | Yes | Antivenom | No
E Observe 24 hours. Repeat the test.
@iron-def Small red cells: find the cause
S Anaemia with MCV below 80
D Ferritin low? | Yes | Iron deficiency. Find the bleeding. | No
D Ferritin high, TIBC low? | Yes | Anaemia of chronic disease | No
D HbA2 above 3.5%? | Yes | Beta thalassaemia trait | No
D Stippling or ring sideroblasts? | Yes | Lead poisoning or sideroblastic anaemia | No
E Test for alpha thalassaemia
@megalo Large red cells: find the cause
S MCV above 100
D Many-lobed neutrophils? | No | Alcohol, liver, thyroid, drugs, myelodysplasia | Yes
B Measure B12 and folate
D Methylmalonic acid high? | Yes | B12 deficiency: injections | No
E Folate deficiency: folic acid, once B12 lack is excluded
@haemolytic Red cells are breaking: why?
S High reticulocytes and LDH, low haptoglobin
D Direct Coombs positive? | Yes | Immune: IgG warm, C3 cold | No
D Schistocytes on film? | Yes | TTP, HUS or DIC | No
D Spherocytes? | Yes | Hereditary spherocytosis: EMA test | No
D Bite cells after a drug? | Yes | G6PD deficiency | No
E HPLC for sickle and thalassaemia, flow cytometry for PNH
@coag Working up a bleeding patient
S Bleeds too easily
D Platelets low? | Yes | Look at the film and marrow causes | No
D Only PT long? | Yes | Factor VII: warfarin, liver, vitamin K | No
D Only aPTT long? | Yes | Mixing test. Corrects: haemophilia. Not: inhibitor. | No
D PT and aPTT long? | Yes | DIC, liver disease, common pathway | No
E Von Willebrand disease or platelet function defect
@thyroid-ca Working up a thyroid nodule
S Nodule found. TSH and ultrasound.
D TSH low? | Yes | Isotope scan. Hot nodules are rarely cancer. | No
D Suspicious on ultrasound? | No | Follow with ultrasound | Yes
B Fine needle aspiration
D Bethesda V or VI? | Yes | Surgery | No
E Bethesda IV: usually lobectomy. II: follow up.
@cirrhosis Working up jaundice
S Raised bilirubin
D Mainly unconjugated? | Yes | Haemolysis or Gilbert syndrome | No
D Wide bile ducts on ultrasound? | Yes | Stone or cancer: MRCP, ERCP | No
D ALT in the hundreds or more? | Yes | Hepatitis: viral, drug, autoimmune | No
E Test for biliary cholangitis (AMA), sclerosing cholangitis (MRCP), drugs
@renal-path Sudden kidney failure: find the cause
S Creatinine rising
D Blocked on ultrasound? | Yes | Relieve the obstruction | No
D Dry, sodium excretion below 1%? | Yes | Prerenal: give fluids | No
D Red cell casts? | Yes | Glomerulonephritis: C3, ANCA, anti-GBM | No
D Muddy brown casts? | Yes | Acute tubular necrosis | No
E White cell casts, new drug: interstitial nephritis
@nephritic Protein or blood in the urine
S Abnormal urine test
D Protein above 3.5 g a day? | Yes | Nephrotic. Child: try steroids. Adult: biopsy. | No
D C3 low? | Yes | Post-streptococcal, lupus, membranoproliferative | No
D Within days of a sore throat? | Yes | IgA nephropathy | No
E Check ANCA and anti-GBM. Biopsy.
@transfusion Fever or symptoms during a transfusion
S Stop the transfusion. Keep the line open. Check labels.
D Wrong unit, back pain, dark urine? | Yes | Acute haemolysis: fluids, support, send samples | No
D Breathless? | Yes | High pressure: TACO, diuretic. Low: TRALI, support. | No
D Only itching or hives? | Yes | Antihistamine, restart slowly | No
E Febrile reaction: paracetamol, blood cultures if high fever
@breast-path Working up a breast lump
S Examination and imaging
D Simple cyst? | Yes | Drain only if it troubles her | No
B Core biopsy
D Cancer? | No | Fibroadenoma or other: watch or remove | Yes
B Test for ER, PR and HER2
D HER2 positive? | Yes | Add trastuzumab and pertuzumab | No
D ER positive? | Yes | Hormone treatment | No
E Triple negative: chemotherapy, test for BRCA
@preeclampsia New high blood pressure after 20 weeks
S 140/90 or more, confirmed
D Seizure? | Yes | Magnesium, control pressure, then deliver | No
D Severe features? | Yes | Magnesium, control pressure. Deliver at 34 weeks, sooner if unstable. | No
D 37 weeks or more? | Yes | Deliver | No
E Watch mother and baby closely until 37 weeks
@aph Bleeding in late pregnancy
S Resuscitate. No vaginal examination.
D Shock or fetal distress? | Yes | Deliver urgently while resuscitating | No
B Ultrasound for the placenta
D Placenta over the os? | Yes | Praevia: wait if stable, caesarean at 36 to 37 weeks | No
D Painful, hard uterus? | Yes | Abruption: watch for clotting failure, deliver | No
E Look for vasa praevia and disease of the cervix
@chd The blue newborn
S Blue baby. Give 100% oxygen.
D PaO2 rises above 150? | Yes | Lung disease is likely | No
B Start prostaglandin E1. Watch for apnoea.
D Egg-shaped heart? | Yes | Transposition: septostomy, arterial switch | No
D Boot-shaped, clear lungs? | Yes | Tetralogy of Fallot | No
E Echocardiogram for other defects
@glaucoma The red eye
S Red eye
D Severe pain or poor vision? | No | Conjunctivitis or dry eye | Yes
D Cornea stains green? | Yes | Corneal ulcer | No
D Hard eye, mid-dilated pupil? | Yes | Acute angle closure: lower the pressure now | No
D Small pupil, cells in chamber? | Yes | Uveitis | No
E Scleritis or other cause: specialist the same day
@head-ct Head injury: who needs a CT?
S Head injury
D GCS below 13, or below 15 at 2 hours? | Yes | CT within 1 hour | No
D Seizure, deficit or fracture signs? | Yes | CT within 1 hour | No
D Vomited 2 or more times? | Yes | CT within 1 hour | No
D Taking an anticoagulant? | Yes | CT within 8 hours | No
E Home with written advice and someone to watch
`.trim().split('\n').forEach(l=>{const k=l[0],x=l.slice(l[0]==='@'?1:2).trim();if(k==='@'){const i=x.indexOf(' ');(o[x.slice(0,i)]=o[x.slice(0,i)]||[]).push(c={t:x.slice(i+1),n:[]})}else c.n.push([k,...x.split(' | ')])});return o})();
