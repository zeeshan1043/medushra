/* Full notes, Pharmacology: lipids, blood, brain, autacoids, lung, gut, insulin. */
(function(){const add=(id,...s)=>FULL[id].n.push(...s);
add("pd",["Dependence in one table",[
{t:[["Word","Means"],[["Physical dependence","Withdrawal signs when stopped: opioid, alcohol, benzodiazepine"],["Psychological","Craving: cocaine, nicotine, cannabis"],["Cross-tolerance","Alcohol with benzodiazepine; hence chlordiazepoxide in withdrawal"],["Hit in the brain","Dopamine in the nucleus accumbens"]]]},
"{Two-state idea}: a receptor flips between resting and active shapes. An agonist holds the active one, an inverse agonist the resting one, and a neutral antagonist sits on both equally. So an inverse agonist can lower activity even with no hormone present."]]);
add("cholinergic",["Glaucoma drugs in the same family",[
{t:[["Drug","How it lowers pressure"],[["LATANOPROST (first line)","More uveoscleral outflow; long dark lashes, brown iris"],["TIMOLOL","Less aqueous; asthma, slow pulse"],["BRIMONIDINE","Less aqueous, more outflow; sleepy babies: avoid under 2"],["DORZOLAMIDE, acetazolamide","Less aqueous; sulfa, stones"],["PILOCARPINE","Opens the trabecular mesh; small pupil"],["NETARSUDIL","Rho kinase; red eye"]]]},
"Acute angle closure: {acetazolamide 500 mg, timolol, apraclonidine, pilocarpine} once pressure starts to fall, mannitol; then laser iridotomy in both eyes."]]);
add("adrenergic",["Infusion facts worth a mark",[
"{Adrenaline strengths}: 1 in 1000 = 1 mg/mL (muscle). 1 in 10,000 = 0.1 mg/mL (vein, arrest). With lidocaine 1 in 200,000 = 5 µg/mL; classic teaching: not in finger, toe, penis, nose, ear (evidence now supports finger use in healthy people).",
"Nebulised adrenaline: {croup}. Longest local anaesthesia with it: lidocaine 7 mg/kg against 3 to 4.5 mg/kg without.",
"Dopamine is destroyed by alkali: do not mix with bicarbonate; the same holds for adrenaline and noradrenaline."]]);
})();
FULL["lipid"]={n:[
["Statins",[
"Block {HMG-CoA reductase} (competitive); liver makes more LDL receptors. Also steady the plaque, calm inflammation.",
{t:[["Strength","Dose","LDL fall"],[["High","ATORVASTATIN 40 to 80, ROSUVASTATIN 20 to 40","50% or more"],["Middle","Atorva 10 to 20, rosuva 5 to 10, simva 20 to 40, prava 40, pitavastatin","30 to 49%"]]]},
"{Rule of 6}: each doubling lowers LDL only 6% more.",
"Short half-life (simva, prava, lova): take at night. Atorva, rosuva: any time.",
{t:[["Liver enzyme","Statin","With"],[["CYP3A4","SIMVA, LOVA, atorva","Clarithromycin, itraconazole, ritonavir, amlodipine (simva 20 mg): muscle breakdown"],["CYP2C9","Rosuva (little), fluva",""],["None","PRAVASTATIN, PITAVASTATIN","Best with many drugs"]]]}]],
["Who gets a statin",[
{r:[["Had heart attack, stroke, leg disease","High dose, for life"],["LDL 190 or more","High dose; look for familial disease"],["DIABETES, 40 to 75 years","Middle; high if more risk"],["10-year risk 7.5 to 20% or more","Discuss; calcium score 0 may allow waiting"]]},
{t:[["Risk","LDL goal (Europe)","Lipid Association of India"],[["Very high","Under 55","Under 50 (30 in extreme risk)"],["High","Under 70","Under 70"],["Moderate","Under 100","Under 100"]]]}]],
["Statin harm",[
"Muscle pain: 5 to 10% in practice, mostly {nocebo} in blind trials. {Rhabdomyolysis}: 1 to 3 in 100,000: CK over 10 times. {Anti-HMGCR myositis}: weakness goes on after stopping; steroid, IVIG.",
"ALT over 3 times in about 1%: stop and retry. New diabetes: 1 extra in about 250 over 4 years, mostly in those near it; benefit is larger.",
"Risk up: hypothyroid (test {TSH}), old, small, kidney disease, {gemfibrozil}, vitamin D lack.",
"Pregnancy: usually stop; FDA (2021) allows it in the very high risk."]],
["Other drugs",[
{t:[["Drug","How","LDL","Point"],[["EZETIMIBE 10 mg","NPC1L1","Down 20%","Next step; IMPROVE-IT"],["BEMPEDOIC acid","ATP citrate lyase; prodrug turned on only in LIVER","Down 20%","No muscle pain; gout, tendon"],["EVOLOCUMAB, ALIROCUMAB","PCSK9 antibody","Down 60%","Every 2 to 4 weeks"],["INCLISIRAN","siRNA","Down 50%","Twice a year"],["CHOLESTYRAMINE","Binds bile acid","Down 15 to 25%","TG up; safe in pregnancy; blocks other drugs: 1 h before or 4 h after"],["FENOFIBRATE","PPAR alpha","TG down 40%","Gallstones; creatinine up"],["ICOSAPENT","","TG","REDUCE-IT; AF"],["NIACIN","Less VLDL","HDL up","FLUSH (aspirin); gout, sugar; no benefit on a statin"],["LOMITAPIDE","MTP","","Homozygous; fatty liver"],["EVINACUMAB","ANGPTL3","","Homozygous; works without receptors"],["Olezarsen, volanesorsen","APOC3","TG","Familial chylomicronaemia"]]]}]],
["High triglycerides",[
{r:[["Under 500","Weight, alcohol, sugar, thyroid, diabetes; statin"],["500 to 999","Add fenofibrate or omega 3"],["1000 or more","Very low fat diet, no alcohol, fenofibrate at once"],["With pancreatitis","Nil by mouth; insulin infusion if diabetic; plasma exchange in few"]]},
"Drugs that raise it: oestrogen, retinoid, steroid, beta blocker, thiazide, protease inhibitor, olanzapine."]],
["Case: LDL still 96",[
"Man of 49, stent 3 months ago, atorvastatin 40 mg, LDL 96, ALT 48, aching thighs.",
{r:[["CK 210, TSH normal","Not a reason to stop"],["Goal under 55 (India: under 50)","Needs a further 45% off"],["Atorvastatin to 80","Gives about 6%: 90"],["Add ezetimibe","20 to 25%: about 70"],["Add bempedoic acid or PCSK9 inhibitor","Reaches goal"],["Better plan","Start with two drugs in one tablet after an infarct"]]},
{p:"Halving LDL with two drugs is easier than with one large dose: statin stops making, ezetimibe stops taking in. When only one is blocked, the liver makes up for it with the other."}]]],
q:[
["Doubling a statin dose lowers LDL by a further","6%","20%","50%","30%","Rule of 6."],
["Which statin is safest with clarithromycin?","Pravastatin","Simvastatin","Lovastatin","Atorvastatin","Not broken by CYP3A4."],
["Drug that lowers LDL without entering muscle action, as its enzyme is only in liver","Bempedoic acid","Rosuvastatin","Fenofibrate","Niacin","ACSVL1 is absent in muscle."],
["Statin with the highest risk when joined with gemfibrozil has the harm of","Rhabdomyolysis","Gallstones","Gout","Flushing","Gemfibrozil blocks statin glucuronidation; fenofibrate is safer."],
["Triglyceride 1800 mg/dL. First aim is to prevent","Pancreatitis","Stroke","Gout","Hepatitis","Fenofibrate and very low fat diet."],
["Weakness goes on 3 months after a statin was stopped, CK 6000. Test for","Anti-HMGCR antibody","TSH only","Anti-Jo-1 only","Dystrophin","Immune-mediated necrotising myopathy."],
["Inclisiran works by","Silencing PCSK9 mRNA","Antibody to PCSK9","Blocking NPC1L1","Blocking MTP","Two injections a year after loading."],
["Lipid drug allowed in pregnancy, as it is not absorbed","Cholestyramine","Atorvastatin","Ezetimibe","Fenofibrate","Colesevelam as well."],
["Before blaming the statin for muscle pain check","TSH","Amylase","Uric acid","Ferritin","Hypothyroidism causes both high LDL and myopathy."]
]};
FULL["anticoag"]={n:[
["Heparins",[
{t:[["","UNFRACTIONATED","LMWH (ENOXAPARIN, dalteparin)","FONDAPARINUX"],[["Blocks","Xa = IIa (thrombin), through ANTITHROMBIN","Xa over IIa (3 : 1)","Xa only"],["Route","IV, SC","SC","SC"],["Half-life","1 to 1.5 h","4 to 6 h","17 to 21 h"],["Watch","aPTT 1.5 to 2.5 times, anti-Xa","Usually none; anti-Xa in kidney failure, pregnancy, obesity","None"],["HIT","1 to 5%","Under 1%","Almost never"],["KIDNEY failure","SAFE","Cut the dose (GFR under 30)","No"],["Antidote","PROTAMINE: all","60%","None"]]]},
"Doses: UFH 80 U/kg then 18 U/kg/h; enoxaparin {1 mg/kg twice a day} (once a day if GFR under 30); prevention 40 mg a day.",
"Also: {high potassium} (aldosterone), {osteoporosis}, hair loss. Neither crosses the {placenta}.",
"Heparin resistance: antithrombin lack: give antithrombin or plasma."]],
["Warfarin",[
{r:[["Blocks VKORC1","Vitamin K not renewed"],["Factors II, VII, IX, X fall","VII first (6 h), II last (60 h)"],["Protein C falls first","PRO-clotting for days: SKIN NECROSIS, day 3 to 7"],["So overlap with heparin","5 days AND INR 2 or more for 24 h"]]},
{t:[["Goal INR","For"],[["2 to 3","AF, vein clot, aortic mechanical valve without risk"],["2.5 to 3.5","MITRAL mechanical valve"]]]},
{t:[["INR UP","INR DOWN"],[["Azole, metronidazole, co-trimoxazole, macrolide, AMIODARONE","RIFAMPICIN, carbamazepine, phenytoin"],["Paracetamol over 2 g a day, SSRI","Leafy greens, St John wort"],["Fever, heart or liver failure, hyperthyroid","Hypothyroid, cholestyramine"]]]},
"Pregnancy: bone and nose defects (6 to 12 weeks). Safe in {breastfeeding}."]],
["DOACs",[
{t:[["","DABIGATRAN","RIVAROXABAN","APIXABAN","EDOXABAN"],[["Blocks","THROMBIN","Xa","Xa","Xa"],["Kidney","80%","33%","27% (LEAST)","50%"],["AF dose","150 twice","20 once with FOOD","5 twice","60 once"],["Note","DYSPEPSIA; dialysable","","Least bleeding","After 5 days heparin"],["Antidote","IDARUCIZUMAB","Andexanet, PCC","Andexanet, PCC","PCC"]]]},
"Apixaban {2.5 mg twice} if two of: age 80, weight 60 kg or less, creatinine 1.5 or more.",
"{Not DOAC}: mechanical valve, moderate to severe {rheumatic mitral stenosis} (INVICTUS), triple-positive antiphospholipid, pregnancy. Rifampicin, phenytoin lower them.",
"Less brain bleeding (about half) than warfarin."]],
["Others",[
{t:[["Drug","Use"],[["ARGATROBAN (liver)","HIT; raises INR"],["BIVALIRUDIN","PCI, HIT"],["Abelacimab, asundexian, osocimab","Factor XI: clots down, less bleeding; in trials"]]]}]],
["Vein clot: how long",[
{t:[["Clot","Time"],[["After surgery, plaster, long flight","3 months"],["No cause","3 months, then think of life-long (half dose apixaban or rivaroxaban after 6)"],["CANCER","6 months or more: apixaban, rivaroxaban, edoxaban; LMWH if gut or urinary cancer"],["Second clot","For life"],["Pregnancy","LMWH to 6 weeks after birth, 3 months at least"]]]},
"Before surgery: warfarin stop 5 days; bridge only for mechanical mitral valve or recent clot. DOAC stop {1 day (low risk), 2 days (high risk)}, longer for dabigatran with weak kidneys."]],
["Case: INR 9.2",[
"Woman of 71 on warfarin 4 mg for AF took fluconazole for thrush. INR 9.2, no bleeding.",
{r:[["Between 4.5 and 10, no bleeding","Hold 1 or 2 doses; vitamin K 1 to 2.5 mg by mouth only if bleeding risk is high"],["Recheck in 24 to 48 h",""],["If she had black stool","Vitamin K 5 to 10 mg IV slowly + four-factor PCC 25 to 50 U/kg"],["Next time","Clotrimazole pessary has less effect but still check INR"],["Better","Change to apixaban if no valve reason"]]},
{x:"Heparin protects now, warfarin in 5 days. In the test tube heparin also stops clotting; warfarin does not."}]]],
q:[
["Warfarin and heparin are overlapped for at least 5 days because","Factor II falls slowly","Factor VII falls slowly","Heparin is weak","Vitamin K stores are nil","INR rises early from factor VII, but protection needs low prothrombin."],
["Best anticoagulant in a woman with a metal mitral valve, not pregnant","Warfarin","Dabigatran","Apixaban","Aspirin alone","RE-ALIGN was stopped for clots and bleeding."],
["Safest DOAC with weak kidneys is","Apixaban","Dabigatran","Edoxaban","Rivaroxaban","Least renal clearance."],
["Pain and black skin on the breast on day 4 of warfarin. The lacking protein is","Protein C","Factor VIII","Fibrinogen","Antithrombin","Stop, give heparin and vitamin K, protein C concentrate."],
["Which test follows enoxaparin when needed?","Anti-factor Xa","aPTT","INR","Bleeding time","Peak at 4 hours."],
["Rheumatic mitral stenosis with AF. Choose","Warfarin","Rivaroxaban","Dabigatran","Aspirin and clopidogrel","INVICTUS: fewer deaths with warfarin."],
["Bleeding on dabigatran before urgent surgery. Give","Idarucizumab","Vitamin K","Protamine","Andexanet","5 g IV."],
["Long heparin use weakens","Bone","Muscle","Lens","Tendon","LMWH does this less."],
["Rivaroxaban 20 mg should be taken","With food","On an empty stomach","At bedtime with water only","Twice a day","Absorption rises by about 40%."]
]};
FULL["antiplt"]={n:[
["Antiplatelets",[
{t:[["Drug","Blocks","Lasts","Point"],[["ASPIRIN 75 to 100 mg","COX-1, for GOOD: no TXA2","7 to 10 days","Bleeding, ulcer; loading 300"],["CLOPIDOGREL 75","P2Y12, for good; PRODRUG CYP2C19","5 days off before surgery","30% weak responders; omeprazole lowers it"],["PRASUGREL 10","Same, prodrug, stronger","7 days","NOT after STROKE/TIA; 5 mg if over 75 or under 60 kg"],["TICAGRELOR 90 twice","P2Y12, REVERSIBLE, active itself","3 to 5 days","BREATHLESS, slow pulse; aspirin 100 mg or less"],["CANGRELOR","P2Y12, IV","1 hour","PCI"],["ABCIXIMAB, EPTIFIBATIDE, TIROFIBAN","GpIIb/IIIa","Hours","Low platelets; big clot in PCI"],["DIPYRIDAMOLE","PDE, adenosine uptake","","Stroke with aspirin; heart stress test"],["CILOSTAZOL","PDE3","","CLAUDICATION; not in HEART FAILURE"],["VORAPAXAR","PAR-1","","Not after stroke"]]]}]],
["How long two drugs?",[
{t:[["Setting","Aspirin + P2Y12 for"],[["ACUTE coronary + stent","12 months; 1 to 3 months then TICAGRELOR ALONE is a proven option; bleeding risk: 1 to 6"],["Planned stent","6 months (1 to 3 if bleeding risk)"],["TIA, SMALL stroke","Within 24 h (up to 72): clopidogrel + aspirin 21 DAYS"],["AF + stent","DOAC + clopidogrel; aspirin for a week only; after 12 months DOAC alone"]]]},
"Aspirin to {prevent a first event}: no longer routine: benefit = bleeding. Consider at 40 to 59 with high risk; not after 60 to 70. In pregnancy {75 to 150 mg from 12 weeks} prevents pre-eclampsia."]],
["Clot-dissolving drugs",[
"Turn {plasminogen to plasmin}.",
{t:[["Drug","Clot-specific","Note"],[["STREPTOKINASE 1.5 MU over 1 h","No","Antibody, allergy, low pressure; once only; cheap"],["ALTEPLASE","Yes","Stroke 0.9 mg/kg (max 90), 10% bolus, rest 1 h"],["RETEPLASE","Yes","Two boluses"],["TENECTEPLASE","Most","ONE BOLUS; stroke 0.25 mg/kg (max 25); infarct 0.5 mg/kg, half dose over 75"],["UROKINASE","No","Catheter, pleura"]]]}]],
["When",[
{t:[["Use","Window"],[["STEMI, no PCI in 120 min","12 h; best in 3"],["ISCHAEMIC STROKE","4.5 h from last seen well; longer with mismatch on MRI or CT perfusion"],["PE with SHOCK","Now"],["Blocked catheter, valve clot, frostbite",""]]]},
{t:[["NEVER","Think twice"],[["Any past BRAIN BLEED, brain tumour or vessel fault","Pressure over 180/110"],["Ischaemic stroke in 3 months (for STEMI)","On anticoagulant"],["DISSECTION","Surgery in 3 weeks, long CPR"],["Bleeding now","Pregnancy, ulcer"],["Head injury in 3 months","Streptokinase before"]]]},
"For stroke also: glucose over 50, pressure {under 185/110}, platelets over 100,000, INR 1.7 or less. {Large vessel}: thrombectomy to 24 h."]],
["To stop bleeding",[
{t:[["Drug","Use"],[["TRANEXAMIC ACID 1 g","Trauma, birth bleeding (3 h), periods, teeth, nose; fits at high dose"],["Aprotinin","Heart surgery"],["Desmopressin","Uraemia, von Willebrand 1, mild haemophilia A"],["VITAMIN K, PCC","Warfarin"],["Platelets","After aspirin only for brain surgery; may harm in brain bleed (PATCH)"]]]}]],
["Case: stroke at 7 am",[
"Man of 66 wakes with right weakness and no speech at 7 am. Last well at 11 pm. NIHSS 15. Pressure 196/104, glucose 142.",
{r:[["CT, CT angiogram","No bleed; left middle cerebral artery blocked"],["Time over 4.5 h from last well","MRI: DWI bright, FLAIR dark: likely under 4.5 h: tenecteplase or alteplase possible"],["Pressure","Labetalol 10 mg to below 185/110"],["Thrombectomy","Yes: up to 24 h with good core"],["Next 24 h","Pressure under 180/105, no aspirin until repeat CT"]]},
{x:"Aspirin poisons the platelet for life since it has no nucleus to make new COX. Endothelium makes new COX within hours, so prostacyclin returns: that is why a LOW dose works best."}]]],
q:[
["Low-dose aspirin works for 7 to 10 days because platelets","Cannot make new COX","Bind it to albumin","Store it","Turn it to clopidogrel","They have no nucleus."],
["Which must not be given to a man with a past stroke?","Prasugrel","Clopidogrel","Aspirin","Atorvastatin","TRITON: more brain bleeds."],
["Breathlessness with clear lungs a day after a stent. Cause","Ticagrelor","Aspirin","Clopidogrel","Atorvastatin","Adenosine effect; often passes."],
["Given as a single bolus for STEMI","Tenecteplase","Alteplase","Streptokinase","Urokinase","Weight-based."],
["Absolute bar to thrombolysis","Past brain haemorrhage","Age 78","Menstruation","Diabetic eye disease","At any time in the past."],
["Leg pain on walking 100 m. Drug that helps, if the heart is sound","Cilostazol","Dipyridamole","Prasugrel","Warfarin","Forbidden in heart failure."],
["Small stroke, NIHSS 2, seen at 8 hours. Give","Aspirin + clopidogrel for 21 days","Alteplase at the full dose","Heparin","Warfarin","CHANCE and POINT."],
["Proton pump inhibitor that weakens clopidogrel most","Omeprazole","Pantoprazole","Rabeprazole","Famotidine","CYP2C19; use pantoprazole."],
["Tranexamic acid in trauma must be given within","3 hours","24 hours","12 hours","6 hours","CRASH-2: later may harm."]
]};
FULL["benzo"]={n:[
["GABA-A receptor",[
{t:[["Drug","Site","Chloride channel"],[["BENZODIAZEPINE","Between alpha and gamma","Opens more OFTEN; needs GABA"],["BARBITURATE","Beta","Opens LONGER; high dose without GABA: stops breath"],["Z DRUGS","Alpha 1","Sleep only"],["FLUMAZENIL","Benzodiazepine site","Blocks"],["Propofol, etomidate, alcohol, brexanolone, zuranolone","Others","More"]]]},
"FREnzodiazepine: {frequency}. BarbiDURate: {duration}.",
{t:[["Alpha","Does"],[["1","Sleep, memory loss, fits"],["2, 3","Calm, muscle"],["5","Memory"]]]}]],
["Benzodiazepines",[
{t:[["Length","Drugs"],[["Short (under 6 h)","MIDAZOLAM, TRIAZOLAM"],["Middle","LORAZEPAM, OXAZEPAM, TEMAZEPAM, alprazolam"],["Long (over 24 h)","DIAZEPAM, chlordiazepoxide, clonazepam, flurazepam, clobazam"]]]},
"{LOT} (lorazepam, oxazepam, temazepam): only glucuronidation: safe in {liver disease and old age}.",
{t:[["Use","Choice"],[["STATUS EPILEPTICUS","LORAZEPAM 0.1 mg/kg IV; MIDAZOLAM 10 mg IM or in the cheek"],["ALCOHOL WITHDRAWAL","Chlordiazepoxide, diazepam; lorazepam if liver bad"],["Panic, sudden","Alprazolam, clonazepam: short time only"],["Procedure","MIDAZOLAM"],["Spasm, tetanus","DIAZEPAM"],["REM behaviour, restless legs","Clonazepam"],["Catatonia","LORAZEPAM"]]]}]],
["Harm",[
"Drowsy, falls, hip fracture, memory loss, car crash, dependence within {4 weeks}, floppy baby. With {opioid or alcohol}: death.",
"Withdrawal: anxiety, no sleep, {fits}, delirium. Change to diazepam, cut by 10 to 25% every 2 weeks.",
"Overdose: support breathing. {Flumazenil 0.2 mg steps}: only for pure overdose in a person who does not take it daily, and no tricyclic: else {fits}. Lasts 1 hour: sleep returns."]],
["Barbiturates",[
{t:[["Drug","Use"],[["THIOPENTAL","Induction"],["PHENOBARBITAL","Newborn fits; status; Crigler-Najjar II"],["Primidone","Tremor"]]]},
"{Never in acute porphyria}. Strong enzyme inducers. Poisoning: support, urine {alkaline} (phenobarbital), dialysis."]],
["Sleep",[
{r:[["First","CBT for insomnia, no screens, fixed waking time: best long-term"],["Look for","Pain, low mood, apnoea, restless legs, tea, steroid"],["If a drug is needed, under 4 weeks","Zolpidem 5 mg, zopiclone, eszopiclone"],["Or","SUVOREXANT, lemborexant, daridorexant (orexin blockers)"],["Falling asleep, jet lag","MELATONIN, ramelteon (MT1, MT2)"],["Staying asleep, old","DOXEPIN 3 to 6 mg"]]},
"Z drugs: sleepwalking, sleep driving (boxed warning); women need less. Flumazenil reverses them."]],
["Without sleepiness, and a case",[
"{Buspirone}: 5-HT1A partial agonist; generalised anxiety; 2 to 4 weeks to work; no dependence, no help in withdrawal. First line for anxiety: {SSRI, SNRI}. Pregabalin helps. {Baclofen} GABA-B: spasticity; sudden stop is dangerous.",
"{Case}: man of 44, last drink 2 days ago, shaking, 168/100, sees insects, fever, CIWA 22.",
{r:[["This is","DELIRIUM TREMENS (48 to 96 h)"],["Lorazepam 2 to 4 mg IV every 10 to 15 min","Until calm but rousable"],["THIAMINE 200 to 500 mg IV BEFORE glucose",""],["Magnesium, potassium, phosphate, fluid",""],["Not settling","Phenobarbital, dexmedetomidine added, propofol with a tube"],["Avoid","Haloperidol alone: fits"]]},
{x:"6 to 24 h: tremor. 12 to 24 h: hallucination with clear mind. 24 to 48 h: fits. 48 to 96 h: delirium tremens."}]]],
q:[
["Benzodiazepines act on the chloride channel by","Raising how often it opens","Keeping it open longer","Opening it without GABA","Blocking it","Barbiturates raise duration."],
["Best for alcohol withdrawal in a man with cirrhosis","Lorazepam","Diazepam","Chlordiazepoxide","Phenobarbital","No oxidation in the liver."],
["Flumazenil may cause fits in a patient who took","Benzodiazepine with amitriptyline","Zolpidem alone","Midazolam for endoscopy","A single alprazolam","It lifts the protection from the tricyclic."],
["First drug for status epilepticus with a vein","Lorazepam","Phenytoin","Phenobarbital","Valproate","Then levetiracetam, valproate or fosphenytoin."],
["Sleep drug that blocks orexin receptors","Suvorexant","Ramelteon","Zolpidem","Doxepin","It lowers wake drive."],
["Anxiety drug with no sedation or dependence, slow to act","Buspirone","Alprazolam","Hydroxyzine","Clonazepam","5-HT1A."],
["No IV line, child fitting for 6 minutes. Give","Midazolam in the cheek or nose","Phenytoin into the thigh","Diazepam IM","Lorazepam oral","IM diazepam is slow and erratic."],
["Barbiturates are forbidden in","Acute intermittent porphyria","Epilepsy","Asthma","Gilbert syndrome without jaundice","They induce ALA synthase."]
]};
FULL["antiep"]={n:[
["How they work",[
{t:[["Target","Drugs"],[["SODIUM channel","PHENYTOIN, CARBAMAZEPINE, LAMOTRIGINE, valproate, topiramate, LACOSAMIDE (slow inactivation), zonisamide, cenobamate"],["T-CALCIUM","ETHOSUXIMIDE, valproate"],["Alpha 2 delta calcium","GABAPENTIN, PREGABALIN"],["GABA up","BENZODIAZEPINE, PHENOBARBITAL, VIGABATRIN (GABA transaminase), TIAGABINE (reuptake), valproate"],["SV2A","LEVETIRACETAM, brivaracetam"],["AMPA","PERAMPANEL"],["K channel opener","Retigabine"],["Others","CANNABIDIOL, fenfluramine: Dravet, Lennox-Gastaut"]]]}]],
["Match the fit",[
{t:[["Seizure","First","Avoid"],[["FOCAL","LEVETIRACETAM, LAMOTRIGINE, carbamazepine, oxcarbazepine",""],["GENERALISED tonic-clonic","VALPROATE (men); LEVETIRACETAM, LAMOTRIGINE (women who may be pregnant)",""],["ABSENCE","ETHOSUXIMIDE; valproate","CARBAMAZEPINE, phenytoin, gabapentin, vigabatrin"],["MYOCLONIC","VALPROATE, levetiracetam","CARBAMAZEPINE, phenytoin; lamotrigine may worsen"],["INFANTILE SPASM","ACTH or prednisolone; VIGABATRIN if tuberous sclerosis",""],["NEWBORN","PHENOBARBITAL",""],["FEBRILE","Over 5 min: midazolam",""],["TRIGEMINAL NEURALGIA","CARBAMAZEPINE",""],["ECLAMPSIA","MAGNESIUM",""]]]},
"Start after {two} fits, or one with abnormal EEG or MRI. Stop after 2 to 5 years free, slowly."]],
["Harm by drug",[
{t:[["Drug","Remember"],[["PHENYTOIN","GUM growth, hair, coarse face, NYSTAGMUS then ataxia (over 20), folate, bone, SJS, purple glove; zero order; level 10 to 20"],["CARBAMAZEPINE","LOW SODIUM, low counts, SJS (HLA-B*15:02), double vision; self-induction"],["VALPROATE","VALPROATE: Vomiting, Alopecia, Liver (under 2 years, POLG), Pancreas, Rise in weight, Oedema, Ammonia, Tremor, Enzyme inhibitor; NEURAL TUBE; PCOS"],["LAMOTRIGINE","RASH, SJS: raise slowly; half dose with VALPROATE; pill lowers its level"],["LEVETIRACETAM","ANGER, low mood; kidney dose; no interactions"],["TOPIRAMATE","Stones, thin, word-finding, acidosis, angle closure"],["VIGABATRIN","Tunnel vision for life"],["ETHOSUXIMIDE","Gut, hiccup"],["GABAPENTIN","Drowsy, swelling; misuse with opioids"],["PERAMPANEL","Aggression"],["PHENOBARBITAL","Sedation; child hyperactive"]]]},
"Inducers: {phenytoin, carbamazepine, phenobarbital, primidone} (topiramate over 200 mg): the pill fails."]],
["Status epilepticus",[
{r:[["0 to 5 min","Airway, glucose, thiamine"],["5 to 20 min","LORAZEPAM 4 mg IV, repeat once; or MIDAZOLAM 10 mg IM"],["20 to 40 min","LEVETIRACETAM 60 mg/kg, or VALPROATE 40, or FOSPHENYTOIN 20 mg PE/kg: equal (ESETT)"],["40 to 60 min","Tube; MIDAZOLAM, PROPOFOL or thiopental infusion with EEG"]]},
"Phenytoin: in {saline only}, 50 mg a minute at most, with ECG."]],
["Women and epilepsy",[
"{Valproate}: 10% major defects, 30 to 40% slow development: not for girls and women who may conceive, unless nothing else works. Topiramate: cleft, and now also avoided. Safest: {lamotrigine, levetiracetam}.",
"Folic acid 4 to 5 mg (many give) before and in early pregnancy. Lamotrigine level falls by half or more: check monthly and lower after birth. Breastfeed: yes. Inducer: pill fails: IUD or depot injection."]],
["Case: the girl who drops her cup",[
"Girl of 16: drops things in the morning, then one big fit after a late night. EEG: 4 to 6 Hz polyspike and wave.",
{r:[["Diagnosis","JUVENILE MYOCLONIC EPILEPSY"],["Best drug by effect","Valproate"],["But she is a girl of 16","LEVETIRACETAM first"],["Given carbamazepine by mistake","Jerks and absences got worse"],["Advice","Sleep, no alcohol, no driving until free (rules differ), for life usually"]]},
{p:"Carbamazepine and phenytoin quiet fast repeated firing in one cortical spot. In generalised epilepsy the trouble is a thalamus-cortex loop on T-type calcium channels, and slowing sodium channels lets that loop run more freely."}]]],
q:[
["Absence seizures alone in a child of 7. Drug of choice","Ethosuximide","Carbamazepine","Phenytoin","Gabapentin","Blocks T-type calcium channels."],
["Which works on SV2A?","Levetiracetam","Lamotrigine","Lacosamide","Perampanel","Watch mood."],
["Old man on a drug for trigeminal neuralgia, sodium 118. The drug is","Carbamazepine","Gabapentin","Baclofen","Lamotrigine","SIADH; oxcarbazepine more so."],
["Lamotrigine must be started at half dose with","Valproate","Phenytoin","Levetiracetam","Carbamazepine","Valproate blocks its glucuronidation."],
["Infantile spasms in a baby with tuberous sclerosis. First choice","Vigabatrin","ACTH","Phenobarbital","Clonazepam","Check visual fields later."],
["Status not stopped by lorazepam. Next, any of","Levetiracetam, valproate, fosphenytoin","Ethosuximide","Carbamazepine, ethosuximide, topiramate","Topiramate","ESETT found them equal."],
["Drug that worsens myoclonic epilepsy","Carbamazepine","Valproate","Levetiracetam","Clonazepam","Also phenytoin, gabapentin."],
["Kidney stone and weight loss on a migraine preventer","Topiramate","Propranolol","Valproate","Amitriptyline","It blocks carbonic anhydrase."],
["Purple swollen hand after an IV drug for fits","Phenytoin","Valproate","Levetiracetam","Lacosamide","Fosphenytoin avoids this."]
]};
FULL["parkinson"]={n:[
["Levodopa",[
{r:[["Levodopa","Crosses the gut and brain barrier; dopamine cannot"],["Dopa decarboxylase","Turns it to dopamine; needs B6"],["CARBIDOPA, BENSERAZIDE","Block it OUTSIDE the brain: less vomiting, 75% less dose"],["ENTACAPONE, opicapone","Block COMT outside: longer; orange urine"],["TOLCAPONE","Also in brain; LIVER failure"],["SELEGILINE, RASAGILINE, SAFINAMIDE","Block MAO-B in the brain"]]},
"Most effective drug at {any age}. Protein food lowers uptake: take 30 to 60 minutes before meals."]],
["All the drugs",[
{t:[["Group","Drugs","Harm"],[["Levodopa + carbidopa","","Vomiting, low pressure, dyskinesia, visions"],["DOPAMINE AGONIST","PRAMIPEXOLE, ROPINIROLE, rotigotine patch, APOMORPHINE (rescue injection)","Sleep attacks, GAMBLING, shopping, sex, ankle swelling, visions"],["Ergot agonist","Bromocriptine, cabergoline","Valve and lung fibrosis: not used"],["MAO-B","Rasagiline 1 mg","Few; pethidine, SSRI care"],["COMT","Entacapone","Diarrhoea"],["AMANTADINE","NMDA block","Treats DYSKINESIA; livedo, confusion"],["ANTICHOLINERGIC","Trihexyphenidyl","TREMOR in the young; memory"],["ISTRADEFYLLINE","Adenosine A2A","Off time"]]]}]],
["Start with",[
{t:[["Patient","Choice"],[["Life affected, any age","LEVODOPA"],["Mild","MAO-B inhibitor or nothing yet"],["Young, mild to moderate","Agonist or levodopa; agonist delays dyskinesia but works less"],["OVER 70, or poor memory","LEVODOPA; no agonist, no anticholinergic"],["Drug-induced","Stop it; trihexyphenidyl"]]]},
"No drug slows the disease."]],
["After five years",[
{t:[["Problem","Answer"],[["WEARING OFF before the next dose","Smaller, more often; add entacapone, rasagiline, istradefylline"],["PEAK-DOSE dyskinesia","Lower each dose; AMANTADINE"],["ON-OFF","Apomorphine, inhaled levodopa, foslevodopa infusion, duodenal gel"],["FREEZING","Cues, physiotherapy"],["Best with levodopa but bad swings, no dementia","DEEP BRAIN STIMULATION, subthalamic nucleus"]]]},
{t:[["Non-motor","Drug"],[["PSYCHOSIS","Cut agonist first; QUETIAPINE, CLOZAPINE, PIMAVANSERIN; never haloperidol"],["Dementia","RIVASTIGMINE"],["Vomiting","DOMPERIDONE; never metoclopramide"],["Low pressure on standing","Midodrine, fludrocortisone, droxidopa"],["Drooling","Botulinum"],["REM sleep","Clonazepam, melatonin"],["Low mood","SSRI, pramipexole"]]]},
"{Never stop suddenly}: rigid, hot, confused (like neuroleptic malignant syndrome). Before surgery keep giving by tube."]],
["Other movement drugs",[
{t:[["Disorder","Drug"],[["ESSENTIAL TREMOR","PROPRANOLOL, primidone"],["HUNTINGTON chorea, TARDIVE dyskinesia","TETRABENAZINE, VALBENAZINE, deutetrabenazine (VMAT2): low mood"],["TOURETTE","Clonidine, guanfacine, aripiprazole"],["RESTLESS LEGS","Iron if ferritin under 75; PREGABALIN, gabapentin; agonist makes it worse with time"],["DYSTONIA, focal","BOTULINUM"],["Dopa-responsive dystonia (child, worse by evening)","Tiny levodopa: life-changing"],["WILSON","Trientine, zinc"],["ALS","RILUZOLE, tofersen"],["ACUTE DYSTONIA","PROMETHAZINE, benztropine"]]]}]],
["Case: new gambler",[
"Man of 56, ropinirole for 2 years. Wife says he has lost six lakh rupees online and sleeps at the wheel.",
{r:[["This is","Impulse control disorder: D3 receptors"],["Ask every patient, and the family, each visit","They seldom tell"],["Act","Cut ropinirole slowly (withdrawal: panic, sweat), change to levodopa"],["No driving","Until sleep attacks are gone"]]},
{x:"MPTP (a bad street opioid) turns to MPP+ by MAO-B and kills the nigra. Pyridostigmine, carbon monoxide and manganese are other clues; carbon monoxide hits the pallidum."},
{p:"Early on, spared cells store dopamine and let it out evenly. Years later there are few cells left, so each tablet gives a spike and a crash."}]]],
q:[
["Carbidopa is given with levodopa to","Block its change to dopamine outside the brain","Enter the brain and act on D2","Block MAO-B","Slow its excretion","Less vomiting and more reaches the brain."],
["Drug that reduces levodopa dyskinesia","Amantadine","Entacapone","Rasagiline","Trihexyphenidyl","NMDA block."],
["Vomiting in Parkinson disease. Safe drug","Domperidone","Metoclopramide","Prochlorperazine","Promethazine for long","It does not enter the brain."],
["Hallucinations persist after dose cuts. Give","Quetiapine","Haloperidol","Risperidone","Olanzapine","Or clozapine, pimavanserin."],
["Man of 76 with slowness and mild memory loss. Start","Levodopa-carbidopa","Ropinirole","Trihexyphenidyl","Selegiline alone for severe disease","Agonists cause confusion."],
["Pathological gambling is linked with","Pramipexole","Entacapone","Amantadine","Rivastigmine","D3 agonism."],
["Liver failure limits the use of","Tolcapone","Entacapone","Opicapone","Rasagiline","Check ALT often."],
["Tardive dyskinesia is treated with","Valbenazine","Benztropine","Levodopa","Haloperidol for life","VMAT2 inhibitor; anticholinergics worsen it."]
]};
FULL["antidep"]={n:[
["The classes",[
{t:[["Class","Drugs","Harm"],[["SSRI","SERTRALINE, ESCITALOPRAM, FLUOXETINE, paroxetine, citalopram, fluvoxamine","Nausea, SEXUAL, low sodium, bleeding; citalopram QT"],["SNRI","VENLAFAXINE, DULOXETINE, desvenlafaxine","+ Blood pressure"],["TRICYCLIC","AMITRIPTYLINE, NORTRIPTYLINE, IMIPRAMINE, clomipramine","Dry, faint, QRS, weight; DEADLY in overdose"],["ATYPICAL","MIRTAZAPINE (alpha 2)","Sleep, WEIGHT; little sexual harm"],["","BUPROPION (NA, DA)","FITS; no sexual harm, no weight; not in bulimia; stops smoking"],["","TRAZODONE","PRIAPISM, sleep"],["","VORTIOXETINE","Nausea; thinking"],["","AGOMELATINE (MT1, 2)","Liver"],["MAO INHIBITOR","PHENELZINE, TRANYLCYPROMINE; moclobemide (reversible)","CHEESE"],["FAST","ESKETAMINE nose, dextromethorphan-bupropion","Dissociation, pressure"],["After birth","ZURANOLONE, brexanolone","Sleepy"]]]},
"Take {2 to 4 weeks}; full trial 6 to 8. All equal in effect, so choose by side effect."]],
["Choose for the patient",[
{t:[["Patient","Drug"],[["Usual, heart disease, breastfeeding","SERTRALINE"],["Under 18","FLUOXETINE + therapy"],["PAIN, diabetic neuropathy","DULOXETINE, amitriptyline"],["No sleep, no appetite, thin, old","MIRTAZAPINE"],["Sexual harm, smoker, overweight","BUPROPION"],["OCD","SSRI high dose, 10 to 12 weeks; CLOMIPRAMINE"],["BEDWETTING","Alarm, desmopressin; imipramine last"],["PREMATURE ejaculation","DAPOXETINE, paroxetine"],["Tamoxifen user","Avoid PAROXETINE, fluoxetine (2D6); use venlafaxine"],["Not better after two drugs","Add aripiprazole, LITHIUM; esketamine; ECT"]]]},
"Carry on {6 to 9 months} after recovery; 2 years or more after two or three episodes. Under 25: suicidal thoughts may rise in the first weeks: see within 1 to 2 weeks."]],
["Dangerous states",[
{t:[["","SEROTONIN syndrome","NEUROLEPTIC MALIGNANT","MALIGNANT HYPERTHERMIA"],[["Cause","SSRI + MAO inhibitor, LINEZOLID, TRAMADOL, triptan","Dopamine blocker","Suxamethonium, volatile gas"],["Starts","Under 24 h","1 to 2 weeks","Minutes"],["Muscle","CLONUS, brisk","LEAD PIPE, slow","Rigid"],["Pupils","Wide","Normal","Normal"],["Gut","Diarrhoea","Slow",""],["Treat","Stop, benzodiazepine, CYPROHEPTADINE","Stop, cool, BROMOCRIPTINE, DANTROLENE","DANTROLENE"]]]},
"Gap: 2 weeks between SSRI and MAO inhibitor; {5 weeks} after fluoxetine.",
"{Stopping} syndrome (paroxetine, venlafaxine worst): dizzy, shocks, flu-like. Taper; fluoxetine seldom does it.",
"{Tricyclic overdose}: QRS over 100 ms: fits; over 160: arrhythmia. {SODIUM BICARBONATE 1 to 2 mmol/kg}; no physostigmine, flumazenil, class Ia or Ic."]],
["Lithium",[
{t:[["Point","Detail"],[["Best for","Bipolar: prevents, treats mania; lowers SUICIDE"],["Works by","IP3 path, GSK-3"],["Level","0.6 to 0.8 (prevent), 0.8 to 1.2 (mania); 12 h after a dose"],["Test","TSH, creatinine, calcium every 6 months"],["Harm","LITH: Leucocytosis, Insipidus (AMILORIDE), Tremor (propranolol), Hypothyroid; also high calcium, weight, acne, T wave flat"],["Pregnancy","Ebstein: small extra risk (dose related); weigh up"]]]},
{t:[["Raises the level","Lowers"],[["THIAZIDE, ACE inhibitor, ARB, NSAID (not aspirin), low salt, vomiting","Theophylline, much salt, acetazolamide"]]]},
"{Poisoning}: over 1.5: coarse shake, vomiting; over 2 to 2.5: fits, coma. Saline; {dialysis}: over 4 with weak kidneys, or coma, fits at any level. Charcoal does not bind it. Lasting cerebellar harm: SILENT.",
{p:"The kidney cannot tell lithium from sodium. When salt is low the proximal tubule keeps both. That is why a thiazide or a hot day of sweating raises the level."}]],
["Bipolar disorder",[
{t:[["Phase","Drug"],[["MANIA","Stop antidepressant; OLANZAPINE, risperidone, haloperidol; LITHIUM, VALPROATE; severe: two"],["Bipolar DEPRESSION","QUETIAPINE, lurasidone, cariprazine, LAMOTRIGINE, olanzapine + fluoxetine; NOT antidepressant alone"],["PREVENT","LITHIUM; quetiapine, valproate, lamotrigine (low phase)"],["Pregnant","Quetiapine, olanzapine; ECT"]]]}]],
["Case: shaking on day 2 of cough syrup",[
"Woman of 38 on sertraline 100 mg took tramadol and a dextromethorphan syrup. Now 38.9, restless, sweating, ankles beat 8 times, pupils wide, bowels loose.",
{r:[["Hunter rule","Serotonin drug + inducible clonus + restless = serotonin syndrome"],["Stop all three","Most clear in 24 h"],["Diazepam, cool, fluids","No paracetamol effect: heat is from muscle"],["Cyproheptadine 12 mg, then 2 mg every 2 h","By mouth or tube"],["Over 41 °C","Tube and paralyse"],["Do not","Give bromocriptine: makes it worse"]]}]]],
q:[
["Antidepressant with no sexual harm that also helps to stop smoking","Bupropion","Sertraline","Venlafaxine","Clomipramine","Avoid with fits or bulimia."],
["Amitriptyline overdose, QRS 150 ms. Give","Sodium bicarbonate","Physostigmine","Procainamide","Flumazenil","Sodium load and alkali free the channel."],
["Clonus, wide pupils, diarrhoea after linezolid with an SSRI. Specific drug","Cyproheptadine","Bromocriptine","Dantrolene","Benztropine","5-HT2A block."],
["Lithium level rises with","Hydrochlorothiazide","Theophylline","High salt diet","Aspirin","Also NSAID, ACE inhibitor."],
["Lithium-induced diabetes insipidus is treated with","Amiloride","Desmopressin only","Furosemide","Spironolactone only","It blocks lithium entry by ENaC."],
["Time to wait after fluoxetine before an MAO inhibitor","5 weeks","2 weeks","3 days","1 week","Norfluoxetine lasts long."],
["First-line antidepressant after a heart attack","Sertraline","Amitriptyline","Citalopram 60 mg","Venlafaxine","SADHART."],
["Painful erection for 5 hours. The drug is","Trazodone","Mirtazapine","Bupropion","Escitalopram","Emergency: drain and phenylephrine."],
["Which should be avoided with tamoxifen?","Paroxetine","Venlafaxine","Escitalopram","Mirtazapine","CYP2D6 block stops endoxifen."]
]};
FULL["antipsych"]={n:[
["Dopamine paths",[
{t:[["Path","D2 block gives"],[["MESOLIMBIC","Fewer voices, delusions: the aim"],["MESOCORTICAL","Flat, slow: worse negative signs"],["NIGROSTRIATAL","MOVEMENT disorder"],["TUBEROINFUNDIBULAR","PROLACTIN up"]]]},
"Effect needs 60 to 75% D2 block; over {80%} brings movement signs. Second generation: {5-HT2A over D2}, quick off."]],
["Drugs compared",[
{t:[["Drug","Movement","Weight, sugar","Prolactin","Sleepy","Special"],[["HALOPERIDOL","+++","+","++","+","QT IV; delirium, Tourette"],["CHLORPROMAZINE","+","++","++","+++","Hiccup, jaundice, sun"],["RISPERIDONE, paliperidone","++","++","+++","+","Depot"],["OLANZAPINE","+","+++","+","++","Vomiting of chemo"],["QUETIAPINE","0","++","0","++","Parkinson, bipolar low"],["CLOZAPINE","0","+++","0","+++","RESISTANT; suicide"],["ZIPRASIDONE","+","0","+","+","QT; with food"],["ARIPIPRAZOLE","+ restless","0","LOWERS","0","Partial D2"],["CARIPRAZINE","+","0","0","0","D3; negative signs"],["LURASIDONE","+","0","+","+","With food; bipolar low"],["XANOMELINE-TROSPIUM","0","0","0","0","M1, M4: first without D2 block; vomiting"]]]}]],
["Movement disorders in time",[
{t:[["Time","Name","Signs","Treat"],[["4 HOURS to days","ACUTE DYSTONIA","Neck, eyes up, tongue; young men","PROMETHAZINE, BENZTROPINE IM"],["4 days to WEEKS","AKATHISIA","Cannot sit still; suicide risk","PROPRANOLOL, mirtazapine, less dose"],["Weeks","PARKINSONISM","Stiff, slow","Less dose, TRIHEXYPHENIDYL"],["Months to YEARS","TARDIVE DYSKINESIA","Chewing, tongue; old women","VALBENAZINE; change to clozapine; NO anticholinergic"],["Any","NEUROLEPTIC MALIGNANT","FEVER: Fever, Encephalopathy, Vitals, Enzymes (CK), Rigid","STOP; cool; bromocriptine, dantrolene"]]]},
"{4 hours, 4 days, 4 weeks, 4 months}."]],
["Clozapine",[
"For {treatment-resistant} schizophrenia: two drugs failed, 6 weeks each at full dose. Best drug, and lowers suicide.",
{t:[["Harm","Watch"],[["AGRANULOCYTOSIS under 1%","Count weekly 18 weeks (US 6 months), then 2-weekly, monthly; stop if neutrophils under 1500 (1000)"],["MYOCARDITIS","First 4 to 8 weeks: fever, fast pulse; troponin, CRP"],["FITS","Over 600 mg: valproate"],["CONSTIPATION, ileus","Kills more than low counts: laxative for all"],["SALIVA at night","Hyoscine, glycopyrronium"],["Weight, diabetes","Metformin"]]]},
"{Smoking} lowers its level (1A2). If he stops smoking in hospital, the level may double."]],
["Using them",[
{r:[["First episode","Low dose; aripiprazole, risperidone, olanzapine"],["Not taking tablets","DEPOT: paliperidone monthly, 3 or 6 monthly; fluphenazine, zuclopenthixol"],["Before and after","Weight, waist, sugar, lipids, pressure, prolactin, ECG; at 3 months, then yearly"],["How long","1 to 2 years after a first episode; 5 or more after a second"],["Wild and dangerous","Talk; LORAZEPAM or haloperidol + PROMETHAZINE IM; not olanzapine IM with benzodiazepine"]]},
"Old people with {dementia}: more stroke and death (boxed warning): only for danger, lowest dose, 6 to 12 weeks."]],
["Case: eyes stuck looking up",[
"Man of 20, first haloperidol 10 mg IM last night. Now his eyes are fixed upwards, neck pulled back, jaw tight, mind clear.",
{r:[["Name","Oculogyric crisis: acute dystonia. Not a fit, not tetanus, not acting"],["Promethazine 25 to 50 mg IM or benztropine 1 to 2 mg","Better in 10 to 20 min"],["Then","Trihexyphenidyl 2 mg for 3 to 5 days"],["Larynx involved: stridor","IV now, airway team"],["Next","Lower dose or change to aripiprazole, quetiapine"]]},
{x:"Metoclopramide and prochlorperazine do the same to young women given them for vomiting."}]]],
q:[
["Restless, pacing, cannot sit, a week after starting haloperidol. Treat with","Propranolol","More haloperidol","Benztropine first","Levodopa","Akathisia, often mistaken for agitation."],
["Best drug after failure of olanzapine and risperidone","Clozapine","Haloperidol depot","Quetiapine","Ziprasidone","Treatment-resistant illness."],
["Antipsychotic that lowers prolactin","Aripiprazole","Risperidone","Haloperidol","Amisulpride","Partial agonist at D2."],
["Milk from the breasts and no periods on treatment. Likely drug","Risperidone","Quetiapine","Clozapine","Aripiprazole","Highest prolactin of the newer drugs."],
["Fever 40, lead pipe stiffness, CK 9000 on day 10. First step","Stop the antipsychotic","Give cyproheptadine","Lumbar puncture only","Change to clozapine","Then cool, fluids, dantrolene or bromocriptine."],
["Commonest dangerous gut effect of clozapine","Severe constipation","Ulcer","Pancreatitis","Diarrhoea","Ileus can kill."],
["First antipsychotic that does not block D2","Xanomeline with trospium","Cariprazine with lithium","Lurasidone","Brexpiprazole","It stimulates M1 and M4."],
["Chewing movements after 8 years of fluphenazine get worse with","Trihexyphenidyl","Valbenazine","Clozapine","Tetrabenazine","Anticholinergics aggravate tardive dyskinesia."],
["Man on clozapine stops smoking in the ward and becomes drowsy with fits because of","Less CYP1A2 activity","More CYP3A4","Less protein","Kidney failure","Smoke, not nicotine, induces it."]
]};
FULL["opioid"]={n:[
["Receptors",[
{t:[["Receptor","Effects"],[["MU","PAIN relief, euphoria, SLOW BREATH, constipation, small pupil, dependence"],["KAPPA","Spinal pain relief, dysphoria, visions"],["DELTA","Spinal"]]]},
"All {Gi}: less cAMP, calcium channel shut before the synapse, potassium channel open after it. Brain sites: periaqueductal grey, rostral medulla, dorsal horn."]],
["Morphine",[
{t:[["Effect","Note"],[["Small pupil","Edinger-Westphal; NO tolerance"],["Constipation","NO tolerance: laxative (senna) from day 1; NALOXEGOL, methylnaltrexone"],["Vomiting","Chemoreceptor zone; goes in days"],["Itch, low pressure","HISTAMINE"],["Breathing","Less response to CO2: the killer"],["Biliary","Oddi tight"],["Chest wall rigid","Fentanyl fast"]]]},
"Oral F 25%: oral dose = {3 times} IV. M6-glucuronide is active and builds up in {kidney failure}: use {fentanyl, buprenorphine, methadone}. Avoid in head injury (CO2 up), asthma attack, before a diagnosis in unseen collapse; safe for pain in acute abdomen."]],
["The family",[
{t:[["Drug","Strength (morphine 1)","Point"],[["CODEINE","1/10","Prodrug 2D6; not under 12, not in breastfeeding"],["TRAMADOL","1/10","+ SNRI: FITS, serotonin"],["TAPENTADOL","1/3","+ NA; nerve pain"],["PETHIDINE","1/10","Norpethidine: FITS; atropine-like; not with MAO inhibitor; shivering"],["OXYCODONE","1.5",""],["HYDROMORPHONE","5",""],["METHADONE","Varies","Long; NMDA; QT; addiction treatment"],["FENTANYL","100","PATCH: chronic only; no histamine"],["REMIFENTANIL","100 to 200","Esterase: 3 to 5 min"],["SUFENTANIL","1000","Strongest in people"],["BUPRENORPHINE","30","PARTIAL mu; ceiling; naloxone works poorly"],["PENTAZOCINE, BUTORPHANOL, nalbuphine","","Kappa agonist, mu blocker: withdrawal"],["LOPERAMIDE","","Gut only; heart in overdose"],["DEXTROMETHORPHAN","","Cough; NMDA"]]]}]],
["WHO ladder",[
{r:[["1 Mild","Paracetamol, NSAID"],["2 Moderate","+ Tramadol, or low-dose morphine directly"],["3 Severe","Morphine 5 to 10 mg every 4 h, no top dose"],["At any step","Amitriptyline, gabapentin (nerve); dexamethasone (pressure); zoledronate, radiation (bone)"]]},
"By mouth, by the clock, by the ladder, for the person. {Breakthrough} dose = 1/6 to 1/10 of the daily total. Changing drug: cut the equal dose by 25 to 50%.",
"India: morphine is under the {NDPS Act}; the 2014 amendment made it easier for recognised medical institutions."]],
["Overdose and addiction",[
{r:[["Triad","Coma, PINPOINT pupils, breath under 12"],["Bag and mask first",""],["NALOXONE 0.04 mg steps (dependent) or 0.4 to 2 mg IV; 4 mg nose","Aim: breathing, not awake"],["Lasts 30 to 90 min","Heroin, methadone last longer: watch; infusion two thirds of the dose per hour"],["Complication","Lung oedema, withdrawal (not deadly)"]]},
{t:[["Withdrawal and after","Drug"],[["Signs","Yawning, runny nose, GOOSE FLESH, WIDE pupils, cramps; 6 to 12 h, peak 2 to 3 days"],["Detox","BUPRENORPHINE (start when in withdrawal), methadone, clonidine, lofexidine"],["Maintain","BUPRENORPHINE-naloxone, METHADONE: halve deaths"],["Stay clean","NALTREXONE after 7 to 10 days clean; also for ALCOHOL"],["Newborn","Eat, sleep, console; morphine"]]]},
"Alcohol: {naltrexone, acamprosate} (kidney), disulfiram (aversion)."]],
["Case: cancer pain sums",[
"Woman of 60, bone pain, morphine 10 mg by mouth every 4 h and four extra doses of 10 mg yesterday.",
{r:[["Total in 24 h","60 + 40 = 100 mg"],["Long-acting","50 mg twice a day"],["Breakthrough","100 / 6 = about 15 mg, as needed"],["Add","Senna, haloperidol or metoclopramide for a week, NSAID, zoledronate, one dose of radiation"],["Creatinine rises to 3","Jerks, sleepy: change. Morphine 100 mg = fentanyl patch about 25 to 50 µg/h; choose 25"],["Patch takes 12 to 24 h","Cover with short morphine at the start"]]},
{x:"A fentanyl patch is never for new or short pain, and heat (fever, hot pad) speeds its release."}]]],
q:[
["Effects of morphine that do not fade with time are","Constipation and small pupils","Vomiting and euphoria","Sedation and itch","Pain relief","Prescribe a laxative from day one."],
["Safest strong opioid in kidney failure","Fentanyl","Morphine","Pethidine","Codeine","No active metabolite that builds up."],
["Fits after repeated pethidine come from","Norpethidine","Pethidine itself","M6-glucuronide","Naloxone","It builds up in kidney failure."],
["Coma, breathing 6 a minute, pinpoint pupils; bag-mask running. Give","Naloxone","Flumazenil","Atropine","Physostigmine","Repeat, as it wears off first."],
["Opioid broken by plasma esterase","Remifentanil","Fentanyl","Sufentanil","Alfentanil","Constant 3 to 5 minutes, whatever the length."],
["Codeine gives no relief in some people as they lack","CYP2D6","CYP3A4","UGT1A1","NAT2","No change to morphine."],
["Best long-term treatment of heroin addiction","Buprenorphine maintenance","Detox alone","Naloxone daily","Clonidine for a year","It halves deaths; so does methadone."],
["Which gives withdrawal in a man on long-term morphine?","Pentazocine","Tramadol","Fentanyl","Oxycodone","Mu blocker with kappa action."],
["Oral morphine 60 mg a day is about equal to IV","20 mg","60 mg","6 mg","40 mg","3 to 1."]
]};
FULL["ga"]={n:[
["Inhaled agents",[
"{MAC}: dose at which 50% do not move at a cut. Low MAC = strong. {Blood-gas coefficient}: low = fast on, fast off. {Oil-gas}: high = strong (Meyer-Overton).",
{t:[["Agent","MAC %","Blood-gas","Point"],[["NITROUS OXIDE","104","0.47","Weak; 2nd gas; expands air spaces; B12"],["DESFLURANE","6","0.42","FASTEST; irritates; heated vaporiser; warms the planet"],["SEVOFLURANE","2","0.65","SWEET: children; compound A"],["ISOFLURANE","1.2","1.4","Coronary, brain surgery"],["HALOTHANE","0.75","2.4","HEPATITIS, arrhythmia with adrenaline; relaxes uterus"],["METHOXYFLURANE","0.16","12","Strongest; kidney; now a pain inhaler"],["XENON","71","0.115","Ideal, costly"]]]},
"MAC falls: {old age, cold, opioid, alcohol (acute), pregnancy, lithium}. Rises: infants (6 months highest), fever, long alcohol, amphetamine. Sex, weight, time: no effect."]],
["Injected agents",[
{t:[["Agent","Dose","Heart","Breath, brain","Use","Harm"],[["PROPOFOL","2 mg/kg","Pressure DOWN","ICP down","Day surgery, TIVA; stops VOMITING","Pain; infusion syndrome (acid, heart, CK); egg allergy mostly fine"],["THIOPENTAL","3 to 5","Down","ICP down","Status","PORPHYRIA; artery: gangrene (heparin, papaverine)"],["ETOMIDATE","0.3","STEADY","ICP down","SHOCK, heart","ADRENAL block, jerks, vomiting"],["KETAMINE","1 to 2 IV, 4 to 6 IM","UP","Breath kept; bronchi OPEN; ICP old warning","SHOCK, ASTHMA, burns, field","VISIONS (midazolam), saliva, pressure"],["MIDAZOLAM","0.1 to 0.3","Mild","","Before","Slow"],["DEXMEDETOMIDINE","","Slow pulse","Breath kept","ICU, awake tube",""],["REMIMAZOLAM","","Steady","Esterase","","Flumazenil"]]]}]],
["Muscle relaxants",[
{t:[["Drug","Starts","Lasts","Leaves by","Point"],[["SUXAMETHONIUM 1 to 1.5 mg/kg","30 to 60 s","5 to 10 min","Plasma cholinesterase","POTASSIUM +0.5 (burns after 24 h, spinal, muscle disease: arrest); MALIGNANT HYPERTHERMIA; slow pulse; eye, stomach pressure; muscle pain"],["ROCURONIUM 1.2","60 s","60 min","Bile","SUGAMMADEX 16 mg/kg reverses"],["VECURONIUM","3 min","30 to 40","Bile, kidney","Steady heart"],["ATRACURIUM","3 min","30","HOFMANN","Kidney, liver failure; laudanosine, histamine"],["CISATRACURIUM","4 min","45","HOFMANN","No histamine: best in ICU"],["MIVACURIUM","2 to 3","15 to 20","Cholinesterase","Shortest non-depolarising"],["PANCURONIUM","3","90","Kidney","Fast pulse"]]]},
"Reverse: {neostigmine 0.05 mg/kg + glycopyrronium} when train-of-four shows 2 to 4 twitches; ratio must be over {0.9}. Order: eyes, limbs, trunk, {diaphragm} last and first back.",
"Longer block: aminoglycoside, magnesium, volatile, cold, low K. Low cholinesterase gene: {dibucaine number} 20: ventilate for hours."]],
["Local anaesthetics",[
"Block sodium channels {from inside}; the uncharged form gets in. Pus is acid: poor effect. Small, active fibres first: pain, cold, touch, power.",
{t:[["ESTER (one i)","AMIDE (two i)"],[["COCAINE, PROCAINE, CHLOROPROCAINE, TETRACAINE, benzocaine","LIDOCAINE, BUPIVACAINE, ROPIVACAINE, PRILOCAINE"],["Plasma esterase; PABA allergy","Liver"]]]},
{t:[["Drug","Top dose","Note"],[["LIDOCAINE","4.5 mg/kg; 7 with adrenaline","1 to 2 h"],["BUPIVACAINE","2.5 (3)","Long; HEART: worst"],["ROPIVACAINE","3","Safer; moves legs"],["PRILOCAINE","6 (8)","METHAEMOGLOBIN: methylene blue"],["CHLOROPROCAINE","11","Shortest"]]]},
"{Poisoning}: tingling lips, metal taste, fits, arrest. {Lipid emulsion 20%, 1.5 mL/kg}, small adrenaline, long CPR."]],
["Stages and safety",[
"Guedel: pain relief, {excitement} (danger), surgical (4 planes), medullary. {Balanced}: sleep, no pain, no memory, relaxed.",
"{Malignant hyperthermia}: first sign CO2 up; dantrolene 2.5 mg/kg, repeat. Safe: propofol, nitrous oxide, rocuronium, opioids, all local anaesthetics.",
"Nitrous oxide: not with pneumothorax, blocked bowel, middle ear, eye gas. Give oxygen after: diffusion hypoxia."]],
["Case: pick the drugs",[
{t:[["Patient","Induction","Relaxant"],[["Bleeding ectopic, 70/40","KETAMINE (half dose) or etomidate","Rocuronium or suxamethonium"],["Acute asthma, tiring","KETAMINE","Rocuronium; no atracurium"],["Head injury, normal pressure","Propofol or etomidate; ketamine is acceptable","Rocuronium"],["Aortic stenosis","ETOMIDATE","Vecuronium"],["Burn on day 5","Ketamine","ROCURONIUM, never suxamethonium"],["Child, no vein","SEVOFLURANE",""],["Porphyria","PROPOFOL","Any"],["Kidney failure","Propofol","CISATRACURIUM"]]]},
{p:"In a shocked patient noradrenaline is already at its limit. Ketamine raises pressure by freeing more, but if stores are empty its own weak depressant effect shows. So halve the dose."}]]],
q:[
["Induction agent of choice in acute severe asthma","Ketamine","Thiopental","Propofol","Etomidate","It opens the bronchi."],
["Which inhaled agent acts and wears off fastest?","Desflurane","Isoflurane","Halothane","Sevoflurane","Lowest blood-gas coefficient of the vapours."],
["Relaxant for a patient with liver and kidney failure","Cisatracurium","Vecuronium","Pancuronium","Rocuronium","Hofmann elimination."],
["Suxamethonium is dangerous 5 days after a burn because of","High potassium","Malignant hyperthermia","Low pseudocholinesterase","Histamine","New receptors spread over the muscle."],
["Fits then arrest after a nerve block with bupivacaine. Give","Lipid emulsion","Magnesium","Calcium","Lidocaine","1.5 mL/kg of 20%."],
["Blue child after prilocaine cream, PaO2 normal. Give","Methylene blue","Hydroxocobalamin","Naloxone","Dimercaprol","1 to 2 mg/kg; not in G6PD lack."],
["Agent that blocks cortisol production","Etomidate","Ketamine","Propofol","Midazolam","11-beta-hydroxylase."],
["MAC is lowered by","Old age","Fever","Infancy","Amphetamine","By about 6% each decade."],
["Rocuronium can be reversed at once by","Sugammadex","Neostigmine at full block","Edrophonium","Atropine","It wraps the drug."]
]};
