/* Full notes, Radiology 1 */
FULL["phys-ra"]={n:[
["Making an X-ray",[
"{Electrons} from a hot wire (cathode) hit a {tungsten target (anode)}: under 1% becomes X-rays, 99% heat, so the anode {spins}. Two kinds come out: {bremsstrahlung (braking: most)} and {characteristic}. Roentgen, 1895.",
{t:[["Dial","Changes"],[["kVp (push)","PENETRATION; contrast falls as it rises"],["mAs (number)","DARKNESS, dose"],["Distance","Dose falls with the SQUARE: 2 m = 1/4 of 1 m"]]]},
"{Black to white}: air, FAT, water (muscle, blood), BONE, metal. An edge is seen only when two different greys touch: the basis of the {silhouette sign}. {Photoelectric} effect: contrast (bone, iodine: depends on Z³); {Compton}: scatter: fog and staff dose. {Grid} stops scatter.",
{t:[["CT number (Hounsfield)","Units"],[["AIR","-1,000"],["LUNG","-700"],["FAT","-100"],["WATER","0"],["Fresh BLOOD","60 to 80"],["Soft tissue","40 to 60"],["BONE","400 to 1,000+"]]]}]],
["Sound and magnets",[
"{Ultrasound}: 2 to 15 MHz from a {piezo-electric crystal (PZT)}. {High pitch: sharp but shallow (thyroid, 10); low: deep (belly, 3.5).} Gel removes air. {Stone: bright + SHADOW; cyst: black + bright BEHIND}. {Doppler}: movement: red toward, blue away. No ionising harm.",
"{MRI}: {hydrogen} nuclei line up in a strong magnet (1.5 to 3 T), are tipped by radio waves, and sing as they fall back.",
{t:[["","T1","T2"],[["WATER, CSF","BLACK","WHITE ('World War 2': Water White T2)"],["FAT","White","Fairly white"],["Good for","ANATOMY, contrast","DISEASE"]]]},
"{FLAIR}: T2 with CSF black: MS plaques. {DWI}: fresh STROKE white in minutes. {STIR}: fat off. {SWI}: blood."]],
["Dose",[
{t:[["Unit","Is"],[["GRAY (Gy)","Energy in tissue"],["SIEVERT (Sv)","x harm factor (X, gamma, beta 1; proton 2; alpha 20)"],["BECQUEREL; curie","Breaks a second; 3.7 x 10¹⁰"],["(old) RAD, REM","0.01"]]]},
{t:[["Test","mSv","Chest films"],[["CHEST film","0.02","1"],["Mammogram","0.4","20"],["CT HEAD","2","100"],["CT CHEST","5 to 7","300"],["CT ABDOMEN","8 to 10","450"],["PET-CT","15 to 25","1,000"],["NATURE, a year","2.4","120"],["ULTRASOUND, MRI","0","0"]]]}]],
["Harm and limits",[
{t:[["DETERMINISTIC","STOCHASTIC"],[["Over a line: SKIN red 2 Gy, CATARACT 0.5, sterile, marrow 1 (whole body), gut 10","No safe line: CANCER, genes; chance rises with dose: leukaemia first (5 to 7 years), thyroid"]]]},
"{Most sensitive}: marrow, gut, testis, breast, lens, {child, fetus}; least: nerve, muscle. {Bergonie-Tribondeau: fast-dividing, young cells.}",
{t:[["Limit (AERB, India)","A year"],[["WORKER","20 mSv averaged over 5 years; never over 30 in one"],["PUBLIC","1"],["LENS of a worker","20 average (ICRP)"],["Pregnant worker","1 to the fetus from declaration"]]]},
"{Fetus}: under 50 mGy: no proven harm (all single tests lie below); weeks 2 to 8: shape; {8 to 15: brain}. {ALARA}: time, distance, SHIELD: lead {0.25 to 0.5 mm} apron, thyroid collar, glasses; {TLD badge at chest under the apron} (calcium sulphate), read each 3 months. PCPNDT: every ultrasound machine registered."]],
["Magnet room safety",[
"{The magnet is ALWAYS on.} Flying cylinders have killed. {Ask all}: pacemaker (many now safe with checks), {old aneurysm clip, cochlear implant, metal in the EYE (grinder: X-ray orbit)}, insulin pump, patch with foil (burns), tattoo. Safe: titanium, most stents, joint implants. {Quench}: helium: leave. Noise: plugs. Fear: talk, music, prone."]],
["Case: 'Just one more CT'",[
"Girl, 14, fourth belly pain this year. Three CTs elsewhere, all 'normal'. She is well between; pain today is at the navel, CRP 2. The registrar has filled the fourth form 'to be safe'.",
{r:[["3 x 10 mSv = 30: about 12 years of nature's dose","For her: small lifetime cancer risk of roughly 1 in 300 to 500, real across many girls"],["What will the fourth change?","No one can say"],["ULTRASOUND today: gall bladder, kidney, ovary, bowel","Normal: tell her what it shows"],["Diary, periods, school, coeliac test, ask her alone","tTG 8 times normal"],["COELIAC","Endoscopy: flat villi"],["No CT ever showed the lining","Wrong tool four times"],["In the file, front page: 'CT x 3, dose 30 mSv'","India has no national dose card: make your own"],["Say it to parents","'The safest scan is the one that answers a question'"]]}]]],
q:[
["White on T2, black on T1","Water","Fat","Fresh bone","Air","World War 2."],
["Dose at 2 m against 1 m","One quarter","Half","Same","One eighth","Inverse square."],
["Yearly average limit for a radiation worker in India","20 mSv","1 mSv","50 mSv","5 mSv","30 at most in one year."],
["CT number of fresh blood","60 to 80","0","-100","1,000","Water 0."],
["Probe for the thyroid","10 MHz","3.5 MHz","1 MHz","2 MHz","Shallow, sharp."],
["Harm without a threshold","Cancer","Cataract","Skin burn","Sterility","Stochastic."],
["Welder needs an MRI. First","X-ray of the orbits","Nothing","CT scan of the chest","ECG","Metal in the eye."],
["Best early scan sequence for stroke","Diffusion (DWI)","T1","T2","STIR","Minutes."],
["Unit that adds the harm of the ray","Sievert","Gray","Becquerel","Tesla","Gy x factor."],
["Test with the least radiation","MRI","Chest X-ray","CT head","PET-CT","None."]
]};
FULL["contrast-ra"]={n:[
["What we inject and swallow",[
{t:[["Agent","For","Never"],[["BARIUM","Gut lining","A HOLE: peritonitis; block low down"],["IODINE in water (GASTROGRAFIN)","Suspected hole; tests a block","If he may INHALE it: lung water: use non-ionic"],["NON-IONIC, low osmolar iodine (iohexol, iopamidol; IODIXANOL = blood)","CT, vessels","-"],["GADOLINIUM","MRI (T1 bright)","-"],["MICROBUBBLES (ultrasound)","Liver, heart","Very safe, kidney safe"],["CO2","Angiogram in bad kidneys","Above the diaphragm"]]]}]],
["Reactions",[
"{Allergy to fish or iodine on skin does NOT matter.} What matters: {a past reaction to contrast}, bad asthma.",
{t:[["Reaction","Do"],[["WARM, metal taste, sick","Normal"],["HIVES","Watch, antihistamine"],["WHEEZE, swelling, low pressure","ADRENALINE 0.5 mg IM; oxygen; fluid; legs up"],["SLOW pulse + low pressure (vagal)","Atropine, fluid, legs"],["LEAK in the arm","Raise, cold; compartment? surgeon"],["RASH after days","Cream; note"]]]},
"Past reaction: {change to a different agent} (best), steroid cover (prednisolone 50 mg at 13, 7, 1 h) only for bad ones; crash trolley there. Watch 30 minutes."]],
["Kidney: smaller fear than before",[
"Older studies blamed contrast for harm done by the illness. {Stable eGFR over 30: risk is very low: give it.} {Under 30, or kidney falling now: weigh, saline 1 mL/kg/h before and after, least dose}; never let it stop a life-saving scan. {N-acetylcysteine, bicarbonate: no use.} Dialysis need not be timed.",
"{Metformin: stop only if eGFR under 30, acute kidney injury, or an artery-route dose to the kidney; restart at 48 h if stable.}",
"{Gadolinium}: {nephrogenic systemic FIBROSIS} in eGFR under 30 with old linear agents; {group II (macrocyclic) agents: under 0.1%}: may be given. Stays in brain a little; pregnancy: avoid. {Breast-feeding goes on after both.} {Thyroid}: iodine can set off thyroid storm; no thyroid scan for 6 to 8 weeks."]],
["Which test first?",[
{t:[["Question","First test"],[["GALL bladder, womb, ovary, scrotum, child's belly, thyroid, DVT","ULTRASOUND"],["KIDNEY STONE","CT with NO contrast (pregnant, child: ultrasound)"],["HEAD: injury, first hour of stroke","CT with NO contrast"],["Brain tumour, MS, SPINE, cord, soft tissue, prostate","MRI"],["CLOT in lung","CT pulmonary angiogram; pregnant: leg Doppler, V/Q"],["AORTA torn","CT angiogram"],["HOLE in gut","Erect CHEST film; CT"],["BLOCKED gut","CT"],["BILE duct","MRCP"],["BONE: early infection, hidden break","MRI"],["Spread of cancer","PET-CT"],["INTUSSUSCEPTION","Ultrasound"],["CHILD: reflux","MCU"],["Lung fine detail","HRCT"]]]}]],
["The request is a letter",[
"{Four lines}: who, what you found, {the question}, what you will do with each answer; + creatinine, pregnancy, allergy, implants. 'Rule out pathology' gets 'correlate clinically'. {Phone} for urgent ones: the radiologist may choose a better test."]],
["Case: 'He is allergic to prawns'",[
"Man, 57, tearing chest pain to the back, left arm pressure 40 lower. Creatinine 2.1, on metformin. The form for CT angiogram is returned: 'prawn allergy, high creatinine, metformin: do MRI on Monday'.",
{r:[["Tear in the AORTA: 1 to 2% die each HOUR","Nothing on that slip outweighs it"],["Prawns: protein, not iodine","No link"],["Creatinine 2.1, eGFR 34","Low risk; saline; go"],["Metformin","Hold from today: hours of low flow, not the dye"],["Call: 'I think he is dissecting. I am bringing him now.'","CT in 15 min"],["Labetalol first, pain relief","Pulse 58"],["Type A from the root","Theatre 21.40"],["Creatinine day 3: 2.6, day 10: 1.8","From the clamp more than the dye"],["Poster over the desk","'Prawns: YES. Povidone iodine rash: YES. Past CONTRAST reaction: call us'"]]}]]],
q:[
["Suspected hole in the gullet: swallow","Water-soluble contrast","Barium sulphate paste","Gadolinium","Nothing ever","Then CT."],
["Allergy to shellfish and a CT with contrast","Go ahead","Refuse","Steroid for 3 days","MRI instead","No link."],
["eGFR 52, on metformin, needs contrast CT","Give; metformin goes on","Stop 5 days before","Dialysis after","No contrast","Under 30 matters."],
["Wheeze, swollen lips, BP 70 after contrast","Adrenaline 0.5 mg IM","Antihistamine only","Steroid only","Atropine","Anaphylaxis."],
["Old gadolinium agents in kidney failure cause","Nephrogenic systemic fibrosis","Stones in the kidney and bladder","Leukaemia","Cataract","Group II safe."],
["First test for right upper belly pain after food","Ultrasound","CT","MRCP","HIDA","Stones."],
["First test in a 20-year-old with loin pain and blood, not pregnant","Plain CT KUB (low dose)","Intravenous urogram","MRI","X-ray KUB only","Pregnant: ultrasound."],
["Best test for early bone infection","MRI","X-ray","CT","Ultrasound","1 to 2 days."],
["Mother breast-feeding had iodine contrast","Go on feeding","Stop 24 h","Stop a week","Stop for ever","Trace only."],
["Contrast that suits an angiogram of the leg with eGFR 14","CO2","Barium","High-osmolar iodine","Gastrografin","Below the diaphragm."]
]};
FULL["child-ra"]={n:[
["Small body, gentle rays",[
"{Children have more years for a cancer to grow}: ask 'ultrasound or MRI?' first. {Image Gently}: child-size settings, one phase, only the part. {Hold with a parent (not pregnant) in lead}, feed and wrap a baby for MRI.",
"{Normal traps}: {THYMUS: sail, wavy edge, to 3 to 5 years}; growth plates (compare sides); bowel gas everywhere; wide spaces in the skull; {C2 on C3 step to 4 mm}."]],
["The newborn's chest",[
{t:[["Baby","Film","Is"],[["PRETERM","Small lungs, GROUND GLASS, air tubes","SURFACTANT lack"],["CAESAREAN, better in a day","Streaks, fluid in the fissure, big lungs","WET LUNG"],["POST-TERM, stained","Patchy, big, air leak","MECONIUM"],["Any","Like RDS + fluid","GROUP B STREP"],["Scaphoid belly","BOWEL in the LEFT chest","DIAPHRAGM hernia"],["Months on oxygen","Bubbles","Chronic lung"]]]},
"{Tube tip}: T1 to T2, over the carina. {Umbilical vein line}: at the diaphragm; artery: T6 to T9 or L3 to L5."]],
["The baby's belly",[
{t:[["Film","Think","Next"],[["DOUBLE BUBBLE","DUODENAL atresia (Down); some gas beyond: MALROTATION","Upper gut contrast: CORKSCREW = theatre"],["SINGLE bubble","Pyloric atresia","-"],["TRIPLE","Jejunal","-"],["Tube COILS in the neck","OESOPHAGEAL atresia; gas in belly = lower fistula","-"],["GAS IN THE WALL (pneumatosis), portal gas","NECROTISING enterocolitis","Free gas: surgery"],["SOAP BUBBLE right side, tiny colon","MECONIUM ileus: cystic fibrosis","Gastrografin enema"],["Cone between narrow and wide","HIRSCHSPRUNG","Biopsy"],["TARGET, DOUGHNUT (ultrasound)","INTUSSUSCEPTION","Air enema"],["PYLORUS over 3 mm thick, 15 long","PYLORIC stenosis; string sign","-"]]]}]],
["Bones and lumps",[
{t:[["Finding","Is"],[["CUP, SPLAY, FRAY","RICKETS"],["RING, dense line","SCURVY"],["DENSE metaphysis lines","LEAD; growth arrest"],["CORNER chips, back ribs, ages differ","ABUSE: full SKELETAL SURVEY + repeat at 2 weeks"],["THUMB sign; STEEPLE","Epiglottis; croup"],["Prevertebral space wide","Retropharyngeal abscess"],["CALCIUM in a belly lump, crosses the middle, wraps vessels","NEUROBLASTOMA"],["CLAW, smooth, one side","WILMS"]]]},
"{Bone age}: left hand and wrist: {Greulich-Pyle, Tanner-Whitehouse}: late: thyroid, growth hormone, hunger; early: puberty early, CAH. Capitate and hamate first (2 to 4 months)."]],
["Water and reflux",[
"{Micturating cysto-urethrogram}: {reflux I to V; posterior urethral VALVES (boy)}. {DMSA}: scars; {DTPA, MAG3}: flow, block. First infection under 2 with fever: ultrasound; MCU if it is odd or comes back. {Womb scans}: neck fold 11 to 13+6 weeks."]],
["Case: 'colic' with green vomit",[
"Day 9 baby, feeding well till this morning; now green vomit twice, soft belly, crying. The slip: 'colic, simethicone'. A plain film shows air in the stomach and only a little beyond.",
{r:[["GREEN vomit in a newborn","A surgical emergency until shown otherwise"],["Soft belly","Early: gut still alive"],["Film nearly normal","Does not exclude it"],["Contrast by tube NOW: duodenum does not cross to the left; corkscrew","MALROTATION with VOLVULUS"],["Ultrasound: vein wraps round the artery: WHIRLPOOL","Same answer, no ray"],["Fluid, tube, antibiotic; theatre within the hour","LADD: untwist ANTI-clockwise, cut bands, widen, appendix out"],["Gut dusky, then pink","Whole bowel saved"],["At 6 h more?","Black: a life on drip feeding"],["Card for wards","'Green = phone the surgeon first, write later'"]]}]]],
q:[
["Green vomit on day 9. Best test","Upper gut contrast study","Barium enema","CT","Repeat film tomorrow","Corkscrew."],
["Double bubble with no gas beyond","Duodenal atresia","Pyloric stenosis","Hirschsprung","NEC","Down syndrome."],
["Preterm, 3 h old, ground-glass lungs","Surfactant deficiency","Wet lung of the newborn","Meconium","Hernia","Give surfactant."],
["Sail shape in the upper chest of an infant","Normal thymus","Lymphoma","Collapse","Pneumonia","Wavy."],
["Gas inside the bowel wall in a preterm","Necrotising enterocolitis","Midgut volvulus, early","Normal","Atresia","Stop feeds."],
["Baby of 5 months with a femur fracture: images","Skeletal survey, repeat at 2 weeks","One view of the painful thigh only","Bone scan only","MRI knee","Abuse."],
["Bone age film","Left hand and wrist","Both knees, front view","Pelvis","Skull","Greulich-Pyle."],
["Ultrasound target in a child with colicky pain","Intussusception","Appendix","Worms","Stone","Air enema."],
["Boy with a poor stream and thick bladder: test","Micturating cysto-urethrogram","DMSA scan of both kidneys","IVU","CT","Valves."],
["Belly lump with calcium that wraps the aorta, age 2","Neuroblastoma","Wilms","Hepatoblastoma","Lymphoma","MIBG."]
]};
FULL["cxr"]={n:[
["Read it the same way each time",[
{r:[["NAME, date, side marker","Wrong patient is the worst error"],["VIEW: PA (blades out) or AP (heart looks big); ROTATION (clavicle ends equal from the spine); BREATH (6 front, 9 to 10 back ribs); EXPOSURE (see the spine behind the heart)","-"],["AIRWAY: trachea middle; carina under 90°","-"],["BREATH: lungs zone by zone; compare; TOPS, HILA, BEHIND the heart, UNDER the diaphragm","The 4 blind corners"],["CIRCULATION: heart under HALF the chest (PA); aorta","-"],["DIAPHRAGM: right higher by 1.5 to 2.5 cm; angles sharp; gas under it","-"],["EXTRAS: bones, breasts, skin, TUBES","-"]]}]],
["The silhouette sign",[
"{Two things of the same density that touch lose their edge} (Felson). So the lost edge names the lobe.",
{t:[["Edge lost","Lobe"],[["RIGHT HEART","RIGHT MIDDLE"],["RIGHT diaphragm","Right LOWER"],["LEFT HEART","LINGULA"],["LEFT diaphragm; behind the heart","Left LOWER"],["Ascending aorta, right top edge","Right UPPER"],["AORTIC knuckle","Left upper (back part)"]]]},
"If the edge is {kept}, the shadow lies in front of or behind it. {Hilum overlay, cervico-thoracic sign}: seen above the clavicle = it is at the back."]],
["White patterns",[
{t:[["Pattern","Clue","Think"],[["CONSOLIDATION","AIR BRONCHOGRAM, no shift","Pneumonia, blood, water"],["COLLAPSE","Trachea, fissure pulled TOWARD","Plug, CANCER, tube too deep"],["EFFUSION","MENISCUS; 200 mL blunts the angle (side view 50 to 75)","Pushes AWAY if big"],["LINES (reticular), honeycomb","Bases","Fibrosis"],["DOTS: miliary","1 to 3 mm, all over","TB, metastasis, silica"],["COIN over 3 cm","-","Cancer: old film! edges, calcium"],["CAVITY","TB top; abscess: LEVEL; cancer: thick over 15 mm","-"]]]},
{t:[["COLLAPSE","Sign"],[["Right UPPER","Fissure up; GOLDEN S: tumour"],["LEFT UPPER","VEIL; LUFTSICHEL"],["LEFT LOWER","SAIL behind the heart"],["Right MIDDLE","Wedge on side view"],["White-out","Trachea TOWARD: collapse; AWAY: fluid; MIDDLE: pneumonia"]]]}]],
["Black patterns",[
{t:[["Finding","Is"],[["Thin LINE, no lung marks beyond","PNEUMOTHORAX; over 2 cm big; lying: DEEP SULCUS"],["+ Shift, flat diaphragm","TENSION: should never be filmed"],["Flat diaphragms, long heart, bullae","COPD"],["Whole side black, small vessel","SWYER-JAMES; missing breast"],["AIR round the heart; under the skin","Mediastinal air"],["CRESCENT under the diaphragm","HOLE in the gut (not bowel: CHILAIDITI)"]]]}]],
["Heart failure and tubes",[
{r:[["1 Veins to the upper lobes; 13 to 18 mmHg","-"],["2 KERLEY B lines (bases, 1 to 2 cm), peribronchial cuffs; 18 to 25","-"],["3 BAT WING; over 25; effusions, big heart","-"]]},
{t:[["Tube","Right place"],[["ENDOTRACHEAL","3 to 5 cm over the CARINA"],["CENTRAL line","Vein joins right atrium: carina level"],["NASOGASTRIC","Down the MIDDLE, crosses the diaphragm, tip 10 cm BELOW it; never feed without a film or pH under 5.5"],["CHEST drain","Last hole inside"],["PACER","Right ventricle tip"]]]}]],
["Case: 'Chest film normal'",[
"Woman, 58, never smoked, cough 7 weeks. The report says 'no active lung lesion'. You put today's film beside one from 2023. Everything looks alike, but the left heart shadow seems whiter than the right, and you cannot see the left diaphragm behind the heart.",
{r:[["Look in the four corners: tops, hila, BEHIND THE HEART, under the diaphragm","Here"],["Straight line behind the heart: a SAIL","LEFT LOWER LOBE COLLAPSE"],["2023: diaphragm seen clearly","New"],["An adult lobe does not collapse for no reason","PLUG or TUMOUR"],["CT: 2.2 cm in the bronchus","Bronchoscope: adenocarcinoma; EGFR exon 19"],["No nodes","Lobectomy, then osimertinib 3 years"],["Phone the radiologist, kindly","He adds a line to the report, and to his habit"],["What found it?","The old film: free, and in the patient's own bag"]]}]]],
q:[
["Right heart edge lost","Right middle lobe","Right lower","Right upper","Lingula","Silhouette."],
["Right heart edge kept, right diaphragm lost","Right lower lobe","Middle lobe","Upper","Pleura only","Touches the diaphragm."],
["White side, trachea pulled toward it","Collapse","Effusion","Pneumonia","Tension","Loss of volume."],
["Triangle behind the heart, left diaphragm hidden","Left lower lobe collapse","Lingular pneumonia","Hernia","Aneurysm","Sail."],
["Feeding tube lies over the right lower lung","Remove; do not feed","Feed slowly with the head up","Push in","Flush","In the bronchus."],
["Short lines at the edge of the bases","Kerley B: raised venous pressure","Early fibrosis of the lung","Collapse","TB","18 to 25 mmHg."],
["Trauma, lying film, deep black angle","Pneumothorax","Normal","Effusion","Emphysema","Deep sulcus."],
["Golden S sign","Upper lobe collapse round a tumour","Effusion","Aneurysm of the aortic arch","Thymus","Hilar mass."],
["Best place for the tracheal tube tip","3 to 5 cm above the carina","At the carina","In the right bronchus","At the cords","Moves with the neck."],
["First thing to compare a lump with","An old film","CT","PET","Sputum","Unchanged for 2 years."]
]};
FULL["heart-ra"]={n:[
["Edges of the heart",[
{t:[["RIGHT edge, from above","LEFT edge"],[["SVC; RIGHT ATRIUM","AORTIC knuckle; PULMONARY trunk; LEFT ATRIAL appendage; LEFT VENTRICLE"]]]},
"{Right ventricle: in FRONT (touches the breast bone on the side view)}; {left atrium: at the BACK (gullet)}. {Cardio-thoracic ratio over 0.5} on a PA film (0.6 in a newborn).",
{t:[["Chamber big","Sign"],[["LEFT ATRIUM","DOUBLE edge, carina over 90°, STRAIGHT left edge, gullet pushed back"],["LEFT VENTRICLE","Tip DOWN and out"],["RIGHT VENTRICLE","Tip UP; fills behind the breast bone"],["RIGHT atrium","Bulges right"]]]}]],
["Shapes with names",[
{t:[["Shape","Disease"],[["BOOT (coeur en sabot)","TETRALOGY"],["EGG on a string","TRANSPOSITION"],["SNOWMAN, figure of 8","TOTAL ANOMALOUS veins (above)"],["BOX","EBSTEIN"],["WATER BOTTLE, money bag","PERICARDIAL fluid (over 250 mL)"],["FIGURE 3 + RIB NOTCHES (3 to 8)","COARCTATION"],["SCIMITAR","Partial vein, small right lung"],["JUG HANDLE (big trunk, thin edges)","PULMONARY hypertension; ASD"],["CALCIUM ring","Constrictive pericarditis (TB)"]]]},
"{Lung vessels}: many: left-to-right shunt; few: tetralogy; uneven: clot."]],
["The aorta",[
"{Tear (dissection)}: wide mediastinum (over 8 cm), calcium line more than 6 to 10 mm from the edge, normal in 1 of 8. {CT ANGIOGRAM: flap, two channels}. {TOE} if too ill to move. {Stanford A: ascending: surgery; B: drugs}. {Injury}: isthmus: left cap, tube pushed right, knuckle lost.",
"{Aneurysm}: ascending: surgery 5 to 5.5 cm (Marfan 4.5 to 5); belly 5.5 (women 5): ultrasound screen. {TAKAYASU}: young woman, thick wall; {giant cell}. {Leak after stent-graft}: endoleak I to V."]],
["Clot in the lung",[
{t:[["Film sign","Is"],[["NORMAL","Commonest in a breathless person: think of it"],["WESTERMARK","Black, bloodless zone"],["HAMPTON HUMP","Wedge at the edge"],["FLEISCHNER; PALLA","Fat artery"]]]},
"{Wells under 4 + D-dimer negative (age x 10 over 50): stop.} Else {CT PULMONARY ANGIOGRAM}: dark filling in a white vessel; right ventricle bigger than left: strain. {V/Q}: pregnancy with normal film, bad kidney. {Echo} at the bed if in shock."]],
["Heart scans and the middle chest",[
{t:[["Test","Best for"],[["ECHO","Valves, pump: first"],["CT coronary (CTCA); CALCIUM score","Rules OUT disease; 0 = low risk"],["MRI","Scar (late white), myocarditis, iron, amyloid"],["SPECT, PET","Blood flow, live muscle"],["ANGIOGRAM","Stents"]]]},
{t:[["MIDDLE CHEST","Lumps"],[["FRONT: 4 Ts","THYMOMA (myasthenia), TERATOMA, THYROID, 'TERRIBLE' LYMPHOMA"],["MIDDLE","Nodes, cysts, aorta"],["BACK","NERVE tumours; Pott; blood-making tissue"]]]},
"{Both hila big}: {SARCOID (1-2-3 sign)}, TB (one side), lymphoma, silicosis ({EGGSHELL} calcium)."]],
["Case: normal film, blue lips",[
"A woman of 34, two weeks after a caesarean, is breathless since dawn. Pulse 118, SpO2 89, chest clear, film normal, ECG 'fast'. She was told 'anxiety; you are a new mother'.",
{r:[["Breathless + clear chest + normal film + fast pulse","PULMONARY EMBOLISM until ruled out: a normal film is a CLUE"],["Six weeks after birth: risk 20+ times","D-dimer is high anyway: do not use it"],["Heparin (LMWH) NOW, then scan","Do not wait"],["CT angiogram: both main branches; RV : LV 1.3; troponin up","Intermediate-high risk: monitored bed"],["Pressure 84 at 2 p.m.","THROMBOLYSIS? caesarean 14 days ago: bleeding risk: catheter suction in 60 min"],["112/70, SpO2 96 by evening","-"],["Breast-feeds: heparin, warfarin are safe; DOACs not yet","3 to 6 months; no oestrogen pill"],["Next pregnancy","Heparin from the start"],["The word 'anxiety'","Is written only after the clot has been looked for"]]}]]],
q:[
["Breathless, normal chest film, normal sounds. Think first of","Pulmonary embolism","Pneumonia","Collapse","Failure","CT angiogram."],
["Double right heart border, wide carina","Left atrial enlargement","Right ventricle","Effusion","Thymoma","Mitral stenosis."],
["Boot-shaped heart, dark lungs","Tetralogy of Fallot","Transposition","ASD","Ebstein","RV tip up."],
["Notches under ribs 3 to 8","Coarctation of the aorta","Neurofibroma of one nerve","Normal","Marfan","Collaterals."],
["Best test for a torn aorta in a stable patient","CT angiogram","Chest film","Echo through the chest","MRI in a week","Flap."],
["Front middle-chest lump with drooping lids","Thymoma","Teratoma","Lymphoma","Goitre","Myasthenia."],
["Both hila big, painful shins, young woman","Sarcoidosis","TB","Lung cancer","Silicosis","Lofgren."],
["Coronary calcium score of 0 in a man of 50","Very low risk for years","Needs angiogram","Blocked","Meaningless","Rules down."],
["Egg on a string, blue on day 1","Transposition","Tetralogy","TAPVC","Truncus","Prostaglandin."],
["Pregnant, suspected clot, normal film. A low breast-dose choice","Perfusion scan (V/Q)","D-dimer alone","Pulmonary angiogram","No test","After leg Doppler."]
]};
FULL["abdo-ra"]={n:[
["Reading the plain film",[
"{Gas, bowel, bones, stones, soft tissue.} Limits {3-6-9}: small bowel 3 cm, colon 6, caecum 9.",
{t:[["","SMALL bowel","LARGE bowel"],[["Place","Middle","Edge"],["Lines","VALVULAE cross WHOLE width","HAUSTRA part way"],["Block","Ladder, many levels","Few, big"]]]},
{t:[["Sign","Is"],[["GAS under the diaphragm (1 mL seen erect)","PERFORATION"],["RIGLER: both sides of the wall; FOOTBALL; FALCIFORM","Free gas, lying film"],["COFFEE BEAN toward the RIGHT top","SIGMOID volvulus"],["Kidney shape toward the LEFT top","CAECAL volvulus"],["THUMB prints","Ischaemia, colitis"],["LEAD PIPE","Ulcerative colitis"],["STEPLADDER; STRING OF BEADS","Small bowel block"],["RIGLER triad: block + gas in BILE + stone","GALLSTONE ileus"],["SENTINEL loop; COLON CUT-OFF","Pancreatitis"]]]}]],
["Barium pictures",[
{t:[["Sign","Disease"],[["BIRD BEAK","ACHALASIA"],["CORKSCREW","Diffuse spasm"],["RAT TAIL, shouldered","CANCER of gullet"],["FEATHERY; ridged","Candida; eosinophilic"],["LEATHER BOTTLE","LINITIS plastica"],["CLOVER leaf; projecting pit + HAMPTON line","Duodenal ulcer; benign gastric ulcer"],["CARMAN meniscus","Malignant ulcer"],["STRING (KANTOR); COBBLE, SKIP","CROHN"],["APPLE CORE","COLON cancer"],["SAW TOOTH","Diverticular disease"],["WIDE C loop; REVERSE 3 (Frostberg)","Pancreas head cancer"],["PULLED-UP caecum, GOOSE neck, FLEISCHNER umbrella","Ileocaecal TB"]]]}]],
["Ultrasound of the belly",[
{t:[["Organ","Sign"],[["GALL BLADDER","Stone: bright, SHADOW, MOVES; wall over 3 mm + Murphy: cholecystitis; WES"],["BILE duct","Over 6 mm (+1 a decade; 10 after surgery); DOUBLE BARREL"],["APPENDIX","Over 6 mm, does not squash"],["LIVER","Fatty: bright; cirrhosis: bumpy; portal vein over 13 mm"],["FAST","Blood: MORRISON's pouch first"],["AORTA","Over 3 cm"]]]}]],
["CT and MRI of organs",[
{t:[["Liver lump","Contrast behaviour"],[["HAEMANGIOMA","Fills from the EDGE inward, stays"],["HEPATOCELLULAR cancer","WHITE early, WASHES OUT: LI-RADS 5: no biopsy"],["FNH","White early, CENTRAL SCAR"],["METASTASIS","Dark, rim"],["HYDATID","Daughter cysts, WATER LILY"],["ABSCESS","Double target; amoebic: right, one"]]]},
"{Pancreas}: severity on CT at {72 h+}: BALTHAZAR, necrosis; {MRCP} for ducts; {double duct sign}: cancer. {Appendix CT 95%}. {Diverticulitis}: HINCHEY. {Gut ischaemia: gas in the wall, no white wall, portal gas}: CT angiogram. {Injury}: AAST grades; blush = embolise. {MR enterography} for Crohn's in the young."]],
["Bleeding and blocked",[
{t:[["Question","Test"],[["Bleeding gut","Endoscope; CT ANGIOGRAM (0.3 mL/min); tagged red cells (0.1); MECKEL scan"],["Block","CT: TRANSITION point, closed loop (C shape), WHIRL"],["Adhesion block","Gastrografin 100 mL: in colon at 24 h = will settle"]]]}]],
["Case: 'gas is normal'",[
"Man, 71, on diclofenac for his back, sudden belly pain 5 hours ago. Lying film: 'gas pattern normal'. Belly hard. The intern has ordered an enema.",
{r:[["Sudden pain + NSAID + hard belly","PERFORATED ulcer: film only confirms"],["Look at the lying film again: bowel wall seen from INSIDE and OUTSIDE","RIGLER sign: free gas"],["Erect CHEST film after 10 min upright","Crescent under the right diaphragm"],["Cannot sit? LEFT side down film: gas over the liver","1 to 5 mL is enough"],["No gas in 20 to 30%: CT","Do not be calmed by a clean film"],["CANCEL the enema","-"],["Fluids, antibiotic, PPI, tube; theatre: omental patch","H. pylori test"],["Lactate 3.1: 6 h from start to knife","Each hour late adds deaths"],["Label under the light box","'Can I see BOTH sides of the bowel wall?'"]]}]]],
q:[
["Both sides of the bowel wall are seen on a lying film","Free gas","Normal","Block","Ischaemia","Rigler."],
["Coffee-bean loop pointing to the right upper belly","Sigmoid volvulus","Caecal volvulus","Small bowel block","Megacolon","Flatus tube."],
["Bird beak at the lower gullet","Achalasia","Cancer","Web","Spasm","Smooth taper."],
["Apple-core narrowing of the colon","Cancer","Crohn","Diverticular","TB","Biopsy."],
["Lump in a cirrhotic liver: bright early, washes out","Hepatocellular carcinoma","Haemangioma of the liver","FNH","Metastasis","No biopsy needed."],
["Liver lump that fills from the edge","Haemangioma","HCC","Abscess","Cyst","Benign."],
["Small bowel block, gas in the bile ducts","Gallstone ileus","Adhesions","Hernia","Volvulus","Rigler triad."],
["First place blood collects in a lying patient (FAST)","Hepatorenal pouch","Pelvis only","Left gutter","Lesser sac","Morrison."],
["Caecum pulled up, narrow ileum in India","Ileocaecal tuberculosis","Appendicitis","Lymphoma of the small bowel","Volvulus","Biopsy, PCR."],
["Largest normal caecum","9 cm","3 cm","6 cm","12 cm","3-6-9."]
]};
FULL["uro-ra"]={n:[
["Stones and blocks",[
"{Plain low-dose CT}: finds 97 to 99% of stones; {all white but indinavir}. X-ray: 80 to 90% show: {calcium, struvite, cystine faint}; {URIC ACID does not show on X-ray, shows on CT}. Ultrasound first in {children, pregnancy}: also shows a swollen kidney; {twinkle, no jet}.",
{t:[["Narrow places","Where stones stop"],[["PUJ; pelvic brim (iliacs); VUJ (narrowest)","VUJ commonest"]]]},
{t:[["IVU sign","Disease"],[["DROOPING LILY","Double system: upper blocks (ureterocele), lower refluxes: WEIGERT-MEYER"],["COBRA HEAD","URETEROCELE"],["SPIDER LEG","Polycystic"],["FLOWER VASE, kidneys joined low","HORSESHOE"],["FISH HOOK, J","Big prostate; retrocaval (fish hook, reverse J)"],["THIMBLE bladder, GOLF-HOLE; PUTTY kidney","TB"],["LOBSTER CLAW, SIGNET ring; EGG IN CUP","Papillary necrosis"],["FIR TREE bladder","Nerve bladder"],["MAIDEN waist (ureters to the middle)","Retroperitoneal fibrosis"],["STIPPLED","Transitional cancer"]]]}]],
["Lumps in the kidney",[
{t:[["BOSNIAK","Cyst","Do"],[["I, II","Simple, thin lines","Leave"],["IIF","More lines","Follow"],["III","Thick, takes contrast: half cancer","Surgery or watch"],["IV","Solid part","Surgery"]]]},
"{Fat in the lump: ANGIOMYOLIPOMA} (tuberous sclerosis; over 4 cm bleeds: embolise). {Renal cancer}: white early; vein, vena cava. {Oncocytoma}: scar. {Adrenal}: under 10 HU: adenoma; {phaeo: bright T2 'light bulb'}: MIBG, DOTATATE. {Prostate}: MRI, {PI-RADS 4 to 5} then biopsy; {PSMA PET} for spread. {Testis}: Doppler: no flow: twist: theatre, do not wait."]],
["The womb and ovary",[
{t:[["Find","Ultrasound"],[["FIBROID","Whorled, shadows"],["ADENOMYOSIS","Big, streaky, thick junction (MRI over 12 mm)"],["ENDOMETRIUM after menopause","Over 4 mm: sample"],["POLYCYSTIC ovary","20+ small or over 10 mL"],["ENDOMETRIOMA","GROUND GLASS; MRI T2 shading"],["DERMOID","Fat, hair, teeth: tip of the ICEBERG"],["TWIST","Big, edge follicles, WHIRLPOOL"],["CANCER","Solid, vessels, thick walls, ascites: O-RADS, IOTA"],["HYDROSALPINX","Sausage, cogwheel"]]]},
"{Hysterosalpingogram} (day 6 to 12): tubes, shape: {uterus: bicornuate (over 105°, dents fundus) or septate: MRI or 3D decides}; {beaded tube: TB}."]],
["Pregnancy by scan",[
{t:[["Seen (vaginal scan)","Weeks"],[["SAC","4.5 to 5"],["YOLK sac","5.5"],["EMBRYO, HEART","6"],["Limb buds","8"],["CROWN-RUMP: best date (± 5 to 7 days)","7 to 13+6"]]]},
"{Lost for sure}: crown-rump 7 mm with no heart; sac 25 mm with no embryo. {ECTOPIC}: empty womb + tubal ring; hCG over 1,500 to 3,500. {MOLE: snowstorm.}",
{t:[["Scan","When, for"],[["NECK FOLD (NT)","11 to 13+6: over 3 to 3.5 mm: Down, heart"],["ANOMALY","18 to 20: LEMON, BANANA (spina bifida), 4 chambers"],["GROWTH, water, Doppler","28+; umbilical end flow absent: bad"],["Water: INDEX 5 to 25; pocket 2 to 8","-"],["Placenta edge","Under 20 mm: low"]]]},
"{No sex telling: PCPNDT Act; form F for every scan.}"]],
["Kidney by atoms and pressure",[
"{DTPA: filter; MAG3: flow and block (frusemide); DMSA: shape and SCAR.} {Captopril renogram}: artery narrow. {Renal artery}: old man: fat at the origin; young woman: {STRING OF BEADS (fibromuscular)}: balloon."]],
["Case: the empty womb",[
"Woman of 27, 6 weeks since her period, a little brown spotting, mild left ache. Scan: womb empty, 'too early; repeat in 2 weeks'. hCG 4,200.",
{r:[["hCG 4,200 and NO sac by vaginal scan","Should be seen: 'too early' does not fit"],["Look beside the ovary again: 18 mm ring with a yolk sac; a little fluid behind","ECTOPIC"],["Pulse 84, pressure fine, no tense belly","Stable now"],["No heart beat, under 35 mm, hCG under 5,000, can return: METHOTREXATE 50 mg/m²","Or keyhole surgery: her choice"],["hCG day 4: 4,600; day 7: 3,700","Fell 15%+ from day 4 to 7: works; to zero"],["Rh negative: anti-D","-"],["Told: pain, faint, shoulder ache: come at once","Any hour"],["If she had waited '2 weeks'","The tube would have chosen the hour"],["Report habit","'Pregnancy of unknown PLACE' + hCG at 48 h: never just 'early'"]]}]]],
q:[
["Stone invisible on X-ray but white on CT","Uric acid","Calcium oxalate","Struvite","Indinavir","Indinavir: neither."],
["Kidney lump with fat inside","Angiomyolipoma","Cancer","Cyst","Abscess","Tuberous sclerosis."],
["hCG 4,000, empty uterus on vaginal scan","Ectopic until shown otherwise","Normal pregnancy, too early to see","Miscarriage surely","Mole","Look at the tubes."],
["Drooping lily on IVU","Duplex kidney with blocked upper part","Horseshoe","Polycystic kidney with stones","TB","Ureterocele."],
["Kidneys joined at the lower poles","Horseshoe: held by the inferior mesenteric artery","Pelvic kidney: held by the iliac artery","Duplex","Crossed","Turner."],
["Best dating measure at 10 weeks","Crown-rump length","Head width","Femur","Sac","± 5 to 7 days."],
["Best scan for a kidney scar in a child","DMSA","DTPA","IVU","MCU","Cortex."],
["Ovary cyst with a tooth and fat","Mature teratoma","Endometrioma","Cancer","Corpus luteum","Dermoid."],
["Lemon skull and banana cerebellum","Open spina bifida","Down","Anencephaly","Twin","18 to 20 weeks."],
["Young woman, high pressure, beads on the renal artery","Fibromuscular dysplasia: balloon","Stent always","Takayasu disease: steroid only","Atheroma","Medial."]
]};
