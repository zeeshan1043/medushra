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
D Above the line on the chart? | No | No antidote. Observe. | Yes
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
D Bleeding, or blood not clotting? | Yes | Antivenom, 10 vials | No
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
D Fit, weakness or fracture signs? | Yes | CT within 1 hour | No
D Vomited 2 or more times? | Yes | CT within 1 hour | No
D Taking an anticoagulant? | Yes | CT within 8 hours | No
E Home with written advice and someone to watch
@acs-med Chest pain with a changed ECG
S Aspirin 300 mg, ECG within 10 minutes
D ST elevation? | No | Troponin and risk score. Angiography within 2 to 48 hours by risk. | Yes
D PCI possible in 120 minutes? | Yes | Primary PCI | No
D Any reason not to thrombolyse? | Yes | Transfer for PCI now | No
B Fibrinolysis within 30 minutes, then transfer
D ST halved at 60 to 90 minutes? | No | Rescue PCI | Yes
E Angiography within 2 to 24 hours
@htn-med Pressure above 180/120
S Repeat the reading with the right cuff
D New organ damage? | No | Tablets. Review in days. | Yes
D Aortic dissection? | Yes | Esmolol: systolic 120, pulse under 60 | No
D Ischaemic stroke? | Yes | Treat above 220/120, or 185/110 if thrombolysing | No
E ICU: lower by up to 25% in the first hour
@af-med Fast heart with a pulse
S Pulse above 150, ECG running
D Low pressure or chest pain? | Yes | Synchronised shock | No
D QRS wide? | Yes | Regular: treat as VT, amiodarone. Irregular: ask an expert. | No
D Rhythm regular? | No | Likely AF: control rate, think of stroke | Yes
B Modified Valsalva, then adenosine 6 mg, 12 mg
E Not settled: beta blocker or diltiazem
@arrest Cardiac arrest
S Start compressions, attach the defibrillator
D VF or pulseless VT? | No | Adrenaline now, then every 3 to 5 minutes. No shock. | Yes
B Shock, then CPR for 2 minutes
D Still VF after shock 2? | No | Check pulse and care after arrest | Yes
B Adrenaline 1 mg every 3 to 5 minutes
D Still VF after shock 3? | No | Check pulse and care after arrest | Yes
E Amiodarone 300 mg. Treat the five H and five T.
@pneum-med Where should pneumonia be treated?
S Count CURB-65
D Score 0 or 1? | Yes | Home: amoxicillin or doxycycline | No
D Score 2? | Yes | Ward: beta-lactam with macrolide | No
D Shock or needs a ventilator? | No | Ward with close watch, think of ICU | Yes
E ICU: beta-lactam with macrolide, add cover by risk
@pe-med Is it a pulmonary embolism?
S Breathless, no clear cause
D Pressure low? | Yes | Urgent echo or CT, then thrombolysis | No
D High chance (Wells above 4)? | Yes | CT angiography. Start treatment while waiting. | No
D D-dimer raised? | No | Embolism ruled out | Yes
D Clot on CT angiography? | No | Look for another cause | Yes
E DOAC for at least 3 months
@pleura One-sided pleural fluid
S Aspirate under ultrasound
D Pus, or pH below 7.2? | Yes | Chest drain and antibiotics | No
D Exudate by Light criteria? | No | Treat heart, liver or kidney | Yes
D ADA over 40, lymphocytes? | Yes | Treat as tuberculosis | No
D Cancer cells found? | Yes | Stage. Drain or pleurodesis. | No
E CT, then pleural biopsy
@aki-med Creatinine has risen
S Check potassium, ECG and drugs
D Urgent AEIOU sign? | Yes | Dialysis | No
D Swollen kidney on ultrasound? | Yes | Relieve the block | No
D Dry, sodium excretion under 1%? | Yes | Fluids | No
D Red cell casts? | Yes | Glomerulonephritis: antibodies, biopsy | No
D White cells, rash, new drug? | Yes | Interstitial nephritis: stop the drug | No
E Tubular necrosis: support and wait
@acid-base Metabolic acidosis
S pH low, bicarbonate low
D Anion gap above 12? | No | Diarrhoea or renal tubular acidosis | Yes
D Ketones high? | Yes | Diabetes, alcohol, starvation | No
D Lactate high? | Yes | Shock, sepsis, metformin | No
D Kidneys failing? | Yes | Uraemia | No
D Osmolar gap above 10? | Yes | Methanol or ethylene glycol: fomepizole | No
E Check salicylate and paracetamol
@sodium-med Sodium below 135
S Exclude high glucose and false low values
D Fits or coma? | Yes | 3% saline 100 to 150 mL now | No
D Urine osmolality under 100? | Yes | Too much water, beer, poor diet | No
D Patient dry? | Yes | Normal saline. Find the loss. | No
D Swollen? | Yes | Heart, liver or kidney: limit water, diuretic | No
D Cortisol and thyroid normal? | No | Replace the hormone | Yes
E SIADH: limit water, find the cause
@gi-bleed Vomiting blood
S Two wide drips, blood group, airway
D Signs of cirrhosis? | Yes | Terlipressin or octreotide, ceftriaxone, banding within 12 hours | No
D Glasgow-Blatchford 0 or 1? | Yes | Home, with early clinic | No
B Endoscopy within 24 hours
D Forrest 1a, 1b or 2a? | No | PPI tablets, feed, home early | Yes
B Clip or heat with adrenaline, PPI for 72 hours
E Bleeds again: repeat scope, then embolise or operate
@cirr-med Tap of new ascites
S Aspirate before antibiotics
D Neutrophils 250 or more? | Yes | Ceftriaxone with albumin | No
D Albumin gradient 1.1 or more? | No | Tuberculosis, cancer, pancreas, nephrotic | Yes
D Fluid protein above 2.5? | Yes | Heart failure or Budd-Chiari | No
E Cirrhosis: salt limit, spironolactone, furosemide
@thyroid-med TSH is low
S Measure free T4 and T3
D Both normal? | Yes | Subclinical: repeat, treat if high risk | No
D Eye signs or receptor antibody? | Yes | Graves disease | No
D Uptake high? | No | Thyroiditis or thyroxine tablets | Yes
E Toxic nodule or goitre: radioiodine or surgery
@adrenal-med Is it Cushing syndrome?
S Exclude steroid drugs
D Screening tests abnormal? | No | Unlikely. Repeat if signs grow. | Yes
D ACTH low? | Yes | CT of the adrenals | No
D Pituitary tumour 10 mm or more? | Yes | Cushing disease: surgery | No
D Petrosal sinus shows a step? | Yes | Cushing disease: surgery | No
E Ectopic ACTH: scan chest and abdomen
@calcium-med Calcium is high
S Correct for albumin, repeat
D Above 14, or confused? | Yes | Saline, calcitonin, zoledronic acid | No
D PTH low? | Yes | Cancer, vitamin D, sarcoid, drugs | No
D Urine calcium very low? | Yes | Family type (FHH): no surgery | No
E Primary hyperparathyroidism: scan, consider surgery
@stroke-med Sudden weakness of one side
S Glucose, time last well, plain CT
D Bleed on CT? | Yes | Systolic about 140, reverse clotting drugs | No
D Within 4.5 hours, no bar? | Yes | Tenecteplase or alteplase, then go on | No
D Large artery blocked? | Yes | Thrombectomy, up to 24 hours if suitable | No
E Aspirin, stroke unit, swallow test, find the cause
@headache-med Headache in the emergency room
S Ask how fast it came
D Worst within a minute? | Yes | CT. If late and normal, lumbar puncture. | No
D Fever and stiff neck? | Yes | Treat for meningitis now | No
D Over 50, jaw pain, high ESR? | Yes | Steroid now, biopsy after | No
D Swollen discs or focal signs? | Yes | Scan with venogram | No
E Migraine, cluster or tension: treat by pattern
@seizure-med The fit has not stopped
S Airway, oxygen, glucose, thiamine
D Still fitting at 5 minutes? | No | Look for the cause | Yes
B Lorazepam 4 mg by vein, repeat once
D Still fitting at 20 minutes? | No | Start a long-term drug if needed | Yes
B Levetiracetam, valproate or fosphenytoin
D Still fitting at 40 minutes? | No | Monitor, EEG | Yes
E Anaesthetic, ventilator, EEG
@mening-med Fever with stiff neck
S Blood cultures
D Fits, coma or focal signs? | Yes | Antibiotics and steroid, CT, then tap | No
B Lumbar puncture, then drugs at once
D Neutrophils, low sugar? | Yes | Bacterial: go on with antibiotics | No
D Lymphocytes, low sugar? | Yes | Tuberculosis or cryptococcus | No
D Odd behaviour or fits? | Yes | Acyclovir, HSV PCR | No
E Viral meningitis: support
@gbs-mg Weak in all limbs
S Measure vital capacity
D Below 20 mL/kg? | Yes | ICU, plan intubation | No
D Sensory level or toes up? | Yes | Cord: MRI of the whole spine now | No
D Reflexes lost? | Yes | Guillain-Barre: IVIG or plasma exchange | No
D Tires, drooping lids? | Yes | Myasthenia, botulism or snake bite | No
E Muscle: potassium, CK, thyroid
@ra-spa One hot swollen joint
S Aspirate before antibiotics
D Germs, or cells over 50,000? | Yes | Wash out, antibiotics by vein | No
D Needle crystals? | Yes | Gout: colchicine, NSAID or steroid | No
D Rhomboid crystals? | Yes | Pseudogout: check iron, calcium, magnesium | No
D Blood in the joint? | Yes | Injury or clotting disorder | No
E Reactive or early inflammatory arthritis
@sepsis-med Low pressure: which shock?
S Feel the hands, look at the neck veins
D Warm hands? | Yes | Sepsis, anaphylaxis, spinal injury | No
D Neck veins flat? | Yes | Blood or fluid loss: fill, stop the leak | No
D Lungs full of fluid? | Yes | Heart: ECG, echo, open the artery | No
D One side of chest silent? | Yes | Tension pneumothorax: decompress | No
E Tamponade or lung embolism: echo now
@fever-med Fever for five days in the monsoon
S Malaria smear and rapid test, blood count
D Malaria positive? | Yes | Treat by species and severity | No
D Black scab? | Yes | Scrub typhus: doxycycline | No
D Red eyes, jaundice, calf pain? | Yes | Leptospirosis: penicillin or ceftriaxone | No
D Low platelets, rash? | Yes | Dengue: watch haematocrit and warning signs | No
E Blood culture for enteric fever; consider doxycycline
@poison-med Snake bite
S Reassure, immobilise, 20-minute clotting test
D Drooping lids, weak breath? | Yes | Antivenom, neostigmine with atropine, ventilator | No
D Blood does not clot? | Yes | Antivenom 10 vials, test again in 6 hours | No
D Swelling spreading fast? | Yes | Antivenom, no tight band | No
E No antivenom. Watch for 24 hours.
@wound-sx Close the wound or leave it open?
S Wash well, remove dead tissue
D Bite, dirt, pus or old wound? | Yes | Leave open. Close in 3 to 5 days if clean. | No
D Skin lost, edges do not meet? | Yes | Graft or flap | No
E Close in layers. Check tetanus cover.
@periop-sx Fever after an operation
S Look at the patient, chart and all lines
D First 48 hours? | Yes | Lung: breathing exercises. Wound red and very painful? Think of streptococcus. | No
D Bowel join, fast pulse? | Yes | CT for a leak today | No
D Calf swollen, or breathless? | Yes | Scan for a clot | No
D Wound red or wet? | Yes | Open it, send pus | No
E Urine, blood cultures, line site, then CT for a deep abscess
@trauma-sx Shock after injury
S xABC, two wide drips, call for blood
D Bleeding you can see? | Yes | Press, pack, tourniquet | No
D Silent side of the chest? | Yes | Decompress, chest tube | No
D Pelvis unstable? | Yes | Binder, then embolise or pack | No
D FAST shows fluid? | Yes | Laparotomy | No
E Look at long bones, heart, spinal cord
@chest-tr Chest injury with trouble breathing
S Oxygen, look, feel, listen
D Hole that sucks air? | Yes | Dressing on three sides, tube elsewhere | No
D Silent and resonant, low BP? | Yes | Tension: decompress now | No
D Silent and dull? | Yes | Blood: chest tube. Over 1,500 mL: theatre. | No
D Neck veins full, lungs clear? | Yes | Tamponade: open or drain | No
E Flail chest: pain block, oxygen, ventilate if tiring
@abdo-tr Blunt injury of the belly
S Primary survey, FAST
D Pressure stays low? | Yes | FAST positive: laparotomy. Negative: look elsewhere. | No
D Rigid belly or free air? | Yes | Laparotomy | No
B CT with contrast
D Contrast leaking from organ? | Yes | Embolise | No
E High care bed, repeat examination and Hb
@head-tr Severe head injury
S Airway, oxygen, systolic above 100 to 110, CT
D Large clot with shift? | Yes | Remove it now | No
D GCS 8 or less, scan abnormal? | No | Watch, scan again if worse | Yes
B Measure the pressure. Head up, sedation, normal CO2.
D Still above 22 mmHg? | No | Continue | Yes
E Mannitol or 3% saline, drain CSF, then remove bone
@breast-ben A lump in the breast
S Examine both breasts and armpits
D Under 40? | No | Mammogram and ultrasound | Yes
B Ultrasound
D Simple cyst? | Yes | Leave it, or aspirate if painful | No
B Core biopsy
D All three tests benign? | Yes | Reassure or remove by wish | No
E Remove it, or treat as cancer
@breast-ca Which treatment first?
S Core biopsy with ER, PR, HER2
D Spread to other organs? | Yes | Drugs for life, chosen by receptors | No
D Inflamed, fixed or large? | Yes | Chemotherapy first | No
D HER2 or triple negative, over 2 cm? | Yes | Drugs first, then surgery | No
D Can the breast be kept? | Yes | Lumpectomy, sentinel node, radiotherapy | No
E Mastectomy with sentinel node, rebuild if she wishes
@thyroid-sx Noisy breathing after thyroidectomy
S Sit up, oxygen, call the surgeon
D Neck tense and swollen? | Yes | Open the wound at the bedside | No
D Cords still near midline? | Yes | Both nerves: tube, then tracheostomy | No
D Tingling, spasm? | Yes | Calcium gluconate by vein | No
E Soft airway after a large goitre: tube
@oeso-sx Trouble in swallowing
S Endoscopy for every new case
D Growth or narrowing seen? | Yes | Biopsy. Cancer: stage. Benign: dilate, PPI. | No
D Rings, allergy history? | Yes | Biopsy for eosinophils | No
B High-resolution manometry
D Sphincter will not relax? | Yes | Achalasia: myotomy, POEM or balloon | No
E Spasm or weak movement: treat reflux, calcium blocker
@obstruct Blocked bowel
S Drip, stomach tube, catheter, look at the groins
D Constant pain, fever, lactate? | Yes | Theatre now | No
D Hernia that is stuck? | Yes | Repair today | No
D Large bowel on the scan? | Yes | Volvulus: untwist. Cancer: stent or operate. | No
D Contrast in colon by 24 hours? | Yes | Feed and go home | No
E Operate for adhesions
@append Pain in the right lower side
S Pregnancy test in women, Alvarado score
D Score 4 or less? | Yes | Look for another cause, review | No
D Lump or abscess? | Yes | Antibiotics, drain pus | No
D Score 7 or more, typical? | Yes | Keyhole removal | No
D Scan shows appendicitis? | Yes | Keyhole removal | No
E Watch and examine again in 12 hours
@hernia-sx Lump in the groin
S Examine standing and lying
D Tense, tender, does not go back? | Yes | Emergency surgery | No
D Below and outside the tubercle? | Yes | Femoral: repair soon | No
D Child? | Yes | Tie the sac, no mesh | No
D Causes trouble? | No | A man may wait and watch | Yes
E Mesh repair, open or keyhole
@anorectal Bleeding from the anus
S Ask about pain, age, change of habit
D Over 40 to 45, or warning signs? | Yes | Colonoscopy | No
D Sharp pain on passing stool? | Yes | Fissure: fibre, diltiazem | No
D Mucus, loose stool with blood? | Yes | Sigmoidoscopy for colitis | No
D Piles that stay out? | Yes | Haemorrhoidectomy | No
E Fibre, then rubber bands
@liver-sx Lump in the liver
S Ultrasound, then CT or MRI with contrast
D Fever and fluid? | Yes | Abscess: amoebic test, metronidazole, drain by size | No
D Cyst with inner walls? | Yes | Hydatid: albendazole first | No
D Cirrhosis? | Yes | Bright then washout: liver cancer | No
D Cancer elsewhere? | Yes | Likely spread | No
E Haemangioma, FNH or adenoma: tell apart by MRI
@panc-sx Yellow with pale stool
S Liver tests, ultrasound of the ducts
D Fever, pain, jaundice? | Yes | Antibiotics, urgent ERCP | No
D Stone in the duct? | Yes | ERCP, then remove the gallbladder | No
B CT of the pancreas
D Vessels clear, no spread? | Yes | Whipple operation | No
E Biopsy, stent, chemotherapy
@limb-sx Sudden cold leg
S Heparin by vein, pain relief
D Fixed, stiff, no Doppler sound? | Yes | Dead limb: amputate | No
D Weak, numb past the toes? | Yes | Theatre now, then fasciotomy | No
D Sudden, AF, no past pain? | Yes | Embolus: balloon | No
E Clot on narrowing: CT angiography, dissolve or bypass
@stone-sx Stone in the ureter
S NSAID, urine test, plain CT
D Fever or single kidney? | Yes | Drain now: stent or nephrostomy | No
D Over 10 mm? | Yes | Ureteroscopy or shock waves | No
D Pain controlled? | No | Stent or early ureteroscopy | Yes
E Wait 4 to 6 weeks, tamsulosin, strain the urine
@prostate-sx Old man with a poor stream
S IPSS score, finger examination, urine, PSA
D Hard nodule or high PSA? | Yes | MRI, then biopsy | No
D Retention, stones, kidney harm? | Yes | Catheter, then TURP or laser | No
D Score 8 or more? | No | Advice and watch | Yes
D Large prostate? | Yes | Tamsulosin with finasteride | No
E Tamsulosin alone
@testis-sx Swelling in the scrotum
S Can you get above it? Does it glow?
D Sudden severe pain? | Yes | Torsion: explore now | No
D Cannot get above it? | Yes | Inguinal hernia | No
D Hard lump in the testis? | Yes | Ultrasound, AFP, hCG, removal through the groin | No
D Glows with light? | Yes | Hydrocele or cyst | No
E Bag of worms: varicocele. Tender: infection.
@urethra-sx Pelvic fracture and no urine
S Do not pass a catheter yet
D Blood at the tip? | No | One gentle try with a catheter | Yes
B Retrograde urethrogram
D Urethra torn? | No | Catheter, then cystogram | Yes
E Tube above the pubis, repair at 3 months
@newborn-sx Baby who vomits
S Drip, stomach tube, check salts
D Green vomit? | Yes | Contrast study now for volvulus | No
D Froths, tube coils at 10 cm? | Yes | Oesophageal atresia: suction, repair | No
D 3 to 6 weeks, forceful? | Yes | Pylorus: correct salts, Ramstedt | No
D Spells of pain, red jelly? | Yes | Intussusception: air enema | No
E Reflux, infection, raised brain pressure
@transpl-sx New kidney, creatinine rising
S Check fluid, catheter, drugs
D Ultrasound abnormal? | Yes | Vessel clot, block, lymphocele: fix | No
D Tacrolimus level high? | Yes | Lower the dose | No
D BK virus in blood? | Yes | Lower immune drugs | No
B Biopsy
D T cells in tubules? | Yes | Steroid pulses | No
E Antibody type: plasma exchange, immunoglobulin
@anc-og Rh negative mother
S Antibody test (indirect Coombs)
D Antibodies present? | Yes | Titre, brain artery Doppler, no anti-D | No
D Bleed, injury or needle test? | Yes | Anti-D within 72 hours | No
B Anti-D 300 micrograms at 28 weeks
D Baby Rh positive? | No | No more anti-D | Yes
E Anti-D within 72 hours of birth
@fetal-og Small baby on scan
S Check the dates first
D Small and even, early? | Yes | Test genes and infection | No
B Umbilical artery Doppler
D Flow reversed? | Yes | Steroid, deliver from 30 to 32 weeks | No
D Flow absent? | Yes | Steroid, deliver by 34 weeks | No
E Scan every 2 weeks, deliver at 37 weeks
@prenat-og Down syndrome screening
S Combined test at 11 to 14 weeks
D NT 3.5 mm or more? | Yes | Offer needle test, heart scan | No
D High chance? | No | Scan at 18 to 20 weeks | Yes
D Wants proof now? | No | Cell-free DNA first | Yes
D Under 14 weeks? | Yes | Villus sampling | No
E Amniocentesis
@labour-og Slow labour after 5 cm
S Plot the partograph
D Fetal heart abnormal? | Yes | Left side, fluids, deliver if no better | No
D Contractions weak? | Yes | Rupture membranes, oxytocin | No
D Head turned back? | Yes | Pain relief, wait, or turn | No
D Moulding +++ or large caput? | Yes | Disproportion: caesarean | No
E Examine again in 2 hours
@malpres-og Breech at term
S Scan: type, fluid, placenta
D Another reason for surgery? | Yes | Caesarean at 39 weeks | No
B Offer version from 36 to 37 weeks
D Turned head down? | Yes | Wait for labour | No
D Footling, or over 3.8 kg? | Yes | Caesarean at 39 weeks | No
E Discuss: caesarean, or skilled breech birth
@operat-og Trouble in the second stage
S Fetal distress or no progress
D Cervix fully open? | No | Caesarean | Yes
D Head felt above the brim? | Yes | Caesarean | No
D Position known, bladder empty? | No | Fix this first | Yes
D Under 34 weeks? | Yes | Forceps, not vacuum | No
E Vacuum or forceps. Stop after 3 pulls.
@pph-og Heavy bleeding after birth
S Call for help. Give the MOTIVE bundle.
D Uterus soft? | Yes | Massage, more uterotonics, balloon | No
D Placenta incomplete? | Yes | Remove by hand | No
D Tear seen? | Yes | Stitch in theatre | No
D Blood does not clot? | Yes | Fibrinogen, plasma, platelets | No
E Still bleeding: theatre. Think of rupture.
@puerp-og Fever after birth
S 38 °C or more after 24 hours
D Tender uterus, foul lochia? | Yes | Clindamycin with gentamicin | No
D Hot, painful breast? | Yes | Flucloxacillin, keep feeding | No
D Wound red or leaking? | Yes | Open, clean, antibiotics | No
D Burning urine, loin pain? | Yes | Urine culture, antibiotics | No
E Look for clots in leg and pelvis, and in the chest
@miscar-og Bleeding before 20 weeks
S Positive test, stable. Vaginal scan.
D Sac in the uterus? | No | Think ectopic: hCG twice | Yes
D Fever or foul discharge? | Yes | Antibiotics, then empty the uterus | No
D Cervix open? | Yes | Inevitable or incomplete: empty | No
D Heartbeat seen? | Yes | Threatened: reassure, repeat scan | No
E CRL 7 mm or more: missed. Smaller: repeat in 7 to 10 days.
@ectopic-og Pain with a positive pregnancy test
S Pulse and pressure
D In shock? | Yes | Theatre now | No
B Vaginal scan
D Pregnancy in the uterus? | Yes | Not ectopic (rarely both) | No
D Heartbeat or mass over 4 cm? | Yes | Keyhole surgery | No
D hCG under 5000, can return? | No | Surgery | Yes
E Methotrexate, hCG on days 4 and 7
@molar-og After suction for a mole
S hCG every week
D Falling to normal? | Yes | Monthly for up to 6 months | No
B Level or rising: scan, chest X-ray, score
D Score 7 or more? | Yes | EMA-CO | No
E Methotrexate or actinomycin D
@gdm-og Sugar test in pregnancy
S 75 g glucose, first visit
D 2-hour value 200 or more? | Yes | Diabetes: treat now | No
D 140 or more? | Yes | Diet and walking for 2 weeks | No
B Repeat at 24 to 28 weeks. Treat if 140 or more.
D After diet, 120 or more? | Yes | Metformin or insulin | No
E Go on with diet. Test again 6 weeks after birth.
@twin-og Two hearts on the scan
S Scan at 11 to 14 weeks
D Lambda sign? | Yes | Scan every 4 weeks, birth at 37 to 38 | No
D Wall between them? | No | One sac: caesarean at 32 to 34 | Yes
B Scan every 2 weeks from 16 weeks
D Fluid too much and too little? | Yes | Transfusion: laser | No
E Birth at 36 to 37 weeks
@preterm-og Water breaks before 37 weeks
S Sterile speculum: pool, ferning
D Signs of infection? | Yes | Antibiotics, deliver now | No
D 34 weeks or more? | Yes | Deliver, or watch to 37 | No
B Steroid and antibiotic course
D Labour under 32 weeks? | Yes | Magnesium for the brain | No
E Watch in hospital until 34 to 37 weeks
@infect-og Contact with chickenpox
S Had it before, or vaccine?
D Sure of immunity? | Yes | Reassure | No
B Test IgG
D IgG found? | Yes | Immune: reassure | No
D Contact within 10 days? | Yes | Immunoglobulin or aciclovir | No
E Watch. If a rash comes: aciclovir within 24 hours.
@amenor-og No first period by 15
S Pregnancy test, examine
D Breasts grown? | No | FSH: high is ovary, low is brain | Yes
D Uterus present? | No | Karyotype: XX agenesis, XY insensitivity | Yes
D Monthly pain, blue bulge? | Yes | Imperforate hymen: cut | No
E Go on as in secondary: prolactin, TSH, PCOS
@pcos-og PCOS: what does she want?
S Food, movement, weight for all
D Wants a baby now? | Yes | Letrozole | No
D Oestrogen safe? | No | Cyclic progestogen or hormonal IUD | Yes
B Combined pill for 6 months
D Hair still a problem? | Yes | Add spironolactone | No
E Go on. Check glucose and lipids.
@aub-og Heavy periods
S Pregnancy test, Hb, speculum
D In shock? | Yes | Resuscitate, stop the bleeding | No
D 45 or over, or at risk? | Yes | Biopsy the lining | No
D Lump in the cavity on scan? | Yes | Remove by hysteroscope | No
B Hormonal IUD, tranexamic acid or pill
D Drugs failed, family complete? | Yes | Embolise, ablate or remove uterus | No
E Review after 3 to 6 months
@infert-og No pregnancy after a year
S See both partners
D Semen abnormal? | Yes | Repeat. Severe: ICSI | No
D Ovulating? | No | Letrozole, treat prolactin or thyroid | Yes
D Both tubes blocked? | Yes | IVF | No
D 35 or over? | Yes | IVF early | No
E Unexplained: IUI with letrozole, then IVF
@contra-og Can she take the combined pill?
S Pressure, migraine, clots, smoking
D Clot, stroke, breast cancer? | Yes | Copper IUD | No
D Aura, or smoker of 35 or over? | Yes | Progestogen or copper | No
D Baby under 6 weeks, feeding? | Yes | Progestogen, copper or lactation | No
D 140/90 or more? | Yes | Progestogen or copper | No
E Combined pill is safe
@pid-og Vaginal discharge
S Speculum, pH, microscope
D Tender on moving the cervix? | Yes | Treat as PID | No
D pH 4.5 or less, curd, itch? | Yes | Candida: azole | No
D Clue cells? | Yes | Bacterial vaginosis: metronidazole | No
D Moving organisms? | Yes | Trichomonas: treat both | No
E Pus from the cervix: ceftriaxone, doxycycline
@prolapse-og Leaking urine
S Urine test, diary for 3 days
D Leaks day and night? | Yes | Dye test for a fistula | No
D Leaks on coughing only? | Yes | Floor exercises, then sling | No
D Sudden strong need? | Yes | Bladder training, then mirabegron | No
E Overflow: measure urine left behind
@cervix-og Positive HPV test
S Look with acetic acid (VIA) or smear
D Looks like cancer? | Yes | Biopsy, stage | No
D VIA or smear positive? | No | Repeat HPV in 12 months | Yes
B Colposcopy with biopsy
D CIN 2 or 3? | Yes | LLETZ or thermal treatment | No
E CIN 1: repeat test in 12 months
@endoca-og Bleeding after menopause
S Speculum, vaginal scan
D Lining over 4 mm? | No | Watch. Bleeds again: biopsy | Yes
B Biopsy of the lining
D Cancer? | Yes | MRI, remove uterus and ovaries | No
D Overgrowth with atypia? | Yes | Remove the uterus | No
E Without atypia: hormonal IUD
@ovaryca-og A mass on the ovary
S Pregnancy test, vaginal scan
D Sudden pain and vomiting? | Yes | Torsion: operate now | No
D Simple and under 5 cm? | Yes | Leave alone | No
B CA-125. Under 40: AFP, hCG, LDH
D Risk index over 200? | Yes | Cancer centre | No
E Repeat scan, or keyhole removal
@bact-mi Naming a Gram-positive coccus
S Gram-positive cocci
D Catalase positive? | No | Streptococcus: look at haemolysis | Yes
D Coagulase positive? | Yes | S. aureus | No
D Novobiocin resistant? | Yes | S. saprophyticus | No
E S. epidermidis
@steril-mi How clean must it be?
S An instrument to be used again
D Touches skin only? | Yes | Low-level disinfectant | No
D Touches mucosa only? | Yes | Glutaraldehyde 20 min | No
D Stands heat and steam? | Yes | Autoclave 121 °C, 15 min | No
E Ethylene oxide or peroxide plasma
@neiss-mi Contact of a meningitis patient
S Close contact, meningococcus
D Pregnant? | Yes | Ceftriaxone, one injection | No
D A child? | Yes | Rifampicin 2 days | No
E Ciprofloxacin 500 mg once
@entero-mi Acute diarrhoea
S Loose stools, 3 or more a day
D Very dry or in shock? | Yes | Fluid by vein now | No
D Blood in the stool? | Yes | Dysentery: azithromycin | No
D Rice water, outbreak? | Yes | Cholera: ORS, doxycycline once | No
E ORS, zinc in children, food
@myco-mi Suspected tuberculosis
S Cough 2 weeks, fever, weight loss
B NAAT on sputum
D TB found? | No | X-ray, repeat, other causes | Yes
D Rifampicin resistant? | Yes | Test more drugs, BPaLM | No
E 2 HRZE, then 4 HRE
@spiro-mi VDRL is positive
S VDRL or RPR reactive
D TPHA positive? | No | False positive: lupus, pregnancy | Yes
D Brain or eye signs? | Yes | Penicillin G by vein, 14 days | No
D Within one year? | Yes | Benzathine penicillin once | No
E Benzathine penicillin weekly x 3
@hivhep-mi Reading hepatitis B
S HBsAg result
D HBsAg positive? | Yes | Over 6 months: chronic | No
D Anti-HBs positive? | No | Anti-HBc IgM: window period | Yes
D Anti-HBc positive? | Yes | Past infection, immune | No
E Immune by vaccine
@arbo-mi Dengue: where to treat
S Fever, day 2 to 7, NS1 or IgM
D Shock, bleeding, organ failure? | Yes | Emergency: fluid 10 to 20 mL/kg | No
D Warning signs? | Yes | Admit, fluid by vein | No
D Baby, pregnant, old, diabetic? | Yes | Admit and watch | No
E Home: ORS, paracetamol, daily count
@tox-fm Unknown poison
S Airway, breathing, circulation, sugar
D Corrosive or kerosene? | Yes | No wash, no vomiting | No
D Within 1 hour, airway safe? | Yes | Charcoal 1 g/kg | No
D Known antidote? | Yes | Give it now | No
E Support, dialysis if it helps
@plant-fm Snake bite
S Keep still, no cutting, hospital
B 20-minute clotting test
D Blood stays liquid? | Yes | 10 vials of antivenom | No
D Drooping lids, weak neck? | Yes | Antivenom, neostigmine, airway | No
D Swelling spreads fast? | Yes | Antivenom | No
E Watch 24 hours, repeat the test
@consent-fm May I treat without consent?
S Patient needs treatment
D Life in danger, cannot consent? | Yes | Treat now in good faith | No
D Adult and of sound mind? | Yes | Only with own consent | No
E Ask the guardian or representative
@design-cm Which study?
S A question about cause
D Can you give the exposure? | Yes | Randomised trial | No
D Is the disease rare? | Yes | Case control: odds ratio | No
D Is the exposure rare? | Yes | Cohort: relative risk | No
E Cross-sectional: prevalence
@stat2-cm Which test?
S Two sets of data
D Counts, not numbers? | Yes | Chi-square or Fisher | No
D Not normal? | Yes | Rank tests | No
D More than 2 groups? | Yes | ANOVA | No
D Same people twice? | Yes | Paired t test | No
E Unpaired t test
@resp-cm Child with a cough
S Count breaths for one minute
D Danger sign or stridor at rest? | Yes | First dose, refer now | No
D Chest drawn in? | Yes | Amoxicillin, refer if HIV or worse | No
D Fast breathing? | Yes | Amoxicillin 5 days | No
E Home care, come back if worse
@newborn-pe Baby does not cry
S Dry, warm, stimulate
D Breathing, pulse over 100? | Yes | Skin to skin with mother | No
B Mask breaths in the first minute
D Pulse under 60 after 30 s? | No | Go on with breaths | Yes
B Tube, compressions 3 to 1, oxygen
D Still under 60? | No | Go on with breaths | Yes
E Adrenaline by umbilical vein
@jaundice-pe Yellow baby
S Bilirubin and age in hours
D Started within 24 hours? | Yes | Haemolysis: group, Coombs | No
D Conjugated, pale stool? | Yes | Ultrasound, biliary atresia | No
D Over the treatment line? | Yes | Light therapy | No
E Breast milk, look again tomorrow
@growth-pe Short child
S Height under the 3rd centile
D Growing at normal speed? | Yes | Family or late growth: bone age | No
D Weight worse than height? | Yes | Food, gut, kidney, heart | No
D A girl? | Yes | Karyotype, then hormones | No
E Thyroid, growth hormone tests
@renal-pe Swollen child
S Swelling, protein 3+ or 4+
D Blood, high pressure, low C3? | Yes | Nephritis: furosemide, wait | No
D Age 1 to 12? | No | Kidney biopsy | Yes
B Prednisolone 6 + 6 weeks
D Protein gone in 4 to 6 weeks? | Yes | Steroid sensitive | No
E Resistant: biopsy, tacrolimus
@neuro-pe Fit with fever
S Child 6 months to 5 years
D Fitting over 5 minutes? | Yes | Midazolam now | No
D Stiff neck, dull, under 1 year? | Yes | Lumbar puncture | No
D One side, or twice in a day? | Yes | Complex: look for a cause | No
E Simple: treat fever, reassure
@conj-op Red eye
S Test the sight first
D Chemical? | Yes | Wash 30 minutes now | No
D Pain, dim sight, odd pupil? | Yes | Specialist today | No
D Thick pus? | Yes | Antibiotic drops | No
E Virus or allergy: no steroid
@retina-op Sudden painless loss of sight
S One eye, no pain
D No red glow? | Yes | Vitreous bleed: ultrasound | No
D Cherry-red spot? | Yes | Artery block: stroke unit | No
D Grey, waving retina? | Yes | Detachment: surgeon today | No
E Vein block or nerve: OCT, MRI
@vertigo-en Dizzy patient
S Everything turns
D Seconds, on turning the head? | Yes | Dix-Hallpike, Epley | No
D Hours, with a deaf ear? | Yes | Meniere: low salt, betahistine | No
D Head impulse normal? | Yes | Brain: MRI today | No
E Vestibular neuritis: steroid early
@epist-en Nose bleed
S Lean forward, pinch 15 minutes
D Stopped? | Yes | Ointment, no picking | No
D Spot seen in front? | Yes | Silver nitrate | No
B Front pack
D Still bleeding? | No | Take out in 24 to 48 h | Yes
E Back pack, tie the artery
@deaf-en Which kind of deafness?
S 512 Hz fork
D Rinne negative? | No | Nerve loss, or normal | Yes
D Drum normal? | No | Perforation, fluid, wax | Yes
D Curve flat (B)? | Yes | Fluid behind the drum | No
E Otosclerosis or broken chain
@fract-or Broken limb
S Pulse, nerve, skin first
D Pulse lost? | Yes | Straighten, surgeon now | No
D Open wound? | Yes | Cefazolin in 1 h, wash, tetanus | No
D Pain on stretch? | Yes | Fasciotomy | No
E Reduce, hold, move early
@infect-or Child with a hot joint
S Will not move the joint
D Fever, ESR over 40? | No | Transient synovitis: rest | Yes
B Aspirate
D Pus or over 50,000 cells? | No | Culture, look again | Yes
E Open wash, cloxacillin by vein
@spine-or Back pain
S Ask for red flags
D Numb saddle, no urine? | Yes | MRI and surgery tonight | No
D Cancer, fever, steroid, injury? | Yes | MRI, blood tests | No
D Weak foot or 6 weeks of pain? | Yes | MRI, spine clinic | No
E Stay active, painkiller
@skinf-de Itchy rash
S Who else itches at home?
D Family itches at night? | Yes | Scabies: permethrin for all | No
D Ring with active edge? | Yes | KOH, then antifungal | No
D Dry skin, bends of limbs? | Yes | Eczema: grease, steroid | No
E Think of drugs, blood tests
@drug-de Rash after a drug
S Stop the drug
D Skin peels, mouth sore? | Yes | SJS or TEN: burns unit | No
D Fever, swollen face, liver? | Yes | DRESS: steroid | No
D Wheals, low pressure? | Yes | Adrenaline in the thigh | No
E Antihistamine, watch
@pigm-de White patch
S Test feeling in the patch
D Feeling lost? | Yes | Leprosy: smear, MDT | No
D Fine scale, KOH positive? | Yes | Versicolor: ketoconazole | No
D Milk white, sharp edge? | Yes | Vitiligo: TSH, cream, UVB | No
E Pityriasis alba: moisturise
@schiz-ps Psychosis
S Drug screen, brain cause out
D Under 1 month? | Yes | Brief psychosis | No
D Under 6 months? | Yes | Schizophreniform | No
B Schizophrenia: drug 1, then drug 2
D Both failed? | No | Go on 1 to 2 years | Yes
E Clozapine with weekly count
@mood-ps Low mood for 2 weeks
S Ask about danger to life
D Plan to die, will not eat? | Yes | Admit, ECT if needed | No
D Mania in the past? | Yes | Bipolar: quetiapine, lithium | No
D Mild? | Yes | Talking therapy, exercise | No
E SSRI with talking therapy
@subst-ps Alcohol withdrawal
S Thiamine, then glucose
D Fever, confused, sees things? | Yes | ICU, lorazepam by vein | No
D Liver disease? | Yes | Lorazepam by score | No
E Diazepam by score, taper
@airway-as Cannot intubate
S Call for help, oxygen
D Laryngeal mask works? | Yes | Wake or scope through it | No
D Face mask works? | Yes | Wake the patient | No
E Cut the cricothyroid membrane
@cpr-as Cardiac arrest
S Compressions 30 to 2
D VF or pulseless VT? | No | Adrenaline now, find cause | Yes
B Shock, press 2 minutes, shock 2
B Adrenaline, shock 3, amiodarone 300
D Pulse back? | No | Go on, treat H and T | Yes
E ECG, angiogram, no fever
@icu-as Low pressure
S Look, touch, echo
D Neck veins full? | No | Cold: fluid or blood. Warm: sepsis | Yes
D Heart pumps badly? | Yes | Dobutamine, open artery | No
E Clot, tamponade or tension
@contrast-ra Iodine contrast?
S CT with contrast planned
D Past severe reaction? | Yes | Other test, or steroid first | No
D Life in danger? | Yes | Do it now | No
D GFR under 30? | Yes | Saline, or other test | No
E Go on. No fasting needed
@abdo-ra Liver lump on CT
S Three-phase CT
D Fills from the edge? | Yes | Haemangioma: leave | No
D Bright, then washes out? | Yes | Liver cancer | No
D Central scar? | Yes | Nodular hyperplasia: leave | No
E Secondary or abscess: look for source
`.trim().split('\n').forEach(l=>{const k=l[0],x=l.slice(l[0]==='@'?1:2).trim();if(k==='@'){const i=x.indexOf(' ');(o[x.slice(0,i)]=o[x.slice(0,i)]||[]).push(c={t:x.slice(i+1),n:[]})}else c.n.push([k,...x.split(' | ')])});return o})();
