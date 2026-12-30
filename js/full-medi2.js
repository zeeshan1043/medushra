/* Full notes, General Medicine 2: lung. */
FULL["pneum-med"]={n:[
["Which germ",[
{t:[["Clue","Germ"],[["Sudden, rust sputum, lobe","PNEUMOCOCCUS: commonest"],["Young, dry, rash, ears","MYCOPLASMA"],["Low Na, loose stool, cooler","LEGIONELLA"],["After flu, cavities","S. AUREUS"],["Alcohol, diabetic; bulging fissure","KLEBSIELLA"],["COPD","H. INFLUENZAE, Moraxella"],["Bad teeth, drowsy; right lower","ANAEROBES, mouth flora"],["Bronchiectasis, CF","PSEUDOMONAS"],["Birds; goats; bats","PSITTACI; COXIELLA; HISTOPLASMA"],["Paddy field, diabetic","B. PSEUDOMALLEI"],["Over 2 weeks","TB"],["HIV, dry, SpO2 falls on walking","PNEUMOCYSTIS"]]]}]],
["Where to treat",[
{t:[["CURB-65","1 point each"],[["Confusion; Urea over 7 mmol/L (BUN 19); Respiration 30+; BP under 90 or 60 or less; 65+","0 to 1 HOME, 2 WARD, 3 to 5 think ICU"]]]},
{t:[["Severe (ATS): 1 major or 3 minor",""],[["MAJOR","Shock on pressor; ventilator"],["MINOR","RR 30, PaO2/FiO2 250, many lobes, confused, urea, WBC under 4, platelets under 100, cold, low BP"]]]},
"SpO2 under 92% admits whatever the score. Tests: X-ray or {lung ultrasound} (equal, 2025). In hospital: cultures if severe or at risk of MRSA, Pseudomonas; Legionella, pneumococcal urine antigen if severe; flu, COVID PCR; HIV; TB in India."]],
["What to give",[
{t:[["Place","Drug"],[["Home, well","AMOXICILLIN 1 g x 3, or DOXYCYCLINE 100 x 2"],["Home, other illness","CO-AMOXICLAV + AZITHROMYCIN (or doxycycline); or LEVOFLOXACIN (check TB first)"],["Ward","CEFTRIAXONE 2 g + AZITHROMYCIN 500"],["ICU","CEFTRIAXONE + AZITHROMYCIN (or + levofloxacin) + HYDROCORTISONE 200 mg/day, 4 to 7 days"],["PSEUDOMONAS risk","PIPERACILLIN-TAZOBACTAM, CEFEPIME, MEROPENEM"],["MRSA risk","+ VANCOMYCIN or LINEZOLID; stop if nose swab PCR nil"],["Aspiration","As above; anaerobe cover ONLY if abscess, empyema"]]]},
"{ATS 2025}: once stable, {3 to 4 days} is enough at home and on the ward if not severe; severe 5 or more. {Steroid in severe}, not in mild; not in influenza. Stable = 37.8, pulse 100, RR 24, BP 90, SpO2 90, eats, clear head."]],
["Not getting better on day 3",[
{r:[["Wrong diagnosis","Clot, cancer, oedema, eosinophilic, vasculitis"],["Wrong germ","TB, fungus, resistant, virus"],["Trouble","EMPYEMA (pH under 7.2, glucose under 40: DRAIN), abscess, valve, joint"],["Do","CT, tap, scope"]]},
"X-ray clears in {6 weeks}, later in the old. Repeat only if over 50, smoker, or not well (cancer).",
"{Lung abscess}: cavity with fluid level; aspiration; co-amoxiclav or clindamycin 3 to 6 weeks; drains itself through the airway."]],
["Hospital and ventilator pneumonia",[
"{HAP}: 48 h after admission. {VAP}: 48 h after the tube. India: {Acinetobacter, Klebsiella, Pseudomonas}. New shadow + 2 of fever, WBC, pus. Culture of aspirate or lavage.",
"Start by the unit's chart: meropenem, or ceftazidime-avibactam (+ aztreonam), colistin or polymyxin for CRE, {sulbactam-durlobactam} for Acinetobacter; + vancomycin or linezolid. {7 days}. Narrow by culture. Prevent: head 30 to 45°, less sedation, walk early, mouth care by brushing."]],
["Case: 'flu' that turned",[
"Teacher of 45: influenza A last week, better, then fever 39.8 again, blood in sputum, RR 34, BP 86/50. X-ray: many patches, two with holes.",
{r:[["Second dip after flu","S. AUREUS (or pneumococcus)"],["Holes, blood, low WBC","PANTON-VALENTINE strain"],["CEFTRIAXONE + LINEZOLID (or vancomycin + CLINDAMYCIN)","Linezolid and clindamycin stop toxin"],["OSELTAMIVIR too","Virus may still be there"],["Shock: fluid, noradrenaline","Hydrocortisone: weigh; worse in influenza"],["Cultures in 24 h: MRSA","Go on 14 to 21 days; echo"],["Air leak, empyema","Watch: chest drain"]]},
{x:"India: a quinolone for 'pneumonia' hides TB for weeks and breeds resistance. Send sputum for CBNAAT first."}]]],
q:[
["Woman of 71, confused, RR 32, urea 9 mmol/L, BP 110/70. CURB-65 is","4","2","3","5","Age, confusion, rate, urea."],
["Best drugs for a ward patient with pneumonia, not severe","Ceftriaxone + azithromycin","Meropenem","Vancomycin alone","Metronidazole + amikacin","Covers typical and atypical."],
["Pleural fluid pH 7.05 in pneumonia. Do","Chest drain","More antibiotics","Diuretic","Repeat tap in a week","Complicated effusion."],
["Steroid helps in","Severe bacterial pneumonia","Mild pneumonia at home","Influenza pneumonia","Aspiration only","CAPE COD: hydrocortisone."],
["Cavities 5 days after influenza","Staphylococcus aureus","Mycoplasma","Legionella","Klebsiella always","PVL."],
["Shortest course now accepted if stable and not severe","3 days","1 day","7 days","10 days","ATS 2025, minimum of 3."],
["Alcoholic, thick red sputum, bulging fissure","Klebsiella","Pneumococcus","H. influenzae","Mycoplasma","Upper lobe."],
["Ventilated 6 days, new shadow, Gram-negative coccobacilli, only colistin sensitive","Acinetobacter baumannii","Haemophilus influenzae","E. coli","Moraxella","OXA carbapenemase."],
["Aspiration pneumonia, no abscess. Metronidazole is","Not needed","Always needed","Better than ceftriaxone","Given for 3 weeks","Usual drugs cover enough."]
]};
FULL["pe-med"]={n:[
["Suspect and score",[
"{Virchow}: stasis, wall, clotting. Breathless (80%), pleuritic pain, blood, faint, one swollen leg. Often {clear X-ray and low oxygen}.",
{t:[["WELLS (lung)","Points"],[["Leg signs; PE most likely","3 each"],["Pulse over 100; still for 3 days or surgery in 4 weeks; past clot","1.5 each"],["Blood in sputum; cancer","1 each"]]]},
{r:[["Very unlikely + PERC all nil (8)","Stop: no test"],["4 or less","D-DIMER: under 500 (age x 10 over 50): stop"],["Over 4, or D-dimer up","CT PULMONARY ANGIOGRAM"],["No CT (dye, kidney)","V/Q; leg Doppler: a clot there is enough"],["In shock","ECHO at bedside: big RV; treat"]]},
"{Pregnant}: leg scan first if leg signs; then X-ray; V/Q or low-dose CT, both safe. ECG: fast sinus. X-ray: {Hampton} hump, {Westermark}. Echo: {McConnell}: apex moves, free wall does not."]],
["How bad: the new A to E",[
"The 2026 US guideline drops 'massive' and 'submassive'.",
{t:[["Class","Who","Do"],[["A","Found by chance, no symptoms","Home"],["B","Symptoms, low score (PESI I, II; sPESI 0)","Home, early"],["C1 to C3","Score high; RV and markers step by step","Ward, DOAC or LMWH; watch"],["D","BP held, organs failing: LACTATE up","ICU, team; catheter or lysis may be thought of"],["E1","Lasting low BP, shock","Lysis, catheter, surgery"],["E2","Refractory shock, ARREST","LYSIS, ECMO"]]]},
"Add {R} if breathing is bad. {sPESI} (1 each): age over 80, cancer, heart or lung disease, pulse 110, systolic under 100, SpO2 under 90. No lysis for A to C2: harm."]],
["Treat",[
{t:[["Drug","How"],[["APIXABAN","10 mg x 2 for 7 days, then 5 x 2"],["RIVAROXABAN","15 mg x 2 for 21 days, then 20"],["DABIGATRAN, edoxaban","After 5 days of heparin"],["ENOXAPARIN","1 mg/kg x 2; PREGNANCY"],["UNFRACTIONATED","GFR under 30, may need lysis or surgery"],["WARFARIN","ANTIPHOSPHOLIPID (triple); metal valve; INR 2 to 3"],["ALTEPLASE","100 mg in 2 h; 50 mg push in arrest"]]]},
"Tap shock: little fluid (250 to 500 mL), {noradrenaline}; avoid the ventilator (BP crashes).",
{t:[["How long",""],[["Clear passing cause (surgery)","3 months"],["No cause, or weak","3 to 6, then go on at HALF dose (apixaban 2.5 x 2)"],["Cancer","As long as active; DOAC (not gut, bladder: LMWH)"],["Second clot, antiphospholipid","Life"]]]},
"{IVC filter}: only if anticoagulant is impossible; take it out. Test for thrombophilia only if it changes care; not in the acute phase."]],
["Leg clot",[
"{Wells (leg)}: 2 or more: scan at once. Doppler: vein will not press flat. {Calf only, no symptoms}: scan again at 1, 2 weeks, or treat. {Iliofemoral}, severe: catheter lysis. {Phlegmasia}: blue, tight: emergency. {May-Thurner}: left iliac vein under the artery. Stockings for comfort only.",
"Unprovoked at 60: plain cancer check for age, not whole-body scans."]],
["Stop it before it starts",[
{t:[["Patient","Plan"],[["Medical, PADUA 4+","ENOXAPARIN 40 mg"],["Hip, knee surgery","LMWH, DOAC or aspirin; up to 35 days"],["Belly cancer surgery","LMWH 28 days"],["Bleeding","Pumps on calves"],["Pregnant with past clot","LMWH to 6 weeks after"]]]}]],
["After a clot: still breathless",[
"At 3 months: {V/Q} mismatched and pressure high: {CTEPH} (3%): lifelong anticoagulant, {endarterectomy} can cure, balloon, {riociguat}. Others: weak from bed rest: walk."]],
["Case: normal pressure, wrong calm",[
"Man of 54, 9 days after hip surgery. Fainted in the bathroom. Pulse 124, BP 112/78, RR 30, SpO2 88%, hands cold. Troponin up, lactate 4.1. CT: clot across both main arteries, RV larger than LV.",
{r:[["BP is 'normal'","But lactate 4: NORMOTENSIVE SHOCK: class D"],["Call the team","Intensivist, cardiology, radiology, surgeon"],["UNFRACTIONATED heparin","Can be stopped"],["Lysis?","Surgery 9 days ago: high bleeding risk"],["CATHETER removal of clot","Fits him best"],["BP falls to 74/40 on the way","NORADRENALINE; half or full ALTEPLASE if no other way: bleeding from a hip can be pressed"],["Well: APIXABAN 3 months","Surgery was the cause"]]},
{x:"A normal D-dimer is worth nothing when the chance is high. A raised one proves nothing in cancer, pregnancy, sepsis, age or after surgery."}]]],
q:[
["Wells 2, D-dimer 380, age 45. Next","Stop: excluded","CT angiogram","V/Q","Start apixaban","Low chance and normal D-dimer."],
["Lung clot at 30 weeks. Drug","Enoxaparin","Apixaban","Warfarin","Dabigatran","To 6 weeks after birth, 3 months at least."],
["Shock with a large clot, no bleeding risk","Systemic thrombolysis","Apixaban only","IVC filter","Two litres of saline","Or catheter, surgery."],
["Clot after knee surgery. Treat for","3 months","6 weeks","12 months","Life","A strong passing cause."],
["Normal BP with raised lactate in PE is AHA/ACC class","D","A","B","C1","Failure about to come."],
["Best anticoagulant in triple-positive antiphospholipid syndrome","Warfarin","Rivaroxaban","Dabigatran","Aspirin","TRAPS: more strokes with rivaroxaban."],
["RV free wall still, apex moves","McConnell sign","Hampton hump","Westermark sign","Kussmaul sign","Echo."],
["Breathless 5 months after PE; V/Q still shows gaps. Best cure","Pulmonary endarterectomy","Longer course of aspirin","Thrombolysis","Filter","CTEPH."],
["Left leg clots again and again in a woman of 26; iliac vein squeezed","May-Thurner syndrome","Trousseau","Budd-Chiari","Paget-Schroetter","By the right iliac artery."]
]};
FULL["pleura"]={n:[
["Fluid: which kind",[
"Dull like stone, quiet, less vibration. X-ray shows 200 mL (side view 50); {ultrasound} finds 5 mL and guides the needle.",
{t:[["LIGHT: exudate if ANY",""],[["Protein, fluid / blood","Over 0.5"],["LDH, fluid / blood","Over 0.6"],["LDH","Over two thirds of the normal top"]]]},
"Heart failure on diuretic may look like exudate: {albumin gap over 1.2} (blood - fluid) = still transudate.",
{t:[["TRANSUDATE","EXUDATE"],[["HEART FAILURE, cirrhosis (right), nephrotic, dialysis, low albumin, MYXOEDEMA","PNEUMONIA, TB (India first), CANCER, lung CLOT, RA, lupus, PANCREAS (left), gullet tear"]]]}]],
["Read the fluid",[
{t:[["Finding","Think"],[["Glucose under 60","EMPYEMA, RA (under 30), TB, cancer, gullet"],["pH under 7.2","EMPYEMA: drain"],["Lymphocytes over 80%, ADA over 40","TB"],["ADA over 250","Empyema, lymphoma"],["Eosinophils over 10%","Air, blood, drug, asbestos"],["AMYLASE","Pancreas, gullet (salivary), cancer"],["Milky: TRIGLYCERIDE over 110","CHYLOTHORAX: lymphoma, surgery"],["Milky: CHOLESTEROL over 200","Old TB, RA"],["Haematocrit over half of blood","HAEMOTHORAX"],["Creatinine over blood","Urine"]]]}]],
["TB pleurisy, empyema, cancer",[
"{TB}: delayed allergy: few germs. Straw colour, ADA, CBNAAT poor (under 40%), {pleural biopsy} best. HRZE 6 months; steroid not needed.",
{r:[["Simple","pH over 7.2, glucose over 60: antibiotics"],["COMPLICATED","pH under 7.2, germs seen, pockets, over half the chest: DRAIN"],["EMPYEMA (pus)","DRAIN + 3 to 6 weeks"],["Pockets that stay","ALTEPLASE + DNASE x 2, 3 days (MIST-2)"],["Fails","Keyhole surgery, decortication"]]},
"{Cancer}: lung, breast, lymphoma. Cytology 60%, 75% with two taps; then thoracoscopy. Lung opens: {talc} or {tunnelled drain}; lung trapped: drain at home. {Mesothelioma}: asbestos 30 to 40 years; calretinin +; nivolumab + ipilimumab.",
"Take off no more than {1.5 L} at once: re-expansion oedema."]],
["Air in the chest",[
{t:[["Kind","Who","Care"],[["PRIMARY","Tall thin smoker; blebs","Small, well: watch, 100% oxygen. Breathless or over 2 cm (hilum): NEEDLE 16G to 2.5 L; or small valve"],["SECONDARY","COPD, TB, CF, PCP","Admit; DRAIN 8 to 14F"],["TENSION","Shock, windpipe pushed AWAY, neck veins, no sound","NEEDLE NOW: 4th or 5th space, before the mid-axillary line (adult); 2nd space, mid-clavicle; then drain"],["Menstrual","Endometriosis, right","Surgery, hormones"]]]},
"BTS 2023: go by {symptoms, not size}. Drain in the {safe triangle}: pectoral edge, latissimus edge, 5th space; {above the rib}. Never clamp a bubbling drain.",
"Surgery (VATS): second time, other side, both sides, leak over 5 days, pilot, diver. No flight until 1 week after it clears; {no diving ever} without surgery."]],
["Blood and mediastinum",[
"{Haemothorax}: 28 to 32F; theatre if {1,500 mL} at once or {200 mL/h for 4 h}. {Gullet tear (Boerhaave)}: vomits, then pain, air in the neck, left fluid with amylase: CT with dye, surgery. {Hamman crunch}: air in the mediastinum."]],
["Case: which tube, or none",[
"Three men today. A: 22, thin, sudden pain, rim 1.5 cm, SpO2 98%, walks. B: 66, COPD, rim 1.5 cm, SpO2 84%. C: 30, on the ventilator after a crash, sudden BP 60/30, airway pressure high, left side silent.",
{r:[["A: PRIMARY, well","Home; see in 2 to 4 days; no flight; come back if breathless"],["B: SECONDARY, breathless","Admit; small drain; controlled oxygen 88 to 92%; ask the surgeon"],["C: TENSION","Finger or needle NOW, no X-ray; then a large drain"],["After B's drain bubbles 6 days","Leak: VATS, or blood patch"],["All three","Stop smoking: returns fall"]]},
{x:"Trachea pulled TOWARD the dull side: collapse. Pushed AWAY: big fluid or tension air. In the midline with a large effusion: tumour fixes it or the lung behind has collapsed."}]]],
q:[
["Lymphocytic fluid, ADA 78, straw coloured, man of 24","Tuberculosis","Empyema","Heart failure","RA","Biopsy gives the best yield."],
["Which exudate has glucose below 30 most often, with high RF?","Rheumatoid","Lupus","Pancreatitis","Heart failure","Glucose cannot get in."],
["Milky fluid with triglyceride 210","Chylothorax","Pseudochylothorax","Empyema","Haemothorax","Thoracic duct."],
["Shock, silent right chest, trachea to the left, after a line was put in","Needle decompression","Urgent chest X-ray","CT","ECG","Tension: do not wait."],
["Effusion in heart failure on furosemide meets Light's rule. Check","Albumin gap","ADA","Cytology","Amylase","Over 1.2 g/dL: transudate."],
["Fluid behind pneumonia: pH 7.1, pockets. Best","Drain, with alteplase and DNase if it stays","Change to a second antibiotic by mouth for 2 weeks","Repeat scan in 2 weeks","Diuretic","MIST-2."],
["Pain after hard vomiting, crackle in the neck, left effusion with amylase","Oesophageal rupture","Pancreatitis","Lung clot","Infarct","Boerhaave."],
["After drainage of 3 L in an hour he coughs froth","Re-expansion oedema","Infection","New clot in the lung","Bleeding","Stop at 1.5 L."],
["Chest drain is placed","Just above a rib","Just below a rib","Through the breast","At the 9th space behind","The nerve and vessels lie under each rib."]
]};
FULL["copd-med"]={n:[
["Prove it",[
"Smoke, {biomass (chulha) in women}, TB scar, alpha-1 antitrypsin lack (young, lower lobes, liver). Breathless, cough, sputum. {FEV1/FVC under 0.7 after bronchodilator}. GOLD 2025: the test before is enough if normal.",
{t:[["GOLD","FEV1 % (after)"],[["1","80+"],["2","50 to 79"],["3","30 to 49"],["4","Under 30"]]]},
{t:[["","EMPHYSEMA","CHRONIC BRONCHITIS"],[["Look","Thin, pink, pursed lips","Heavy, blue, swollen"],["DLCO","LOW","Normal"],["Blood gas","Late change","High CO2, thick blood, COR PULMONALE"]]]},
"{Asthma} instead: young, comes and goes, eosinophils, FEV1 up by {12% and 200 mL}. X-ray: flat diaphragm, black lung, thin heart."]],
["Steady care",[
{t:[["Group (GOLD 2026)","First inhaler"],[["A: few symptoms, no flares","One bronchodilator"],["B: mMRC 2+, CAT 10+, no flares","LABA + LAMA"],["E: one or more moderate or severe flare","LABA + LAMA; + ICS if EOSINOPHILS 300 or more"]]]},
{t:[["Prolongs LIFE","Eases, fewer flares"],[["STOP SMOKING","Inhalers"],["OXYGEN 15+ hours if PaO2 55 or less (59 with cor pulmonale, Hct 55)","REHAB: best for breath"],["Home BiPAP if CO2 stays over 52","ROFLUMILAST (bronchitis, FEV1 under 50), AZITHROMYCIN (not smokers)"],["Lung VOLUME surgery in upper-lobe disease","DUPILUMAB, MEPOLIZUMAB (eosinophils)"],["Triple inhaler in frequent flares","Valves by scope; transplant (BODE 7)"]]]},
"Vaccines: influenza, pneumococcus, COVID, RSV, pertussis, zoster. {ICS} brings pneumonia: stop if eosinophils under 100."]],
["Acute flare",[
{r:[["Oxygen by VENTURI, aim 88 to 92%","More may raise CO2"],["SALBUTAMOL + IPRATROPIUM","Air-driven if CO2 is high"],["PREDNISOLONE 40 mg, 5 DAYS","Longer is no better (REDUCE)"],["ANTIBIOTIC 5 days","If sputum turns to pus, or ventilated"],["pH 7.35 or less with CO2 over 45","BiPAP: saves lives"],["pH under 7.25, tired, drowsy","Tube"],["Look for","Clot, pneumothorax, infarct, pneumonia"]]},
{p:"Extra oxygen raises CO2 mainly by undoing the clamp on vessels in bad units (ventilation and flow no longer match) and by making haemoglobin let go of CO2 (Haldane). Lost drive is the smallest part."}]],
["Bronchiectasis",[
"{Wide bronchi for good}. Cupfuls of sputum, coarse crackles, clubbing, blood. {HRCT}: signet ring, tram lines.",
{t:[["Where","Cause"],[["UPPER","CF, TB"],["CENTRAL","ABPA"],["LOWER","Childhood infection, aspiration, low antibody, Kartagener (heart right, sinus, no sperm movement)"],["MIDDLE lobe","M. avium"]]]},
"Test: IgG, IgE (Aspergillus), sweat chloride, AFB, cilia. Care: {daily chest clearing}, 14 days of antibiotic by culture, {azithromycin} if 3 flares a year (rule out NTM), {inhaled colistin or tobramycin} for Pseudomonas, {brensocatib} (DPP1 blocker, 2025).",
"{Cystic fibrosis}: CFTR F508del; sweat Cl {60}; {elexacaftor-tezacaftor-ivacaftor}. {Coughing blood over 200 mL/day}: bad side DOWN, tranexamic acid, CT, {bronchial artery embolism}."]],
["Asthma in adults, in one table",[
{t:[["","Moderate","SEVERE","LIFE at risk"],[["Peak flow","Over 50%","33 to 50%","Under 33%"],["Talk","Sentences","Words","None"],["RR; pulse","Under 25; under 110","25+; 110+","Slow, silent chest"],["SpO2","92+","92+","Under 92; CO2 NORMAL or high"]]]},
"Oxygen if under 92%, to no more than 95, salbutamol + ipratropium back to back, {steroid in the first hour}, {magnesium 2 g IV}; ICU. Tube: ketamine; slow rate (6 to 10), long breath out."]],
["Case: quiet after oxygen",[
"Man of 68, COPD, breathless 2 days. Ambulance gave 15 L by mask. Now sleepy, flapping hands, SpO2 100%. pH 7.22, PaCO2 92, HCO3 36.",
{r:[["Too much oxygen","Do not pull it off: SpO2 will crash. Change to Venturi 24 to 28%, aim 88 to 92"],["HCO3 36","He lives with high CO2"],["pH 7.22","BiPAP now: 12/5, go up to 20/5"],["Salbutamol + ipratropium, prednisolone","Antibiotic: pus"],["Gas at 1 hour: pH 7.29, awake","Going well; 4 hours next"],["If pH falls or he sleeps","Tube: ask what he wanted beforehand"],["Before home","Alert card, inhaler technique, quit help, rehab in 4 weeks, home oxygen test after 6 to 8 weeks"]]},
{x:"BiPAP has no place in: arrest, vomiting, face injury, no airway reflex (except CO2 coma under close watch), pneumothorax without a drain."}]]],
q:[
["Which treatment lengthens life in COPD with PaO2 50?","Oxygen over 15 hours a day","Tiotropium twice a day","Theophylline","Mucolytic","And stopping smoking."],
["COPD flare: pH 7.27, PaCO2 71, awake. Next","BiPAP","Intubate","15 L oxygen","Aminophylline","Fewer deaths and tubes."],
["COPD, two flares last year, eosinophils 420","LABA + LAMA + ICS","ICS alone","LAMA alone","Theophylline","Triple therapy."],
["SpO2 target in a flare of COPD","88 to 92%","94 to 98%","100%","80 to 85%","By Venturi mask."],
["Central bronchiectasis in an asthmatic. Test","IgE and Aspergillus","Sweat chloride","Alpha-1 antitrypsin","IgG","ABPA."],
["Coughs 400 mL of blood, CT shows bronchiectasis on the left. Lie him","Left side down","Right side down","Sitting only","Flat","Protect the good lung."],
["Asthma attack: normal PaCO2 means","Tiring: danger","Getting well","Mild attack","Lab error","It should be low."],
["Steroid course for a COPD flare","5 days","14 days with taper","6 weeks","One dose","REDUCE trial."],
["Man of 38, never smoked, basal emphysema, cirrhosis in his brother","Alpha-1 antitrypsin deficiency","CF","Primary ciliary dyskinesia","Sarcoid","PiZZ."]
]};
FULL["ards"]={n:[
["Two ways to fail",[
{t:[["","TYPE 1","TYPE 2"],[["PaO2","Under 60","Under 60"],["PaCO2","Normal, low","OVER 45 to 50"],["Fault","Gas exchange: pneumonia, oedema, clot, ARDS","PUMP: COPD, opioid, Guillain-Barre, myasthenia, chest wall"]]]},
{r:[["A-a gap = (FiO2 x 713 - PaCO2 / 0.8) - PaO2","Normal: age / 4 + 4"],["Normal gap, high CO2","Breathing too little: brain, nerve, drug"],["High gap, oxygen helps","V/Q mismatch, diffusion"],["High gap, oxygen does NOT help","SHUNT: ARDS, collapse, hole in the heart"]]}]],
["ARDS: the rules",[
"{Berlin}: within {1 week}; shadows on both sides; not from the heart; {PaO2/FiO2} on PEEP 5: {mild 300, moderate 200, severe 100}. {2023 global}: also high-flow 30 L/min; {SpO2/FiO2 315 or less} (SpO2 97 or less); ultrasound.",
"Causes: {pneumonia, sepsis} (most), aspiration, trauma, pancreatitis, transfusion, malaria, scrub typhus, leptospira. {Diffuse alveolar damage}: exudate (week 1), growth (2 to 3), scar."]],
["ARDS: what saves lives",[
{r:[["TIDAL VOLUME 6 mL/kg of IDEAL weight","4 to 8; plateau 30 or less; driving pressure under 15"],["Accept CO2","pH 7.2 or more"],["PEEP","Higher in moderate, severe"],["PRONE 16 hours a day","P/F under 150: deaths halved (PROSEVA)"],["STEROID","Moderate, severe, early (ATS 2024)"],["DRY lungs","Less fluid after shock (FACTT)"],["Paralyse 48 h","P/F under 150, or fights the machine"],["ECMO","P/F under 80 for 6 h, or pH under 7.25"]]},
"No good: inhaled nitric oxide (oxygen only), beta agonist, high-frequency, statin. Ideal weight: men 50 + 0.91 x (cm - 152.4); women 45.5 + the same. SpO2 {88 to 95}."]],
["Help short of a tube",[
{t:[["Tool","Best for"],[["HIGH-FLOW nasal, 60 L","Type 1 failure (FLORALI); after the tube comes out"],["CPAP","Heart lung oedema"],["BiPAP","COPD, weak immunity, obesity"],["Awake PRONE","COVID"]]]},
"{ROX = (SpO2 / FiO2) / RR}: under {3.85} at 12 h: tube soon. Tube for: arrest, coma (GCS 8), tiring, shock, SpO2 falling. Late tubes kill."]],
["Machine problems",[
{t:[["High PEAK pressure","Plateau","Think"],[["Yes","NORMAL","Airway: spasm, plug, bitten tube"],["Yes","HIGH","Lung: pneumothorax, one-lung tube, oedema, belly"]]]},
"Sudden fall: {DOPE}: Displaced, Obstructed, Pneumothorax, Equipment: take off the machine and bag.",
"{Weaning}: daily wake-up + {spontaneous breathing trial 30 min} (PS 5 to 8). {RR / tidal volume in L under 105} (Tobin). Check cuff leak. Bundle {ABCDEF}: pain, trials, light sedation (propofol, dexmedetomidine), delirium, early walking, family."]],
["Case: set the ventilator",[
"Woman of 41, 160 cm, 82 kg, severe dengue then pneumonia. On FiO2 0.9, PEEP 8, tidal volume 550: PaO2 62, plateau 36.",
{r:[["Ideal weight","45.5 + 0.91 x 7.6 = 52 kg, not 82"],["550 mL","10.6 mL/kg: harms. Set 310 (6 mL/kg)"],["RR up to 28 to 30","Keeps minute volume; CO2 58, pH 7.26: accept"],["P/F = 69","SEVERE"],["PEEP 14, plateau 28","Driving pressure 14"],["PRONE today, 16 h, paralyse","P/F to 150 by morning"],["Dexamethasone 20 mg x 5, then 10 x 5","Weigh infection"],["Negative balance once shock is over","Furosemide"],["Still P/F 60 after proning","ECMO centre early"]]},
{p:"The ARDS lung is not stiff all through. It is small: a 'baby lung' in front, with flooded parts behind. A normal breath pushed into a third of the lung tears it. Lying prone opens the back, where most blood flows."}]]],
q:[
["Tidal volume in ARDS is set by","Ideal body weight","Real weight","Height squared","Oxygen level","Lungs do not grow with fat."],
["PaO2 58 on FiO2 1.0, no gain from oxygen. The mechanism","Shunt","Low ventilation","V/Q mismatch only","Low inspired oxygen","Flooded alveoli."],
["P/F 110 despite good settings. Proven to cut deaths","Prone position","Nitric oxide","Salbutamol drip","High-frequency ventilation","16 hours a day."],
["Peak pressure 48, plateau 20","Bronchospasm or plug","Pneumothorax","ARDS worse","Right main bronchus tube","Resistance, not compliance."],
["Heroin user: PaO2 50, PaCO2 80, room air. A-a gap is","Normal","Very high","Zero always","Negative","150 - 100 - 50 = 0."],
["Rapid shallow breathing index that favours taking the tube out","Under 105","Over 105","Over 200","Under 10","RR over tidal volume in litres."],
["Best first support in cardiac lung oedema","CPAP","High-flow only","Tube at once","Nebuliser","Less preload and afterload."],
["ROX index of 2.9 on high-flow at 12 hours","Plan a tube","Go home","Cut the flow","Wait 3 days","Under 3.85: likely to fail."],
["Which PaCO2 is allowed in ARDS?","Higher, if pH is 7.2 or more","Must be 40","Must be under 35","Any value at any pH","Permissive hypercapnia."]
]};
FULL["ild-med"]={n:[
["Stiff lungs: the pattern",[
"Dry cough, slow breathlessness, {fine end-inspiratory (Velcro) crackles}, clubbing. {FEV1 and FVC down together, ratio normal or high, DLCO low}, SpO2 falls on effort.",
{t:[["UPPER lobes: SCART","LOWER: RASIO"],[["SILICOSIS, coal","RHEUMATOID"],["CF, HYPERSENSITIVITY (chronic)","ASBESTOS"],["ANKYLOSING spondylitis","SCLERODERMA"],["RADIATION","IDIOPATHIC (IPF)"],["TB, SARCOID","OTHER: drugs (amiodarone, methotrexate, bleomycin, NITROFURANTOIN)"]]]}]],
["Idiopathic pulmonary fibrosis",[
"Man over 60, smoker, reflux. {HRCT: UIP}: base and edge, {honeycomb}, traction bronchi, little ground glass: no biopsy needed. Rule out: joints, drugs, birds, dust. Life 3 to 5 years.",
{t:[["Drug","Harm"],[["NINTEDANIB (tyrosine kinase)","Diarrhoea, liver; with anticoagulant: bleeding"],["PIRFENIDONE","SUN rash, nausea"],["NERANDOMILAST (PDE4B, 2025)","Diarrhoea"]]]},
"{Steroid + azathioprine kills} (PANTHER). Oxygen, rehab, transplant early, vaccines. {Sudden worse}: new ground glass: look for infection, clot; steroid (weak proof). Any ILD that scars in spite of care: nintedanib."]],
["Other ILDs",[
{t:[["Disease","Key"],[["NSIP","Ground glass, spares the edge under the pleura; SCLERODERMA, myositis; mycophenolate, steroid"],["HYPERSENSITIVITY","PIGEONS, hay, cooler; 4 to 8 h fever; mosaic, 'three density' CT; lymphocytes in lavage; LEAVE the cause"],["ORGANISING (COP)","Weeks like pneumonia, no reply to antibiotic; moving patches, REVERSED halo; steroid works fast"],["RB-ILD, DIP","Smokers: stop"],["LANGERHANS","Young smoker, upper cysts, nodules, pneumothorax, diabetes insipidus; BRAF"],["LAM","Young woman, thin cysts, chyle; TSC; SIROLIMUS"],["ALVEOLAR PROTEINOSIS","CRAZY paving, milky lavage; anti-GM-CSF; whole lung wash"],["EOSINOPHILIC","Edge shadows; steroid"]]]},
{t:[["Dust","Clue"],[["SILICA (stone, sand)","EGGSHELL nodes, upper; TB x 3 or more"],["COAL","Black sputum; Caplan with RA"],["ASBESTOS","Lower; PLAQUE; mesothelioma, LUNG CANCER (more)"],["BERYLLIUM","Like sarcoid"],["COTTON","Monday chest"]]]}]],
["Sarcoidosis",[
"{Non-caseating} granuloma, schaumann, asteroid. 20 to 40 years. CD4:CD8 in lavage over 3.5. {ACE} up (weak test). {High calcium} (vitamin D from macrophages), more in urine.",
{t:[["Stage","X-ray","Clears"],[["1","Hilar NODES both sides","60 to 90%"],["2","Nodes + lung","50%"],["3","Lung","20%"],["4","Scar","None"]]]},
"{Lofgren}: erythema nodosum, hilar nodes, ankles, fever: does best. {Heerfordt}: parotid, uveitis, facial palsy. {Lupus pernio}: nose, bad sign. Heart: {block, VT}: PET, MRI, ICD. Biopsy: {EBUS}. {In India exclude TB first}: Mantoux is negative in sarcoid.",
"Treat if: eye, heart, brain, calcium, or lungs failing: {prednisolone 20 to 40 mg}; methotrexate (as good as first drug, PREDMETH 2025), infliximab. Many need nothing."]],
["Sleep apnoea",[
"Throat shuts in sleep; neck over 43 cm, small jaw. Snore, stops, sleepy (Epworth over 10), BP, AF. {STOP-BANG 3+}. {AHI: 5 mild, 15 moderate, 30 severe}. {CPAP}, weight, jaw device, {tirzepatide} (2024), nerve stimulator. Must not drive if sleepy.",
"{Obesity hypoventilation}: BMI over 30, {day PaCO2 over 45}, HCO3 over 27: BiPAP or CPAP. {Central}: heart failure (Cheyne-Stokes): treat the heart; adaptive servo is harmful in EF 45 or less."]],
["Case: the pigeon keeper",[
"Woman of 50 in Pune, dry cough 14 months, breathless on stairs. Crackles with short squeaks. FVC 61%, DLCO 44%. CT: mosaic, ground glass, some scar, mid and upper; three densities. ANA nil.",
{r:[["Squeaks + mosaic","Small airways: HYPERSENSITIVITY, commonest ILD in India's registry"],["Ask again","Pigeons on the window ledge, air cooler, feather pillow, mould"],["Precipitating IgG to pigeon","Proves contact, not disease"],["Lavage: lymphocytes 48%","Fits"],["Clean: professional, birds away, or MOVE house","The real treatment"],["Prednisolone 0.5 mg/kg, taper; mycophenolate","Ground glass part"],["FVC falls by 10% in a year","NINTEDANIB"],["Vaccines, TB test, oxygen on walking","And rehab"]]},
{x:"Clubbing in lung disease: cancer, bronchiectasis, abscess, fibrosis, empyema. Not in plain COPD or asthma: if a man with COPD has clubbing, look for cancer."}]]],
q:[
["CT: basal honeycombing in a man of 70, no cause found","Idiopathic pulmonary fibrosis","Chronic sarcoidosis stage 4","Silicosis","NSIP","No biopsy needed."],
["Treatment now known to harm in IPF","Prednisolone + azathioprine","Nintedanib + oxygen at night","Pirfenidone","Oxygen","PANTHER-IPF."],
["Red shin lumps, hilar nodes, sore ankles in a woman of 28","Lofgren syndrome","TB always","Lymphoma","Behcet","90% clear without drugs."],
["Eggshell calcium in hilar nodes; more TB","Silicosis","Asbestosis","Berylliosis","Siderosis","Stone cutters."],
["Lung cysts and chylothorax in a woman of 33","Lymphangioleiomyomatosis","Langerhans cell histiocytosis","Emphysema","PCP","Sirolimus."],
["Crazy paving, milky lavage","Pulmonary alveolar proteinosis","Cryptogenic organising pneumonia","Sarcoid","Lipoid cancer","Antibody to GM-CSF."],
["High calcium in sarcoid comes from","Calcitriol made by macrophages","PTH-related protein of tumours","Bone deposits","PTH","1-alpha-hydroxylase."],
["AHI 34 with daytime sleep. Best treatment","CPAP","Modafinil alone","Oxygen at night","Sleeping pill","Severe obstructive sleep apnoea."],
["Pneumonia treated 3 times, patches move, reversed halo. Give","Prednisolone","Ceftriaxone again","Antifungal","Isoniazid","Cryptogenic organising pneumonia."],
["Smoker of 25, upper zone cysts, passes 8 L of urine","Langerhans cell histiocytosis","Lymphangioleiomyomatosis","CF","Sarcoid","Pituitary stalk."]
]};
FULL["tb-med"]={n:[
["Faces of lung TB",[
{t:[["","PRIMARY","POST-PRIMARY"],[["Who","Child, HIV","Adult"],["Where","Mid, lower, under the pleura; NODES (Ghon complex)","Apex, back; CAVITY"],["Spread","Miliary, meninges, bone","Bronchus; infectious"]]]},
"Cough {2 weeks}, evening fever, sweat, weight loss, blood. Late: {Rasmussen aneurysm}, fungus ball, bronchiectasis, amyloid, cor pulmonale. {Tree in bud} on CT = active spread.",
{t:[["CXR","Read"],[["Cavity, infiltrate","Test sputum"],["MILIARY 1 to 2 mm","Smear mostly nil; ALT, marrow; eye TUBERCLES"],["Fibrosis, calcium","Old; needs proof of activity"],["Normal","HIV, or bronchial"]]]}]],
["Prove it",[
{r:[["Presumptive","Symptoms, contact, X-ray (also by AI)"],["CBNAAT / TRUENAT: 2 samples","+ and rifampicin S: treat today"],["+ and rifampicin R","Second test; line probe for quinolone; DR-TB centre"],["Negative but suspicious X-ray","Repeat, culture MGIT; antibiotic trial NOT with quinolone"],["Clinically diagnosed","Allowed; keep looking"]]},
"All: {HIV, sugar, ALT}, weight, Ni-kshay ID, contacts. Isolate from babies; mask for the first {2 to 3 weeks} (nearly all lose infectiousness in days)."]],
["Outside the lung",[
{t:[["Site","Clue","Test"],[["NODE (commonest)","Neck, matted, sinus","FNAC + CBNAAT"],["PLEURA","Straw, ADA","Biopsy"],["BRAIN","Weeks, 6th nerve, basal; low sugar, lymphocytes, cobweb","CBNAAT ULTRA; do not wait"],["SPINE","Two bodies + disc, cold abscess","MRI, CT biopsy"],["BELLY","Ileocaecal, doughy, ascites SAAG under 1.1, ADA 39+","Scope, peritoneal biopsy"],["KIDNEY","Sterile pus cells, beaded ureter, thimble bladder","3 morning urines"],["HEART","Effusion","ADA, tap"],["ADRENAL","Dark, low Na","Cortisol"],["EYE","Phlyctenule, uveitis",""],["SKIN","Lupus vulgaris: apple jelly","Biopsy"]]]}]],
["TB meningitis",[
{t:[["MRC grade","State"],[["1","Clear, GCS 15"],["2","GCS 11 to 14 or focal sign"],["3","GCS 10 or less"]]]},
"HRZE {9 to 12 months} + {DEXAMETHASONE 0.4 mg/kg, down over 6 to 8 weeks} (no gain shown in HIV: ACT HIV). Aspirin for infarcts: trials. Hydrocephalus: shunt. {Paradoxical growth} of tuberculoma: steroid, not failure. Low sodium: SIADH or salt loss."]],
["Follow, and failure",[
{t:[["When","What"],[["Each month","Weight, cough, side effects, intake"],["End of month 2","Smear; if +, repeat CBNAAT / culture DST; go on to HRE"],["Month 5 or later +","FAILURE: resistant till proved wrong"],["End","Smear, X-ray"],["6, 12, 18, 24 months after","Relapse check"]]]},
"{Paradoxical worsening} at 2 to 8 weeks (nodes, fluid): go on; steroid if big. {Post-TB lung}: breathless for life: spirometry, inhaler, vaccine, no smoking. {Ni-kshay Poshan}: Rs 1,000 a month; food halves deaths (RATIONS)."]],
["Case: clinic, Monday",[
"Rickshaw driver of 38, cough 6 weeks, streaks of blood, 44 kg (BMI 16), left at 3 weeks from treatment two years ago. X-ray: cavity, right upper.",
{r:[["Treated before","Resistance risk 3 to 4 times"],["CBNAAT today","MTB detected, rifampicin SENSITIVE"],["Send line probe","Isoniazid alone may be resistant (10%)"],["2HRZE / 4HRE, 3 tablets a day","By weight 35 to 49 kg; pyridoxine 10 mg"],["BMI 16","Admit: thin = high risk of death; food basket"],["HIV, sugar","Sugar 280: treat; both feed each other"],["Home: wife, son of 3, mother","X-ray, then 3HP or 6H; the boy too"],["Line probe: H resistant","Change to LEVOFLOXACIN + R + E + Z for 6 months"]]},
{x:"Smear positive at 2 months may be dead germs. CBNAAT also stays positive. Only culture tells if they live."}]]],
q:[
["Six weeks of fever and weight loss, X-ray: nodules 1 to 2 mm all over both lungs, sputum nil","Miliary TB","Sarcoid only","Silicosis always","Pneumonia","Haematogenous; look at the fundus."],
["Smear still positive at 5 months. Name it","Treatment failure","Relapse","Lost to follow-up","Normal","Test resistance."],
["Lymph node grows at week 4 of treatment, he feels well","Go on: paradoxical reaction","Stop drugs","Add streptomycin","Change to second line","Immune recovery."],
["Isoniazid-resistant, rifampicin-sensitive TB. Regimen","Levofloxacin + R + E + Z, 6 months","HRZE as usual for 6 months","BPaLM","HRE 9 months","Test the quinolone first."],
["Steroid is clearly useful in TB of the","Meninges","Lymph node","Lung","Pleura","Fewer deaths."],
["CSF: 220 lymphocytes, sugar 28, protein 340; sixth nerve palsy","TB meningitis","Viral","Pneumococcal","SAH","Treat before proof."],
["Child of 3, well, father has smear-positive TB. After ruling out disease","Preventive treatment","BCG again","Nothing","Full four-drug treatment","6H, 3HP (over 2 years) or 3RH."],
["Sterile pus cells in urine, small thick bladder","Renal TB","Gonorrhoea","Stone only","Cystitis","Three early morning samples."],
["Doughy belly, SAAG 0.8, ADA 62","Peritoneal TB","Cirrhosis","Heart failure","Budd-Chiari","Low gradient."]
]};
