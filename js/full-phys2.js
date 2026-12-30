/* Full notes, Physiology: breathing, kidney, body fluids. */
FULL["mech-ph"]={n:[
["Muscles and pressures",[
"Quiet inspiration: {diaphragm} (does about 75%) and external intercostals. Forced: scalenes, sternocleidomastoid.",
"Quiet expiration is {passive}. Forced: abdominal muscles, internal intercostals.",
{t:[["Moment","Pleural pressure (cm H2O)","Alveolar pressure","Air flow"],[["End of expiration","-5","0","None"],["Mid inspiration","-6 to -7","-1","In"],["End of inspiration","-8","0","None"],["Mid expiration","-6 to -7","+1","Out"]]]},
"{Transpulmonary pressure} = alveolar minus pleural. It keeps the lung open.",
"Pleural pressure is more negative at the {apex} than at the base when upright."]],
["Volumes and capacities",[
{t:[["Name","Adult man","Meaning"],[["Tidal volume","500 mL","One quiet breath"],["Inspiratory reserve","3000 mL","Extra in"],["Expiratory reserve","1100 mL","Extra out"],["Residual volume","1200 mL","Left after full expiration"],["Inspiratory capacity","3500 mL","TV + IRV"],["Functional residual capacity","2300 mL","ERV + RV"],["Vital capacity","4600 mL","IRV + TV + ERV"],["Total lung capacity","5800 mL","All four"]]]},
{x:"A spirometer cannot measure residual volume, so it cannot give FRC or TLC. Use helium dilution, nitrogen washout or body plethysmography (the only one that counts trapped gas)."},
"FRC is where the inward pull of lung equals the outward pull of chest wall. It falls with {lying down, obesity, pregnancy, anaesthesia}; it rises in emphysema.",
"{Closing volume}: volume at which small airways at the base begin to shut. It rises with age and smoking."]],
["Dead space and ventilation",[
"Minute ventilation = tidal volume x rate = 500 x 12 = {6 L/min}.",
"Alveolar ventilation = {(tidal volume minus dead space) x rate} = (500 - 150) x 12 = 4.2 L/min.",
"Anatomical dead space about {2 mL/kg} (150 mL), measured by {Fowler} (nitrogen). Physiological dead space by {Bohr}: VD/VT = (PaCO2 - mixed expired PCO2) / PaCO2, normal 0.2 to 0.35.",
"Slow deep breaths ventilate alveoli better than fast shallow ones.",
"Alveolar CO2 is inversely proportional to alveolar ventilation: halve the ventilation, double the CO2."]],
["Compliance and surfactant",[
"Compliance = change in volume / change in pressure. Lung 200, chest wall 200, together about {100 mL/cm H2O}.",
{t:[["Compliance up","Compliance down"],[["Emphysema","Fibrosis"],["Ageing","Pulmonary oedema, ARDS"],["","Lack of surfactant, collapse"]]]},
"Laplace for a bubble: pressure = {2 x tension / radius}. Small alveoli would empty into large ones without surfactant.",
"Surfactant: mainly {dipalmitoyl phosphatidylcholine}, from {type II} cells. Appears about week 24, adequate by about week 35. Proteins B and C spread it; A and D fight infection.",
"Mature fetal lung: lecithin/sphingomyelin ratio of {2 or more}, or phosphatidylglycerol present. Steroid given to the mother speeds it; {insulin} (diabetic mother) delays it.",
"Saline-filled lung is easier to inflate: this shows how much of the recoil (about two thirds) is surface tension. {Hysteresis}: inflation needs more pressure than deflation."]],
["Airway resistance",[
"Highest in {medium-sized bronchi} (generations 4 to 8). Small airways are many in parallel, so they add little: the {silent zone}.",
"Narrow: vagus (M3), histamine, leukotrienes, cold air. Widen: beta 2, atropine-like drugs.",
"{Dynamic compression}: in forced expiration pleural pressure exceeds airway pressure. Flow then does not depend on effort. In emphysema the airways close early; {pursed lips} help.",
"Work of breathing is 2 to 3% of oxygen use at rest. Obstructive patients breathe slow and deep; restrictive patients fast and shallow."]],
["Reading spirometry",[
{t:[["Measure","Obstructive","Restrictive"],[["FEV1","Very low","Low"],["FVC","Low or normal","Low"],["FEV1/FVC","under 0.7","Normal or high"],["TLC","Normal or high","Low"],["RV","High","Low (high in weak muscles)"],["Flow-volume loop","Scooped","Tall and narrow"]]]},
"Reversible: FEV1 rises by {12% and 200 mL} after a bronchodilator. The 2022 ERS/ATS standard uses a rise over 10% of the predicted value.",
{t:[["DLCO low","DLCO high"],[["Emphysema","Bleeding into the lung"],["Fibrosis","Polycythaemia"],["Lung embolism, pulmonary hypertension","Early heart failure, left to right shunt"],["Anaemia","Exercise, asthma (sometimes)"]]]},
"Fixed upper airway block flattens both limbs. Variable outside the chest flattens {inspiration}; inside the chest flattens {expiration}."]]],
q:[
["Which volume cannot be measured with a simple spirometer?","Functional residual capacity","Vital capacity","Inspiratory capacity","Expiratory reserve volume","It includes the residual volume, which never leaves the lung."],
["Tidal volume 400 mL, dead space 150 mL, rate 20 a minute. Alveolar ventilation is","5 L/min","8 L/min","3 L/min","6 L/min","(400 - 150) x 20 = 5000 mL."],
["Surfactant is made by","Type II pneumocytes","Type I pneumocytes","Club cells only","Alveolar macrophages","Type II cells are cuboidal, hold lamellar bodies and also replace type I cells."],
["At functional residual capacity the pressure in the alveoli is","Equal to atmospheric","5 cm of water below zero","+5 cm H2O","-8 cm H2O","No air moves, so alveolar pressure is zero. Pleural pressure is about -5."],
["Highest resistance to air flow in the normal lung is in the","Medium-sized bronchi","Terminal bronchioles","Respiratory bronchioles","Alveolar ducts","Small airways are so many that their total resistance is low."],
["FEV1/FVC 0.85, TLC 60% of predicted, DLCO low. The likely disease is","Lung fibrosis","Emphysema","Asthma","Obesity","Restriction with low gas transfer means the lung tissue itself is diseased. DLCO is near normal in obesity."],
["Which condition raises lung compliance?","Emphysema","Fibrosis","ARDS","Pulmonary oedema","Loss of elastic tissue makes the lung easy to inflate but poor at recoil."],
["Physiological dead space is measured by","Bohr equation","Fowler method","Helium dilution","Body plethysmography","Bohr compares arterial and mixed expired CO2. Fowler gives anatomical dead space."],
["Which method counts air trapped behind closed airways?","Body plethysmography","Helium dilution","Nitrogen washout","Spirometry","It uses Boyle law, so all gas in the chest is counted."]
]};
FULL["gas-ph"]={n:[
["From air to blood",[
{t:[["Place","PO2 (mmHg)","PCO2 (mmHg)"],[["Dry air","159","0.3"],["Moist air in the trachea","149","0.3"],["Alveoli","100 to 104","40"],["Arterial blood","95","40"],["Mixed venous blood","40","45 to 46"]]]},
"Alveolar gas equation: {PAO2 = FiO2 x (Patm - 47) - PaCO2/0.8}. In room air at sea level: 150 minus 1.25 x PaCO2.",
"A-a gradient: normal 5 to 15 mmHg. Upper limit is about {age/4 + 4}.",
"Barrier: about 0.5 µm thick, area 50 to 100 m². CO2 diffuses {20 times} faster than oxygen.",
"Oxygen and CO2 are {perfusion-limited} in health: balance is reached in about 0.25 s of the 0.75 s transit. {Carbon monoxide} is diffusion-limited, so it is used for DLCO."]],
["Oxygen on haemoglobin",[
"Content = {1.34 x Hb x saturation + 0.003 x PO2}, about 20 mL/dL. Dissolved oxygen is only 0.3 mL/dL.",
"Sigmoid curve comes from {cooperative} binding. {P50} is 26 to 27 mmHg.",
{t:[["PO2","Saturation"],[["100","97 to 98%"],["60","90%"],["40","75%"],["27","50%"]]]},
{t:[["Right shift (gives oxygen)","Left shift (holds oxygen)"],[["More CO2, more H+ (Bohr)","Less CO2, alkalosis"],["More temperature","Cold"],["More 2,3-BPG (altitude, anaemia)","Less 2,3-BPG (stored blood)"],["Exercise","HbF, carbon monoxide, methaemoglobin"]]]},
"{Bohr effect}: CO2 and H+ help oxygen leave, in the tissues. {Haldane effect}: oxygen helps CO2 leave, in the lungs. Haldane matters more for CO2 transport."]],
["Carbon dioxide",[
{t:[["Form","Share"],[["Bicarbonate","about 70%"],["Carbamino compounds","about 20 to 23%"],["Dissolved","about 7 to 10%"]]]},
{r:[["Tissue","CO2 enters the red cell"],["Carbonic anhydrase","CO2 + water gives H+ and bicarbonate"],["Haemoglobin","Takes up H+; it buffers best when it has lost oxygen"],["Chloride shift (Hamburger)","Bicarbonate leaves, chloride enters by band 3"],["Lung","All of it goes in reverse"]]},
"So venous red cells hold more chloride and water: venous haematocrit is about {3%} higher."]],
["Ventilation and perfusion",[
{t:[["Feature (upright)","Apex","Base"],[["Ventilation","Less","More"],["Perfusion","Much less","Much more"],["V/Q","about 3","about 0.6"],["PO2","130","89"],["PCO2","28","42"],["Alveolar size at rest","Large","Small, easier to inflate"]]]},
"Overall V/Q = 4.2/5 = {0.8}. Both rise towards the base, but perfusion rises more.",
"West zones: 1 (alveolar > arterial > venous, no flow; not in health), 2 (arterial > alveolar > venous), 3 (arterial > venous > alveolar).",
"V/Q of 0 is a {shunt}; infinity is {dead space}.",
"TB likes the apex because {PO2 is high} there."]],
["Causes of low oxygen in blood",[
{t:[["Cause","A-a gradient","PaCO2","100% oxygen helps","Example"],[["Low inspired oxygen","Normal","Low","Yes","Altitude"],["Hypoventilation","Normal","High","Yes","Opioids, weak muscles"],["Diffusion block","High","Normal or low","Yes","Fibrosis"],["V/Q mismatch","High","Any","Yes","COPD, asthma, embolism"],["Shunt","High","Normal or low","No, or poorly","ARDS, pneumonia, right to left heart shunt"]]]},
{t:[["Type of hypoxia","PaO2","Content","Venous PO2"],[["Hypoxic","Low","Low","Low"],["Anaemic, CO poisoning","Normal","Low","Low"],["Stagnant (shock)","Normal","Normal","Low"],["Histotoxic (cyanide)","Normal","Normal","High"]]]},
"Cyanosis needs about {5 g/dL} of reduced haemoglobin in capillary blood, so it is rare in severe anaemia. Methaemoglobin shows it at 1.5 g/dL.",
{x:"Carbon monoxide: PaO2 normal and the pulse oximeter reads normal. Measure carboxyhaemoglobin by co-oximetry. Methaemoglobin: the oximeter drifts to 85%."}]],
["Pulmonary circulation",[
"Pressure about 25/8, mean 14. Resistance is a tenth of the systemic.",
"More flow does not raise pressure much: vessels are {recruited and distended}.",
"Resistance is lowest at {FRC}, higher at both very low and very high volumes.",
"Low {alveolar} oxygen narrows vessels. At altitude or in chronic lung disease this leads to pulmonary hypertension and cor pulmonale."]]],
q:[
["A man breathing room air at sea level has PaO2 60 and PaCO2 72. The problem is most likely","Hypoventilation","Shunt","Diffusion block","V/Q mismatch","PAO2 = 150 - 90 = 60, so the A-a gradient is zero. Only ventilation is at fault."],
["Which shifts the oxygen curve to the left?","Fetal haemoglobin","Fever","Acidosis","High altitude","HbF binds 2,3-BPG poorly, so it holds oxygen firmly and takes it from the mother."],
["Most carbon dioxide is carried as","Bicarbonate","Carbaminohaemoglobin","Dissolved gas","Carboxyhaemoglobin","About 70%, made inside the red cell by carbonic anhydrase."],
["At the apex of an upright lung, compared with the base,","V/Q is higher","Ventilation is higher","Perfusion is higher","PCO2 is higher","Perfusion falls more than ventilation from base to apex."],
["Low PaO2 that hardly rises on 100% oxygen means","Shunt","Hypoventilation","Altitude","Mild asthma","Blood that never meets air cannot be helped by richer air."],
["In cyanide poisoning mixed venous PO2 is","High","Low","Zero","Unchanged from anaemia","Cells cannot use oxygen (complex IV blocked), so it stays in the blood."],
["Oxygen content of blood with Hb 10 g/dL and saturation 100% is about","13.7 mL/dL","20 mL/dL","10 mL/dL","6.7 mL/dL","1.34 x 10 = 13.4, plus 0.3 dissolved."],
["Entry of chloride into red cells in the tissues balances the exit of","Bicarbonate","Hydrogen","Potassium","Sodium","This is the Hamburger shift by band 3 protein."],
["Which gas is used to measure diffusing capacity, and why?","Carbon monoxide, because it is diffusion-limited","Nitrous oxide, because it is perfusion-limited","Oxygen, because it is most common","Helium, because it does not dissolve","Haemoglobin binds it so tightly that its partial pressure in blood stays near zero."],
["Low alveolar oxygen makes pulmonary arterioles","Constrict","Dilate","Stay the same","Leak","This matches blood to air. Spread over the whole lung it causes pulmonary hypertension."]
]};
FULL["rctrl-ph"]={n:[
["Centres in the brainstem",[
{t:[["Centre","Site","Role"],[["Dorsal respiratory group","Nucleus tractus solitarius, medulla","Inspiration; receives IX and X"],["Ventral respiratory group","Medulla","Inspiration and forced expiration"],["Pre-Botzinger complex","Ventral medulla","Makes the rhythm"],["Pneumotaxic centre","Upper pons (parabrachial)","Switches inspiration off; faster rate"],["Apneustic centre","Lower pons","Prolongs inspiration"]]]},
{t:[["Cut at","Result"],[["Above the pons","Breathing goes on, no will control"],["Mid pons, vagi intact","Slower, deeper"],["Mid pons, vagi cut","Apneusis: long gasping inspiration"],["Between pons and medulla","Irregular, gasping"],["Below the medulla (above C3)","Breathing stops"]]]},
"The {phrenic nerve is C3, 4, 5}. A cord injury above C3 needs a ventilator."]],
["Chemical control",[
{t:[["Feature","Central chemoreceptor","Peripheral (carotid and aortic bodies)"],[["Site","Ventral surface of medulla","Carotid (IX), aortic (X)"],["Real stimulus","H+ in brain fluid, made from CO2","PaO2 under 60, also CO2 and H+"],["Share of CO2 response","70 to 80%","20 to 30%, but faster"],["Low oxygen","Depresses it","Main sensor"]]]},
"{CO2} is the main minute-to-minute drive. A rise of 1 mmHg raises ventilation by about 2 to 3 L/min.",
"Blood H+ does not cross the blood-brain barrier well. CO2 does.",
"Carotid {glomus (type I)} cells: low oxygen closes potassium channels, calcium enters, transmitter fires IX.",
{x:"The carotid body senses PO2, not content. So anaemia and carbon monoxide do not make the patient breathe harder."},
"In long-standing CO2 retention, kidneys raise bicarbonate, so the central drive resets. Give {controlled oxygen}, target saturation {88 to 92%}. The rise in CO2 with too much oxygen comes from worse V/Q matching and the Haldane effect, as well as less drive."]],
["Reflexes from lung and muscle",[
{t:[["Receptor","Trigger","Effect"],[["Slowly adapting stretch (Hering-Breuer)","Large inflation (over about 1 L in adults)","Stops inspiration"],["Irritant (rapidly adapting)","Smoke, dust, cold","Cough, narrow airways, fast breaths"],["J receptors (C fibres)","Lung oedema, embolism","Fast shallow breaths, breathlessness"],["Joint and muscle","Movement","Quick rise in breathing as exercise begins"]]]}]],
["Patterns to recognise",[
{t:[["Pattern","Looks like","Seen in"],[["Cheyne-Stokes","Waxing and waning, then a pause","Heart failure, stroke, altitude"],["Kussmaul","Deep and regular","Metabolic acidosis"],["Biot","Groups of equal breaths, sudden pauses","Pontine or medullary damage, meningitis"],["Apneustic","Long hold in inspiration","Lower pons"],["Ataxic","Fully irregular","Medulla, near death"]]]}]],
["High altitude",[
{r:[["Minutes","Low PO2 fires carotid bodies: hyperventilation, respiratory alkalosis"],["Hours to days","Kidney loses bicarbonate, so breathing can rise further; 2,3-BPG rises"],["Days to weeks","Erythropoietin acts: more red cells"],["Months","More capillaries, mitochondria, myoglobin; right heart thickens"]]},
{t:[["Illness","Signs","Treatment"],[["Acute mountain sickness","Headache, nausea, poor sleep, 6 to 24 h after ascent","Stop, rest; acetazolamide to prevent"],["High altitude pulmonary oedema","Breathless at rest, cough, crackles","Descend, oxygen; nifedipine"],["High altitude cerebral oedema","Unsteady, confused","Descend, oxygen, dexamethasone"],["Monge disease","Red cell excess in residents","Move down"]]]},
"{Acetazolamide} makes a mild metabolic acidosis, which lets breathing rise."]],
["Deep sea",[
"Each {10 m} of sea water adds 1 atmosphere.",
"{Nitrogen narcosis}: drunk-like, from about 30 m. {Oxygen toxicity}: fits, lung damage. Helium is used to avoid narcosis.",
"{Decompression sickness}: nitrogen bubbles after fast ascent. Joint pain (bends), itching, cough (chokes), paralysis. Treat with 100% oxygen and {recompression}.",
"Air embolism from holding the breath on ascent is the most dangerous: seizure or coma within minutes of surfacing."]]],
q:[
["The main stimulus to central chemoreceptors is","Hydrogen ions in brain interstitial fluid","Low oxygen pressure in arterial blood","Blood bicarbonate","Lactic acid in blood","CO2 crosses the barrier and forms H+ there."],
["A patient with haemoglobin 5 g/dL and normal lungs is not breathing harder at rest, because","Arterial PO2 is normal","Arterial content is normal","Central chemoreceptors are depressed","Carotid bodies need CO2 to work","Carotid bodies sense partial pressure, and their own flow is very high."],
["The basic rhythm of breathing arises in the","Pre-Botzinger complex","Pneumotaxic centre","Dorsal respiratory group","Apneustic centre","These cells in the ventral medulla act as the pacemaker."],
["Apneusis is seen after a cut through the mid pons with","Both vagi cut","Both phrenic nerves cut","The carotid nerves cut","The spinal cord cut","Without the pneumotaxic centre and without vagal input nothing ends inspiration."],
["Which drug speeds acclimatisation to altitude?","Acetazolamide","Furosemide","Salbutamol","Morphine","It makes the kidney lose bicarbonate, so alkalosis no longer holds breathing back."],
["A climber at 4500 m becomes unsteady and confused. The key step is","Immediate descent","Sleep and paracetamol","Oral fluids","Wait for 24 hours","This is cerebral oedema. Give oxygen and dexamethasone while going down."],
["Saturation target for a COPD patient who keeps CO2 is","88 to 92%","94 to 98%","80 to 85%","100%","Too much oxygen worsens V/Q matching and raises CO2."],
["J receptors are stimulated by","Lung congestion","Lung inflation","Cold air in the nose","High carotid pressure","They lie next to capillaries and cause fast shallow breathing."],
["A diver has joint pain and leg weakness an hour after surfacing. Best treatment is","Recompression with oxygen","Aspirin alone","Air travel to a hospital","Morphine and rest","Pressure shrinks nitrogen bubbles. Flying in low cabin pressure makes it worse."]
]};
FULL["gfr-ph"]={n:[
["Blood flow and the filter",[
"Kidneys get {20 to 25%} of output: about 1.2 L/min of blood, 600 to 650 mL/min of plasma.",
"GFR is about {125 mL/min} (180 L a day). {Filtration fraction} = GFR / plasma flow = about 0.2.",
{r:[["Fenestrated endothelium","Holds back cells"],["Basement membrane","Type IV collagen; heparan sulfate gives a negative charge"],["Podocyte slit diaphragm","Nephrin and podocin; the final barrier"]]},
"Passes freely up to about 7 kDa; almost none over 70 kDa. Negative proteins such as {albumin} are repelled.",
"Loss of charge or podocyte harm lets albumin through: {minimal change disease}."]],
["Forces that filter",[
{t:[["Force","mmHg","Direction"],[["Glomerular capillary pressure","55 to 60","Out"],["Pressure in Bowman space","15 to 18","Back"],["Oncotic pressure of plasma","28 to 32","Back"],["Net","about 10","Out"]]]},
{t:[["Change","Plasma flow","GFR","Filtration fraction"],[["Afferent constriction (NSAID, adrenaline)","Down","Down","Same"],["Efferent constriction (angiotensin II, moderate)","Down","Up","Up"],["Afferent dilation (prostaglandin)","Up","Up","Same"],["Efferent dilation (ACE inhibitor)","Up","Down","Down"],["High plasma protein","Same","Down","Down"],["Ureter blocked","Same","Down","Down"]]]},
{x:"ACE inhibitor plus NSAID plus diuretic: the triple blow to GFR. In stenosis of both renal arteries an ACE inhibitor can cause acute kidney injury."}]],
["Autoregulation",[
"GFR is steady between mean pressures of about {75 and 160 mmHg}.",
{r:[["Myogenic","Stretch narrows the afferent arteriole at once"],["More salt reaches the macula densa","Sensed by NKCC2"],["Adenosine released","Afferent arteriole narrows, renin falls"],["GFR returns","Tubuloglomerular feedback"]]},
"Less salt at the macula densa does the reverse and releases renin.",
"{SGLT2 inhibitors} send more salt to the macula densa. The afferent arteriole narrows, pressure in the glomerulus falls and the kidney is protected. A small early fall in GFR is expected."]],
["Clearance",[
"Clearance = {U x V / P}. The volume of plasma fully cleaned each minute.",
{t:[["Substance","Clearance","Tells"],[["Inulin","125 mL/min","GFR (gold standard): filtered, not reabsorbed, not secreted"],["Creatinine","Slightly above GFR (some secretion)","GFR in practice"],["PAH","600 to 650 mL/min","Effective renal plasma flow (about 90% of true)"],["Urea","60 to 70","Below GFR: partly reabsorbed"],["Glucose","0","Fully reabsorbed"]]]},
"Above inulin means {secreted}. Below means {reabsorbed}.",
"Free water clearance = {V x (1 - Uosm/Posm)}. Positive in dilute urine, negative with ADH.",
"Renal blood flow = plasma flow / (1 - haematocrit)."]],
["Estimating GFR",[
"Cockcroft-Gault: {(140 - age) x weight / (72 x creatinine)}, x 0.85 for women. Used for drug doses.",
"CKD-EPI 2021 (without race) is the standard for reports. Schwartz for children: 0.413 x height (cm) / creatinine.",
"Creatinine rises above normal only after GFR has fallen to about {half}: the early part of the curve is flat.",
"Cystatin C does not depend on muscle.",
"Trimethoprim and cimetidine block creatinine {secretion}: creatinine rises, GFR does not fall.",
{t:[["CKD stage","GFR (mL/min/1.73 m²)"],[["G1","90 or more, with kidney damage"],["G2","60 to 89"],["G3a, G3b","45 to 59, 30 to 44"],["G4","15 to 29"],["G5","under 15"]]]}]],
["Passing urine",[
{t:[["Nerve","Roots","Acts on","Effect"],[["Pelvic (parasympathetic)","S2 to S4","Detrusor, M3","Contracts: empties"],["Hypogastric (sympathetic)","T11 to L2","Detrusor beta 3; neck alpha 1","Relaxes detrusor, shuts the neck: stores"],["Pudendal (somatic)","S2 to S4","External sphincter, nicotinic","Voluntary hold"]]]},
"First desire at about 150 mL, fullness at 300 to 400 mL.",
"The {pontine micturition centre} (Barrington) coordinates. The frontal lobe holds it back.",
{t:[["Lesion","Bladder"],[["Frontal lobe","Urge, incontinence, coordinated"],["Cord above the sacrum","Small, overactive, sphincter out of step (after spinal shock)"],["Sacral cord or nerves","Large, floppy, overflow"],["Sensory nerves (tabes, diabetes)","Large, no feeling of fullness"]]]}]]],
q:[
["Urine inulin 60 mg/mL, urine flow 2 mL/min, plasma inulin 1 mg/mL. What is the GFR?","120 mL/min","60 mL/min","30 mL/min","125 mL/min","U x V / P = 60 x 2 / 1."],
["Moderate constriction of the efferent arteriole causes","Higher GFR and lower plasma flow","Lower GFR and lower plasma flow","Higher GFR and higher plasma flow","No change in filtration fraction","Pressure backs up in the glomerulus. The filtration fraction rises."],
["Which substance measures renal plasma flow?","Para-aminohippuric acid","Inulin","Creatinine in the urine","Mannitol","It is filtered and secreted so well that nearly all is removed in one pass."],
["Clearance of a freely filtered drug is 300 mL/min. It must be","Secreted","Reabsorbed","Bound to protein","Neither secreted nor reabsorbed","A value above GFR needs secretion."],
["Tubuloglomerular feedback begins with a signal at the","Macula densa","Podocytes","Mesangial cells","Collecting duct","It senses salt in the thick ascending limb through NKCC2."],
["The main reason albumin does not enter normal filtrate is","Its size and negative charge","Its binding to globulin","Its positive charge","Active return by the capillary","Nephrin at the slit and the charged barrier both hold it back."],
["Creatinine clearance slightly overestimates GFR because creatinine is","Secreted by the tubule","Reabsorbed by the tubule","Made by the kidney","Bound to albumin","Proximal cells add 10 to 20% to the filtered amount."],
["Which nerve makes the detrusor contract?","Pelvic splanchnic","Hypogastric","Pudendal","Sciatic","Parasympathetic S2 to S4 on M3 receptors."],
["In a man with both renal arteries narrowed, an ACE inhibitor lowers GFR by","Dilating the efferent arteriole","Constricting the afferent arteriole","Blocking the tubule","Raising oncotic pressure","GFR in such kidneys depends on angiotensin II holding the efferent arteriole tight."]
]};
FULL["tubule-ph"]={n:[
["Work along the tubule",[
{t:[["Part","Sodium taken back","Main carriers","Drug","Other"],[["Proximal","65 to 67%","Na/H exchanger, SGLT, Na-phosphate","Acetazolamide, SGLT2 blockers","All glucose and amino acids, 80 to 85% of bicarbonate; fluid stays isotonic"],["Thin descending","0","Aquaporin 1","Osmotic agents","Water only leaves"],["Thick ascending","20 to 25%","NKCC2, ROMK","Furosemide","No water passes; Mg and Ca pass between cells"],["Distal","5%","NCC","Thiazides","Diluting; PTH takes calcium"],["Collecting: principal cell","3 to 5%","ENaC, ROMK","Amiloride; spironolactone","Aldosterone, ADH"],["Collecting: intercalated cell","","H ATPase, H/K ATPase","","Alpha: acid out. Beta: bicarbonate out"]]]},
{t:[["Inherited fault","Acts like","Clues"],[["Fanconi","Proximal failure","Glucose, amino acids, phosphate in urine; type 2 acidosis"],["Bartter","Furosemide","Low K, alkalosis, high urine calcium"],["Gitelman","Thiazide","Low K, low Mg, low urine calcium"],["Liddle","ENaC always on","High pressure, low K, low aldosterone; amiloride works"]]]}]],
["Glucose",[
"All is reabsorbed until plasma glucose of about {180 to 200 mg/dL} ({renal threshold}).",
"Transport maximum: about {375 mg/min} in men, 300 in women.",
"{Splay}: glucose appears before the maximum is reached, since nephrons differ.",
"Glucose in urine with normal blood glucose: pregnancy, renal glycosuria (SGLT2), Fanconi, gliflozins."]],
["Concentrating the urine",[
{r:[["Thick ascending limb","Pumps salt out, holds water in: the single effect, 200 mOsm"],["Countercurrent flow","Multiplies it down the loop to 1200 mOsm"],["Urea","Leaves the inner collecting duct with ADH and gives up to half of the medullary gradient"],["Vasa recta","Hairpin vessels keep the gradient (exchanger)"],["ADH","Puts aquaporin 2 in the collecting duct; water leaves"]]},
"Urine can range from {50 to 1200} mOsm/kg.",
"Fluid entering the distal tubule is always {hypotonic} (100 mOsm), with or without ADH.",
{t:[["State","Plasma Na","Urine osmolality","After desmopressin"],[["Primary polydipsia","Low or low normal","Low, rises when water is stopped","Little change"],["Central diabetes insipidus","High or high normal","Low, stays low","Rises over 50%"],["Nephrogenic (lithium)","High or high normal","Low, stays low","Little or no rise"],["SIADH","Low","High (over 100)","Not needed"]]]},
"Copeptin is now used in place of the full water deprivation test where available."]],
["Potassium",[
"98% is inside cells. {Insulin, beta 2 agonists, alkalosis} move it in. Acidosis, cell death, high osmolality, digoxin and suxamethonium move it out.",
"Most is reabsorbed early. Urine potassium is set by {principal cells}: more with aldosterone, high flow and high sodium delivery.",
"That is why loop and thiazide diuretics {lower} potassium."]],
["Acid and base",[
"{pH = 6.1 + log (bicarbonate / (0.03 x PCO2))}. Normal: pH 7.35 to 7.45, PCO2 35 to 45, bicarbonate 22 to 26.",
{t:[["Disorder","First change","Expected reply"],[["Metabolic acidosis","Bicarbonate down","PCO2 = 1.5 x bicarbonate + 8 (± 2) (Winters)"],["Metabolic alkalosis","Bicarbonate up","PCO2 up 0.7 for each 1 of bicarbonate"],["Respiratory acidosis, acute","PCO2 up","Bicarbonate up 1 for each 10"],["Respiratory acidosis, chronic","PCO2 up","Bicarbonate up 3.5 to 4 for each 10"],["Respiratory alkalosis, acute","PCO2 down","Bicarbonate down 2 for each 10"],["Respiratory alkalosis, chronic","PCO2 down","Bicarbonate down 4 to 5 for each 10"]]]},
"Anion gap = {Na - (Cl + bicarbonate)}, normal 8 to 12. Add 2.5 for each 1 g/dL that albumin is below 4.",
"High gap ({GOLD MARK}): glycols, oxoproline, L-lactate, D-lactate, methanol, aspirin, renal failure, ketones.",
"Normal gap: diarrhoea, renal tubular acidosis, acetazolamide, saline. Urine gap {negative} in diarrhoea, {positive} in tubular acidosis."]],
["Getting rid of acid",[
"Daily load is about {1 mmol/kg} of fixed acid. Lost as {ammonium} (rises most in acidosis) and titratable acid (phosphate).",
"Ammonium is made from {glutamine} in the proximal tubule. Lowest urine pH is about 4.5.",
{t:[["Tubular acidosis","Fault","Potassium","Urine pH","Clues"],[["Type 1 (distal)","Cannot secrete H+","Low","over 5.5","Stones, nephrocalcinosis; Sjogren, amphotericin"],["Type 2 (proximal)","Loses bicarbonate","Low","under 5.5 once steady","Fanconi, rickets"],["Type 4","Low aldosterone or no response","High","under 5.5","Diabetes, ACE inhibitors"]]]}]]],
q:[
["Which part of the nephron does not let water through at any time?","Thick ascending limb","Proximal tubule","Thin descending limb","Collecting duct","It dilutes the urine by taking salt without water."],
["Fluid entering the distal tubule in severe dehydration is","Hypotonic","Isotonic","Hypertonic","The same as final urine","Salt has been removed without water in the thick limb. Water leaves later under ADH."],
["pH 7.25, PCO2 25, bicarbonate 11. The disorder is","Metabolic acidosis with proper compensation","Metabolic acidosis with respiratory acidosis","Respiratory alkalosis","Metabolic acidosis with respiratory alkalosis","Winters: 1.5 x 11 + 8 = 24.5, which matches."],
["Na 140, Cl 100, bicarbonate 12. The anion gap is","28","16","12","40","140 - 112 = 28: high, as in ketoacidosis."],
["Acidosis with a normal anion gap, low potassium, urine pH 6.5 and kidney stones suggests","Type 1 renal tubular acidosis","Type 2 renal tubular acidosis","Type 4 renal tubular acidosis","Diarrhoea","The distal tubule cannot make acid urine. Calcium phosphate stones form."],
["A person on lithium passes 8 L of dilute urine. Desmopressin does not help. The fault is in the","Collecting duct response to ADH","Posterior pituitary store of ADH","Thirst centre","Glomerulus","Lithium enters by ENaC and reduces aquaporin 2: nephrogenic diabetes insipidus."],
["Which acts on ENaC?","Amiloride","Furosemide","Hydrochlorothiazide","Acetazolamide","It keeps potassium. Furosemide blocks NKCC2 and thiazides block NCC."],
["In lasting acidosis the kidney increases acid excretion mainly as","Ammonium","Free hydrogen ions","Phosphate","Uric acid","Ammonia production from glutamine can rise several times."],
["Low potassium, alkalosis, low magnesium and low urine calcium in a normotensive young adult suggest","Gitelman syndrome","Bartter syndrome","Liddle syndrome","Conn syndrome","It mimics thiazide use. Bartter has high urine calcium; Liddle and Conn have high pressure."],
["Which lowers plasma potassium by moving it into cells?","Insulin","Digoxin","Acidosis","Suxamethonium","Insulin with glucose works in about 15 to 30 minutes. The other three raise potassium."]
]};
FULL["raas"]={n:[
["The chain",[
{r:[["Trigger","Low renal pressure, low salt at the macula densa, beta 1 stimulation"],["Renin","From juxtaglomerular cells. The rate-limiting step."],["Angiotensinogen (liver)","Cut to angiotensin I, 10 amino acids"],["ACE (lung endothelium)","Cuts it to angiotensin II, 8 amino acids; also breaks bradykinin"],["Angiotensin II on AT1","Pressure up, salt kept"],["Aldosterone","Salt kept, potassium and acid lost"]]},
"Chymase can also make angiotensin II, so ACE inhibitors do not block it fully.",
"{ACE2} turns angiotensin II into angiotensin 1-7, which widens vessels. It is also the entry point of SARS-CoV-2."]],
["What angiotensin II does",[
{t:[["Site","Action"],[["Arterioles","Narrow (AT1, Gq)"],["Efferent arteriole","Narrows more than afferent: GFR kept"],["Proximal tubule","More Na/H exchange: salt and bicarbonate kept"],["Adrenal glomerulosa","Aldosterone"],["Brain","Thirst, ADH, sympathetic tone"],["Heart and vessels","Growth and fibrosis"]]]},
"AT2 receptors widen vessels and act against growth. They are most active in the fetus."]],
["Aldosterone",[
"From the {zona glomerulosa}. Main triggers: {angiotensin II} and {high potassium}. ACTH has a small, short effect.",
"In the principal cell it raises ENaC, ROMK and Na/K ATPase. In the alpha intercalated cell it raises acid secretion.",
"Too much: high pressure, low potassium, alkalosis. No oedema, because of {aldosterone escape} (ANP and pressure natriuresis after a few days).",
"Cortisol can act on the same receptor. {11-beta-HSD2} in the kidney protects it. Liquorice blocks the enzyme: apparent mineralocorticoid excess."]],
["Too much, too little",[
{t:[["State","Renin","Aldosterone","Pressure"],[["Primary aldosteronism (Conn, hyperplasia)","Low","High","High"],["Renal artery stenosis, renin tumour","High","High","High"],["Heart failure, cirrhosis","High","High","Low or normal"],["Liddle, liquorice","Low","Low","High"],["Addison disease","High","Low","Low"],["Type 4 tubular acidosis (diabetes)","Low","Low","Normal or high"]]]},
"Screening test for primary aldosteronism: {aldosterone to renin ratio}. Next: a confirmatory test (saline load), CT, then {adrenal vein sampling} before surgery.",
"The 2025 Endocrine Society guideline suggests screening everyone with hypertension once. Older teaching, still asked: resistant hypertension, low potassium, adrenal mass, early age."]],
["ADH",[
"Made in the {supraoptic} (mainly) and paraventricular nuclei, stored in the posterior pituitary.",
{t:[["Trigger","Detail"],[["Osmolality","Most sensitive: a 1% rise"],["Low volume or pressure","Needs a 5 to 10% fall, but then overrides osmolality"],["Others","Nausea, pain, stress, morphine, nicotine"],["Reduced by","Alcohol, cold, ANP"]]]},
"{V2}: cAMP, aquaporin 2. {V1}: vessel narrowing. V2 also releases factor VIII and von Willebrand factor, so {desmopressin} helps mild haemophilia A.",
"SIADH: normal volume, sodium low, urine osmolality over 100 and urine sodium over 30 to 40. Correct sodium by no more than {8 to 10 mmol/L in 24 hours}, to avoid osmotic demyelination."]],
["Drugs on the pathway",[
{t:[["Drug","Blocks","Watch for"],[["Beta blocker","Renin release","Slow pulse, asthma"],["Aliskiren","Renin","Not with ACE inhibitor in diabetes"],["ACE inhibitor","Angiotensin II formation","Dry cough, angio-oedema, high potassium"],["ARB","AT1 receptor","No cough; high potassium"],["Sacubitril with valsartan","Neprilysin and AT1","Never with an ACE inhibitor (36 h gap): angio-oedema"],["Spironolactone, eplerenone, finerenone","Aldosterone receptor","High potassium; breast enlargement with spironolactone"]]]},
{x:"All of them are stopped in pregnancy: fetal kidney damage, low fluid, poor skull formation."}]]],
q:[
["The rate-limiting step in the system is release of","Renin","ACE","Angiotensinogen","Aldosterone","ACE and angiotensinogen are normally in excess."],
["High pressure, low potassium, high aldosterone, low renin. The likely cause is","Adrenal adenoma","Renal artery stenosis","Liddle syndrome","Heart failure","Primary aldosteronism shuts renin off. In renal artery stenosis both are high."],
["ACE inhibitors cause cough because of a rise in","Bradykinin","Angiotensin II","Renin","Histamine","ACE also breaks bradykinin. ARBs do not affect it."],
["Oedema is absent in Conn syndrome because of","Aldosterone escape","High renin","Low sodium intake","High ADH","After a few days pressure natriuresis and ANP restore sodium loss."],
["Which is the strongest stimulus for ADH when a patient has lost 25% of blood?","Low blood volume","High osmolality","Low potassium","Low sodium","Large volume loss overrides osmolality, and sodium may fall as a result."],
["Aldosterone acts mainly on","Principal cells of the collecting duct","Brush border cells of the proximal tubule","Thick ascending limb","Podocytes","It raises ENaC there and potassium is lost in exchange."],
["Sodium of 108 mmol/L is raised to 132 in one day. The danger is","Osmotic demyelination","Swelling of the brain","Kidney stones","Arrhythmia","Too quick a rise shrinks brain cells. The limit is 8 to 10 mmol/L in 24 hours."],
["Eating large amounts of liquorice causes high pressure by blocking","11-beta-HSD2","21-hydroxylase","ACE","Renin release","Cortisol then acts on the aldosterone receptor."],
["Sacubitril must not be given with","Enalapril","Valsartan","Bisoprolol","Dapagliflozin","Both raise bradykinin, and angio-oedema may follow."]
]};
