/* Full notes, Pathology: added depth for general pathology, then blood. */
(function(){const add=(id,...s)=>FULL[id].n.push(...s);
add("inflam",["How to answer a case on inflammation",[
{r:[["Name the time","Under 48 hours: neutrophils. Days to weeks: lymphocytes, macrophages, plasma cells."],["Name the step","Rolling, sticking, crossing or killing."],["Name the mediator","Itch and wheal: histamine. Wheeze that antihistamine does not stop: leukotriene. Pain: bradykinin and PGE2. Fever: PGE2 in the hypothalamus."],["Pick the drug","NSAID blocks COX. Steroid blocks phospholipase A2 and NF-kB. Montelukast blocks LTD4."]]},
"A child with {boils from Staph aureus and Aspergillus pneumonia}: killing is at fault (chronic granulomatous disease). A child with {no pus at all}: sticking is at fault (LAD).",
"In aspirin-sensitive asthma the COX block sends arachidonic acid to {leukotrienes}: polyps, wheeze, aspirin reaction.",
{p:"Streptococcus and pneumococcus are catalase-negative. They leak their own peroxide, which the patient's myeloperoxidase can use. So they are not a problem in chronic granulomatous disease."}]]);
add("granuloma",["Working up a granuloma in India",[
{r:[["Look for necrosis","Caseation: TB until proved otherwise"],["Stain","Ziehl-Neelsen for TB, PAS and silver for fungus"],["Send fresh tissue","CBNAAT and culture: never put the whole sample in formalin"],["No germ, no necrosis","Sarcoid, Crohn, drug, foreign body, common variable immunodeficiency, tumour drainage"],["Chest X-ray, calcium, ACE","ACE is neither sensitive nor specific"],["Before steroid","Exclude TB again"]]},
"Schaumann bodies are layered calcium and protein; asteroid bodies are star-shaped. {Neither} proves sarcoid.",
"{Lofgren syndrome}: fever, erythema nodosum, ankle pain, hilar nodes. Good outlook, seldom needs biopsy. {Heerfordt}: uveitis, parotid swelling, facial palsy, fever.",
{p:"BCG and TB skin tests turn negative in overwhelming TB, HIV, measles, steroid use and sarcoid. This lack of response is called anergy."}]]);
add("neoplasia",["Reading a biopsy report",[
{r:[["Type","For example invasive ductal carcinoma"],["Grade","1 to 3, by glands, nuclei, mitoses"],["Margins","Is tumour at the cut edge?"],["Vessel and nerve invasion","Raises the risk of spread"],["Nodes","Number with tumour out of number looked at"],["Markers","ER, HER2, PD-L1, mismatch repair: decide drugs"]]},
"{Fine needle aspiration} shows cells only. It cannot tell in situ from invasive, nor follicular adenoma from carcinoma. {Core biopsy} shows architecture.",
"{Frozen section} gives an answer in about 20 minutes during surgery: margins, nodes.",
"Desmoplasia: a tumour that calls up dense scar feels hard (breast, pancreas).",
{t:[["Precursor","Turns into"],[["Actinic keratosis","Squamous skin cancer"],["Leukoplakia; erythroplakia is worse","Mouth cancer"],["Barrett","Oesophageal adenocarcinoma"],["Atypical hyperplasia","Endometrial cancer"],["Adenoma","Colon cancer"],["Chronic gastritis","Stomach cancer"],["Cirrhosis","Liver cancer"],["Oral submucous fibrosis","Mouth cancer, 5 to 8% or so"]]]}]]);
add("oncogenes",["From gene to clinic",[
{t:[["Patient","Test","Why"],[["Lung adenocarcinoma, non-smoker","EGFR, ALK, ROS1, RET, MET, KRAS, PD-L1","A tablet may do better than chemotherapy"],["Colon cancer, spread","KRAS, NRAS, BRAF, mismatch repair","Anti-EGFR antibody fails if RAS is mutated"],["Breast","ER, PR, HER2, Ki-67; BRCA if young or triple negative",""],["Melanoma","BRAF V600",""],["GIST","KIT exon","Exon 11 responds best to imatinib"],["Ovary","BRCA, HRD","PARP inhibitor"]]]},
"Germline testing is offered to {all} women with epithelial ovarian cancer, and to breast cancer under 45 to 50, triple negative, or in men.",
{p:"Cetuximab blocks EGFR at the surface. If RAS below it is stuck on, the block above makes no difference."},
"{Virus genes}: EBV LMP-1 copies CD40; HTLV-1 Tax; HBV HBx. HPV works by joining its DNA into ours and losing E2, which frees E6 and E7."]]);
add("tumour-markers",["Three short cases",[
{h:"Lung mass with sodium 116"},
"Small cell cancer with SIADH. If he has fits: 3% saline 100 to 150 mL, raise by 4 to 6 mmol/L. If well: fluid restriction, then treat the tumour.",
{h:"Proximal weakness, purple eyelids, woman of 58"},
"Dermatomyositis. Look for ovary, breast, lung, colon and stomach cancer: CT chest, abdomen and pelvis, CA-125, mammogram. Repeat for {3 years}.",
{h:"Flushing and diarrhoea, liver full of nodules"},
"Midgut carcinoid. Test {24 hour urine 5-HIAA} (avoid banana, walnut, tomato, pineapple first). Serotonin from the gut is broken by the liver, so symptoms come only after liver spread. Right heart valves scar; the left are spared, as the lung breaks serotonin. Give {octreotide}."]]);
add("autoimmune-path",["Case: a girl with joint pain and swelling of the legs",[
{r:[["Facts","19 years, joint pain, mouth ulcers, facial rash sparing the folds beside the nose, ankle swelling"],["First tests","Blood count (low cells), urine (protein, red cell casts), creatinine, ANA"],["ANA positive","dsDNA, Smith, C3, C4, antiphospholipid"],["Protein over 0.5 g a day","KIDNEY BIOPSY: class decides treatment"],["Start","Hydroxychloroquine, steroid, mycophenolate"],["Protect","Vaccines, sun block, contraception without oestrogen if antiphospholipid positive"]]},
"In pregnancy stop {mycophenolate, cyclophosphamide, methotrexate} (mycophenolate 6 weeks before). Safe: hydroxychloroquine, azathioprine, tacrolimus, low-dose prednisolone.",
"Lupus or pre-eclampsia? Falling C3, rising dsDNA and red cell casts point to {lupus}.",
"Causes of death: early, infection and kidney or brain disease; late, {heart attack}."]]);
})();
FULL["iron-def"]={n:[
["Iron in the body",[
"Total 3 to 5 g: haemoglobin two thirds, stores (ferritin, haemosiderin) a quarter.",
{r:[["Duodenum","Fe3+ to Fe2+ by DCYTB; in by DMT1"],["Out of the cell","Ferroportin; hephaestin turns it to Fe3+"],["Blood","Transferrin carries two atoms"],["Marrow","Transferrin receptor"],["Control","HEPCIDIN closes ferroportin"]]},
"Helps absorption: {vitamin C, acid, meat}. Blocks: tea, phytate, calcium, proton pump inhibitor.",
"Hepcidin rises with inflammation (IL-6) and iron load. It falls with low iron, low oxygen, fast red cell making (erythroferrone)."]],
["Stages of iron lack",[
{r:[["1 Stores go","Ferritin falls: the FIRST change"],["2 Transport falls","Iron low, TIBC high, saturation under 16%"],["3 Red cells made poor","Zinc protoporphyrin up, RDW up"],["4 Anaemia","First normal in size, then small and pale"]]},
"Causes: baby on cow's milk; girl with heavy periods; pregnancy; {hookworm} (0.2 mL a day each); in men and after menopause {bleeding from the gut}: scope both ends."]],
["Picture",[
"Tired, {pica} (ice, mud), spoon nails, cracked lips, smooth tongue, restless legs. {Plummer-Vinson}: iron lack, web behind the cricoid, difficulty swallowing; risk of squamous cancer.",
"Smear: small, pale, {pencil cells}, varied size. Platelets often {raised}. Marrow: no iron on Prussian blue (gold standard, rarely needed)."]],
["Four small cell anaemias",[
{t:[["Test","Iron lack","Chronic disease","Thalassaemia trait","Sideroblastic"],[["Ferritin","LOW","Normal or HIGH","Normal","High"],["Iron","Low","Low","Normal","High"],["TIBC","HIGH","LOW","Normal","Normal or low"],["Saturation","Low (under 16%)","Low or low normal","Normal","High"],["RDW","High","Normal","Normal","High"],["Red cell count","Low","Low","HIGH","Low"],["HbA2","Low or normal","Normal","OVER 3.5%","Normal"],["Special","Soluble receptor high","Hepcidin high","Mentzer under 13","Ring sideroblasts"]]]},
"{Mentzer index} = MCV / red cell count: under 13 thalassaemia, over 13 iron lack.",
{x:"Iron lack lowers HbA2 and can hide thalassaemia trait. Correct iron first, then repeat the test, unless she is pregnant: then test the partner now."},
"Ferritin rises with inflammation. With infection or kidney disease iron lack is possible up to a ferritin of {100}."]],
["Sideroblastic anaemia",[
"Iron stuck in {mitochondria} round the nucleus: ring sideroblast (5 or more granules over a third of the nucleus).",
{t:[["Inherited","Acquired"],[["ALAS2, X-linked: try B6","Myelodysplasia with SF3B1: luspatercept"],["","Alcohol, lead, isoniazid, linezolid, copper lack"]]]},
"Pappenheimer bodies are iron granules; two groups of cells on the smear (dimorphic)."]],
["Treatment",[
"Oral elemental iron {60 to 100 mg once a day} or on alternate days: hepcidin rises after each dose, so more tablets do not give more iron. Go on for {3 months} after haemoglobin is normal.",
{t:[["Time","Response"],[["1 to 3 days","Feels better"],["5 to 10 days","RETICULOCYTES peak"],["3 to 4 weeks","Hb up 2 g/dL"],["2 months","Hb normal"],["4 to 6 months","Stores full"]]]},
"No response: not taken, still bleeding, coeliac, H. pylori, wrong diagnosis. {IRIDA} (TMPRSS6): high hepcidin.",
"IV iron (ferric carboxymaltose, iron sucrose): intolerance, bowel disease, late pregnancy, kidney disease. Dose (Ganzoni) = weight x (15 - Hb) x 2.4 + 500. Carboxymaltose can lower {phosphate}.",
"Anaemia Mukt Bharat 6x6x6: children 6 to 59 months 20 mg iron twice a week; 5 to 9 years 45 mg weekly; 10 to 19 years 60 mg weekly; pregnant and breastfeeding {60 mg with 500 µg folic acid daily for 180 days}.",
"WHO limits for anaemia: men 13, women 12, pregnancy 11 (10.5 in the second trimester), children under 5: 11 (6 to 23 months 10.5 in the 2024 update)."]]],
q:[
["The first test to become abnormal in iron lack is","Serum ferritin","Haemoglobin","MCV","Serum iron","Stores go before anything else."],
["MCV 62, red cell count 6.1 million, Hb 10.8, RDW normal. Most likely","Thalassaemia trait","Iron deficiency","Anaemia of chronic disease","Lead poisoning","Mentzer index is about 10. Check HbA2."],
["Low iron, low TIBC, high ferritin suggests","Anaemia of chronic disease","Iron deficiency","Sideroblastic anaemia","Haemochromatosis","Hepcidin locks iron in macrophages."],
["The hormone that lowers iron absorption by destroying ferroportin is","Hepcidin","Erythropoietin","Transferrin","Erythroferrone","It is made in the liver and driven by IL-6."],
["After starting iron the first blood response is","Rise in reticulocytes at 5 to 10 days","Rise in haemoglobin within 2 days","Fall in platelets","Rise in MCV at 1 day","It proves the diagnosis."],
["A man of 62 has iron deficiency. After iron, the key step is","Endoscopy and colonoscopy","Bone marrow","Haemoglobin electrophoresis","Repeat test in one year","Bleeding from bowel cancer must be excluded."],
["Ring sideroblasts hold iron in the","Mitochondria","Lysosome","Nucleus","Golgi","Haem making fails there."],
["Difficulty swallowing solids, iron lack and a web behind the cricoid is","Plummer-Vinson syndrome","Achalasia","Zenker pharyngeal pouch","Schatzki ring","Iron and dilation; follow for cancer."]
]};
FULL["megalo"]={n:[
["Why the cells are big",[
"DNA is made slowly, but RNA and protein go on: {nucleus young, cytoplasm old}. Many cells die in the marrow (ineffective), so LDH and bilirubin rise and reticulocytes are low.",
{r:[["Folate","Brings the methyl group for dTMP"],["B12","Frees folate from methyl-THF"],["Lack of either","dUTP put in DNA by mistake; breaks"]]}]],
["Blood and marrow",[
"MCV over {100}, often over 115. {Macro-ovalocytes}. {Hypersegmented neutrophils}: 5 lobes in over 5% or one with 6 (an early sign). Low white cells and platelets.",
"Marrow: full, sieve-like chromatin, {giant metamyelocytes} and bands. Howell-Jolly bodies, Cabot rings.",
{t:[["Big cells without megaloblasts",""],[["Alcohol","Commonest; round macrocytes"],["Liver disease","Target cells"],["Hypothyroid",""],["Reticulocytosis","MCV up to 110"],["Myelodysplasia","Old, other lines low"],["Drugs","Hydroxyurea, zidovudine, methotrexate"]]]}]],
["B12: the way in",[
{r:[["Stomach","Acid and pepsin free it from food; haptocorrin takes it"],["Duodenum","Pancreatic enzyme cuts haptocorrin; INTRINSIC FACTOR takes over"],["Terminal ileum","Cubilin"],["Blood","Transcobalamin II (the active part, about 20%)"],["Liver","2 to 5 mg stored"]]},
{t:[["Step lost","Cause"],[["Food","Strict vegetarian diet: commonest in India"],["Acid","Old age, PPI, metformin"],["Intrinsic factor","Pernicious anaemia, stomach removed"],["Pancreas","Chronic pancreatitis"],["Gut","Blind loop, fish tapeworm"],["Ileum","Crohn, TB, resection, Imerslund-Grasbeck (protein in urine)"],["Oxidised","Nitrous oxide"]]]},
"{Pernicious anaemia}: antibodies to parietal cell (sensitive) and intrinsic factor (SPECIFIC). Body and fundus atrophy, no acid, high gastrin. Risk of stomach adenocarcinoma and carcinoid. Linked with vitiligo, thyroid disease.",
"{Cord}: posterior and lateral columns. Lost vibration first, Romberg positive, brisk knees, absent ankles, plantars up."]],
["Tests and treatment",[
{t:[["Test","B12 lack","Folate lack"],[["B12","Under 200 pg/mL (200 to 300 doubtful)","Normal"],["Methylmalonic acid","HIGH","Normal"],["Homocysteine","High","High"],["Red cell folate","May be low","Low"]]]},
"Treat: {1000 µg intramuscular on alternate days} for 2 weeks (or until nerves stop improving), then every 2 to 3 months for life if not absorbed.",
"Reticulocytes peak on day {5 to 8}. Neutrophils become normal at about 2 weeks. {Low potassium} in the first days. Avoid transfusion unless in heart failure: volume overload."]],
["Aplastic anaemia",[
"Stem cells lost: {pancytopenia, empty fatty marrow, no big spleen}, low reticulocytes. If the spleen is big, think of something else.",
{t:[["Cause","Example"],[["Unknown (T cell attack)","Most"],["Drug","Chloramphenicol, carbimazole, gold, NSAID, sulfonamide"],["Chemical","Benzene"],["Virus","Seronegative hepatitis, EBV, HIV"],["Inherited","Fanconi, dyskeratosis congenita"],["Others","PNH clone in half; pregnancy; radiation"]]]},
"{Severe} (Camitta): marrow under 25% cells plus two of: neutrophils under 500, platelets under 20,000, reticulocytes under 20,000 (60,000 by machine). Very severe: neutrophils under 200.",
"Treat: matched brother or sister and age under 40 to 50: {transplant}. Others: horse ATG + ciclosporin + {eltrombopag}. Irradiated blood; avoid blood from relatives."]],
["Fanconi and pure red cell",[
{t:[["Feature","Fanconi","Diamond-Blackfan"],[["Lines","All","Red cells only"],["Age","5 to 10 years","Under 1 year"],["Thumb","ABSENT or odd radius, thumb","TRIPHALANGEAL thumb"],["Others","Short, cafe au lait, kidney","Cleft, heart"],["Test","Chromosome breaks with DEB or mitomycin C","High adenosine deaminase, HbF"],["Risk","AML, head and neck cancer","AML, osteosarcoma"],["Care","Low-dose conditioning transplant","Steroid"]]]},
"TAR syndrome: radius absent, thumb {present}, low platelets.",
"{Pure red cell aplasia}: parvovirus B19 (in haemolytic disease: aplastic crisis; giant proerythroblasts), {thymoma}, erythropoietin antibody.",
{t:[["Pancytopenia with",""],[["Full marrow","Megaloblastic, myelodysplasia, PNH, aleukaemic leukaemia, big spleen"],["Empty marrow","Aplastic, Fanconi, hypoplastic MDS"],["Dry tap","Myelofibrosis, hairy cell, packed marrow"],["Granuloma, parasite","TB, kala-azar"],["Eating blood cells","HLH: ferritin very high, triglyceride high, fibrinogen low"]]]},
{x:"In India the commonest cause of pancytopenia in most hospital series is megaloblastic anaemia: check B12 before marrow when the MCV is high."}]]],
q:[
["The earliest change on the blood smear in megaloblastic anaemia is","Hypersegmented neutrophils","Macro-ovalocytes","Howell-Jolly bodies","Low platelets","They may appear before anaemia."],
["Most specific antibody in pernicious anaemia is against","Intrinsic factor","Parietal cell","tTG","Mitochondria","Parietal cell antibody is more sensitive but less specific."],
["A child with short stature, absent thumbs and pancytopenia needs which test?","Chromosome breakage with DEB","Ham test","Osmotic fragility at 24 hours","Sweat chloride","Fanconi anaemia."],
["Pancytopenia with a fatty marrow and a normal-sized spleen is","Aplastic anaemia","Kala-azar","Hairy cell leukaemia","Myelofibrosis","A big spleen would argue against it."],
["A man of 30 with severe aplastic anaemia has a matched sister. Best treatment is","Stem cell transplant","Steroid","ATG with ciclosporin","Androgen","ATG with ciclosporin and eltrombopag is for those with no donor or older age."],
["In the first days of B12 treatment watch","Potassium","Calcium","Sodium","Magnesium only","New cells take up potassium."],
["Low reticulocytes and giant proerythroblasts in a child with spherocytosis are due to","Parvovirus B19","EBV","CMV","Hepatitis B","It enters by the P antigen of red cell precursors."],
["Big round red cells without hypersegmented neutrophils in a drinker mean","Alcohol effect","Folate lack for certain","Pernicious anaemia","Aplastic anaemia","MCV falls after 2 to 4 months without alcohol."]
]};
FULL["haemolytic"]={n:[
["Is it haemolysis?",[
{t:[["Test","Haemolysis"],[["Reticulocytes","Up (over 2%)"],["LDH","Up"],["Unconjugated bilirubin","Up"],["Haptoglobin","LOW: most sensitive"],["Urine urobilinogen","Up"]]]},
{t:[["Feature","In the vessels","Outside (spleen, liver)"],[["Haptoglobin","Very low","Low or normal"],["Free Hb in plasma and urine","Yes","No"],["Haemosiderin in urine","Yes, after days","No"],["Spleen","Normal","Big"],["Smear","Schistocytes","Spherocytes"],["Examples","PNH, TTP, valve, ABO mismatch, G6PD crisis","Spherocytosis, warm antibody, sickle, thalassaemia"]]]},
"Corrected reticulocyte count = count x (haematocrit / 45). Then divide by the maturation factor (index over {2 to 3}: marrow responds)."]],
["Hereditary spherocytosis",[
"Vertical links lost: {ankyrin} (commonest), band 3, spectrin, protein 4.2. {Dominant} in 75%.",
"Anaemia, jaundice, {big spleen}, pigment gallstones. MCHC {over 36}. Crises: aplastic (parvovirus), haemolytic (infection).",
"Test: {eosin-5-maleimide (EMA) flow}, cryohaemolysis; osmotic fragility is older. Coombs {negative}.",
"Treat: folic acid; {spleen removal} after age 6 if severe; spherocytes stay but live longer; Howell-Jolly bodies appear.",
"Elliptocytosis: horizontal links (spectrin); mostly mild. South-East Asian ovalocytosis protects from malaria."]],
["G6PD lack",[
"See the glycolysis notes for triggers. {Heinz bodies, bite cells}. Attack starts 2 to 3 days after the drug. Enzyme level may be normal {during} the attack."]],
["Paroxysmal nocturnal haemoglobinuria",[
"{Acquired} PIGA mutation in a stem cell: no GPI anchor, so CD55 and {CD59} are missing: complement breaks red cells.",
"Triad: haemolysis, pancytopenia, {clots in odd places} (liver vein: Budd-Chiari; main cause of death).",
"Test: {flow cytometry} for CD59, CD55, FLAER. Old: Ham, sucrose lysis. Low LAP. Iron lack from urine loss.",
"Treat: {eculizumab, ravulizumab} (C5); iptacopan (factor B), pegcetacoplan (C3). Vaccinate against meningococcus. Transplant cures. Change to aplastic anaemia or AML can occur."]],
["Immune haemolysis",[
{t:[["Feature","Warm","Cold agglutinin","Paroxysmal cold"],[["Antibody","IgG, 37 °C","IgM, 4 °C","IgG, Donath-Landsteiner"],["Target","Rh","I (Mycoplasma), i (EBV)","P"],["Direct Coombs","IgG with or without C3","C3 only","C3"],["Smear","Spherocytes","Clumps; MCV falsely high","Red cells eaten by neutrophils"],["Linked with","Lupus, CLL, methyldopa","Lymphoma","Virus in a child, syphilis"],["Treat","Steroid, rituximab, spleen removal","Keep warm, rituximab, sutimlimab; NOT steroid","Keep warm, wait"]]]},
{t:[["Drug","How"],[["Methyldopa","True autoantibody"],["Penicillin, high dose","Hapten on the cell"],["Ceftriaxone, quinine","Complex: sudden, severe, inside vessels"]]]},
"{Direct} Coombs: antibody on the patient's cells. {Indirect}: antibody in serum (cross-match, Rh mothers)."]],
["Torn red cells",[
{t:[["Feature","TTP","HUS, typical","DIC"],[["Cause","ADAMTS13 under 10%, antibody","Shiga toxin (O157:H7; Shigella in India)","Many"],["Who","Adult woman","Child after bloody diarrhoea","Ill patient"],["Leads","Brain","KIDNEY","Bleeding"],["PT, aPTT","Normal","Normal","LONG"],["Treat","PLASMA EXCHANGE, steroid, caplacizumab, rituximab","Fluids, dialysis; no antibiotic or anti-motility drug","The cause"]]]},
"Atypical HUS: complement (factor H); {eculizumab}.",
{x:"In TTP do not give platelets unless there is life-threatening bleeding. PLASMIC score helps to start plasma exchange before ADAMTS13 is back."},
"Others: metal heart valve, HELLP, malignant hypertension, march haemoglobinuria, cancer.",
{t:[["Cell on smear","Think of"],[["Spherocyte","Spherocytosis, warm antibody, burns"],["Schistocyte","TTP, HUS, DIC, valve"],["Bite, blister","G6PD"],["Target","Thalassaemia, HbC, liver, no spleen"],["Tear drop","Myelofibrosis"],["Burr","Kidney failure, pyruvate kinase"],["Spur (acanthocyte)","Liver failure, abetalipoproteinaemia"],["Stomatocyte","Alcohol"],["Rouleaux","Myeloma"]]]}]]],
q:[
["Most sensitive single blood test for haemolysis is a low","Haptoglobin","LDH","Haemoglobin","Ferritin","It binds free haemoglobin and is cleared."],
["Spherocytes with a negative Coombs test and family history. Best test now is","EMA binding by flow cytometry","Haemoglobin electrophoresis at two pH levels","Hb electrophoresis","G6PD level","It shows loss of band 3 complex."],
["Dark morning urine, low counts and a clot in the liver veins. The mutated gene is","PIGA","JAK2","ANK1","ADAMTS13","PNH; flow cytometry shows loss of CD59."],
["Coombs positive for C3 only, blood clumps in the cold, recent Mycoplasma pneumonia. Antibody is","IgM anti-I","IgG anti-Rh","IgG anti-P","IgM anti-A","Cold agglutinin disease."],
["Woman of 35: fever, confusion, platelets 12,000, schistocytes, normal PT. Do first","Plasma exchange","Platelet transfusion","Heparin","Antibiotics only","TTP kills in 90% without it."],
["A child with bloody diarrhoea has low urine, anaemia, and low platelets. Avoid","Antibiotics and loperamide","Fluids","Fluids and careful transfusion","Transfusion","They may raise toxin release."],
["MCHC of 37.5 g/dL is typical of","Hereditary spherocytosis","Iron deficiency","Thalassaemia","Megaloblastic anaemia","Cells have lost membrane and are packed. Cold agglutinins raise it falsely."],
["Warm antibody haemolysis is first treated with","Prednisolone","Rituximab first always","Splenectomy","Plasma exchange","About 80% respond."],
["Before eculizumab the patient needs a vaccine against","Meningococcus","Hepatitis B","Zoster","Influenza only","Blocking C5 removes the defence against Neisseria."]
]};
FULL["thal-sickle"]={n:[
["Genes",[
"Alpha genes: {four}, chromosome 16. Beta: two, chromosome 11. Alpha thalassaemia is mostly {deletion}; beta mostly {point mutation}.",
{t:[["Alpha genes lost","Name","Picture"],[["1","Silent","Normal"],["2","Trait","Small cells, normal HbA2; cis in Asia, trans in Africa"],["3","HbH disease (beta 4)","Anaemia, big spleen, golf ball cells; Hb H is fast on the gel"],["4","Hb Bart (gamma 4)","HYDROPS; dies before or at birth; mother pre-eclampsia"]]]},
"In India: about 3 to 4% carry beta thalassaemia; higher in {Sindhi, Punjabi, Gujarati, Bengali}, some tribal groups. Commonest mutation {IVS 1-5 (G to C)}, then 619 bp deletion, codon 41/42, codon 8/9, IVS 1-1."]],
["Beta thalassaemia",[
{t:[["Feature","Minor","Intermedia","Major (Cooley)"],[["Hb","10 to 12","7 to 10","Under 7"],["Starts","Never ill","2 to 6 years","6 to 12 months"],["Transfusion","No","Sometimes","For life"],["HbA2","3.5 to 7%","Varies","Varies"],["HbF","Normal or slight","10 to 50%","Up to 98%"]]]},
{r:[["Few beta chains","Extra ALPHA chains clump"],["Precursors die in the marrow","INEFFECTIVE erythropoiesis"],["Erythropoietin very high","Marrow spreads: chipmunk face, hair on end skull, Erlenmeyer flask bones"],["Spleen and liver grow","Blood made outside the marrow"],["Hepcidin low + transfusion","Iron overload: HEART (main cause of death), glands, liver"]]},
"Smear: target cells, basophilic stippling, nucleated red cells. {NESTROFT} is the cheap screen; {HPLC} confirms (HbA2 over 3.5%)."]],
["Care of thalassaemia major",[
{t:[["Part","Aim"],[["Transfusion","Pre-transfusion Hb 9.5 to 10.5, every 2 to 5 weeks; leucocyte-reduced"],["Chelation","Start after 10 to 20 units or ferritin over 1000"],["Deferasirox","Oral once a day; kidney, liver, gut"],["Deferiprone","Oral, best for HEART; watch agranulocytosis"],["Desferrioxamine","Under the skin 8 to 12 h; hearing, eyes; Yersinia"],["Spleen removal","If need is over 200 to 220 mL/kg a year; after 5 years"],["Luspatercept","Fewer transfusions"],["Transplant","Cure; best in the young (Lucarelli class I)"],["Gene therapy","Betibeglogene, exagamglogene"]]]},
"MRI {T2*} under 20 ms means iron in the heart; under 10 is severe.",
"Prevention: screen in early pregnancy, test the partner, then {chorionic villus} DNA test at 10 to 12 weeks."]],
["Sickle cell disease",[
"Beta 6 {glutamate to valine}. Sticky when oxygen is low, acid, dry, cold; HbF and alpha thalassaemia protect.",
"In India: tribal belts of central, western and southern India, often with the {Arab-Indian} haplotype and high HbF, so usually milder. The National Sickle Cell Anaemia Elimination Mission aims for 2047.",
{t:[["Crisis","Clue"],[["Painful (vaso-occlusive)","Commonest; hand-foot swelling (dactylitis) is the first sign in infancy"],["Aplastic","Parvovirus; RETICULOCYTES LOW"],["Sequestration","Child; sudden big spleen, shock; reticulocytes high"],["Haemolytic","With G6PD lack"],["Acute chest syndrome","New shadow, fever; main cause of death in adults"]]]},
"Others: stroke (2 to 9 years; yearly {transcranial Doppler}), spleen lost by 5 years, {Salmonella} osteomyelitis (Staph also), avascular hip, priapism, leg ulcer, papillary necrosis, retinopathy (more in HbSC).",
{t:[["Electrophoresis","A","S","F","A2"],[["Normal","97","0","1","2.5"],["Trait","55 to 60","35 to 40","1","2 to 3.5"],["Disease","0","80 to 95","5 to 20","2 to 3.5"],["S beta plus","10 to 30","60 to 80","5","Over 3.5"]]]},
"Solubility test cannot tell trait from disease.",
"Trait: no anaemia; blood in urine, cannot concentrate, renal {medullary carcinoma}, collapse in hard exercise at altitude. Protects from falciparum."]],
["Care of sickle cell",[
"{Penicillin} from 2 months to 5 years, vaccines, folic acid. {Hydroxyurea} from 9 months: raises HbF; fewer crises, less chest syndrome, longer life.",
"Crisis: fluids, warmth, {opioid within 30 to 60 minutes}, oxygen if under 95%, look for infection.",
"Exchange transfusion: stroke, severe chest syndrome. Aim HbS under {30%}.",
"Others: L-glutamine, crizanlizumab (withdrawn in Europe), {transplant}, gene editing. Voxelotor was withdrawn worldwide in 2024.",
"{HbE}: north-east India. HbE/beta thalassaemia may behave like major."]]],
q:[
["In beta thalassaemia red cell precursors die because of","Extra alpha chains","Extra beta chains","Lack of iron","Sickling","They clump and damage the membrane."],
["Main cause of death in transfused thalassaemia major is","Heart failure from iron","Cancer of the liver","Infection only","Stroke","Deferiprone is best at clearing heart iron."],
["Both parents have small red cells and HbA2 of 5%. The risk of a child with thalassaemia major is","25%","50%","100%","12.5%","Both are carriers of a recessive disease. Offer chorionic villus sampling."],
["A child with sickle cell disease is pale with Hb 3.5 and reticulocytes 0.2%. This is","Aplastic crisis","Sequestration crisis","Haemolytic crisis","Painful crisis","Parvovirus B19. In sequestration the reticulocytes are high and the spleen is large."],
["Hydroxyurea helps sickle cell disease mainly by","Raising HbF","Chelating iron","Raising HbA2","Killing parvovirus","HbF does not enter the sickle fibre."],
["Hb Bart consists of","Four gamma chains","Four beta chains","Two alpha and two gamma","Four alpha chains","All four alpha genes are lost. HbH has four beta chains."],
["Typical germ of osteomyelitis linked with sickle cell disease is","Salmonella","Pseudomonas","Klebsiella","Brucella","Damaged gut and no spleen let it in."],
["Hair on end skull X-ray is due to","Marrow expansion","Metastasis","Rickets","Lead","Seen in thalassaemia major and other severe haemolysis."]
]};
FULL["acute-leuk"]={n:[
["Basics",[
"{20% or more} blasts in marrow or blood; or any number with certain genes (t(8;21), inv(16), PML-RARA, NPM1 and others in the 2022 schemes).",
{t:[["Feature","ALL","AML"],[["Age","2 to 5 years; and old age","Adults, median 65 to 68"],["Blast","Small, little cytoplasm, no granules","Large, granules, nucleoli"],["AUER ROD","No","YES (M3: faggots)"],["MPO, Sudan black","Negative","Positive"],["PAS","Block positive","Negative (M6 positive)"],["TdT","Positive","Negative"],["Organs","Nodes, liver, spleen, brain, testis, thymus (T)","Gums, skin (M4, M5); chloroma"]]]},
"Presents with marrow failure: pallor, infection, bleeding, {bone pain}."]],
["ALL",[
{t:[["Type","Markers"],[["B (85%)","CD19, CD22, CD79a, CD10 (CALLA), TdT"],["T","CD3 (cytoplasm), CD7, CD2, CD5, TdT; boy, chest mass, high count"]]]},
{t:[["Good","Bad"],[["Age 1 to 9","Under 1 or over 10"],["Count under 50,000","Over 50,000"],["Hyperdiploid (over 50)","Hypodiploid (under 44)"],["t(12;21) ETV6-RUNX1","t(9;22), t(4;11) KMT2A (infant), Ph-like"],["Girl","Boy"],["No brain disease","Brain or testis"],["MRD negative after induction","MRD positive: the STRONGEST factor"]]]},
{r:[["Induction, 4 weeks","Vincristine, steroid, asparaginase, with or without anthracycline"],["Brain","Intrathecal methotrexate"],["Consolidation","High-dose methotrexate, cytarabine"],["Maintenance, 2 to 3 years","6-MP daily, methotrexate weekly"]]},
"Cure in children is about {90%} in rich countries. Add imatinib or dasatinib for BCR-ABL. {Blinatumomab} (CD19 to CD3), inotuzumab (CD22), CAR-T.",
"Drug harm: vincristine nerve damage (deadly if given {intrathecally}); asparaginase clots, pancreatitis; steroid hip damage."]],
["AML by FAB",[
{t:[["FAB","Name","Key"],[["M0","Undifferentiated","MPO negative by stain"],["M2","With maturation","t(8;21); Auer rods; good"],["M3","Promyelocytic","t(15;17); DIC; ATRA"],["M4","Myelomonocytic","inv(16), eosinophils; good"],["M5","Monocytic","Gums; NSE positive; lysozyme"],["M6","Erythroid",""],["M7","Megakaryocytic","CD41, 61; dry tap; Down syndrome under 5"]]]},
"Markers: CD13, CD33, CD117, MPO.",
{t:[["Outlook","Genes (ELN 2022)"],[["Good","t(8;21), inv(16), NPM1 without FLT3-ITD, bZIP CEBPA"],["Middle","FLT3-ITD, t(9;11)"],["Bad","Complex, monosomal, -5, -7, TP53, ASXL1 and other MDS genes"]]]}]],
["Promyelocytic: an emergency",[
{r:[["PML-RARA","Blocks maturing"],["Granules and tissue factor","DIC, brain bleed: early death"],["Suspect on smear","Start ATRA AT ONCE, before the gene test"],["Add ARSENIC trioxide","Low risk (count 10,000 or less): no chemotherapy needed"],["Support","Platelets over 30 to 50,000, fibrinogen over 150 mg/dL"]]},
"{Differentiation syndrome}: fever, lung shadows, weight gain, low pressure. {Dexamethasone 10 mg twice a day}.",
"Cure over {90%}. Arsenic lengthens QT."]],
["Treating AML",[
"{7 + 3}: cytarabine 7 days, daunorubicin 3 days. Midostaurin or quizartinib for FLT3; gemtuzumab for good risk (CD33). Then high-dose cytarabine or transplant.",
"Older or unfit: {azacitidine + venetoclax}.",
"Emergencies: neutropenic fever (antibiotic within {1 hour}: piperacillin-tazobactam, cefepime or meropenem), tumour lysis, leucostasis (blasts over 100,000: hydroxyurea, leukapheresis; {avoid red cells}).",
"Before AML: {myelodysplasia}: low counts, full marrow, ring sideroblasts, Pelger-Huet neutrophils, 5q- (woman, high platelets: lenalidomide).",
"Causes: benzene, radiation, alkylating drug (5 to 10 years, -5, -7), topoisomerase II drug (1 to 3 years, KMT2A), Down, Fanconi.",
{x:"Down syndrome: transient abnormal myelopoiesis in newborn (GATA1) goes by itself; 20 to 30% later get M7. M7 in Down does well."}]]],
q:[
["Auer rods are found in","AML","ALL","CLL","Lymphoma","They are fused granules with myeloperoxidase."],
["A woman of 28 has gum bleeding, low fibrinogen, and blasts with many Auer rods. Start at once","All-trans retinoic acid","Cytarabine alone","Heparin","Imatinib","Waiting for the PML-RARA result risks a fatal brain bleed."],
["Strongest predictor of outcome in childhood ALL is","Minimal residual disease after induction","Sex","Haemoglobin level at diagnosis","LDH","It measures how the leukaemia responds."],
["Boy of 12 with a chest mass, count 180,000, TdT and CD7 positive blasts. It is","T-ALL","B-ALL","AML M5","Hodgkin lymphoma","The thymus is the source."],
["Good outlook in childhood ALL goes with","t(12;21)","t(9;22)","t(4;11)","Hypodiploidy","ETV6-RUNX1; cure over 90%."],
["Gum swelling is most typical of AML","M4 and M5","M2","M3","M7","Monocytes move into tissue."],
["On ATRA a patient gets fever, breathlessness and lung shadows. Give","Dexamethasone","Diuretic only","Antifungal","More ATRA","Differentiation syndrome."],
["AML in Down syndrome under 5 years is usually","M7","M3","M5","M1","Megakaryoblastic, with GATA1 mutation; it responds well."],
["Monosomy 7 five years after cyclophosphamide suggests","Therapy-related myeloid neoplasm","Relapse of the old cancer","CML","Aplastic anaemia","Outlook is poor; consider transplant."]
]};
FULL["chronic-leuk"]={n:[
["Chronic myeloid leukaemia",[
"{t(9;22), BCR-ABL1}, p210: a tyrosine kinase that never stops. Age 40 to 60 (younger in India: 35 to 45).",
"Tired, {huge spleen}, count often over 100,000 with the {whole range} of myeloid cells (peaks at myelocyte and neutrophil), {basophils} up, platelets up. LAP score {low}.",
{t:[["Feature","CML","Leukaemoid reaction"],[["LAP","Low","High"],["Basophils","Up","Normal"],["BCR-ABL","Yes","No"],["Toxic granules","No","Yes"],["Spleen","Big","Normal"]]]},
{t:[["Phase","Blasts"],[["Chronic","Under 10%"],["Accelerated","10 to 19%, basophils 20% or more, new clones"],["Blast crisis","20% or more: two thirds AML, one third ALL"]]]},
"WHO 2022 dropped the accelerated phase in favour of high-risk features; the ICC keeps it."]],
["Treating CML",[
{t:[["Drug","Watch for"],[["Imatinib 400 mg","Oedema, cramps"],["Dasatinib","PLEURAL EFFUSION, pulmonary hypertension"],["Nilotinib","QT, sugar, arteries; empty stomach"],["Bosutinib","Diarrhoea"],["Ponatinib","T315I; artery clots"],["Asciminib","Myristoyl pocket; T315I at higher dose"]]]},
{t:[["Time","Aim (BCR-ABL, international scale)"],[["3 months","10% or less"],["6 months","1% or less"],["12 months","0.1% or less (MAJOR molecular response)"]]]},
"Failure: check tablets, then the {kinase mutation}. Deep response for 2 or more years after 3 or more years of drug: try stopping. Pregnancy: stop tyrosine kinase drug; interferon."]],
["Chronic lymphocytic leukaemia",[
"Commonest leukaemia of the West, less in India. Age about 70. Often found by chance.",
"{5000 or more clonal B cells/µL for 3 months}. {Smudge cells}. {CD5+, CD19+, CD23+, CD20 dim, CD200+}; weak surface Ig. Node form: SLL, proliferation centres.",
{t:[["CD5+ B cells","CD23","Cyclin D1"],[["CLL","Positive","Negative"],["Mantle cell","Negative","Positive"]]]},
{t:[["Rai","Finding"],[["0","Lymphocytes only"],["I","Nodes"],["II","Spleen or liver"],["III","Hb under 11"],["IV","Platelets under 100,000"]]]},
"Good: {13q-}, mutated IGHV. Bad: {17p-, TP53}, 11q-, unmutated IGHV, CD38, ZAP-70.",
"Problems: infection (low Ig), warm haemolytic anaemia, ITP, {Richter change} to large cell lymphoma (fast node, high LDH).",
"{Watch} if early with no symptoms. Treat: low counts, big nodes, symptoms, doubling under 6 months. {BTK inhibitor} (acalabrutinib, zanubrutinib) or venetoclax + obinutuzumab. Ibrutinib: atrial fibrillation, bleeding."]],
["Hairy cell and others",[
"{Hairy cell}: middle-aged man, big spleen, low counts, low {monocytes}, dry tap, fried egg marrow. TRAP, {CD103, CD25, CD11c, annexin A1; BRAF V600E}. {Cladribine}: over 90% long remission.",
{t:[["Other","Clue"],[["Large granular lymphocyte","Rheumatoid, low neutrophils"],["Adult T cell (HTLV-1)","Flower cells, high calcium, skin"],["Prolymphocytic","Very high count, huge spleen"],["CMML","Monocytes 500 or more/µL for long; overlap with MDS"],["Juvenile MML","Child, HbF high, NF1, RAS"]]]}]],
["Myeloproliferative diseases",[
{t:[["Disease","Gene","Key","Treat"],[["Polycythaemia vera","JAK2 V617F (95% or more)","Hb over 16.5 men, 16 women; LOW erythropoietin; itch after bath; red painful hands","Bleed to haematocrit UNDER 45%, aspirin; hydroxyurea if over 60 or clot; ruxolitinib; ropeginterferon"],["Essential thrombocythaemia","JAK2 55%, CALR 25%, MPL 3%","Platelets 450,000 or more; clots or bleeding (acquired von Willebrand if over 1 million)","Aspirin; hydroxyurea if high risk; anagrelide"],["Myelofibrosis","JAK2, CALR, MPL","TEAR DROPS, dry tap, huge spleen, nucleated red cells","Ruxolitinib; transplant cures"]]]},
"Clot in the liver or gut veins in the young: test {JAK2} even with a normal count.",
{t:[["High haemoglobin","Red cell mass","Erythropoietin"],[["Dehydration (Gaisbock)","Normal","Normal"],["Polycythaemia vera","High","LOW"],["Lung disease, altitude, apnoea","High","High"],["Kidney or liver tumour","High","High, oxygen normal"]]]},
"{Mastocytosis}: KIT D816V, tryptase over 20, Darier sign. {Eosinophilia with FIP1L1-PDGFRA}: tiny dose of imatinib works; give steroid cover for the heart.",
{x:"Pseudohyperkalaemia: platelets or white cells break in the tube. Test plasma potassium before treating."}]]],
q:[
["Count 160,000 with all stages of myeloid cells, basophils 6%, low LAP. Confirm with","BCR-ABL test","Lymph node biopsy","Blood culture","JAK2 only","t(9;22) defines CML."],
["CML that fails imatinib with T315I mutation responds to","Ponatinib","Dasatinib","Nilotinib","Higher dose imatinib","Asciminib is another choice."],
["Smudge cells and CD5+, CD23+ B cells mean","Chronic lymphocytic leukaemia","Mantle cell lymphoma","Hairy cell leukaemia","ALL","Mantle cell is CD23 negative and cyclin D1 positive."],
["A man of 72 has lymphocytes 24,000 found at a check-up; no nodes, normal Hb and platelets. Best plan is","Observe","Chlorambucil","Transplant","Ibrutinib now","Early treatment does not lengthen life."],
["Itching after a hot bath, Hb 19, low erythropoietin. The target of bleeding is haematocrit below","45%","50%","40%","55%","CYTO-PV trial: fewer clots."],
["Big spleen, low counts, dry tap, CD103 positive cells. Treat with","Cladribine","Imatinib","Rituximab alone","Steroid","Hairy cell leukaemia, BRAF V600E."],
["Tear drop cells with a dry tap suggest","Primary myelofibrosis","Polycythaemia vera","CLL","Aplastic anaemia","Leucoerythroblastic picture."],
["A patient on dasatinib is breathless with a dull right base. The likely cause is","Pleural effusion from the drug","Heart failure from CML","TB in all cases","Richter change","Stop for a time, drain or steroid, then lower the dose or change."],
["Fast growing neck node, fever and high LDH in long-standing CLL is","Richter transformation","Infection in all cases","Prolymphocytic change","Hodgkin disease only","Biopsy the most PET-active node."]
]};
