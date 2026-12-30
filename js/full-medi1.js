/* Full notes, General Medicine 1: heart. */
FULL["ecg-med"]={n:[
["The same nine steps every time",[
{r:[["1 Name, date, 25 mm/s, 10 mm/mV","One small square = 0.04 s, 0.1 mV"],["2 RATE","300 / large squares; if uneven, QRS in 10 s x 6"],["3 RHYTHM","P before each QRS? Upright in II, down in aVR"],["4 AXIS","I and aVF"],["5 P wave","Shape, size"],["6 PR","0.12 to 0.20 s"],["7 QRS","Under 0.12 s; Q; height"],["8 ST, T","Compare with the TP line"],["9 QT","QTc under 450 men, 460 women; over 500 is danger"]]},
{t:[["Axis: I","aVF","Read"],[["Up","Up","Normal"],["Up","Down (and II down)","LEFT: left anterior hemiblock, inferior infarct"],["Down","Up","RIGHT: right heart load, left posterior hemiblock, lateral infarct, thin young man"],["Down","Down","Extreme: VT, wrong leads"]]]}]],
["Which lead looks where",[
{t:[["Leads","Wall","Artery"],[["V1 to V4","Septum, ANTERIOR","LAD"],["I, aVL, V5, V6","LATERAL","Circumflex, diagonal"],["II, III, aVF","INFERIOR","RCA (80%): ST higher in III than II; circumflex if II is higher"],["V1, V4R","RIGHT ventricle","Proximal RCA"],["V7 to V9; ST DOWN and tall R in V1 to V3","POSTERIOR","RCA, circumflex"],["aVR up, ST down in 6 or more leads","LEFT MAIN, three vessels",""]]]}]],
["ST segment and T wave",[
{t:[["ST up in","Tells"],[["INFARCT","Domed, one territory, mirror ST fall elsewhere"],["PERICARDITIS","Saddle, everywhere, PR DOWN, no mirror (but aVR)"],["EARLY REPOLARISATION","Young, notch at J, no change with time"],["LEFT BUNDLE BLOCK, LVH","Opposite to QRS"],["BRUGADA","V1, V2 coved, sudden death; fever brings it out"],["ANEURYSM","Weeks after, deep Q"]]]},
"STEMI at the J point in {two neighbour leads}: 1 mm; but in V2, V3: men 2 mm (2.5 under 40), women 1.5 mm.",
"Hidden STEMI: {de Winter} (upsloping ST fall + tall T), {Wellens} (biphasic or deep T in V2, V3 when pain is gone: critical LAD, do not exercise), hyperacute T, {Sgarbossa} in left bundle block (ST up 1 mm the same way as QRS).",
{t:[["T wave","Think"],[["TALL, narrow","High K"],["FLAT, U wave","Low K"],["DEEP, wide, whole chest","Brain bleed, takotsubo"],["Upside down V1 to V4","Lung clot, old anterior, child"]]]}]],
["Blocks and big chambers",[
{t:[["Pattern","Find"],[["RIGHT bundle","V1 rSR' (M), V6 wide S (W): MaRRoW"],["LEFT bundle","V1 deep S (W), V6 broad notched R (M): WiLLiaM; always look for disease"],["LVH","S V1 + R V5 or 6 = 35 mm or more; aVL over 11"],["RVH","R over S in V1, right axis"],["LEFT ATRIUM","P notched, over 0.12 s (P mitrale)"],["RIGHT ATRIUM","P over 2.5 mm tall (P pulmonale)"],["WPW","PR short, DELTA, wide QRS"]]]}]],
["Salt and drug signatures",[
{t:[["Cause","ECG"],[["HIGH K","Tall T, P lost, wide QRS, sine wave"],["LOW K","ST down, T flat, U, long QU"],["HIGH Ca","QT SHORT"],["LOW Ca","QT LONG by long ST"],["DIGOXIN","Reverse tick; toxic: atrial tachycardia with block, bigeminy, bidirectional VT"],["TRICYCLIC","Wide QRS, tall R in aVR"],["COLD","J (Osborn) wave, slow, shiver"],["LUNG CLOT","SINUS TACHYCARDIA (commonest); T down V1 to V4; S1Q3T3 (20%)"],["TAMPONADE","Small voltage, ALTERNANS"]]]},
"Long QT, inherited: {LQT1} swimming, {LQT2} alarm clock, {LQT3} sleep. Drugs: antipsychotic, macrolide, quinolone, ondansetron, methadone. Torsades: {magnesium 2 g IV}."]],
["Case: pain is gone, ECG 'normal for his age'",[
"A man of 49 had 20 minutes of chest pressure, now none. Troponin is nil at 1 hour. V2, V3: the T wave goes up and then sharply down. No Q, no ST rise.",
{r:[["Pain-free + biphasic T in V2, V3","WELLENS type A: tight proximal LAD that just opened"],["Troponin may be nil","The vessel closed for minutes only"],["Treadmill?","NEVER: may close it and kill"],["Admit, aspirin, heparin, statin","Repeat ECG if pain: T may 'normalise' = closed again"],["Angiography early","Stent to LAD"]]},
{x:"Repeat the ECG every 10 to 15 minutes in any patient with pain and a doubtful first tracing. One normal ECG never excludes infarction."}]]],
q:[
["ST up in II, III, aVF; more in III than II; ST down in I, aVL. The artery","Right coronary","LAD","Circumflex","Left main","Record V4R."],
["ST depression V1 to V3 with tall R in a man with pain. Next","Leads V7 to V9","Repeat troponin in 6 h","Treadmill","V4R only","Posterior infarct."],
["Short QT is seen in","High calcium","Low calcium","Low potassium","Low magnesium","The ST segment nearly vanishes."],
["Deep symmetrical T inversion all over the chest leads in a drowsy woman","Brain haemorrhage","Hyperkalaemia","Pericarditis","Digoxin","With long QT."],
["Widespread ST rise with PR depression","Pericarditis","Inferior infarct","Brugada","Aneurysm","aVR shows the opposite."],
["V1 rSR' and wide S in V6","Right bundle branch block","Left bundle branch block","WPW","RVH only","MaRRoW."],
["ST down in 8 leads and up in aVR with pain and low pressure","Left main or three-vessel disease","Acute pericarditis with fluid","High K","Normal variant","Go to angiography now."],
["Commonest ECG finding in pulmonary embolism","Sinus tachycardia","S1Q3T3","Right bundle block","AF","S1Q3T3 is the famous one, not the common one."],
["Boy who faints on hearing an alarm clock","Long QT type 2","Long QT type 1","Brugada","WPW","HERG channel."]
]};
FULL["acs-med"]={n:[
["Sort the pain in ten minutes",[
{t:[["","UNSTABLE ANGINA","NSTEMI","STEMI"],[["Artery","Part closed","Part, or short closure","SHUT"],["Troponin","Normal","UP","UP"],["ECG","ST down, T down, normal","The same","ST up, new LBBB with signs"],["Clock","Hours to days","Hours to days","MINUTES"]]]},
"{Universal definition}: troponin over the 99th centile {that rises or falls} + pain, ECG change, new wall fault on echo, or clot. {Type 1} plaque; {type 2} supply and demand (anaemia, fast AF, shock); 3 death; 4 PCI; 5 bypass.",
"High-sensitivity troponin: 0 and 1 (or 2) hours. Raised without infarct: kidney failure, myocarditis, lung clot, sepsis, heart failure. {CK-MB} normal by day 3: finds re-infarction."]],
["STEMI: open the artery",[
{r:[["PCI possible within 120 min of first contact?","YES: PRIMARY PCI: door to balloon 90 min (60 in a PCI centre)"],["NO, and pain under 12 h","FIBRINOLYSIS within 30 min: TENECTEPLASE by weight (half dose at 75 or over)"],["Then send to a PCI centre","At 60 to 90 min: ST down by 50%? No: RESCUE PCI. Yes: angiogram in 2 to 24 h"],["After 12 h","PCI if still pain, shock, arrhythmia"]]},
{t:[["NEVER thrombolyse","Think twice"],[["Any past BRAIN BLEED; brain tumour, AVM; STROKE in 3 months; DISSECTION; active bleeding; head injury in 3 months","BP over 180/110, warfarin, surgery in 3 weeks, long CPR, pregnancy, active ulcer"]]]}]],
["Drugs with doses",[
{t:[["Drug","Give"],[["ASPIRIN","300 mg chewed, then 75 for life"],["P2Y12","TICAGRELOR 180 then 90 x 2, or PRASUGREL 60 then 10 (not after stroke or TIA, not 75+, under 60 kg). With lysis: CLOPIDOGREL 300 (75 at over 75)"],["HEPARIN","Unfractionated in PCI; ENOXAPARIN with lysis"],["STATIN","ATORVASTATIN 80; add EZETIMIBE if LDL 70 or more (reasonable from 55)"],["NITRATE","Pain, lung oedema; NOT in RV infarct, low BP, SILDENAFIL 24 h (tadalafil 48)"],["MORPHINE","Only if pain stays: slows P2Y12 drugs"],["OXYGEN","ONLY if SpO2 under 90%"],["BETA BLOCKER, ACE inhibitor","Within 24 h if no shock, no failure (beta); EF low, diabetes, anterior (ACE)"],["EPLERENONE","EF 40 or less + failure or diabetes"]]]},
"2025 US guideline: ticagrelor or prasugrel before clopidogrel in PCI; {DAPT 12 months}; if bleeding risk is high, {ticagrelor alone after 1 month}; wrist artery; {treat all tight vessels}, but {culprit only in shock}; transfuse to Hb {10} may help."]],
["No ST rise: when to look",[
{t:[["Time","Who"],[["Under 2 h","Pain that stays, shock, failure, VT, ST swings"],["Under 24 h","GRACE over 140, troponin moving, ST change"],["Before discharge","Middle risk"],["CT or stress first","Low risk"]]]},
"{TIMI score} (7): Age 65, 3 risk factors, known 50% narrowing, aspirin in 7 days, 2 pains in 24 h, ST change, marker."]],
["What goes wrong, and when",[
{t:[["Time","Trouble","Clue, care"],[["Hours","VF, VT","Shock; first cause of death before hospital"],["Any","COMPLETE BLOCK","Inferior: narrow, passes, ATROPINE. Anterior: wide, bad, PACE"],["Day 0 to 2","CARDIOGENIC SHOCK","PCI now, NORADRENALINE; micro-axial pump in chosen STEMI shock; no routine balloon pump"],["Day 1 to 3","PERICARDITIS","Rub; aspirin"],["Day 2 to 7","PAPILLARY MUSCLE (posteromedial; inferior)","Lung oedema, soft murmur; surgery"],["Day 3 to 5","SEPTAL HOLE","Harsh murmur, THRILL; oxygen step up in RV"],["Day 3 to 7","FREE WALL bursts","PEA, tamponade"],["Weeks","ANEURYSM, clot in LV","ST stays up; warfarin 3 months"],["Weeks","DRESSLER","Fever, effusion; aspirin, colchicine"]]]}]],
["Case: inferior infarct, then a nitrate",[
"Woman of 63, chest pain 2 hours, ST up in II, III, aVF. BP 112/70. A nitrate is put under her tongue: BP 68/40, neck veins full, lungs clear.",
{r:[["Low BP + full neck veins + CLEAR lungs","RIGHT VENTRICLE INFARCT"],["V4R: ST up 1 mm","In a third of inferior infarcts"],["Right ventricle lives on filling","No nitrate, no diuretic, no morphine"],["SALINE 250 to 500 mL, watch","Then dobutamine or noradrenaline"],["Block?","Atropine, pace (both chambers)"],["Primary PCI of right coronary","The real cure"]]},
{p:"The stiff, stunned right ventricle works as a pipe. Pressure in the veins pushes blood through it. A nitrate opens the veins, the push is gone, and the left side runs empty."}]]],
q:[
["STEMI, 3 hours of pain, PCI centre 4 hours away. Do","Thrombolyse now, then transfer","Transfer for primary PCI","Heparin and wait","Repeat troponin","Delay over 120 minutes."],
["Absolute bar to thrombolysis","Brain bleed 10 years ago","Age 80","Period bleeding","Diabetic eye disease","Any past intracranial haemorrhage."],
["Day 4 after infarct: harsh murmur, thrill, shock","Ventricular septal rupture","Papillary muscle rupture","Free wall rupture","Dressler","Step up in oxygen from atrium to ventricle."],
["Best marker for re-infarction on day 5","CK-MB","Troponin I","LDH","Myoglobin","Troponin stays up 7 to 14 days."],
["ST has fallen by 20% at 90 minutes after tenecteplase, pain goes on","Rescue PCI","Repeat lysis","Angiogram next day","Wait","Failed reperfusion."],
["Prasugrel must not be given after a past","Stroke or TIA","Gout","Asthma","Ulcer 10 years ago","More brain bleeds."],
["When is oxygen useful in infarction?","SpO2 under 90%","Always","Pain over 7","All STEMI","It does no good in others."],
["Complete heart block in an inferior infarct usually","Passes in days","Needs a permanent pacemaker","Is ventricular escape at 20","Means a dead septum","AV node artery from the RCA."],
["Infarct in shock with three narrowed vessels. In the first sitting open","The culprit vessel","All vessels","None: bypass first","Only the LAD","CULPRIT-SHOCK."]
]};
FULL["hf-med"]={n:[
["Name the type",[
{t:[["Type","EF"],[["HFrEF","40 or less"],["HFimpEF","Was 40 or less, now over 40 with a gain of 10: DO NOT stop drugs"],["HFmrEF","41 to 49"],["HFpEF","50 or more + high filling pressure"]]]},
{t:[["NYHA","Breathless"],[["I","Never"],["II","Ordinary work"],["III","Less than ordinary"],["IV","At rest"]]]},
"Stages: A at risk, B heart changed, C symptoms, D advanced.",
"{BNP over 100, NT-proBNP over 300} in the emergency room (rule in: 450, 900, 1800 by age under 50, 50 to 75, over 75). Low in {obesity}; high in AF, kidney failure, age. {Framingham major}: PND, neck veins, S3, crackles, big heart, lung oedema.",
"X-ray {ABCDE}: Alveolar bat wing, B lines (Kerley), Cardiomegaly, Diversion to upper lobes, Effusion (right)."]],
["HFrEF: four pillars at once",[
{t:[["Pillar","Target","Mind"],[["ARNI: SACUBITRIL-VALSARTAN (or ACE inhibitor, ARB)","97/103 x 2","36 h after ACE inhibitor; K, BP"],["BETA BLOCKER: bisoprolol 10, carvedilol 25 x 2, metoprolol succinate 200","HR 60","Start when dry"],["MRA: SPIRONOLACTONE 25 to 50, eplerenone","","K under 5, GFR over 30"],["SGLT2: dapagliflozin 10, empagliflozin 10","No titration","Ketones, thrush; GFR 20 to 25"]]]},
"Begin all four at low dose within weeks, double every 1 to 2 weeks ({STRONG-HF}). Loop diuretic for water only.",
{t:[["Still ill","Add"],[["Sinus rhythm 70 or more on full beta blocker","IVABRADINE"],["Black patients, or no ACE/ARB","HYDRALAZINE + NITRATE"],["Recent worsening","VERICIGUAT"],["Fewer admissions","DIGOXIN 0.5 to 0.9 ng/mL"],["IRON: ferritin under 100, or 100 to 299 with TSAT under 20%","IV ferric carboxymaltose"]]]},
{t:[["Device","Who"],[["ICD","EF 35 or less, NYHA II, III after 3 MONTHS of drugs (40 days after infarct); or survived VF"],["CRT","EF 35 or less, LBBB, QRS 150 ms or more"],["MITRAL CLIP","Severe secondary leak in spite of drugs"],["TRANSPLANT, LVAD","VO2 max under 12 to 14"]]]},
"{Harmful}: verapamil, diltiazem, NSAID, pioglitazone, saxagliptin, flecainide, cilostazol."]],
["HFpEF",[
"Older, woman, fat, hypertension, AF. {H2FPEF score}. {SGLT2 inhibitor} (best proof), {finerenone} (EF 40 or more), {semaglutide or tirzepatide} if obese, diuretic, treat BP, AF, sleep apnoea.",
"Look behind it: {ATTR AMYLOID}: thick wall but {small voltage}, carpal tunnel both sides, bone scan (PYP) lights up; {tafamidis, acoramidis, vutrisiran}. Constriction, HCM."]],
["Acute lung oedema",[
{r:[["Sit up, legs down; oxygen if under 90%","CPAP or BiPAP: fewer tubes"],["Pressure high","NITRATE drip: main drug"],["FUROSEMIDE IV","40 mg, or 1 to 2.5 times the home dose; urine Na at 2 h over 50 to 70"],["Look for the cause","CHAMPIT: Coronary, Hypertension, Arrhythmia, Mechanical, Pulmonary clot, Infection, Tamponade"],["Go home only when dry","See again in 7 to 14 days"]]},
{t:[["","DRY","WET"],[["WARM","Tablets","DIURETIC, vasodilator (70%)"],["COLD","Little fluid, look","DOBUTAMINE, noradrenaline, pump"]]]},
"Keep ACE and beta blocker going unless shock. Morphine: more tubes, deaths. Ultrafiltration: last."]],
["Causes and right heart",[
"Coronary (first), hypertension, valve, {dilated}: gene (titin), alcohol, virus, {peripartum} (last month to 5 months after; bromocriptine), doxorubicin, thiamine, thyroid, iron, Chagas.",
"{High output}: anaemia, thyroid, beriberi, Paget, AV fistula, liver, pregnancy.",
"{Cor pulmonale}: COPD; loud P2, neck veins, swollen legs. {Pulmonary hypertension}: mean over {20 mmHg}; group 1 (idiopathic, scleroderma, HIV, shunt): {ambrisentan + tadalafil}, {sotatercept}; 2 left heart; 3 lung; 4 old clots (surgery cures); 5 mixed."]],
["Case: which tablet next",[
"Man of 58, old infarct, EF 28%, NYHA II, on ramipril 5 and furosemide 40. BP 118/74, pulse 84 sinus, K 4.4, GFR 62, QRS 158 with left bundle block.",
{r:[["Today","BISOPROLOL 1.25 + DAPAGLIFLOZIN 10 + SPIRONOLACTONE 25"],["In a week","K, creatinine: a rise to 30% is accepted; stop MRA over 6"],["Stop ramipril, wait 36 hours","SACUBITRIL-VALSARTAN 49/51 x 2"],["Cut furosemide","As the others dry him"],["Double every 2 weeks","To target or to BP 90 with dizziness"],["Echo at 3 months: EF 31%","CRT-D: both QRS and EF fit"],["EF 48% a year on","Carry on all: TRED-HF, 40% fell back when stopped"]]},
{x:"BNP is raised by sacubitril (neprilysin breaks BNP). Follow NT-proBNP in such patients."}]]],
q:[
["Four drugs that cut deaths in HFrEF","ARNI, beta blocker, MRA, SGLT2 inhibitor","Digoxin, furosemide, ACE, nitrate","ACE, amlodipine, beta blocker, statin","ARB, ivabradine, digoxin, MRA","Start all early."],
["Gap needed between ramipril and sacubitril-valsartan","36 hours","No gap","7 days","12 hours","Risk of angio-oedema."],
["CRT helps most with EF 30% and","LBBB, QRS 160 ms","RBBB, QRS 125 ms","AF and QRS 90 ms","Normal QRS","Sinus rhythm."],
["Thick walls on echo, small voltage on ECG, carpal tunnel on both sides","Amyloid heart","Hypertensive heart","HCM","Fabry only","Bone scintigraphy, light chains."],
["Drug class with best proof in HFpEF","SGLT2 inhibitor","Beta blocker","Digoxin","ACE inhibitor","Fewer admissions."],
["BNP may be falsely low in","Obesity","AF","Renal failure","Old age","Use lower cut-offs."],
["Wet and cold patient, BP 82/50, after an infarct. Best start","Noradrenaline and reopen the artery","Nitrate drip and high-dose frusemide","Carvedilol","Two litres of saline","Cardiogenic shock."],
["EF rose from 25 to 50% on treatment. Now","Continue all drugs","Stop all","Stop beta blocker","Keep diuretic only","Remission, not cure."],
["Diabetes tablet to stop in heart failure","Pioglitazone","Metformin","Dapagliflozin","Gliclazide","Holds salt and water."]
]};
FULL["htn-med"]={n:[
["Measure, then name",[
"Sit 5 minutes, back rested, arm at heart level, right cuff (bladder 80% round), no tea or smoke for 30 minutes, both arms, 2 readings on 2 days. Small cuff reads {high}.",
{t:[["","India, WHO, ISH","USA (2025)"],[["Normal","Under 130/85","Under 120/80"],["Raised","130 to 139 / 85 to 89","120 to 129"],["Stage 1","140 to 159 / 90 to 99","130 to 139 / 80 to 89"],["Stage 2","160 / 100 or more","140 / 90 or more"]]]},
"Home: {135/85}. 24-hour: day 135/85, night 120/70, whole {130/80}. {White coat}: high only in clinic. {Masked}: high only at home: as bad as true. No fall at night: kidney, sleep apnoea.",
"First tests: urine and {albumin/creatinine ratio (now for all)}, creatinine, K, sugar, lipids, TSH, ECG. Eye grades: 1 silver wire, 2 nipping, 3 bleeding + cotton wool, 4 {disc swelling}."]],
["When to start, where to stop",[
{t:[["Start a drug",""],[["140/90 or more","All"],["130/80 (USA)","Heart disease, stroke, diabetes, CKD, or 10-year risk 7.5% by PREVENT; others after 3 to 6 months of life change"]]]},
"Aim: under {130/80} if borne (India's programme: under 140/90; 130/80 for diabetes, heart, kidney). Too low with fainting: ease off.",
"Life: salt under 5 g ({potassium-rich salt} if kidneys are good and no K-sparing drug), DASH diet (minus 11), weight (1 mmHg a kg), walking 150 min, little or no alcohol, sleep.",
{r:[["Step 1","Two drugs in ONE pill if 140/90 (stage 2): ACE inhibitor or ARB + amlodipine, or + chlortalidone"],["Step 2","All three"],["Step 3: RESISTANT","SPIRONOLACTONE 25"],["India (IHCI)","TELMISARTAN 40 / AMLODIPINE 5, then up, then CHLORTALIDONE 12.5"]]}]],
["Secondary causes: when to hunt",[
"Under 30, sudden, very high, resistant, low K, kidney falls on ACE inhibitor.",
{t:[["Cause","Clue","Test"],[["KIDNEY DISEASE","Commonest; urine","Scan"],["ALDOSTERONE (5 to 10%; more in resistant)","Low K in only a third","ALDOSTERONE / RENIN over 20 to 30; saline test; ADRENAL VEIN sample"],["RENAL ARTERY","Flash oedema, bruit; young woman FIBROMUSCULAR (beads)","CT angiogram, Doppler; angioplasty in FMD"],["PHAEO","Headache, sweat, thumping","PLASMA METANEPHRINE"],["CUSHING","Purple lines","1 mg dexamethasone"],["COARCTATION","Femoral late, RIB NOTCH","CT"],["SLEEP APNOEA","Snore","Sleep study"],["DRUGS","NSAID, pill, steroid, liquorice, decongestant, ciclosporin",""]]]}]],
["Very high pressure",[
{t:[["Over 180/120 +","Name","Do"],[["No organ harm","SEVERE hypertension (old 'urgency')","Tablets, calm, days; NO nifedipine under the tongue"],["ORGAN HARM: brain, eye, heart, aorta, kidney, pregnancy","EMERGENCY","ICU, IV: down by 25% in 1 HOUR, 160/100 by 6 h, normal in 48 h"]]]},
{t:[["Organ","Drug","Target"],[["DISSECTION","ESMOLOL first, then nitroprusside","Systolic 100 to 120, pulse 60 in 20 min"],["LUNG OEDEMA, ACS","NITROGLYCERIN",""],["BRAIN","LABETALOL, NICARDIPINE",""],["STROKE, clot","Leave to 220/120; under 185/110 for lysis",""],["BRAIN BLEED","NICARDIPINE","Systolic 130 to 140, not under 130"],["ECLAMPSIA","MAGNESIUM; labetalol, hydralazine, nifedipine oral","Under 160/110"],["PHAEO, COCAINE","PHENTOLAMINE; benzodiazepine","No beta blocker alone"],["SCLERODERMA kidney","CAPTOPRIL",""]]]}]],
["Aortic dissection",[
"Tear in the intima; {hypertension}, Marfan, bicuspid valve, pregnancy. Tearing pain to the back, pulse gap over 20 mmHg, wide mediastinum, aortic leak. {CT angiogram} (TOE if unstable). {Stanford A} (ascending): {surgery now}: 1 to 2% die each hour. {B}: drugs; stent if leak, bad flow. {No thrombolysis}."]],
["Case: four drugs and still 166/98",[
"Man of 51, neck 44 cm, takes telmisartan 80, amlodipine 10, chlortalidone 25. K 3.3.",
{r:[["Is it true?","Home readings, right cuff"],["Does he take them?","Half of 'resistant' is missed pills"],["What pushes it up?","NSAID for knee, salt, alcohol"],["Three drugs with a diuretic at full dose, true","RESISTANT"],["K 3.3","Diuretic, but also ALDOSTERONE: test ratio (correct K first; spironolactone off 4 weeks)"],["Ratio 48, renin nil, aldosterone 26","CT adrenal, vein sampling over 35 years"],["One side","Remove: half cured. Both: SPIRONOLACTONE"],["Snores, sleepy","Sleep study"]]},
{x:"Creatinine up by less than 30% after an ACE inhibitor is a sign it works. Over 30%: think of narrowing of both renal arteries, and stop."}]]],
q:[
["Best add-on in true resistant hypertension","Spironolactone","Clonidine","Atenolol","Prazosin","PATHWAY-2."],
["BP 214/126, no symptoms, fundus and creatinine normal","Oral drugs over days","IV nitroprusside","Nifedipine under the tongue","ICU","A fast fall can cause a stroke."],
["Screening test for primary aldosteronism","Aldosterone to renin ratio","24-hour urine cortisol","CT adrenal","24-h cortisol","K is normal in most."],
["Dissection of the arch and ascending aorta. After esmolol","Emergency surgery","Watch in ICU","Stent graft to the descending aorta","Thrombolysis","Stanford A."],
["First drug in dissection is a beta blocker because","It cuts the force of each beat","It opens vessels","It is quicker than all","It lowers renin","A vasodilator alone brings reflex tachycardia."],
["Woman of 27, bruit in the flank, renal artery like beads","Fibromuscular dysplasia","Atheroma","Takayasu arteritis","Coarctation","Balloon angioplasty."],
["Small cuff on a fat arm gives","A falsely high value","A falsely low value","The right value","No sound","Use a cuff that covers 80%."],
["Target in the first hour of a hypertensive emergency (not dissection)","Fall of up to 25%","Normal","Fall of 50%","No fall","Protect brain flow."],
["Rib notching and weak femoral pulse in a boy","Coarctation","Dissection","Takayasu","Phaeochromocytoma","Look for a bicuspid valve."]
]};
FULL["valve-med"]={n:[
["Hear it, name it",[
{t:[["Lesion","Murmur","Where, how"],[["AORTIC STENOSIS","Ejection, harsh, rough","Right 2nd space to NECK; slow small pulse; soft A2"],["MITRAL LEAK","PANSYSTOLIC, blowing","Apex to AXILLA; S3"],["MITRAL PROLAPSE","CLICK, late systolic","Earlier when standing"],["TRICUSPID LEAK","Pansystolic","Left lower edge; louder on breathing IN (Carvallo); V waves"],["VSD","Pansystolic, thrill","Left 3rd, 4th space"],["HCM","Ejection","Left edge; LOUDER on standing, Valsalva"],["MITRAL STENOSIS","Mid-diastolic RUMBLE, loud S1, OPENING SNAP","Apex, left side, bell"],["AORTIC LEAK","EARLY diastolic, blowing","Left 3rd space, lean forward, breathe out"],["PDA","CONTINUOUS","Under left clavicle"]]]},
"{Squat or raise legs}: more blood: all louder but {HCM and MVP}. {Handgrip}: leaks louder, AS and HCM softer. Right-sided: louder on breathing in."]],
["Aortic stenosis",[
"Old: calcium. Under 65: {bicuspid}. {SAD}: Syncope (3 years to live), Angina (5), Dyspnoea of failure (2).",
"Severe: area under {1 cm²}, mean gradient {40 mmHg}, jet {4 m/s}. EF low and small gradient: dobutamine echo or CT calcium (men 2000, women 1200).",
{t:[["Valve","Who"],[["REPLACE","Symptoms; EF under 50; other heart surgery; very severe (5 m/s), fast rise, raised BNP"],["TAVI","70 or over (ESC 2025, was 75), three cusps, good access"],["SURGERY","Under 70, bicuspid, endocarditis, more vessels"]]]},
"No drug slows it. Careful with nitrate. Gut bleeding from angiodysplasia: {Heyde} (vWF broken). EARLY TAVR: valve early in quiet severe AS helped."]],
["Aortic leak",[
"Acute: endocarditis, dissection: {lung oedema, short soft murmur}, no wide pulse: surgery, {no balloon pump}. Chronic: rheumatic, Marfan, bicuspid, syphilis, spondylitis.",
"Wide pulse: {Corrigan} neck, {de Musset} nod, {Quincke} nail, {Duroziez} femoral, {Traube} pistol, {Muller} uvula, {Austin Flint} rumble. Replace: symptoms, EF {55 or less}, end-systolic size over {50 mm} (25 mm/m²). Root over 55 mm (50 Marfan, bicuspid with risk)."]],
["Mitral stenosis",[
"Nearly all {rheumatic}; woman, breathless in {pregnancy or new AF}. Cough, blood, {Ortner} hoarse voice, {malar flush}.",
"The nearer the {snap to S2}, and the longer the rumble, the worse. Area: mild over 1.5, severe {1.5 or less}, very severe 1.0.",
"X-ray: straight left edge, double right shadow, raised left bronchus. ECG: P mitrale.",
{t:[["Need","Give"],[["Rate","BETA BLOCKER; diuretic"],["AF, or clot, or past stroke","WARFARIN (INVICTUS: better than rivaroxaban)"],["Symptoms, area 1.5 or less","BALLOON (PTMC) if WILKINS 8 or less, no clot, leak mild"],["Else","Surgery"],["All","PENICILLIN prevention"]]]}]],
["Mitral leak and right side",[
"Primary: prolapse (commonest in the rich world), rheumatic, papillary break, endocarditis. Operate: symptoms; EF {60 or less}; end-systolic {40 mm}. {Repair beats replace}. Secondary: treat heart failure first; {clip}.",
"{Tricuspid leak}: mostly from a big RV; pacing wire; carcinoid; needle users. {Pulmonary stenosis}: click softer on breathing in; balloon.",
{t:[["Metal valve","Tissue valve"],[["Under 50 to 60; for life; WARFARIN INR 2.5 (aortic), 3 (mitral); NO DOAC","Over 65 or wants pregnancy; 10 to 15 years; warfarin 3 to 6 months"]]]}]],
["Congenital in adults",[
{t:[["Lesion","Clue"],[["ASD","WIDE FIXED split S2; RBBB (secundum: right axis; primum: left)"],["VSD","Small is loud"],["PDA","Machine murmur; toes blue, fingers pink if reversed"],["COARCTATION","Turner"],["TETRALOGY","Boot heart; squats"],["EISENMENGER","Blue; do not close the hole; avoid pregnancy"]]]}]],
["Case: breathless at 26 weeks",[
"Woman of 24, pregnant 26 weeks, was well, now breathless at night, pulse 130 irregular, crackles, loud S1, rumble at the apex. Area 0.9 cm².",
{r:[["Hidden MITRAL STENOSIS","Blood volume up 40%, fast pulse: no time to fill"],["AF now","Lost kick, clot risk"],["METOPROLOL, FUROSEMIDE, bed","Slow the heart: more diastole"],["Unstable","DC SHOCK: safe in pregnancy"],["LMW HEPARIN","Not warfarin late, not DOAC"],["Still ill on drugs","BALLOON at 20 to 28 weeks, shield the belly"],["Birth","Epidural, help with forceps; the hour after birth is the worst: 500 mL returns"],["No ergometrine","Oxytocin slowly"]]},
{x:"Risk of death so high that pregnancy is advised against (WHO 4): Eisenmenger or pulmonary arterial hypertension, EF under 30%, severe mitral or symptomatic aortic stenosis, aorta over 45 mm in Marfan."}]]],
q:[
["Murmur that grows louder on standing","Hypertrophic cardiomyopathy","Aortic stenosis","Mitral regurgitation","VSD","Less blood, more obstruction."],
["Best sign of how severe mitral stenosis is at the bedside","Short gap from S2 to snap","Loud S1","Loud murmur","Presystolic part","High left atrial pressure opens it early."],
["AF with rheumatic mitral stenosis. Anticoagulant","Warfarin","Apixaban","Aspirin","Rivaroxaban","INVICTUS."],
["Severe aortic stenosis, 78 years, breathless, three-cusp valve","TAVI","Balloon only","Drugs","Watch","From age 70 in ESC 2025."],
["Wide fixed split of S2","ASD","VSD","PDA","LBBB","Commonest congenital lesion found in adults."],
["Mitral leak, no symptoms, EF 56%. Do","Valve repair","Watch 2 years","ACE inhibitor","Digoxin","EF of 60 or less already means damage."],
["Anticoagulant for a metal mitral valve","Warfarin, INR 3","Dabigatran","Apixaban","Aspirin + clopidogrel","RE-ALIGN: harm with dabigatran."],
["Aortic stenosis with anaemia from gut bleeding","Heyde syndrome","Carcinoid","Osler-Weber-Rendu","Colon cancer always","Acquired von Willebrand type 2A."],
["Carvallo sign: murmur louder on breathing in, in","Tricuspid leak","Mitral leak","Aortic leak","MVP","More blood reaches the right heart."]
]};
FULL["ie-med"]={n:[
["Rheumatic fever: diagnose",[
"2 to 3 weeks after group A strep {throat}; age 5 to 15; M protein looks like heart myosin. {Aschoff} bodies, Anitschkow cells.",
{t:[["MAJOR (JONES)","MINOR"],[["JOINTS, moving, large, melts with aspirin","Joint PAIN"],["CARDITIS: mitral leak first; also silent on echo","FEVER 38 °C (India) / 38.5"],["NODULES","ESR 30 (60), CRP 3"],["ERYTHEMA MARGINATUM","Long PR"],["SYDENHAM chorea: late, alone is enough",""]]]},
"Need: {strep proof (ASO, anti-DNase B, culture) + 2 major, or 1 major + 2 minor}. Repeat attack: 3 minor also. In {high-risk places such as India} (2015): one swollen joint or many painful joints count as major."]],
["Rheumatic fever: treat and prevent",[
{t:[["Need","Give"],[["Clear strep","BENZATHINE penicillin 1.2 MU (0.6 under 27 kg) once"],["Joints","ASPIRIN 75 to 100 mg/kg, or naproxen"],["Bad carditis, failure","PREDNISOLONE 1 to 2 mg/kg (no proof for valves)"],["Chorea","Carbamazepine, valproate"],["Prevent","BENZATHINE every 3 to 4 (India: 3) WEEKS"]]]},
{t:[["Prevent until (India)",""],[["No carditis","5 years, or age 18 to 21, the longer"],["Carditis, healed","10 years, or 25"],["Valve damage","40 years or LIFE"]]]}]],
["Endocarditis: who and what",[
{t:[["Setting","Germ"],[["Acute, needle, line, healthcare","S. AUREUS (now first)"],["Bad teeth, slow","VIRIDANS strep"],["Valve under 1 year","S. EPIDERMIDIS, aureus"],["Urine, belly","ENTEROCOCCUS"],["Colon cancer","S. gallolyticus"],["Culture nil","Antibiotic before; COXIELLA, BARTONELLA, HACEK, Brucella, Whipple"],["Needle user","TRICUSPID; lung abscesses"]]]},
"Signs {FROM JANE}: Fever (90%), Roth spots, Osler nodes (Ouch, finger pulp), Murmur, Janeway (painless palm), Anaemia, Nail splinters, Emboli. Kidney: {low C3 nephritis}. {New PR prolongation = aortic root abscess}."]],
["Duke criteria (2023)",[
{t:[["MAJOR","MINOR"],[["CULTURE: usual germ in 2 sets; Coxiella once or IgG 1:800; Bartonella PCR","Fever 38 °C"],["IMAGE: echo or CT: vegetation, abscess, leak; PET-CT","Risk: valve, past IE, needle, device"],["SEEN at surgery","EMBOLI, bleeding, Janeway"],["","IMMUNE: Osler, Roth, nephritis, rheumatoid factor"],["","Culture or image short of major"]]]},
"Definite: {2 major, or 1 major + 3 minor, or 5 minor}. Take {3 sets} of culture before drugs. {Transthoracic first; TOE} if doubtful, metal valve, S. aureus."]],
["Treat",[
{t:[["Germ","Native valve","Metal valve"],[["VIRIDANS","PENICILLIN G or CEFTRIAXONE 4 weeks (2 with gentamicin)","6 weeks"],["MSSA","CLOXACILLIN or CEFAZOLIN 6 weeks","+ RIFAMPICIN + GENTAMICIN"],["MRSA","VANCOMYCIN or DAPTOMYCIN","+ the same two"],["ENTEROCOCCUS","AMPICILLIN + CEFTRIAXONE 6 weeks","Same"],["HACEK","CEFTRIAXONE 4 weeks","6"],["Unknown","VANCOMYCIN + CEFTRIAXONE",""]]]},
"After 10 days IV and well, tablets may finish it ({POET}). {Surgery}: heart failure (first reason), abscess, block, fungus, fever over 7 days, vegetation over {10 mm} with emboli. No anticoagulant for it. Brain bleed: wait 4 weeks if you can.",
"{Prevent}: amoxicillin {2 g, 30 to 60 min before} gum work only in: metal or tissue valve, past IE, blue heart disease, transplant with valve fault. Not in plain rheumatic or MVP by US rule; {Indian advice covers rheumatic valves too}."]],
["Case: fever for a month",[
"Man of 32, known mitral leak, tooth pulled 6 weeks ago. Fever, 5 kg lost, pale. Spleen tip. Urine red cells. Had 3 days of cefixime. Hb 8.6, ESR 96, creatinine 1.7.",
{r:[["Fever + murmur","IE until cleared: STOP cefixime, no more antibiotic today if he is stable"],["3 cultures over hours, from 3 places","Tell the lab; hold 14 days"],["Echo: 8 mm mass on the mitral valve","Major"],["2 of 3 grow S. sanguinis","Second major: DEFINITE"],["CEFTRIAXONE 2 g, 4 weeks","MIC checked"],["ECG every day","PR longer: abscess, TOE, surgeon"],["Creatinine","Immune nephritis: heals with the germ"],["Before he goes","Dentist, card for prevention, 'fever = culture first'"]]},
{x:"Marantic (Libman-Sacks in lupus, cancer) vegetations are sterile. They throw emboli but bring no fever: treat the cause, heparin."}]]],
q:[
["PR lengthens in aortic valve endocarditis. It means","Root abscess","Drug effect","Rheumatic fever","High K","TOE and surgery."],
["Commonest reason for urgent surgery in endocarditis","Heart failure","Fever","Anaemia","Nephritis","From valve destruction."],
["Joint pain of rheumatic fever is known for","Moving and quick relief with aspirin","Lasting damage","Small joints of the hand","Morning stiffness for hours","It licks the joints and bites the heart."],
["Child with aimless movements, normal ASO, silent mitral leak on echo","Rheumatic fever","Wilson disease","Huntington","Lupus always","Chorea comes months later."],
["Healed carditis, last attack at 13. Stop penicillin at","25 years","18 years","15 years","40 years","10 years or age 25, the longer."],
["Needle user with cough and round lung shadows","Tricuspid endocarditis","Lung TB","Aspiration pneumonia","PCP","S. aureus, septic emboli."],
["Needs amoxicillin before a tooth is pulled","Metal valve","ASD","Coronary stent","Pacemaker","Highest risk group only."],
["Culture-negative endocarditis in a goat keeper. Test","Coxiella phase I IgG","Blood culture for fungi","Widal","VDRL","1:800 or more is a major criterion."],
["Painless red spots on the palms","Janeway lesions","Osler nodes","Splinters","Gottron","Septic emboli."]
]};
FULL["af-med"]={n:[
["Fast heart: four boxes",[
{t:[["","REGULAR","IRREGULAR"],[["NARROW (under 0.12)","Sinus, AVNRT, AVRT, FLUTTER 2:1","AF, flutter with changing block, MULTIFOCAL atrial"],["WIDE","VT (80%) until proved wrong, SVT + bundle block","AF + WPW, TORSADES, polymorphic VT"]]]},
"{Unstable} (low BP, chest pain, drowsy, lung oedema): {synchronised shock}. 2025 AHA first energy: narrow and VT {100 J}; AF, flutter {200 J}; polymorphic VT, no pulse: unsynchronised, full."]],
["Narrow and regular",[
{r:[["VAGAL: modified Valsalva","Blow a 10 mL syringe 15 s, then flat, legs up: 43% work"],["ADENOSINE 6, 12, 18 mg","Big vein, fast flush; not in asthma, AF + WPW"],["Still","VERAPAMIL 5 mg or beta blocker"],["Later","ABLATION: over 95% cure"]]},
"{AVNRT} (commonest): two paths in the node; P hidden or r' in V1; woman; frog neck. {AVRT}: accessory path, P after QRS. {Flutter}: 300 a minute, 2:1 = {pulse 150}, saw teeth in II, III, aVF; ablate the cavotricuspid isthmus. {Multifocal}: 3 P shapes, COPD: magnesium, verapamil.",
"{WPW + AF}: fast, wide, changing: {procainamide or shock}. Never adenosine, verapamil, digoxin, beta blocker, IV amiodarone."]],
["Atrial fibrillation: AF-CARE",[
"No P, irregular; pulse deficit. Causes {PIRATES}: Pulmonary, Ischaemia, Rheumatic, Anaemia/Alcohol, Thyroid, Elevated BP, Sleep apnoea/Sepsis.",
{t:[["CHA2DS2-VASc","Points"],[["Congestive failure, Hypertension, Diabetes, Vascular, Age 65 to 74, Sex female","1 each"],["Age 75+, STROKE","2 each"]]]},
"Anticoagulate: {men 2, women 3} (consider at 1, 2). ESC 2024 drops sex: {CHA2DS2-VA 2: yes; 1: consider}. {DOAC first}: apixaban 5 mg x 2 (2.5 if two of: age 80, weight 60 or less, creatinine 1.5). {Warfarin}: metal valve, mitral stenosis. Aspirin is no use. HAS-BLED: fix the risks, do not refuse. Cannot take: {close the appendage}.",
{t:[["RATE","RHYTHM"],[["Beta blocker, diltiazem (EF good), digoxin (sitter, failure). Rest pulse under 110, then under 80","New AF under a year (EAST-AFNET 4), young, failure caused by AF, troubled"],["Bad heart, low BP: amiodarone, digoxin","FLECAINIDE (healthy heart), AMIODARONE (any), dronedarone, sotalol; ABLATION first in many"]]]},
"{Shocking it}: under 48 h (24 h in ESC 2024): go; longer or unknown: {3 weeks} of anticoagulant or {TOE}; then {4 weeks} for all, for life by score."]],
["Wide: treat as VT",[
"For VT: old infarct, {AV dissociation, capture and fusion beats}, very wide (over 0.14 to 0.16), chest leads all one way, axis north-west.",
{t:[["State","Do"],[["No pulse","CPR, unsynchronised shock"],["Unstable","Synchronised 100 J"],["Stable","PROCAINAMIDE, AMIODARONE 150 mg in 10 min, or shock"],["TORSADES","MAGNESIUM 2 g, K to 4.5, pace fast, stop drug"],["Storm","Propranolol, amiodarone, sedation, ablation"]]]},
"Later: {ICD}. Healthy heart: {outflow tract VT} (LBBB, axis down: beta blocker, ablate), {fascicular} (RBBB, left axis: {verapamil})."]],
["Faint: is it the heart?",[
{t:[["Danger","Safe"],[["On exertion, lying down; no warning; family sudden death; murmur; abnormal ECG","Standing, pain, sight of blood; sweat, nausea first; quick recovery"]]]},
"Causes to rule out: aortic stenosis, HCM, long QT, Brugada, WPW, complete block, lung clot, dissection, bleeding. {Orthostatic}: fall of 20/10 in 3 minutes."]],
["Case: AF found at a camp",[
"Woman of 72, no complaints, pulse 104 irregular, BP 152/88, diabetes. Weight 52 kg, creatinine 1.0. Echo: EF 60, no mitral stenosis.",
{r:[["Score: age 1, hypertension 1, diabetes 1, sex 1","4 (VA: 3): ANTICOAGULATE"],["APIXABAN 5 mg x 2","Only one reduction point (weight): full dose. Half dose by mistake is common and harms"],["Rate","Bisoprolol 2.5, aim under 110, then 80"],["TSH, Hb, sleep, alcohol","Fix the cause"],["BP under 130/80","Fewer bleeds, less AF"],["Rhythm?","Offer: within a year of onset it cuts strokes; ablation or drug"],["'She may fall'","Would need nearly 300 falls a year for the harm to win: treat"]]},
{x:"Digoxin slows AF at rest but not on effort. Its level should be under 0.9 ng/mL."}]]],
q:[
["Pulse exactly 150, regular, narrow. Think first of","Atrial flutter with 2:1 block","Sinus tachycardia from fever","AF","VT","Vagal effort shows saw teeth."],
["AF with WPW, wide and very fast, stable","Procainamide","Verapamil","Adenosine","Digoxin","Blocking the node may cause VF."],
["AF of unknown length, stable; wish to cardiovert today","TOE first","Shock now","Aspirin, then shock","Heparin for 1 hour","Or 3 weeks of anticoagulant."],
["Anticoagulant in AF with a metal mitral valve","Warfarin","Dabigatran","Apixaban","Clopidogrel","DOACs fail here."],
["Capture and fusion beats prove","Ventricular tachycardia","SVT with aberrancy","AF","Flutter","The atria work on their own."],
["Best drug for SVT in an asthmatic after vagal effort fails","Verapamil","Adenosine","Propranolol","Lidocaine","Adenosine may close the airways."],
["First energy for cardioversion of AF under AHA 2025","200 J","50 J","100 J","360 J unsynchronised","Fewer failed shocks."],
["Flecainide must not be used after","Myocardial infarction","Thyroid disease","Asthma","Migraine","CAST trial."],
["Man of 75, stroke last year, AF. CHA2DS2-VASc is at least","4","2","3","1","Age 2 + stroke 2."],
["Fascicular VT in a young healthy man replies to","Verapamil","Lidocaine","Digoxin","Magnesium","RBBB with left axis."]
]};
FULL["arrest"]={n:[
["Slow hearts",[
{t:[["Block","ECG","Pace?"],[["FIRST","PR over 0.20, all pass","No"],["MOBITZ 1 (Wenckebach)","PR longer, longer, DROP","No (node; vagal)"],["MOBITZ 2","PR fixed, sudden DROP","YES (His-Purkinje)"],["2:1","Wide QRS: likely type 2","Mostly"],["COMPLETE","P and QRS apart; narrow 40 to 60, wide 20 to 40","YES"]]]},
"Causes: age (Lev, Lenegre), infarct, drugs (beta, digoxin, verapamil), high K, Lyme, sarcoid, {mother's lupus: anti-Ro}. {Sick sinus}: slow then fast; pace, then slow the fast.",
{r:[["Unstable and slow","ATROPINE 1 mg every 3 to 5 min, to 3 mg"],["No reply (wide QRS, transplant: do not wait)","PACE through skin; ADRENALINE 2 to 10 µg/min or dopamine 5 to 20 µg/kg/min"],["Then","Wire through a vein; look for K, drugs, infarct"]]}]],
["Basic life support",[
{r:[["Safe? Answers? Breathing, pulse under 10 s","Shout, call, get the AED"],["30 : 2","100 to 120 a minute; 5 to 6 cm deep; full recoil; change every 2 min; pause under 10 s"],["AED as soon as it comes","Shock, then CPR at once"],["Tube in","10 breaths a minute, no pause"]]},
"2025: {one chain of survival} for all; children of 12 can be taught CPR; {breaths are back} for adults (COVID advice over). {Choking}: adult and child: 5 {back blows}, then 5 thrusts; infant: 5 back, 5 chest (heel of the hand)."]],
["Advanced life support",[
{t:[["","SHOCKABLE: VF, pulseless VT","NOT: PEA, ASYSTOLE"],[["First","SHOCK 120 to 200 J biphasic (360 mono)","CPR"],["ADRENALINE 1 mg","After the 2nd shock (3rd in Europe), every 3 to 5 min","AT ONCE, every 3 to 5 min"],["AMIODARONE","300 mg, then 150 (or LIDOCAINE 1 to 1.5 mg/kg)","No"],["Atropine","No","No longer"]]]},
{t:[["5 H","5 T"],[["HYPOVOLAEMIA","TENSION pneumothorax"],["HYPOXIA","TAMPONADE"],["H+ (acid)","TOXIN"],["HIGH, LOW K","THROMBUS lung"],["HYPOTHERMIA","THROMBUS heart"]]]},
"{Capnograph}: proves the tube; under 10 mmHg at 20 min: poor hope; sudden rise = pulse is back. IV before bone. Bicarbonate only for high K, tricyclic. Calcium for high K, calcium blocker. Pregnant 20 weeks+: {push uterus left, deliver at 5 minutes}. Lung clot: thrombolyse and go on 60 to 90 min."]],
["After the pulse returns",[
{t:[["Aim","Value"],[["MAP","65 or more"],["SpO2","90 to 98%"],["PaCO2","35 to 45"],["TEMPERATURE","One value, 32 to 37.5 °C, held 36 h or more if not obeying; no cold drip in the field"],["Sugar","Under 180"],["ECG in 10 min","STEMI: angiogram now; else later"],["EEG","Fits in 20 to 30%"]]]},
"Judge the brain {no sooner than 72 h} after normal temperature, by many signs: pupils, corneal reflex, SSEP (N20), EEG, NSE, MRI."]],
["Brain death, and stopping",[
"India (THOTA 1994, 2011): {4 doctors}, two tests {6 hours} apart. Cause known; no cold, drug, salt fault. {Coma, no brain stem reflex (pupil, cornea, doll, caloric, gag, cough), apnoea test}: PaCO2 60 or up by 20 with no breath. Spinal jerks may stay.",
"Stop in the field: not seen, no bystander CPR, no shock given, no pulse back. Stop later: 20 min of asystole with no cause to fix. {Hypothermia}: not dead until warm (32 °C)."]],
["Case: PEA on the dialysis chair",[
"Man of 55, missed two dialysis sessions. He slumps; no pulse; screen shows broad waves at 30 a minute.",
{r:[["Not VF: no shock","CPR, ADRENALINE 1 mg at once"],["H and T: dialysis missed, broad","HIGH K"],["CALCIUM GLUCONATE 30 mL (or chloride 10 mL) IV fast","Again at 5 min if QRS stays wide"],["BICARBONATE 50 mmol, insulin 10 U + dextrose","Here bicarbonate is right"],["Also think","Tamponade (uraemic), bleed, air: put the probe on during the pulse check"],["Pulse at 9 min, QRS narrow","K 8.4: dialyse while in ICU"],["Go on longer than usual","The cause can be cured"]]},
{x:"Fine VF can look like asystole: check leads, gain and a second lead before you say flat line."}]]],
q:[
["PR fixed, then a P with no QRS, wide QRS. Best care","Pacemaker","Reassure","Atropine tablets","Watch for a year","Mobitz type 2."],
["Adrenaline in PEA is given","As soon as possible","After 2 shocks","After 10 minutes","After amiodarone","Every 3 to 5 minutes."],
["VF goes on after 3 shocks and adrenaline. Give","Amiodarone 300 mg","Atropine","Calcium","Magnesium for all","Or lidocaine."],
["Sudden jump of end-tidal CO2 from 12 to 42 during CPR","Pulse has returned","Tube is in the gullet","Too few breaths","Machine fault","Check the pulse."],
["Temperature control after arrest should last at least","36 hours","6 hours","12 hours","7 days","At a set point from 32 to 37.5 °C."],
["Arrest at 30 weeks of pregnancy. Baby is delivered by","5 minutes","30 minutes","After pulse returns","Never","Relieves the vena cava too."],
["Rate and depth of chest compression in adults","100 to 120, 5 to 6 cm","80, 4 cm","140 to 160, 7 to 8 cm","60, 5 cm","With full recoil."],
["Newborn with heart rate 48 from birth, structurally normal heart. Mother has","Anti-Ro antibody","Anti-dsDNA","ANCA","Anti-Jo-1","Permanent block."],
["In a heart transplant with slow pulse this drug does not work","Atropine","Adrenaline","Isoprenaline","Dopamine","There is no vagus."],
["Choking adult who cannot speak or cough. First","5 back blows","Finger sweep","CPR","Water","Then 5 abdominal thrusts (AHA 2025)."]
]};
FULL["pericard"]={n:[
["Acute pericarditis",[
"Two of four: {sharp pain, better sitting forward}; {rub}; {ST up everywhere, PR down}; {effusion}. Virus or unknown (rich world); {TB first in India}; uraemia, infarct, lupus, cancer, drug.",
"ECG: 1 ST up, PR down; 2 flat; 3 T down; 4 normal. Troponin up: myopericarditis.",
{r:[["IBUPROFEN 600 x 3 or ASPIRIN 750 to 1000 x 3 (after infarct)","1 to 2 weeks, then taper; PPI"],["COLCHICINE 0.5 mg x 2 (once if under 70 kg)","3 months; halves return; 6 months if it comes back"],["Prednisolone 0.2 to 0.5 mg/kg","Only if needed: brings relapse"],["Keeps coming","ANAKINRA, RILONACEPT"],["Rest","No sport at least 1 month (ESC 2025)"]]},
"Admit: fever over 38, slow start, big effusion, tamponade, no reply in a week, on anticoagulant."]],
["Tamponade",[
"{Beck}: low BP, high neck veins, quiet heart. {Pulsus paradoxus} over 10. {x descent kept, y lost}. Lungs clear. ECG: small, {alternans}. Echo: {RV falls in during diastole}, RA in systole, IVC full.",
"{Needle now, by echo}. Fluid while you wait; no diuretic, no nitrate, avoid the ventilator. {Dissection or trauma: surgery}, not needle. Commonest cause: cancer, TB, uraemia, after procedures."]],
["Constriction",[
{t:[["","TAMPONADE","CONSTRICTION","RESTRICTIVE muscle"],[["Paradox","YES","Seldom","No"],["Kussmaul (neck veins up on breathing in)","No","YES","May be"],["y descent","Absent","DEEP","Deep"],["Sound","Quiet","KNOCK","S3, S4"],["Other","Effusion","CALCIUM; septal BOUNCE; pressures move opposite with breath; e' normal; BNP low","Big atria; e' low; BNP high"]]]},
"India: {TB}. Belly swells before the legs: 'cirrhosis with high neck veins'. TB drugs 6 months; prednisolone cuts constriction (IMPI). {Strip the pericardium}."]],
["Hypertrophic cardiomyopathy",[
"1 in 500; {MYH7, MYBPC3}; dominant. Septum {15 mm or more}. First cause of sudden death in young athletes. Pain, faint, breathless; {jerky pulse}, S4, murmur louder on standing.",
"Obstruction by {mitral leaflet moving forward (SAM)}. ECG: LVH, deep narrow Q, giant T down (apical).",
{t:[["Need","Give"],[["Relief","BETA BLOCKER, verapamil, disopyramide; MAVACAMTEN, AFICAMTEN (watch EF)"],["Fails","MYECTOMY, alcohol ablation"],["ICD","Past VF/VT, faint, septum 30 mm, family sudden death, EF under 50, scar over 15%, aneurysm"],["AF","Anticoagulate whatever the score"],["Avoid","Nitrate, diuretic excess, digoxin, dehydration"],["Family","ECG, echo, gene"]]]}]],
["Other muscle disease",[
{t:[["Type","Clue"],[["DILATED","Titin, alcohol, virus; treat as HFrEF"],["ARRHYTHMOGENIC (RV)","Desmosome; EPSILON wave, T down V1 to V3; fat on MRI; no sport"],["TAKOTSUBO","Woman, grief; apex balloons, clean coronaries; heals in weeks"],["RESTRICTIVE","Amyloid, sarcoid, iron, endomyocardial fibrosis (Kerala)"],["MYOCARDITIS","Coxsackie, COVID, checkpoint drug; MRI (Lake Louise); GIANT CELL: VT, block: biopsy, steroid + ciclosporin"]]]}]],
["Case: belly full of water, normal liver",[
"Man of 34, two years of swelling belly, legs a little. Neck veins at the ear, rise further when he breathes in. Liver big, ascites protein 3.4, SAAG 1.6. Echo: EF 60.",
{r:[["High SAAG + HIGH PROTEIN","HEART, not cirrhosis (there protein is under 2.5)"],["Neck veins up","Always look before you call it liver"],["Kussmaul, deep y, extra sound in early diastole","CONSTRICTION"],["X-ray side view, CT","Calcium, 6 mm pericardium"],["BNP 80","Muscle is fine: against restriction"],["Catheter","Four chambers equal; dip and plateau (square root)"],["TB tests; then PERICARDIECTOMY","Better early: risk 6 to 10%"]]}]]],
q:[
["Raises relapse of pericarditis","Prednisolone","Colchicine","Ibuprofen","Aspirin","Use a low dose only if you must."],
["Tamponade: jugular wave shows","Lost y descent","Deep y descent","Cannon a","Giant v","The RV cannot fill in early diastole."],
["Neck veins that rise on breathing in","Constrictive pericarditis","Tension pneumothorax","Asthma","SVC block","Kussmaul sign; also RV infarct."],
["Tamponade from a type A dissection. Best","Emergency surgery","Large needle drainage","Chest drain","Diuretic","Draining fully may restart the bleed."],
["Ascites: SAAG 1.5, protein 3.2","Cardiac cause","Cirrhosis","Peritoneal TB","Cancer","The sinusoids are healthy, so protein leaks."],
["New drug that blocks myosin in obstructive HCM","Mavacamten","Tafamidis","Vericiguat","Omecamtiv","Check EF by echo."],
["Epsilon wave after QRS in V1","Arrhythmogenic RV cardiomyopathy","Wolff-Parkinson-White syndrome","Brugada","Hypothermia","Fat replaces muscle."],
["Woman of 66, chest pain after her husband's funeral, apex balloons, coronaries clear","Takotsubo","Anterior infarct","Myocarditis","HCM","Heals in 4 to 8 weeks."],
["ST up in all leads, first drug pair","Ibuprofen + colchicine","Prednisolone + azathioprine","Heparin + aspirin","Paracetamol + rest","Colchicine for 3 months."]
]};
