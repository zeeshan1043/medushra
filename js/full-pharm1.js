/* Full notes, Pharmacology: general, autonomic, heart. */
FULL["pk"]={n:[
["Absorption",[
"{Bioavailability (F)}: share of the dose that reaches the blood unchanged. IV = 100%. F = {AUC oral x dose IV / (AUC IV x dose oral)}.",
"Lost by poor uptake, gut enzymes, {P-glycoprotein} and {first-pass} metabolism in the liver.",
{t:[["High first pass","What we do"],[["Glyceryl trinitrate","Under the tongue"],["Lidocaine","IV"],["Propranolol, verapamil, morphine","Larger oral dose"],["Insulin, heparin","Injection only"]]]},
"{Weak acids} are absorbed in acid, weak bases in alkali. Charged drug does not cross. Henderson-Hasselbalch: at pH = pKa half is ionised.",
{p:"Aspirin poisoning: make the urine alkaline. The acid drug is ionised there, cannot diffuse back and is trapped. For amphetamine, a base, acid urine would do the same, but it is no longer advised because it harms the kidney."},
"{Bioequivalent}: AUC and Cmax within 80 to 125% of the reference."]],
["Distribution",[
"{Vd = dose / plasma concentration at time zero}. It is not a real volume.",
{t:[["Vd (70 kg)","Means","Examples"],[["3 to 5 L","Stays in plasma: large or bound","Heparin, warfarin"],["14 L","Extracellular","Aminoglycoside"],["42 L","All water","Alcohol, lithium"],["Hundreds or more","Hidden in tissue","Digoxin, chloroquine (13,000 L), amiodarone, tricyclics"]]]},
"High Vd drugs {cannot be dialysed}.",
"{Albumin} binds acids (warfarin, phenytoin, NSAID); {alpha-1 acid glycoprotein} binds bases (lidocaine, propranolol, quinidine). Only free drug acts.",
"Phenytoin with albumin 2: total level looks low but free level is normal. Correct = measured / (0.2 x albumin + 0.1).",
"{Redistribution} ends the effect of thiopental and propofol, not metabolism."]],
["Metabolism",[
{t:[["Phase","Reaction","Enzyme"],[["I","Oxidise, reduce, cut","CYP450 (3A4 does about half)"],["II","Join: glucuronide, acetyl, sulfate, glutathione, methyl","UGT, NAT2"]]]},
{t:[["Inducers (levels fall in 1 to 2 weeks)","Inhibitors (levels rise in days)"],[["Rifampicin (strongest)","Ketoconazole, itraconazole"],["Phenytoin, carbamazepine, phenobarbital","Clarithromycin, erythromycin"],["St John wort","Ritonavir, cobicistat"],["Smoking (1A2), long alcohol","Grapefruit juice"],["Griseofulvin","Cimetidine, ciprofloxacin (1A2), fluoxetine (2D6), valproate"]]]},
{t:[["Gene","Drug","Slow","Fast"],[["CYP2D6","Codeine","No pain relief","Overdose, death in children"],["CYP2C19","Clopidogrel","Clots (common in Asians)",""],["CYP2C9, VKORC1","Warfarin","Low dose needed",""],["NAT2","Isoniazid","Neuropathy, lupus","Fast: may fail"],["TPMT, NUDT15","Azathioprine","Marrow failure",""],["DPYD","5-fluorouracil","Severe toxicity",""],["UGT1A1*28","Irinotecan","Diarrhoea, low neutrophils",""]]]},
"{Prodrugs}: enalapril, levodopa, clopidogrel, codeine, cyclophosphamide, sulfasalazine, prednisone."]],
["Leaving the body",[
{t:[["","First order","Zero order"],[["Share removed","Constant FRACTION","Constant AMOUNT"],["Half-life","Constant","Rises with dose"],["Examples","Most drugs","WHAT: Warfarin (high), Heparin, Alcohol, Aspirin (high), Tolbutamide; and PHENYTOIN, theophylline"]]]},
"{Clearance = rate of elimination / plasma level}. CL = {0.693 x Vd / half-life}.",
{t:[["Half-lives","Left","Steady state reached"],[["1","50%","50%"],["2","25%","75%"],["3","12.5%","87.5%"],["4 to 5","6 to 3%","94 to 97%"]]]},
"Time to steady state depends {only on half-life}, not on dose."]],
["Dosing sums",[
"{Loading dose = Vd x target level / F}. {Maintenance = CL x target level x interval / F}.",
"Kidney failure: loading dose {unchanged}, maintenance less.",
{h:"Worked example"},
"Drug X: Vd 40 L, half-life 8 hours, target 10 mg/L, IV.",
{r:[["Loading","40 x 10 = 400 mg"],["Clearance","0.693 x 40 / 8 = 3.5 L/h"],["Maintenance","3.5 x 10 = 35 mg an hour"],["Steady without a loading dose","4 to 5 x 8 = 32 to 40 hours"]]}]],
["Special people",[
{t:[["Who","Changes"],[["Newborn","More water, less albumin, weak glucuronidation (grey baby), low GFR"],["Old","Less water, more fat, lower GFR with normal creatinine; oxidation slows"],["Pregnant","Bigger Vd, GFR up 50%: lithium, lamotrigine levels fall"],["Obese","Vd of fat-soluble drugs up"]]]},
"Measure levels of drugs with a narrow range: {phenytoin, lithium, digoxin, theophylline, aminoglycoside, vancomycin, ciclosporin, tacrolimus}. Sample just before the next dose (trough) at steady state.",
{x:"Metformin, warfarin and antihypertensives are followed by their effect, not by a blood level."}]]],
q:[
["A drug has Vd 50 L. Target level 4 mg/L, IV. Loading dose is","200 mg","12.5 mg","400 mg","50 mg","Vd x target."],
["Half-life 6 hours, constant infusion. Steady state is reached in about","24 to 30 hours","6 hours","12 hours","72 hours","4 to 5 half-lives, whatever the rate."],
["A small rise in dose doubles the level of phenytoin because","Its enzyme is saturated","It leaves protein","It is not absorbed","The kidney fails","Zero-order kinetics near the therapeutic range."],
["Which drug cannot be removed by dialysis?","Digoxin","Lithium","Aspirin","Methanol","Its Vd is about 500 L."],
["A woman on rifampicin becomes pregnant on the pill, since rifampicin","Induces CYP3A4","Inhibits CYP3A4","Blocks absorption","Displaces from albumin","Use an IUD or injectable."],
["Clopidogrel fails after a stent in a patient. The likely slow enzyme is","CYP2C19","CYP2D6","NAT2","CYP3A4","It is a prodrug; use ticagrelor or prasugrel."],
["Oral dose 100 mg gives AUC 30; IV 50 mg gives AUC 50. F is","30%","60%","15%","50%","(30 x 50) / (50 x 100)."],
["In kidney failure, how is the first dose of gentamicin changed?","Not changed","Halved","Cut to a quarter","Doubled","The loading dose depends on Vd. The gap between later doses is made longer."],
["Thiopental sleep ends in 10 minutes because of","Redistribution","Liver metabolism","Renal excretion","Tolerance","It moves from brain to muscle and fat."]
]};
FULL["pd"]={n:[
["Receptors",[
{t:[["Family","Speed","Examples"],[["Ion channel","Milliseconds","Nicotinic, GABA-A, NMDA, 5-HT3"],["G protein","Seconds","Adrenergic, muscarinic, opioid"],["Enzyme linked","Minutes","Insulin (tyrosine kinase), ANP, JAK-STAT"],["Nuclear","Hours","Steroid (cytoplasm), thyroid, vitamin D"]]]},
{t:[["G protein","Receptors"],[["Gs","Beta 1, 2, 3; D1; H2; V2; glucagon"],["Gi","Alpha 2; M2; D2; opioid; GABA-B"],["Gq","Alpha 1; M1, M3; H1; V1; 5-HT2"]]]},
"Memory line, alphabetical: {QISS QIQ SIQ SQS} for alpha 1, 2, beta 1, 2, M1, 2, 3, D1, 2, H1, 2, V1, 2."]],
["Agonist to antagonist",[
{t:[["Drug","Affinity","Intrinsic activity"],[["Full agonist","Yes","1"],["Partial","Yes","Between 0 and 1: buprenorphine, pindolol, aripiprazole, varenicline"],["Antagonist","Yes","0"],["Inverse agonist","Yes","Below 0: beta-carboline, many H1 blockers"]]]},
{p:"A partial agonist given with a full agonist acts as an antagonist. Buprenorphine can bring on withdrawal in a heroin user."}]],
["Curves",[
"{Potency}: how much is needed (EC50, position on the x axis). {Efficacy}: how big the maximum effect is (Emax, height). Efficacy matters more in practice.",
{t:[["Antagonist","Curve of the agonist","Beaten by more agonist?"],[["Competitive","Moves RIGHT, same height","Yes"],["Non-competitive or irreversible","Lower height","No"]]]},
"{Therapeutic index = LD50 / ED50} (people: TD50 / ED50). Narrow: warfarin, digoxin, lithium, theophylline, phenytoin.",
"{Quantal} curve: how many people respond; graded: how much one responds.",
"pA2 (Schild): strength of a competitive antagonist. {Spare receptors}: full effect with only part of the receptors used."]],
["Kinds of antagonism",[
{t:[["Kind","Example"],[["Chemical","Protamine with heparin; chelators"],["Physiological","Adrenaline against histamine"],["Receptor","Atropine against acetylcholine; naloxone"],["Pharmacokinetic","Rifampicin lowers warfarin"]]]},
{t:[["Combination","Example"],[["Additive (2 + 2 = 4)","Aspirin + paracetamol"],["Synergy (2 + 2 = 6)","Sulfamethoxazole + trimethoprim; penicillin + gentamicin"],["Potentiation (0 + 2 = 5)","Carbidopa + levodopa"]]]}]],
["When the effect fades",[
{t:[["Word","Means","Example"],[["Tachyphylaxis","In minutes to hours","Ephedrine, nitrate, desmopressin"],["Tolerance","In days to weeks","Morphine (NOT to small pupils or constipation)"],["Down-regulation","Fewer receptors","Salbutamol"],["Up-regulation","More, after a blocker","Stop beta blocker suddenly: angina"],["Supersensitivity","","Tardive dyskinesia"]]]},
"{Placebo}: works in about a third for pain. {Nocebo}: harm from expecting harm."]],
["Case: read a graph",[
"Drug A gives a maximum of 100% at an EC50 of 10 mg; B gives 100% at 1 mg; C gives 60% at 0.1 mg.",
{r:[["Most potent","C, as the least dose is needed"],["Most effective","A and B equal"],["B with drug D: EC50 becomes 10, height 100%","D is a competitive antagonist"],["B with drug E: height 50%","E is non-competitive"],["C with B","C lowers the top of B towards 60%: partial agonist"]]},
{x:"A more potent drug is not a better drug. Bumetanide 1 mg does the same work as furosemide 40 mg: more potent, equal efficacy."},
"{Biased agonist}: turns on one path of the same receptor (oliceridine). {Allosteric modulator}: benzodiazepine helps GABA but does nothing alone, so it is safer than a barbiturate."]]],
q:[
["Drug moves the agonist curve to the right with the same maximum. It is","A competitive antagonist","A non-competitive antagonist","A partial agonist","An inverse agonist","More agonist overcomes it."],
["Maximum effect of a drug is its","Efficacy","Potency","Affinity","Selectivity","Potency is the dose needed."],
["Adrenaline reversing histamine-induced low pressure is which antagonism?","Physiological","Chemical","Competitive","Pharmacokinetic","Different receptors, opposite effects."],
["Which effect of morphine shows no tolerance?","Constipation","Euphoria","Pain relief","Vomiting","Nor do small pupils."],
["LD50 is 200 mg, ED50 is 10 mg. Therapeutic index is","20","0.05","190","2000","200/10."],
["Receptor for insulin is","Tyrosine kinase","G protein","Ion channel","Nuclear","It phosphorylates itself."],
["Buprenorphine given to a regular heroin user may cause withdrawal because it is a","Partial agonist with high affinity","Full agonist that acts for a short time","Chemical antagonist","Kappa agonist only","It pushes heroin off and does less."],
["Sudden stop of propranolol causes angina through","Up-regulated beta receptors","Down-regulated beta receptors","Tachyphylaxis","Enzyme induction","Taper over 1 to 2 weeks."],
["A benzodiazepine at the GABA-A receptor is a","Positive allosteric modulator","Full agonist at the GABA site","Inverse agonist","Channel blocker","It needs GABA to act."]
]};
FULL["adr"]={n:[
["Kinds of reaction",[
{t:[["Type","Means","Example"],[["A (80%)","Augmented: dose, expected","Low sugar with insulin"],["B","Bizarre: allergy, genes","Anaphylaxis; malignant hyperthermia"],["C","Chronic use","Steroid and bone"],["D","Delayed","Tumour, birth defect"],["E","End of use","Opioid, beta blocker withdrawal"],["F","Failure","Pill with rifampicin"]]]},
"{Idiosyncratic}: by gene (G6PD with primaquine). {Secondary}: thrush after antibiotic.",
"Cause score: {Naranjo}, WHO-UMC. Rechallenge gives certainty but is seldom safe."]],
["Reporting in India",[
"{Pharmacovigilance Programme of India}: centre at IPC, {Ghaziabad}; regulator CDSCO (DCGI). World centre: {Uppsala}. Database VigiBase, VigiFlow.",
"Any health worker {and patients} can report: suspected ADR form, app, helpline 1800-180-3024. Report suspicion, not proof. Serious: within 14 days (deaths sooner).",
"{Serious} = death, danger to life, hospital stay, disability, birth defect."]],
["Reactions to know by name",[
{t:[["Reaction","Drugs"],[["Stevens-Johnson","Carbamazepine, lamotrigine, phenytoin, sulfonamide, allopurinol, nevirapine"],["Agranulocytosis","Clozapine, carbimazole, deferiprone"],["Aplastic","Chloramphenicol, felbamate"],["Haemolysis (G6PD)","Primaquine, dapsone, nitrofurantoin, rasburicase"],["Lupus","Hydralazine, procainamide, isoniazid"],["Long QT","Macrolide, fluoroquinolone, haloperidol, ondansetron, sotalol, methadone"],["Pulmonary fibrosis","Amiodarone, bleomycin, methotrexate, nitrofurantoin, busulfan"],["Gum overgrowth","Phenytoin, ciclosporin, nifedipine"],["Pancreatitis","Asparaginase, didanosine, valproate, azathioprine"],["Hearing","Aminoglycoside, cisplatin, furosemide"],["Breast enlargement","Spironolactone, ketoconazole, cimetidine, digoxin"],["Red man (now vancomycin flushing)","Vancomycin fast"],["Photosensitivity","Doxycycline, amiodarone, thiazide, voriconazole"]]]}]],
["Harm to the unborn",[
{t:[["Drug","Defect"],[["Thalidomide","Phocomelia"],["VALPROATE","Neural tube, low IQ: worst antiepileptic"],["Phenytoin","Fetal hydantoin: nails, face"],["WARFARIN","Nose, stippled epiphyses (weeks 6 to 12)"],["ACE INHIBITOR, ARB","Kidney, low fluid"],["ISOTRETINOIN","Ear, heart, brain"],["LITHIUM","Ebstein (small absolute risk)"],["TETRACYCLINE","Teeth, bone"],["DES","Vaginal clear cell cancer"],["Carbimazole","Scalp defect, choanal atresia"],["MISOPROSTOL","Moebius"],["Mycophenolate, methotrexate","Ear; skull, limb"],["Alcohol","Small head, smooth lip groove"]]]},
"Worst time: {3 to 8 weeks} after conception. Safe choices: labetalol, methyldopa, nifedipine; insulin; heparin; propylthiouracil in the first trimester; lamotrigine, levetiracetam; penicillin, azithromycin."]],
["New drugs: the phases",[
{t:[["Phase","Who","How many","Asks"],[["Preclinical","Animals","2+ species","Safe? Schedule Y (now New Drugs and Clinical Trials Rules, 2019)"],["0","People, microdose","10 to 15","Kinetics"],["I","HEALTHY volunteers (patients for cancer drugs)","20 to 80","SAFETY, highest tolerated dose"],["II","Patients","100 to 300","Does it work? Dose. Most drugs fail here"],["III","Patients, many centres","1000 to 5000","Better than standard? RANDOMISED; then licence"],["IV","All users","Thousands","Rare and late harm: marketing after"]]]},
"{Rule of three}: to have 95% chance of seeing a 1 in 1000 reaction, 3000 people are needed.",
"India: ethics committee (7 or more members), CTRI registration {before} the first patient, audio-video consent for vulnerable people and new chemical entities, compensation for injury. Orphan disease: under 5 lakh patients."]],
["Case: rash on a new tablet",[
"Woman of 31 on lamotrigine for 3 weeks has fever, sore mouth and dusky spots.",
{r:[["Stop the drug at once","The step that most changes survival"],["Mouth, eyes, genitals sore + skin peels","Stevens-Johnson"],["Measure the area","Under 10% SJS, over 30% TEN"],["SCORTEN","Predicts death"],["Treat","Burns or intensive unit, fluids, eye care; ciclosporin or etanercept in some centres"],["After","Report it. Never give it again; avoid aromatic antiepileptics"],["Why now?","Started too fast, or with valproate, which doubles the level"]]}]]],
q:[
["A drug's rare fatal side effect (1 in 20,000) is usually found in phase","IV","I","II","III","Earlier phases are too small."],
["Highest tolerated dose in healthy people is found in phase","I","II","III","0","Cancer drugs use patients instead."],
["The national coordination centre of pharmacovigilance in India is at","Ghaziabad","New Delhi","Mumbai","Uppsala","Indian Pharmacopoeia Commission."],
["Which antiepileptic is most harmful to the unborn?","Valproate","Lamotrigine","Levetiracetam","Carbamazepine","Neural tube defects and low IQ."],
["Haemolysis after primaquine is which kind of reaction?","Idiosyncratic, by a gene","Allergic type II","Dose-related in everyone","Withdrawal","G6PD lack."],
["Drug-induced agranulocytosis: sore throat on carbimazole. First step","Stop drug, count neutrophils","Give amoxicillin and wait","Double the dose","Change to propylthiouracil","Both drugs can cause it."],
["Nose hypoplasia and stippled epiphyses follow exposure to","Warfarin","Heparin","Phenytoin","Lithium","Weeks 6 to 12."],
["To detect a 1 in 500 reaction with 95% certainty needs about","1500 people","500","5000","150","Rule of three."],
["Type E reaction is seen with","Sudden stop of clonidine","First dose of prazosin","Penicillin rash","Steroid cataract","Rebound hypertension."]
]};
FULL["cholinergic"]={n:[
["The synapse",[
{r:[["Choline taken in","Rate-limiting; blocked by HEMICHOLINIUM"],["Acetylcholine made","Choline acetyltransferase"],["Into vesicles","Blocked by VESAMICOL"],["Released with calcium","Blocked by BOTULINUM; forced by black widow venom"],["Broken by acetylcholinesterase","Blocked by neostigmine, organophosphate"]]},
{t:[["Receptor","Where","Effect"],[["M1","Brain, stomach","Memory, acid"],["M2","Heart","Slow"],["M3","Glands, smooth muscle, eye","Wet, tight, small pupil"],["Nm","Muscle end plate","Contracts"],["Nn","Ganglia, adrenal medulla","Fires"]]]}]],
["Direct drugs",[
{t:[["Drug","Use"],[["Bethanechol","Bladder that does not empty after surgery"],["PILOCARPINE","Acute angle closure; dry mouth"],["Cevimeline","Sjogren"],["Carbachol","Eye"],["Methacholine","Test for asthma"],["Varenicline (partial, nicotinic alpha 4 beta 2)","Stop smoking"]]]},
"Avoid in {asthma, peptic ulcer, blocked bladder or gut}, slow heart."]],
["Enzyme blockers, reversible",[
{t:[["Drug","Brain?","Use"],[["NEOSTIGMINE","No (quaternary)","Reverse curare-type block, myasthenia, ileus, cobra bite"],["PYRIDOSTIGMINE","No","Myasthenia, daily"],["PHYSOSTIGMINE","YES","Atropine poisoning"],["EDROPHONIUM","No","Old Tensilon test"],["DONEPEZIL, rivastigmine, galantamine","Yes","Alzheimer"]]]},
"Neostigmine also acts on the muscle receptor directly. Give {atropine or glycopyrronium} with it.",
"Myasthenia: {too little} drug (myasthenic crisis) or {too much} (cholinergic crisis: small pupils, wet, twitching)? In both: support breathing, stop the tablets, IVIG or plasma exchange if myasthenic."]],
["Organophosphate poisoning",[
"Farm pesticides; common in India. Enters by skin, lung, mouth. Binds the esterase; then {ages} (minutes to days) and cannot be freed.",
{t:[["Muscarinic: DUMBELS","Nicotinic","Brain"],[["Diarrhoea, Urine, Miosis, Bronchorrhoea and Bradycardia, Emesis, Lacrimation, Salivation","Twitching, weakness, fast heart, high pressure","Fits, coma, no breath"]]]},
"Death: {breathing failure}. Test: red cell cholinesterase (best), plasma (faster to fall).",
{r:[["Protect yourself","Gloves, gown; strip and wash the patient"],["Airway, oxygen","Avoid suxamethonium"],["ATROPINE 1.8 to 3 mg IV","DOUBLE every 5 minutes"],["Aim","CLEAR CHEST, pulse over 80, systolic over 80. Not pupil size"],["Then infusion","10 to 20% of the total dose per hour"],["PRALIDOXIME","30 mg/kg, then 8 to 10 mg/kg/h (WHO); works on weakness; before ageing"],["Diazepam","Fits"]]},
"Pralidoxime does {not} enter the brain, and trials disagree on its value. In {carbamate} poisoning it is usually not needed: the enzyme frees itself in a day.",
{t:[["Later problem","Time","Clue"],[["Intermediate syndrome","24 to 96 h","Weak NECK, eyes, breathing; not helped by atropine; ventilate"],["Delayed neuropathy","1 to 3 weeks","Foot drop; triorthocresyl phosphate"]]]}]],
["Case and traps",[
"Farmer of 30, wet chest, pinpoint pupils, pulse 48. After 20 mg atropine: chest clear, pulse 110, pupils still 3 mm. {Enough}: start the infusion.",
"Next day: fever, confusion, pulse 150, dry, no bowel sounds: {too much atropine}. Stop, restart at 70 to 80%.",
{x:"Small pupils + wet = organophosphate. Small pupils + dry + slow breathing = opioid. Big pupils + dry = atropine or datura. Big pupils + sweaty = cocaine, amphetamine."},
"Muscarinic mushrooms (Inocybe, Clitocybe): atropine. {Amanita phalloides}: liver; silibinin, penicillin."]]],
q:[
["In organophosphate poisoning the target of atropine is","A clear chest and pulse over 80","Wide pupils","Dry mouth only","Normal cholinesterase","Pupil size misleads."],
["Which drug crosses into the brain and treats atropine poisoning?","Physostigmine","Neostigmine","Pyridostigmine","Edrophonium","A tertiary amine."],
["Two days after recovery from poisoning he cannot lift his head. This is","Intermediate syndrome","Relapse","Delayed neuropathy","Atropine excess","Support breathing; atropine does not help."],
["Pralidoxime works only","Before the enzyme ages","After ageing","In carbamate poisoning","In the brain","It pulls phosphate off the enzyme."],
["Drug of choice for bladder that will not empty after surgery, no block","Bethanechol","Tamsulosin","Oxybutynin","Atropine","M3 agonist; often a catheter is used first."],
["Botulinum toxin blocks","Release of acetylcholine","Its synthesis","Breakdown of acetylcholine","The receptor","It cuts SNARE proteins."],
["Muscle twitching in poisoning is due to receptor","Nm","M3","M2","Nn","Atropine will not stop it."],
["Which agent helps memory in Alzheimer disease?","Donepezil","Neostigmine","Bethanechol","Edrophonium","It enters the brain."],
["Methacholine inhalation is used to","Provoke bronchospasm in a test for asthma","Treat asthma","Open the airways in an attack of COPD","Dry secretions","A 20% fall in FEV1 at a low dose is positive."]
]};
FULL["antimusc"]={n:[
["Atropine",[
"Blocks M1 to M5, competitive. From {Atropa belladonna}, datura.",
{t:[["Dose rises","Effect"],[["0.5 mg","Dry mouth, no sweat, slight slowing"],["1 mg","Pulse up, pupils wide"],["2 mg","Blurred near sight"],["5 mg","Cannot pass urine, hot skin"],["10 mg and more","Excited, coma"]]]},
"Most sensitive: {saliva and sweat}; then pupil, heart; then bladder, gut; last {stomach acid}.",
{p:"A dose under 0.5 mg can slow the pulse for a short time, by blocking M1 receptors on the nerve ending that normally limit acetylcholine release."}]],
["Poisoning",[
"{Hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter}, full as a flask.",
"Cause: datura seeds, antihistamine, tricyclic, eye drops in a child.",
"Treat: cool, benzodiazepine, catheter; {physostigmine} 1 to 2 mg slowly if severe, but {not} in tricyclic poisoning with wide QRS (arrest)."]],
["Choose by organ",[
{t:[["Site","Drug","Use"],[["Eye","TROPICAMIDE (shortest, 4 to 6 h)","Look at the fundus"],["Eye","ATROPINE (7 to 10 days)","Refraction under 5 years; uveitis"],["Eye","Homatropine, cyclopentolate","1 to 3 days; 1 day"],["Lung","IPRATROPIUM (short), TIOTROPIUM, glycopyrronium, umeclidinium (long)","COPD; severe asthma"],["Bladder","OXYBUTYNIN, solifenacin, darifenacin (M3), tolterodine, trospium (not in brain)","Urge"],["Gut","Hyoscine butylbromide, dicyclomine","Colic"],["Travel","HYOSCINE patch","4 hours before"],["Heart","ATROPINE 1 mg, repeat to 3 mg","Slow pulse"],["Brain","TRIHEXYPHENIDYL, benztropine, biperiden","Drug-induced parkinsonism, dystonia"],["Before surgery","GLYCOPYRRONIUM","Dries; not in brain"],["Stomach","Pirenzepine","M1, old"]]]},
"{Tiotropium} leaves M3 slowly: once a day."]],
["Do not give",[
"{Angle-closure glaucoma, big prostate, blocked bowel, myasthenia, fast rhythms, dementia}.",
{t:[["Drug with hidden anticholinergic effect","Problem in old people"],[["Amitriptyline","Falls, confusion"],["Chlorphenamine, promethazine","Drowsy"],["Clozapine, olanzapine","Bowel stops"],["Disopyramide","Retention"],["Oxybutynin","Memory"]]]},
"For urge in the old prefer {mirabegron or vibegron} (beta 3 agonist): mirabegron can raise blood pressure."]],
["Atropine as antidote and in slow pulse",[
"Organophosphate, carbamate, muscarinic mushroom, too much neostigmine.",
{r:[["Slow pulse with low pressure","Atropine 1 mg IV every 3 to 5 min to 3 mg"],["No response","Pacing, adrenaline 2 to 10 µg/min or dopamine 5 to 20 µg/kg/min"],["Transplanted heart","Atropine fails: no vagus; use isoprenaline"],["Block below the bundle (Mobitz II, wide QRS)","Atropine often fails: pace"]]},
"Atropine is no longer part of cardiac arrest care."]],
["Case: the child from the field",[
"Three children, 6 to 9 years, run about, pick at the air, have wide pupils, red dry skin and fever 39.5. They ate seeds from a {thorny green fruit}.",
{r:[["Diagnosis","Datura: atropine, hyoscine"],["Tell it from heat stroke, fits, encephalitis","Dry, pupils wide, bladder full"],["Do","Cool, catheter, ECG, midazolam"],["Charcoal","If within an hour or two (gut is slow, so later may help)"],["Physostigmine","If wild or with fast rhythm, ECG normal"],["Tell the family","Pupils may stay wide for days"]]},
{x:"Pupil wide and does not shrink with 1% pilocarpine: drops of atropine. Pupil wide from III nerve palsy: shrinks with it."}]]],
q:[
["The effect most resistant to atropine is on","Stomach acid","Saliva","Sweat","Pupil","It needs high doses, so it is of no use in ulcers."],
["Shortest-acting drops to widen the pupil","Tropicamide","Atropine","Homatropine","Cyclopentolate","4 to 6 hours."],
["For acute dystonia after metoclopramide give","Benztropine or promethazine by injection","Levodopa","Haloperidol","Propranolol tablets for 3 days","Relief within minutes."],
["Old man with urge incontinence and poor memory. Better choice","Mirabegron","Oxybutynin","Tolterodine","Amitriptyline","Beta 3 agonist has no anticholinergic load."],
["Physostigmine must be avoided in poisoning with","Tricyclic antidepressant and wide QRS","Datura","Atropine eye drops taken by a child","Antihistamine","Asystole has been reported."],
["Drug of choice to stop travel sickness","Hyoscine","Ondansetron","Domperidone","Metoclopramide","It blocks the vestibular pathway."],
["Slow pulse in a heart transplant patient. Use","Isoprenaline","Atropine","Neostigmine","Digoxin","The vagus is cut."],
["Dry mouth but clear mind is expected from which bladder drug?","Trospium","Oxybutynin","Scopolamine","Benztropine","A quaternary amine."]
]};
FULL["adrenergic"]={n:[
["Making and ending the signal",[
{r:[["Tyrosine","Tyrosine hydroxylase: RATE-LIMITING; blocked by metyrosine"],["Dopa, dopamine","In the cytoplasm"],["Into the vesicle","VMAT; blocked by RESERPINE"],["Noradrenaline","Dopamine beta hydroxylase, in the vesicle"],["Release","Blocked by guanethidine; forced by tyramine, amphetamine"],["End","REUPTAKE (main); blocked by cocaine, tricyclic. MAO and COMT later"]]},
{t:[["Receptor","Main effects"],[["Alpha 1","Vessels narrow, pupil wide, bladder neck tight"],["Alpha 2","Less noradrenaline, less insulin, drowsy"],["Beta 1","Heart, renin"],["Beta 2","Bronchi, vessels, uterus relax; glucose up; potassium into cells; tremor"],["Beta 3","Fat; bladder relaxes"],["D1","Kidney and gut vessels open"]]]}]],
["The drugs side by side",[
{t:[["Drug","Alpha 1","Beta 1","Beta 2","Pressure, pulse"],[["ADRENALINE low","+","+++","+++","Systolic up, diastolic down, pulse up"],["ADRENALINE high","+++","+++","++","Both up"],["NORADRENALINE","+++","++","0","Both up; pulse DOWN by reflex"],["ISOPRENALINE","0","+++","+++","Diastolic down, pulse up"],["DOPAMINE 2 to 5","D1","","","Kidney flow; does not save kidneys"],["DOPAMINE 5 to 10","","++","","Output up"],["DOPAMINE over 10","+++","++","","Narrow"],["DOBUTAMINE","+","+++","+","Output up, pressure same"],["PHENYLEPHRINE","+++","0","0","Up; pulse down"]]]},
"{Dale}: adrenaline after an alpha blocker makes pressure {fall} (only beta 2 left)."]],
["Shock: which one",[
{t:[["Shock","First choice"],[["SEPTIC","NORADRENALINE (MAP 65); add VASOPRESSIN 0.03 U/min, then adrenaline; hydrocortisone 200 mg a day"],["CARDIOGENIC","NORADRENALINE; DOBUTAMINE for output"],["ANAPHYLACTIC","ADRENALINE IM 0.5 mg"],["Spinal anaesthesia","PHENYLEPHRINE, ephedrine"],["Arrest","ADRENALINE 1 mg every 3 to 5 min"],["Haemorrhage","Blood, not vasopressor"]]]},
"{SOAP II}: dopamine gave more arrhythmia than noradrenaline. Leak into the skin: inject {phentolamine}."]],
["Selective drugs",[
{t:[["Drug","Acts on","Use"],[["SALBUTAMOL, terbutaline","Beta 2","Asthma; high potassium; delays labour (nifedipine preferred)"],["Salmeterol, formoterol","Long beta 2","Asthma with steroid"],["CLONIDINE","Alpha 2","Hypertension, opioid withdrawal; REBOUND"],["METHYLDOPA","Alpha 2","Pregnancy; positive Coombs, hepatitis"],["DEXMEDETOMIDINE","Alpha 2","Sedation, wakes easily"],["TIZANIDINE","Alpha 2","Spasticity"],["BRIMONIDINE, apraclonidine","Alpha 2","Glaucoma"],["MIDODRINE","Alpha 1","Postural low pressure"],["XYLOMETAZOLINE","Alpha","Nose; over 5 to 7 days: RHINITIS MEDICAMENTOSA"],["FENOLDOPAM","D1","Hypertensive emergency, kidney"]]]}]],
["Indirect drugs",[
"{Ephedrine}: mixed; tachyphylaxis. {Amphetamine, methylphenidate}: ADHD, narcolepsy; less hunger, poor growth. {Atomoxetine}: not a stimulant. {Cocaine}: blocks reuptake; chest pain: benzodiazepine, nitrate, {avoid beta blocker}.",
"{Tyramine (cheese) reaction}: with MAO inhibitor; crisis; {phentolamine}.",
"Alpha blockers: {prazosin, doxazosin} (first-dose faint: give at night), {tamsulosin} (alpha 1A, prostate; floppy iris in cataract surgery), {phenoxybenzamine} (irreversible, phaeochromocytoma)."]],
["Case: septic shock at 3 am",[
"Woman of 62, urine infection, pressure 74/40, lactate 5.2, pulse 122.",
{r:[["First hour","Cultures, broad antibiotic, 30 mL/kg balanced crystalloid"],["Still MAP 52","Noradrenaline now, by a good arm vein if no central line"],["At 0.25 to 0.5 µg/kg/min","Add vasopressin, not more noradrenaline"],["Heart weak on echo","Dobutamine, or adrenaline"],["Still on vasopressor after 4 h","Hydrocortisone 50 mg every 6 h"],["Follow","Lactate, capillary refill, urine"]]},
{p:"Vasopressin acts on V1 receptors, which still work in acid blood when alpha receptors have tired."}]]],
q:[
["First-line vasopressor in septic shock","Noradrenaline","Dopamine","Phenylephrine","Adrenaline","Target MAP 65 mmHg."],
["Pulse falls after noradrenaline because of","Baroreceptor reflex","Direct M2 action","Beta 1 block","Alpha 2 in the heart","Pressure rises, vagus fires."],
["After phentolamine, adrenaline makes pressure","Fall","Rise more","Stay the same","Rise then stay up","Dale reversal through beta 2."],
["Route and dose for anaphylaxis in an adult","0.5 mg IM in the thigh","1 mg IV push","0.5 mg subcutaneous","0.1 mg IM","1 in 1000 solution, 0.5 mL."],
["Noradrenaline has leaked under the skin of the hand. Inject","Phentolamine","Lidocaine","Hyaluronidase","Heparin","Alpha block opens the vessels."],
["Blocked nose for 3 weeks despite xylometazoline six times a day. Cause","Rebound congestion","Allergy","Polyps","Infection","Stop it; use a steroid spray."],
["Drug that raises output with little change in pressure in cardiogenic shock","Dobutamine","Phenylephrine","Noradrenaline","Midodrine","Beta 1 mainly."],
["Rebound hypertension follows sudden stop of","Clonidine","Amlodipine","Ramipril","Thiazide","Restart it, or give labetalol with an alpha block."],
["Floppy iris at cataract surgery is linked with","Tamsulosin","Finasteride","Timolol","Pilocarpine","Tell the surgeon."]
]};
FULL["beta"]={n:[
["Sort them",[
{t:[["Group","Drugs","Point"],[["Non-selective","PROPRANOLOL, nadolol, timolol, sotalol","Beta 1 and 2"],["BETA 1 selective","METOPROLOL, ATENOLOL, BISOPROLOL, esmolol, NEBIVOLOL, betaxolol","Selectivity is lost at high dose"],["With alpha block","LABETALOL, CARVEDILOL","Vessels open"],["Partial agonist (ISA)","PINDOLOL, acebutolol","Less slow pulse; not after infarct"],["Nitric oxide","NEBIVOLOL",""],["Shortest","ESMOLOL, 9 minutes","Theatre, dissection"],["Longest","NADOLOL",""]]]},
{t:[["Fat-soluble","Water-soluble"],[["Propranolol, metoprolol","Atenolol, nadolol, sotalol"],["Liver; brain: bad dreams","Kidney: cut the dose"]]]}]],
["What they do",[
{t:[["Organ","Effect"],[["Heart","Slower, weaker, slow AV node; less oxygen used"],["Kidney","Less renin"],["Lung","Spasm (beta 2)"],["Vessels","Narrow at first; cold hands"],["Metabolism","Hides signs of low sugar except SWEATING; TG up, HDL down"],["Eye","Less aqueous"]]]}]],
["Uses",[
{t:[["Condition","Drug, why"],[["Angina, after infarct","Metoprolol, bisoprolol"],["HEART FAILURE, low EF","CARVEDILOL, BISOPROLOL, METOPROLOL SUCCINATE (nebivolol in the old): start low, when dry"],["Atrial fibrillation","Metoprolol: rate"],["DISSECTION","ESMOLOL, labetalol FIRST"],["Hypertension in PREGNANCY","LABETALOL"],["Thyroid storm","PROPRANOLOL (blocks T4 to T3)"],["VARICES","Propranolol, nadolol, CARVEDILOL"],["Migraine prevention","Propranolol, metoprolol"],["Essential TREMOR, stage fright","PROPRANOLOL"],["GLAUCOMA","TIMOLOL"],["Hypertrophic cardiomyopathy, long QT","Propranolol, nadolol"],["Haemangioma of infancy","PROPRANOLOL"],["Phaeochromocytoma","AFTER alpha block"]]]},
"Not first line for simple hypertension: weaker protection from stroke (atenolol)."]],
["Harm and when not to",[
"{Asthma} (absolute for non-selective), slow pulse under 50, {second or third degree block}, wet acute heart failure, severe leg ischaemia with rest pain, cocaine chest pain, Prinzmetal angina.",
"COPD and mild claudication: beta 1 selective is allowed and often useful.",
"Never with {verapamil or diltiazem} IV: arrest. {Do not stop suddenly}.",
{t:[["Interaction","Result"],[["Insulin","Hidden low sugar"],["Verapamil","Block"],["Adrenaline for anaphylaxis","Works poorly: GLUCAGON"],["NSAID","Less effect on pressure"],["Fluoxetine","Raises metoprolol (2D6)"]]]}]],
["Overdose",[
{r:[["Slow, low pressure, low sugar; fits with propranolol","Wide QRS: sodium bicarbonate"],["Fluids, atropine","Often not enough"],["GLUCAGON 5 to 10 mg IV","Raises cAMP without the beta receptor; vomiting"],["HIGH-DOSE INSULIN 1 U/kg, then 1 to 10 U/kg/h with glucose","Main treatment now"],["Vasopressor, lipid, pacing, ECMO",""]]}]],
["Case: which one for whom",[
{t:[["Patient","Choice"],[["Man of 58, EF 30%, dry, pulse 84","Bisoprolol 1.25 mg, double every 2 weeks to 10 mg"],["Woman of 26, 30 weeks, 158/104","Labetalol 100 to 200 mg twice a day"],["Girl of 19, fast heart and tremor before exams","Propranolol 10 to 40 mg an hour before; ask about asthma first"],["Man of 45 with cirrhosis, big varices","Carvedilol 6.25 mg twice a day; stop if systolic is under 90"],["Man of 64, tearing chest pain, 200/110","Esmolol, then nitroprusside"],["COPD with angina","Bisoprolol"]]]},
{p:"In failure the heart is driven by noradrenaline until beta receptors vanish and cells die. A small dose lets receptors return. So the ejection fraction falls a little in the first weeks and rises over 3 to 6 months."},
{x:"All beta blockers end in -olol, but the ones that also block alpha end in -alol (labetalol) or -ilol (carvedilol)."}]]],
q:[
["Beta blockers proven to prolong life in heart failure include","Carvedilol","Atenolol","Propranolol","Pindolol","With bisoprolol and metoprolol succinate."],
["Sign of low sugar that is not hidden by a beta blocker","Sweating","Tremor","Palpitation","Hunger from adrenaline","It is cholinergic."],
["Safest for a hypertensive crisis in pregnancy","Labetalol","Atenolol","Nitroprusside","Enalapril","Hydralazine and nifedipine are the other choices."],
["Antidote in propranolol poisoning with shock","Glucagon or high-dose insulin","Atropine in repeated doses","Isoprenaline only","Naloxone","Both raise contraction without the beta receptor."],
["Which has the shortest action?","Esmolol","Metoprolol","Propranolol","Nadolol","Red cell esterase breaks it."],
["In phaeochromocytoma, propranolol given first causes","A rise in pressure","A fall in pressure","Hypoglycaemia","No change","Alpha narrowing is left unopposed."],
["Preferred beta blocker in a man with COPD after infarct","Bisoprolol","Propranolol","Nadolol","Sotalol","Beta 1 selective."],
["Which must not be combined IV with metoprolol?","Verapamil","Amlodipine","Ramipril","Furosemide","Both slow the AV node."]
]};
FULL["antihtn"]={n:[
["Who, when, target",[
"Hypertension: {140/90} or more in clinic on two visits (home 135/85, 24 hour 130/80). America 2017 and 2025: 130/80. Europe 2024: {elevated} 120 to 139 / 70 to 89.",
"Target: under {130/80} for most if tolerated; under 140 in the very old or frail. India IHCI: under 140/90 for all, under 130/80 with diabetes or high risk.",
"Start two drugs in one tablet if 140/90 or more (one in frail or old over 85)."]],
["First line: A, C, D",[
{t:[["Class","Best for","Harm","Avoid"],[["ACE inhibitor (-pril)","Diabetes with protein, heart failure, after infarct","COUGH (10 to 20%), high K, ANGIO-OEDEMA, creatinine rise up to 30% accepted","PREGNANCY, both renal arteries narrow"],["ARB (-sartan)","Same, no cough","High K","Same"],["Calcium blocker (amlodipine)","Old, Black, isolated systolic, pregnancy (nifedipine), Raynaud","ANKLE SWELLING, flush, gums","Aortic stenosis, heart failure (verapamil, diltiazem)"],["Thiazide-like (CHLORTALIDONE, indapamide)","Old, Black, stones, thin bones","Low Na, low K, high sugar, uric acid, Ca","Gout, GFR under 30 (chlortalidone still works)"]]]},
"Never ACE inhibitor {with} ARB. Best pairs: A + C, A + D. Third step: A + C + D. {Resistant}: add {SPIRONOLACTONE 25 mg} (PATHWAY-2); check pills, NSAID, sleep apnoea, aldosterone. New: aprocitentan, baxdrostat, lorundrostat; zilebesiran (injection)."]],
["Other groups",[
{t:[["Drug","Use","Harm"],[["Beta blocker","With angina, failure, AF, pregnancy","See beta blockers"],["METHYLDOPA","Pregnancy","Coombs, low mood, hepatitis"],["HYDRALAZINE","Pregnancy crisis; + nitrate in Black heart failure","LUPUS, fast pulse"],["MINOXIDIL","Last resort; hair","Fluid, HAIR, pericardial fluid"],["Clonidine","","Rebound, dry mouth"],["Prazosin","Prostate","First dose faint"]]]},
"Calcium blockers: dihydropyridines act on {vessels}; {verapamil} on the heart (constipation); diltiazem between."]],
["Crisis",[
"Over 180/120 {with} organ damage = emergency: IV, lower mean by {20 to 25% in the first hour}, then 160/100 in 2 to 6 hours. Without damage = urgency: tablets, over a day or two. Never nifedipine under the tongue.",
{t:[["Setting","Drug","Aim"],[["Most, brain","LABETALOL, NICARDIPINE, clevidipine","25%"],["DISSECTION","ESMOLOL + nitroprusside","Systolic under 120, pulse under 60, in 20 minutes"],["Lung oedema, infarct","NITROGLYCERIN + furosemide",""],["ECLAMPSIA","Labetalol, hydralazine, oral nifedipine","140 to 150 / 90 to 100"],["PHAEO","Phentolamine",""],["Ischaemic STROKE","Leave unless over 220/120; under 185/110 for clot-dissolving",""],["Brain BLEED","130 to 150 within an hour",""]]]},
"{Nitroprusside}: NO, light-sensitive; over 2 µg/kg/min or 48 hours: {cyanide}: hydroxocobalamin, thiosulfate."]],
["Choose for the patient",[
{t:[["Patient","First","Not"],[["Diabetes + protein","ACE or ARB",""],["GOUT","LOSARTAN, amlodipine","Thiazide"],["ASTHMA","Amlodipine","Beta blocker; ACE cough confuses"],["PREGNANCY","Labetalol, nifedipine, methyldopa","ACE, ARB, spironolactone, atenolol"],["PROSTATE","Add tamsulosin or doxazosin",""],["Stones, thin bones","Thiazide",""],["Migraine","Candesartan, beta blocker",""],["Heart failure","ARNI, beta, MRA, SGLT2","Verapamil, diltiazem"]]]}]],
["Case: three tablets and still 164/98",[
{r:[["True?","Home readings: 158/94. Yes"],["Taking them?","Pill count, cost, side effects"],["Something raising it?","Diclofenac, decongestant, pill, liquorice, salt"],["Right drugs, full dose?","Change hydrochlorothiazide 12.5 to chlortalidone 12.5 to 25"],["Second cause?","K 3.2 without good reason: aldosterone to renin; snoring: sleep study; bruit: renal artery"],["Fourth drug","Spironolactone 25 mg if K under 4.5 and GFR over 45"]]},
{x:"Creatinine up to 30% higher after an ACE inhibitor is expected. Stop only if more, or potassium over 5.5 to 6."}]]],
q:[
["Best first drug in a diabetic with albumin in urine","Ramipril","Amlodipine","Atenolol","Chlortalidone","Lowers glomerular pressure."],
["Fourth drug of choice in resistant hypertension","Spironolactone","Clonidine","Minoxidil","Hydralazine","PATHWAY-2."],
["Dry cough on enalapril. Change to","Telmisartan","Lisinopril","Codeine","Ramipril","ARBs do not raise bradykinin."],
["Hypertension with gout: the best ARB is","Losartan","Valsartan","Candesartan","Irbesartan","It helps the kidney pass urate."],
["Mean pressure in most hypertensive emergencies should fall in the first hour by","20 to 25%","50%","To normal","5%","Faster falls cause stroke."],
["Ankle swelling with amlodipine is reduced by adding","An ACE inhibitor","Furosemide","Hydralazine","Another calcium blocker","It opens the venous side too."],
["Hair growth on the face of a woman on treatment. The drug is","Minoxidil","Methyldopa","Prazosin","Hydralazine","It opens potassium channels."],
["Nitroprusside for 3 days: confusion, acid blood, bright red venous blood. Give","Hydroxocobalamin","Methylene blue","Naloxone","Bicarbonate only","Cyanide poisoning."],
["A woman planning pregnancy takes telmisartan. Change to","Labetalol","Losartan","Enalapril","Aliskiren","All blockers of the renin system harm the fetus."]
]};
FULL["antianginal"]={n:[
["The idea",[
"Angina is demand over supply. Demand: {rate, contraction, wall tension}. Supply: diastole time, coronary flow.",
{t:[["Drug","Preload","Afterload","Rate","Contraction"],[["Nitrate","DOWN","Slight down","Up (reflex)","Up (reflex)"],["Beta blocker","Slight up","Down","DOWN","DOWN"],["Amlodipine","","DOWN","Slight up",""],["Verapamil","","Down","DOWN","DOWN"],["Ivabradine","","","DOWN",""]]]},
"Nitrate + beta blocker: each cancels the other's fault."]],
["Nitrates",[
{r:[["Nitrate","Turned to NITRIC OXIDE (needs SH groups; aldehyde dehydrogenase 2)"],["Guanylate cyclase","cGMP up"],["Myosin light chain phosphatase","Smooth muscle relaxes"],["VEINS far more than arteries","Preload falls; also opens large coronaries"]]},
{t:[["Form","Starts","Use"],[["GTN under tongue 0.5 mg, spray","1 to 2 min","Attack; or before effort"],["ISDN under tongue","3 to 5 min",""],["ISMN oral","No first pass","Prevention"],["Patch","","Off at night"],["IV GTN","","Acute coronary, lung oedema"]]]},
"{Tolerance}: leave 8 to 12 hours free each day. Monday headache in dynamite workers.",
"Harm: headache, faint, flush, methaemoglobin. {Never with sildenafil (24 h) or tadalafil (48 h)}, in right ventricular infarct, severe aortic stenosis, hypertrophic obstruction, systolic under 90.",
"Attack plan: sit, 1 dose; again at 5 minutes; if pain lasts, {call for help}."]],
["The rest",[
{t:[["Drug","How","Note"],[["Metoprolol, bisoprolol","Beta 1","First line; aim pulse 55 to 60"],["AMLODIPINE","L-type calcium","Add to beta blocker"],["VERAPAMIL, DILTIAZEM","Heart and vessels","If no beta blocker; not with it; not in low EF"],["IVABRADINE","Funny current (If)","Sinus rhythm, pulse over 70; light flashes"],["RANOLAZINE","Late sodium current","No change in pulse or pressure; long QT; good in diabetes"],["NICORANDIL","K-ATP opener + nitrate","Mouth and anal ULCERS"],["TRIMETAZIDINE","Blocks fat burning (3-KAT)","Parkinson-like signs"]]]},
"{Prinzmetal} (night, ST up, smoking): calcium blocker + nitrate; {no} non-selective beta blocker."]],
["Drugs that prolong life",[
"Relief drugs above mostly do not. These do: {aspirin 75 mg, high-dose statin, ACE inhibitor (diabetes, hypertension, low EF), beta blocker after infarct with EF under 50%}, stop smoking. Colchicine 0.5 mg lowers events in chronic disease. Low-dose rivaroxaban 2.5 mg twice a day + aspirin if high risk and low bleeding risk.",
"After an infarct with EF {50% or more} a beta blocker gave no benefit in five pooled trials (2025). With EF 40 to 49% it still cuts events by about a quarter, and under 40% it is essential."]],
["Acute coronary syndrome",[
{r:[["ECG in 10 minutes","ST up?"],["ASPIRIN 300 mg chewed","Now"],["Second antiplatelet","Ticagrelor 180 or prasugrel 60; clopidogrel 300 to 600 if lysed"],["Heparin","Until treated"],["ST UP","PCI within 120 min; else TENECTEPLASE within 10 min, then angiogram in 2 to 24 h"],["No ST rise","High risk (troponin): angiogram within 24 h; very ill: 2 h"],["Then","Statin 80 mg, ACE, beta blocker"]]},
"{MONA is out of date}: oxygen only if under 90%; morphine only for severe pain (slows antiplatelet uptake).",
{x:"Inferior infarct with clear lungs, high neck veins and low pressure = right ventricle. Give FLUID, no nitrate, no morphine."}]],
["Case: pain on the second flight of stairs",[
"Man of 61, diabetic, pain on effort for 3 months, EF 55%, pulse 88, 146/88. He also takes tadalafil at times.",
{r:[["Today","Aspirin, atorvastatin 40 to 80, bisoprolol 2.5 mg, ramipril"],["GTN spray","Teach use, and never within 48 hours of tadalafil"],["Still pain at 6 weeks","Add amlodipine 5 mg"],["Still pain","Ranolazine or long nitrate; CT or invasive angiogram"],["Bypass or stent","Left main, three vessels with diabetes (bypass better: FREEDOM), or pain despite drugs"]]}]]],
q:[
["Nitrates relieve angina mainly by","Lowering preload","Raising coronary flow alone","Slowing the heart","Weakening contraction","Veins open and wall tension falls."],
["Which drug slows the sinus node by the funny current?","Ivabradine","Ranolazine","Nicorandil","Verapamil","No use in atrial fibrillation."],
["Tolerance to nitrate is prevented by","A nitrate-free period each day","Raising the dose","Adding hydralazine in all","Changing brand","8 to 12 hours."],
["Safe gap between tadalafil and nitrate is","48 hours","6 hours","12 hours","24 hours","24 hours for sildenafil."],
["Painful mouth ulcers in a man treated for angina. Drug","Nicorandil","Ranolazine","Ivabradine","Amlodipine","Stop it; ulcers heal in weeks."],
["Chest pain at 4 am with ST rise that goes in minutes; clean coronaries. Prevent with","Diltiazem","Propranolol","Ivabradine","Ranolazine","Vasospasm."],
["Inferior infarct, pressure 80/50, clear lungs. Give","IV fluid","GTN","Furosemide","Morphine","Right ventricle needs filling."],
["Nitrate and beta blocker are combined since the beta blocker stops","Reflex fast pulse","Headache","Tolerance","Methaemoglobin","And the nitrate stops the ventricle from enlarging."]
]};
FULL["hf-dig"]={n:[
["Four pillars",[
"For EF {40% or less}: start all four within weeks, low doses, then raise.",
{t:[["Pillar","Drug","Watch"],[["1 ARNI (or ACE, ARB)","SACUBITRIL-VALSARTAN 24/26 to 97/103 mg twice a day","Pressure, K; 36 h gap from ACE: ANGIO-OEDEMA"],["2 Beta blocker","CARVEDILOL, BISOPROLOL, METOPROLOL SUCCINATE","Start when dry"],["3 MRA","SPIRONOLACTONE, EPLERENONE 25 to 50","K over 5.5, creatinine; breast"],["4 SGLT2","DAPAGLIFLOZIN, EMPAGLIFLOZIN 10 mg","Thrush, ketoacidosis; also works in EF over 40%"]]]},
"All four together cut deaths by about {60 to 70%} against none (model estimates).",
"{EF over 50%}: SGLT2 inhibitor for all; finerenone; diuretic; semaglutide or tirzepatide if obese."]],
["Added drugs",[
{t:[["Drug","For whom"],[["FUROSEMIDE, torasemide","Fluid: relief only"],["IVABRADINE","Sinus, pulse 70 or more on full beta blocker, EF 35% or less"],["HYDRALAZINE + NITRATE","Black patients on full treatment; or no ACE possible (kidney)"],["VERICIGUAT","Recent admission; guanylate cyclase"],["DIGOXIN","Still in hospital often; atrial fibrillation"],["IV iron","Ferritin under 100, or under 300 with saturation under 20%"],["Devices","ICD: EF 35% or less after 3 months; CRT: LBBB, QRS 150 or more"]]]},
"Avoid: {NSAID, verapamil, diltiazem, pioglitazone, saxagliptin, most antiarrhythmics except amiodarone}."]],
["Digoxin",[
{r:[["Blocks Na/K ATPase","Sodium inside rises"],["Na/Ca exchanger slows","CALCIUM stays: stronger beat"],["Vagus up","AV node slow: rate control at rest"]]},
"Half-life {36 to 40 hours}; kidney; Vd about 500 L. Level {0.5 to 0.9 ng/mL}, taken 6 or more hours after a dose. Lowers admissions, not deaths (DIG).",
"ECG at normal dose: {scooped ST (reverse tick)}, short QT, long PR."]],
["Digoxin poisoning",[
{t:[["More likely with","Why"],[["LOW POTASSIUM, low Mg, high Ca","Binds more"],["Kidney failure, old","Leaves slowly"],["AMIODARONE, VERAPAMIL, QUINIDINE, clarithromycin","P-glycoprotein blocked: halve the dose"],["Thiazide, furosemide","Low K"]]]},
"First: {no appetite, nausea}. {Yellow-green vision}, confusion. Rhythm: {ventricular ectopics (commonest)}, bigeminy; {atrial tachycardia with block} (typical); bidirectional VT.",
{r:[["Stop; ECG, K, Mg, level",""],["FAB (DigiFab)","K over 5 to 5.5, dangerous rhythm, over 10 mg taken (adult), level over 10 to 15"],["Slow pulse","Atropine"],["Ventricular","Lidocaine, phenytoin"],["Avoid","Cardioversion, calcium (old warning)"]]},
{p:"In acute poisoning the pump stops, so potassium leaves cells: HIGH K tells how bad it is. In long use it is LOW K that brings toxicity on."}]],
["Acute failure",[
{t:[["Warm or cold, wet or dry","Do"],[["WARM, WET (most)","Sit up, oxygen, FUROSEMIDE IV (2.5 x home dose), nitrate if systolic over 110"],["COLD, WET","Dobutamine, noradrenaline, then diuretic"],["COLD, DRY","Fluid with care"],["Lungs full, tired","CPAP: fewer tubes"]]]},
"{Milrinone}: PDE3, opens vessels; for patients on beta blocker. {Levosimendan}: calcium sensitiser. Long inotrope use raises deaths. Morphine: avoid as routine."]],
["Case: raising the doses",[
"Man of 54, EF 28%, 104/66, pulse 82, K 4.6, creatinine 1.2, on furosemide 40.",
{r:[["Week 0","Dapagliflozin 10, bisoprolol 1.25, spironolactone 12.5 to 25"],["Week 1","K, creatinine; ramipril 1.25 or ARNI 24/26"],["Week 2 to 8","Double one at a time; low pressure without symptoms is not a reason to stop"],["Dizzy","Cut furosemide first"],["K 5.6","Halve spironolactone, or add patiromer"],["Month 3","Echo: EF still 30%: ICD"]]},
{x:"Do not stop beta blocker in a mild flare. Halve it if signs of low output, stop in shock."}]]],
q:[
["Drug that treats heart failure with preserved EF and lowers admissions","Dapagliflozin","Digoxin","Bisoprolol","Ivabradine","DELIVER; EMPEROR-Preserved."],
["Sacubitril raises natriuretic peptides by blocking","Neprilysin","ACE","AT1","Renin","So BNP rises; follow NT-proBNP."],
["The rhythm most typical of digoxin poisoning","Atrial tachycardia with block","Atrial flutter with 2:1 block","Mobitz II","Torsades","Ectopics are commonest."],
["Which makes digoxin poisoning more likely?","Low potassium","High potassium","Low calcium","High magnesium","Less competition at the pump."],
["Digoxin level doubles after adding","Amiodarone","Metoprolol","Ramipril","Rifampicin","Halve the digoxin dose."],
["Best marker for antibody treatment in acute digoxin overdose","High potassium","Vomiting","Yellow vision","Level at 1 hour","Over 5 to 5.5 mmol/L."],
["Wait how long after enalapril before sacubitril-valsartan?","36 hours","6 hours","12 hours","7 days","Risk of angio-oedema."],
["Drug to avoid in heart failure","Pioglitazone","Empagliflozin","Metformin","Semaglutide","It holds salt and water."],
["Digoxin in the DIG trial","Cut admissions but not deaths","Cut deaths","Raised deaths in all","Had no effect","So it is an added drug."]
]};
FULL["antiarr"]={n:[
["Vaughan Williams",[
{t:[["Class","Blocks","Action potential","Drugs"],[["Ia","Na (middle), K","LONGER","QUINIDINE, PROCAINAMIDE, disopyramide: Double Quarter Pounder"],["Ib","Na (weak, fast off)","SHORTER","LIDOCAINE, MEXILETINE (phenytoin): Lettuce, Mayo"],["Ic","Na (strong, slow off)","Same","FLECAINIDE, PROPAFENONE: Fries Please"],["II","Beta","","Metoprolol, esmolol"],["III","K","LONGER","AMIODARONE, sotalol, dofetilide, ibutilide, dronedarone"],["IV","Ca","","VERAPAMIL, DILTIAZEM"],["Others","","","ADENOSINE, magnesium, digoxin, ivabradine"]]]},
"{Use dependence}: more block at faster rates (Ic). {Reverse}: sotalol, more at slow rates, so torsades comes when slow."]],
["Drug by drug",[
{t:[["Drug","Use","Harm"],[["QUINIDINE","Brugada","Diarrhoea, CINCHONISM, torsades"],["PROCAINAMIDE","WPW with AF; VT","LUPUS"],["LIDOCAINE","VT after infarct","Fits, confusion"],["FLECAINIDE","AF in a NORMAL heart: pill in the pocket","CAST: DEATHS after infarct"],["SOTALOL","AF, VT","Torsades; kidney"],["ADENOSINE","SVT: 6, 12, 18 mg FAST","Flush, tight chest, 10 seconds; ASTHMA; theophylline blocks, dipyridamole boosts"],["MAGNESIUM 2 g","TORSADES","Weak reflexes"],["VERAPAMIL","SVT, rate","Constipation; not in VT, WPW-AF, low EF"]]]}]],
["Amiodarone",[
"All four classes; 40% {iodine}; half-life about {50 days (up to 100)}; Vd huge.",
{t:[["Organ","Harm","Test"],[["LUNG","Fibrosis (worst)","X-ray, DLCO at start"],["THYROID","HYPO (more), hyper","TSH every 6 months"],["LIVER","ALT up","Every 6 months"],["EYE","Corneal whorls (nearly all, harmless); optic neuropathy","If sight changes"],["SKIN","Sun rash, BLUE-GREY","Sunscreen"],["HEART","Slow; long QT, rarely torsades",""],["Nerve","Tremor, neuropathy",""]]]},
"Raises {warfarin (cut by a third to half), digoxin (halve), simvastatin (20 mg most)}. Safest rhythm drug in heart failure. Dronedarone: no iodine; not in failure or permanent AF."]],
["Treat the rhythm",[
{r:[["Unstable: low pressure, chest pain, faint, lung oedema","SHOCK, synchronised (VF, pulseless VT: not synchronised)"],["Narrow, regular","Modified VALSALVA, ADENOSINE, then verapamil; ablate later"],["Narrow, irregular: AF","Rate: beta blocker, diltiazem; low EF: amiodarone, digoxin"],["Wide, regular","VT until proved: AMIODARONE 150 mg or PROCAINAMIDE"],["Wide, irregular","WPW + AF: PROCAINAMIDE, ibutilide or shock; NO AV node blocker"],["TORSADES","MAGNESIUM; pace fast; isoprenaline; stop drug; K over 4.5"]]}]],
["Atrial fibrillation",[
"Stroke first: {CHA2DS2-VA} (2024 Europe drops sex): 2 or more: DOAC; 1: consider. Cardiac failure, Hypertension, Age 75 (2), Diabetes, Stroke (2), Vascular, Age 65 to 74.",
"Under {24 hours} (older: 48): cardiovert; longer: 3 weeks of anticoagulant or TOE first; {4 weeks after} for all.",
{t:[["Heart","Keep rhythm with"],[["Normal","Flecainide, propafenone (with beta blocker), dronedarone"],["Coronary disease","Sotalol, dronedarone"],["Heart failure","AMIODARONE; ABLATION better"]]]},
"Early rhythm control within a year lowers events (EAST). Ablation is first line in paroxysmal AF for many."]],
["Case: 190 a minute",[
"Woman of 27, sudden pounding heart, 190, regular, narrow, 118/76.",
{r:[["Blow into a syringe 15 seconds, then lie flat with legs up","Works in over 40%"],["Adenosine 6 mg, big vein, with flush","Warn: feeling of doom for seconds"],["Still going","12 mg"],["After it stops","ECG: short PR, delta wave"],["So","WPW: refer for ablation; no digoxin or verapamil if AF comes"]]},
{p:"In WPW with AF, block of the AV node sends all impulses down the bundle of Kent, which has no brake. The ventricle may go at 300 and fibrillate."},
{x:"Old man after an infarct with a wide regular rhythm at 160: it is VT. Verapamil can kill him."}]]],
q:[
["Drug of choice to stop a stable narrow regular tachycardia","Adenosine","Amiodarone","Digoxin","Lidocaine","After the modified Valsalva."],
["Class Ic drugs are forbidden after","Myocardial infarction","Pneumonia","Thyroid surgery","Ablation","CAST trial."],
["Torsades de pointes is treated with","Magnesium sulfate","Amiodarone","Procainamide","Sotalol","The others lengthen QT."],
["Drug that lengthens the action potential and contains iodine","Amiodarone","Sotalol","Dofetilide","Ibutilide","Check thyroid, lung, liver."],
["Irregular wide complex rhythm at 220 in a young man with known WPW, stable. Give","Procainamide","Verapamil","Digoxin","Adenosine","Or shock."],
["Which drug shortens the action potential?","Lidocaine","Quinidine","Sotalol","Flecainide","Class Ib."],
["Dyspnoea and fibrosis in a man on antiarrhythmic for 2 years","Amiodarone","Mexiletine","Verapamil","Flecainide","Stop and give steroid."],
["Effect of adenosine is weakened by","Theophylline","Dipyridamole","Carbamazepine","Digoxin","It blocks the receptor."],
["Woman of 76 with AF and hypertension. Best stroke prevention","Apixaban","Aspirin","Clopidogrel","Nothing","CHA2DS2-VA is 3."]
]};
