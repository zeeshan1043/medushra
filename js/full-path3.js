/* Full notes, Pathology: lymph node, plasma cell, bleeding, heart, vessels, lung, stomach. */
FULL["lymphoma"]={n:[
["Big enlarged node: what next",[
"Hard, rubbery, painless node over {2 cm for more than 4 weeks}: take the {whole node} out. Needle aspiration is not enough.",
{t:[["Node pattern","Cause"],[["Follicles","Bacteria, early HIV, rheumatoid"],["Paracortex","Virus (EBV), phenytoin, vaccine"],["Sinus","Drains a cancer"],["Necrosis without neutrophils","Kikuchi disease: young Asian woman, fever; heals itself"],["Regressed, onion skin","Castleman (HHV-8, IL-6)"]]]}]],
["Hodgkin or not",[
{t:[["Feature","Hodgkin","Non-Hodgkin"],[["Spread","Node to next node","Jumps"],["Outside nodes","Rare","Common"],["Waldeyer ring, mesentery","Rare","Common"],["Age","Two peaks: 15 to 35, over 55","Rises with age"],["Tumour cell","Under 5% of the mass","Most of it"],["Pain with alcohol, Pel-Ebstein fever","Rare but typical","No"]]]}]],
["Hodgkin lymphoma",[
"{Reed-Sternberg cell}: two mirror nuclei, owl eyes. From a crippled germinal centre {B cell}. Classic: {CD15+, CD30+}, PAX5 weak, CD20 and CD45 negative.",
{t:[["Type","Share","Clue"],[["Nodular sclerosis","65 to 70% (commonest in West)","Young, chest mass, LACUNAR cell, bands; EBV seldom"],["Mixed cellularity","20 to 25% (common in India)","EBV 70%, eosinophils"],["Lymphocyte rich","5%","Best outlook of the classic types"],["Lymphocyte depleted","under 1%","HIV, old; worst"],["Nodular lymphocyte predominant","5%","POPCORN cell: CD20+, CD45+, CD15-, CD30-"]]]},
{t:[["Ann Arbor / Lugano","Meaning"],[["I","One node region"],["II","Two or more, same side of the diaphragm"],["III","Both sides"],["IV","Organs: marrow, liver, lung"],["B","Fever over 38, drenching sweats, 10% weight loss in 6 months"]]]},
"PET-CT for stage. {ABVD} (doxorubicin, bleomycin, vinblastine, dacarbazine); now also brentuximab or {nivolumab with AVD} for advanced disease. Cure over 80%. Later harm: heart, lung (bleomycin), breast cancer after chest radiation."]],
["B cell lymphomas",[
{t:[["Lymphoma","Gene","Markers","Clue"],[["Diffuse large B (commonest)","BCL6, BCL2, MYC","CD20","Fast mass; R-CHOP or Pola-R-CHP; 60% cured"],["Follicular","t(14;18) BCL2","CD10, BCL6, BCL2+","Older, painless, waxing; not curable; watch if no symptoms"],["Mantle cell","t(11;14) cyclin D1","CD5+, CD23-, SOX11","Bowel polyps, spleen"],["Burkitt","t(8;14), t(2;8), t(8;22) MYC","CD10, Ki-67 near 100%","STARRY SKY; African jaw (EBV), belly; tumour lysis"],["Marginal zone (MALT)","t(11;18)","CD20, CD5-, CD10-","H. pylori: antibiotics cure unless t(11;18)"],["Lymphoplasmacytic","MYD88 L265P","IgM","Waldenstrom: thick blood"],["Primary mediastinal","PD-L1","CD30 weak","Young woman"],["Primary effusion","HHV-8","CD138","HIV"]]]},
"{Reactive} follicle: BCL2 negative, tingible macrophages, mantle clear. Follicular lymphoma: BCL2 positive.",
"IPI: Age over 60, LDH, Stage III or IV, Performance 2 or more, Extranodal over 1."]],
["T cell lymphomas",[
{t:[["Lymphoma","Clue"],[["Mycosis fungoides","Patch, plaque, tumour; Pautrier abscess, cerebriform nucleus, CD4; Sezary: red skin with blood cells"],["Anaplastic large cell","t(2;5) NPM-ALK, HALLMARK cell, CD30; ALK positive does better; breast implant type"],["Adult T cell","HTLV-1, flower cell, high calcium"],["NK/T nasal","EBV, destroys the nose; Asia; asparaginase"],["Enteropathy","Coeliac disease"],["Angioimmunoblastic","Rash, high Ig, CXCL13"],["Lymphoblastic","Boy, chest mass, TdT"]]]}]],
["Histiocytes",[
"{Langerhans cell histiocytosis}: CD1a, S100, CD207 (langerin); {Birbeck} granule (tennis racket); coffee bean nucleus; BRAF V600E. Skull holes, diabetes insipidus, rash like cradle cap.",
"{Rosai-Dorfman}: huge neck nodes, S100+, CD1a-, cells inside cells (emperipolesis). Erdheim-Chester: leg bones.",
{x:"Do not give steroid before biopsy: a lymphoma can melt and hide the diagnosis."}]]],
q:[
["Classic Reed-Sternberg cells are positive for","CD15 and CD30","CD20 and CD45","CD3 and CD4","CD5 and CD23","Popcorn cells have the opposite pattern."],
["The commonest type of non-Hodgkin lymphoma is","Diffuse large B cell","Follicular lymphoma grade 1","Burkitt","Mantle cell","In India it is a third or more of cases."],
["t(14;18) results in excess of","BCL2","MYC","Cyclin D1","ALK","Follicular lymphoma: cells do not die."],
["A child with a jaw mass, starry sky pattern, Ki-67 of 99%. The gene is","MYC","BCL2","ALK","BCL6","Burkitt lymphoma."],
["First treatment of an early gastric MALT lymphoma with H. pylori is","Eradicate H. pylori","Gastrectomy","R-CHOP","Radiotherapy","Most shrink over months. t(11;18) predicts failure."],
["Nodes in neck and groin, with night sweats. Stage of Hodgkin lymphoma is","III B","II B","IV A","II A","Both sides of the diaphragm, with a B symptom."],
["Birbeck granules are seen in","Langerhans cell histiocytosis","Rosai-Dorfman disease","Mastocytosis","Sarcoidosis","CD1a and langerin are positive."],
["CD5+, CD23-, cyclin D1+ cells with many bowel polyps mean","Mantle cell lymphoma","CLL","Follicular lymphoma","MALT lymphoma","Lymphomatous polyposis."],
["For diagnosis of lymphoma the best sample is","Whole node excision","Needle aspiration","Core of the smallest node","Marrow only","Architecture is needed."]
]};
FULL["myeloma"]={n:[
["The spectrum",[
{t:[["Stage","M protein","Marrow plasma cells","Damage"],[["MGUS","Under 3 g/dL","Under 10%","None; 1% a year progress"],["Smouldering","3 or more","10 to 59%","None; 10% a year at first"],["Myeloma","Any","10% or more, or plasmacytoma","CRAB or SLiM"]]]},
"{CRAB}: Calcium over 11, Renal (creatinine over 2), Anaemia (under 10), Bone lesion 5 mm or more.",
"{SLiM}: Sixty % plasma cells, Light chain ratio 100 or more, MRI over 1 focal lesion."]],
["How it hurts",[
{r:[["IL-6","Main growth factor"],["RANKL up, OPG down; DKK1","Osteoclasts dig; osteoblasts sleep: PURE lytic, ALP NORMAL, bone scan negative"],["Light chains","Casts in the kidney; also amyloid, Randall-type deposits"],["Normal Ig falls","Pneumococcus, Gram-negative infection: main cause of death"],["Marrow full","Anaemia with rouleaux, ESR over 100"]]},
"Genes: {t(11;14)} commonest translocation; bad: 17p-, t(4;14), t(14;16), 1q gain.",
"Type: IgG 50 to 55%, IgA 20 to 25%, light chain only 15 to 20%, IgM rare."]],
["Tests",[
{t:[["Test","Shows"],[["Serum electrophoresis, immunofixation","M spike in gamma; type"],["Free light chain ratio","Light chain disease; follow-up"],["Urine","Bence Jones: NOT found by dipstick; clots at 40 to 60 °C, dissolves at 100"],["Marrow","Plasma cells: CD138, CD38, CD56; Russell bodies, Mott cells, flame cells (IgA)"],["Imaging","Whole-body low-dose CT or PET-CT, MRI; skull punched out"],["Beta 2 microglobulin, albumin","Stage"]]]},
{t:[["Stage","ISS"],[["I","Beta 2 M under 3.5 and albumin 3.5 or more"],["II","Between"],["III","Beta 2 M 5.5 or more"]]]},
"Low {anion gap}: the M protein is positively charged. False low sodium and wrong phosphate may occur."]],
["Treatment",[
"Four drugs: {daratumumab + bortezomib + lenalidomide + dexamethasone}, then stem cell transplant with melphalan if fit (often to 70), then lenalidomide.",
{t:[["Drug","Harm"],[["Bortezomib","Neuropathy, zoster (give aciclovir)"],["Lenalidomide, thalidomide","Clots (aspirin or anticoagulant), birth defects"],["Daratumumab","Upsets cross-match (indirect Coombs positive): group first"],["Zoledronic acid","Jaw necrosis, kidney; dental check first"],["CAR-T, teclistamab (BCMA)","Cytokine release, infection"]]]},
"Avoid {NSAID, contrast, dehydration}. Kidney failure: fluids, dexamethasone and bortezomib at once. Back pain with weak legs: MRI, dexamethasone, radiotherapy today."]],
["The relatives",[
{t:[["Disease","Clues"],[["Waldenstrom","IgM, big liver, spleen, nodes; NO bone holes; thick blood: blurred vision, sausage retinal veins, nose bleed; plasma exchange; MYD88; BTK inhibitor"],["Plasmacytoma","One lump: spine or upper airway; radiotherapy; bone type goes to myeloma"],["AL amyloid","Tongue, heart, kidney"],["POEMS","Polyneuropathy, Organ, Endocrine, M protein (lambda), Skin; VEGF; SCLEROTIC bone"],["Plasma cell leukaemia","5% or more in blood; t(11;14); worst"],["Heavy chain (alpha)","Gut of young Mediterranean, malabsorption"],["Cryoglobulin I","Cold fingers; II and III: hepatitis C"]]]}]],
["A case to walk through",[
"Man of 64: back pain for 3 months, tired, creatinine 2.6, Hb 8.4, calcium 12.1, total protein 10.2 with albumin 3.1. Urine dipstick protein trace, 24 hour protein 4 g.",
{r:[["Protein gap","Total minus albumin over 4: ask for electrophoresis"],["Dipstick trace, 24 h protein high","Light chains"],["Next","Marrow, free light chains, whole-body CT"],["Today","Fluids, stop diclofenac, zoledronic acid at a kidney dose or denosumab, dexamethasone"]]},
{p:"Dipsticks react with albumin. Light chains are small and are filtered in grams, yet the strip stays pale. Sulfosalicylic acid or a laboratory protein test picks them up."},
{x:"ALP is normal in myeloma unless a bone has broken. A raised ALP with lytic lesions suggests metastasis."}]]],
q:[
["In myeloma bone lesions alkaline phosphatase is usually","Normal","High","Very high","Zero","Osteoblasts are switched off, so isotope bone scan is also falsely negative."],
["M protein 1.8 g/dL, marrow plasma cells 6%, all else normal. This is","MGUS","Smouldering myeloma","Myeloma","Waldenstrom","Follow at 6 months then yearly."],
["Main growth factor for myeloma cells is","IL-6","IL-2","IL-4","TGF beta","Stromal cells make it."],
["Urine dipstick misses Bence Jones protein since it detects","Albumin","Globulin","Haemoglobin","Light chain only","Use electrophoresis and free light chain assay."],
["Blurred vision, nose bleeds, IgM 6 g/dL and nodes. First treatment","Plasma exchange","Rituximab first","Steroid","Diuretic","Rituximab alone may cause an IgM flare."],
["Before starting daratumumab always do","Extended blood grouping","Bone scan","G6PD","HLA typing of the family","It binds CD38 on red cells and confuses cross-match."],
["Neuropathy, big liver, M protein lambda and a sclerotic bone lesion suggest","POEMS syndrome","Multiple myeloma","Amyloid","Metastasis","VEGF is high."],
["Commonest cause of death in myeloma is","Infection","Kidney failure","Hypercalcaemia","Heart failure","Normal antibodies are low."]
]};
FULL["platelet-dis"]={n:[
["Skin bleed or joint bleed?",[
{t:[["Feature","Platelet or vessel","Clotting factor"],[["Place","Skin, gums, nose, periods","Joint, muscle"],["Petechiae","Yes","No"],["Timing after injury","At once","Delayed"],["Sex","Both","Mostly boys"],["Test","Count, function","PT, aPTT"]]]},
"Surgery is safe over 50,000 (brain, eye over {100,000}). Spontaneous bleeds under {10,000 to 20,000}.",
"First exclude {clumping in EDTA}: look at the smear, repeat in citrate."]],
["Immune thrombocytopenia",[
"IgG to {GpIIb/IIIa} or Ib; eaten in the spleen. Diagnosis by exclusion: count under 100,000, all else normal, big young platelets, {spleen not felt}.",
{t:[["","Child","Adult"],[["Start","1 to 3 weeks after a virus","Slow; woman 20 to 40"],["Course","80% gone in 6 months","Often chronic (over 12 months)"],["Treat","WATCH if only skin bleeding","Under 30,000 or bleeding: treat"]]]},
{r:[["First","Prednisolone 1 mg/kg (short) or dexamethasone 40 mg x 4 days"],["Fast rise","IVIG 1 g/kg; anti-D if Rh positive with a spleen"],["Second","Romiplostim, eltrombopag (thrombopoietin receptor); rituximab; fostamatinib"],["Later","Spleen removal, after 12 months"],["Life-threatening bleed","IVIG + steroid + platelets"]]},
"Test all adults for {HIV and hepatitis C}; H. pylori where common. Marrow not routine."]],
["Low platelets: the wider list",[
{t:[["Setting","Think of"],[["Fever, monsoon, India","DENGUE, malaria, leptospirosis, scrub typhus"],["Day 5 to 10 of heparin","HIT"],["Schistocytes","TTP, HUS, DIC"],["Pregnancy, late, over 70,000","Gestational: harmless"],["Pregnancy, high pressure","HELLP"],["Newborn, well","Alloimmune (HPA-1a): brain bleed risk"],["Big spleen","Cirrhosis"],["Drug","Quinine, linezolid, co-trimoxazole, valproate"]]]},
"Dengue: platelets are given for bleeding, or usually only under {10,000}. The danger is plasma leak: watch the haematocrit."]],
["Platelets that do not work",[
{t:[["Disease","Missing","Smear","Aggregation"],[["Bernard-Soulier","Gp Ib-IX-V","GIANT, low count","No clumping with RISTOCETIN; others normal"],["Glanzmann","GpIIb/IIIa","Normal","ONLY ristocetin works"],["Grey platelet","Alpha granules","Pale",""],["Storage pool, Chediak, Hermansky-Pudlak","Dense granules","","No second wave"],["Aspirin","Thromboxane","","No arachidonic acid response; 7 to 10 days"],["Uraemia","","","Dialysis, desmopressin"]]]}]],
["Von Willebrand disease",[
"Commonest inherited bleeding tendency (up to 1%). vWF holds platelets to collagen and protects {factor VIII}. Group O has 25 to 30% less.",
{t:[["Type","Fault","Note"],[["1 (70 to 75%)","Less","Dominant, mild; DESMOPRESSIN works"],["2A","No large multimers","Commonest of type 2"],["2B","Sticks too well","Low platelets; NO desmopressin"],["2M","Binds platelets poorly",""],["2N","Does not bind VIII","Looks like haemophilia A, in girls too"],["3","None","Severe, recessive"]]]},
"Tests: vWF antigen, activity (ristocetin cofactor or GPIbM), factor VIII. {aPTT may be normal}. Repeat: stress, pregnancy and oestrogen raise it.",
"Treat: desmopressin 0.3 µg/kg, vWF concentrate, {tranexamic acid} for mouth and periods.",
"{Heyde}: aortic stenosis breaks the multimers; bowel bleeding stops after valve replacement."]],
["Vessel causes",[
{t:[["Disease","Clue"],[["Henoch-Schonlein (IgA vasculitis)","Raised purpura on buttocks, normal platelets"],["Osler-Weber-Rendu","Nose bleeds, lip telangiectasia, lung shunts, brain abscess; ENG, ACVRL1"],["Scurvy","Round hairs"],["Steroid, old age","Forearm"],["Ehlers-Danlos","Loose skin"]]]},
{x:"Isolated long bleeding time with normal count: von Willebrand disease, drug (aspirin), uraemia, Glanzmann."}]]],
q:[
["Platelets clump only with ristocetin. The disease is","Glanzmann thrombasthenia","Bernard-Soulier","Von Willebrand disease","Aspirin effect","GpIIb/IIIa is needed for all other agents."],
["Giant platelets, count 70,000 and no response to ristocetin even with added normal plasma. This is","Bernard-Soulier","Von Willebrand disease","ITP","Grey platelet syndrome","Added plasma corrects von Willebrand disease but not this."],
["A child of 4, well, with petechiae after a cold. Platelets 18,000; no gum or nose bleeding. Best plan","Observe and advise","Platelet transfusion","Splenectomy","Marrow first","Most recover without drugs."],
["Desmopressin must not be used in von Willebrand type","2B","1","2N","2A mild","It brings out a sticky factor and platelets fall."],
["Aortic stenosis with bowel bleeding from angiodysplasia is linked with loss of","Large von Willebrand multimers","Factor VII made in the liver","Fibrinogen","Platelet GpIb","Shear stress uncoils them for ADAMTS13 to cut."],
["The spleen in ITP is typically","Not palpable","Huge","Moderately large","Absent","A palpable spleen suggests another diagnosis."],
["Platelets 45,000 on the machine, but clumps on the smear. Next step","Repeat in a citrate tube","Start steroid the same day","Marrow biopsy","Give platelets","EDTA pseudothrombocytopenia is harmless."],
["A girl has low factor VIII with normal vWF antigen. Think of","Von Willebrand type 2N","Haemophilia B carrier","Type 3","Glanzmann","The factor cannot carry VIII."]
]};
FULL["transfusion"]={n:[
["Groups",[
"See the blood notes in Physiology for ABO and Rh basics.",
{t:[["System","Antibody","Matters because"],[["ABO","IgM, natural","Fatal mismatch"],["Rh (D, C, c, E, e)","IgG","Newborn disease"],["Kell","IgG","Second to D; stops red cell making in the fetus"],["Duffy","IgG","Null cells resist Plasmodium vivax"],["Kidd","IgG","DELAYED reaction"],["Lewis","IgM","Harmless; not made by red cells"],["P","","Parvovirus receptor"],["I, i","IgM cold","Mycoplasma, EBV"]]]},
"Cross-match: donor cells with patient serum (major). {Type and screen} looks for unexpected antibody."]],
["Components",[
{t:[["Component","Store","Shelf life","Use","One unit does"],[["Red cells","2 to 6 °C","35 days (CPDA-1), 42 (SAGM)","Hb under 7; under 8 with heart disease or surgery","Hb +1 g/dL"],["Platelets","20 to 24 °C, shaking","5 days","Under 10,000; under 50,000 with bleeding or surgery","One random unit +5,000 to 10,000; apheresis +30,000 to 60,000"],["Fresh frozen plasma","-18 or below","1 year","Many factors low with bleeding, TTP","10 to 15 mL/kg; all factors"],["Cryoprecipitate","-18 or below","1 year","Fibrinogen under 150 to 200 mg/dL","VIII, FIBRINOGEN, XIII, vWF, fibronectin"]]]},
"Stored red cells: potassium {up}, 2,3-BPG {down}, pH down, ATP down.",
"Start within 30 minutes of leaving the fridge; finish in {4 hours}. Only {0.9% saline} in the same line.",
"Platelets have the highest risk of {bacterial} growth, as they are kept warm."]],
["Special products",[
{t:[["Change","Why","For whom"],[["Leucocyte-reduced","Less fever, HLA antibody, CMV","Repeated transfusion"],["Irradiated","Stops GRAFT VERSUS HOST disease","SCID, transplant, Hodgkin, fludarabine, blood from relatives, fetus"],["Washed","Removes plasma","IgA lack, severe allergy"],["CMV negative","","Fetus, premature baby"]]]}]],
["Reactions",[
{t:[["Reaction","When","Clue","Act"],[["Fever without haemolysis (commonest)","1 to 6 h","Rise of 1 °C, chills; cytokines","Paracetamol; exclude others"],["Allergic","Any","Itch, hives","Pause, antihistamine; the ONLY one where the same unit may be restarted"],["Anaphylaxis","Minutes","IgA lack","Adrenaline"],["Acute haemolysis","Minutes","Fever, LOIN PAIN, low pressure, red urine; ABO: clerical error","Stop, saline, keep urine over 1 mL/kg/h, recheck group, Coombs"],["Delayed haemolysis","3 to 14 days","Hb falls, jaundice; Kidd","Watch"],["TRALI","Within 6 h","Lung oedema, LOW pressure, normal wedge; donor antibody (HLA, HNA)","Oxygen; NO diuretic"],["TACO","Within 12 h","Lung oedema, HIGH pressure, BNP up","Sit up, diuretic, slow"],["Bacterial","Within 4 h","High fever, shock","Culture bag and patient; antibiotic"],["Graft versus host","4 to 30 days","Rash, diarrhoea, PANCYTOPENIA; 90% die","Prevent"],["Purpura","5 to 10 days","Anti HPA-1a","IVIG"],["Iron","After 10 to 20 units","","Chelate"]]]},
{x:"TRALI and TACO both flood the lung. Blood pressure low and BNP normal: TRALI. High: TACO. Leading causes of transfusion death."}]],
["Massive transfusion",[
"10 units in 24 hours, or 4 in one hour. Give red cells, plasma, platelets {1 : 1 : 1}. {Tranexamic acid 1 g within 3 hours} of injury.",
"Look for: low {calcium} (citrate), high potassium, cold, acid then alkaline blood, dilution of factors.",
"Lethal triad: {cold, acid, no clotting}. ROTEM or TEG guides."]],
["Rh disease of the newborn",[
{r:[["First Rh-positive baby","Mother meets D at birth; makes IgM, then IgG"],["Next baby","IgG crosses; red cells break in the spleen"],["Result","Anaemia, HYDROPS, kernicterus after birth"],["Mother's indirect Coombs","Titre 1:16 to 1:32 is critical"],["Follow","Middle cerebral artery peak flow over 1.5 MoM: anaemia; give blood into the cord vein"]]},
"{Anti-D 300 µg} at 28 weeks and within 72 hours of birth; after abortion, bleeding, amniocentesis (50 µg enough before 12 weeks). {Kleihauer-Betke} finds larger bleeds.",
"ABO disease: mother {O}, first baby may be affected, mild, spherocytes, Coombs weak. ABO mismatch protects against Rh disease.",
"Donor in India: 18 to 65 years, 45 kg or more, Hb 12.5 or more, every 90 days (men) or 120 days (women). Tests: {HIV, hepatitis B, C, syphilis, malaria}."]]],
q:[
["Ten minutes into a unit a man has fever, loin pain, and red urine. First step","Stop the transfusion","Give paracetamol","Slow it down","Send a urine test","Then saline by a new line, recheck identity and Coombs. ABO mismatch by clerical error."],
["Two hours after plasma: breathless, low pressure, white lungs, normal BNP. This is","TRALI","TACO","Anaphylaxis","Sepsis","Donor antibodies activate neutrophils in the lung."],
["Cryoprecipitate is chosen to replace","Fibrinogen","Factor IX","Factor VII","Antithrombin","It is rich in fibrinogen, VIII, XIII and vWF. It has no IX."],
["Irradiation of blood prevents","Graft versus host disease","CMV infection","Febrile reaction","Iron overload","Donor lymphocytes can no longer divide."],
["Delayed haemolysis a week after transfusion is classically due to antibody to","Kidd","ABO","Lewis","I","The titre falls below detection and then comes back."],
["During massive transfusion the ECG shows long QT. Give","Calcium","Potassium","Magnesium only","Bicarbonate","Citrate binds calcium."],
["Which stored product carries the highest risk of bacterial infection?","Platelets","Red cells","Fresh frozen plasma","Cryoprecipitate","They are kept at room temperature."],
["An Rh-negative woman with no antibody at 28 weeks should get","Anti-D 300 µg","Nothing until birth","Intrauterine transfusion","Plasma exchange","And again within 72 hours if the baby is Rh positive."],
["One unit of red cells in an adult raises Hb by about","1 g/dL","3 g/dL","0.2 g/dL","2.5 g/dL","Haematocrit rises about 3%."]
]};
FULL["coag"]={n:[
["The tests",[
{t:[["Test","Checks","Long in"],[["PT, INR","VII, X, V, II, I","Warfarin, liver, early vitamin K lack"],["aPTT","XII, XI, IX, VIII, X, V, II, I","Haemophilia, heparin, lupus anticoagulant"],["Thrombin time","Fibrinogen to fibrin","Heparin, low or bad fibrinogen, dabigatran"],["Reptilase time","The same, not touched by heparin","Bad fibrinogen"],["Clot solubility (urea)","XIII","XIII lack"],["D-dimer","Cross-linked fibrin broken","Clot, DIC, old age, pregnancy"],["Anti-Xa","LMWH, rivaroxaban",""]]]}]],
["Pattern table",[
{t:[["Disease","Platelets","Bleeding time","PT","aPTT"],[["Haemophilia A, B","N","N","N","Long"],["Von Willebrand","N","Long","N","N or long"],["ITP","Low","Long","N","N"],["Glanzmann","N","Long","N","N"],["Vitamin K lack, warfarin","N","N","Long","N then long"],["Liver failure","Low","Long","Long","Long"],["DIC","Low","Long","Long","Long"],["Factor VII lack","N","N","Long","N"],["Factor XIII lack","N","N","N","N"],["TTP, HUS","Low","Long","N","N"]]]},
{x:"All tests normal, cord stump bleeds, wounds heal badly, brain bleed: factor XIII lack."}]],
["Mixing study",[
{r:[["aPTT long","Mix patient and normal plasma, 1 to 1"],["Corrects","Factor is MISSING"],["Does not correct","INHIBITOR"],["Corrects at once, long again after 2 h at 37 °C","Factor VIII antibody (time dependent)"],["Not correct at any time, clots in the patient","Lupus anticoagulant: confirm with dRVVT"]]},
"{Factor XII} lack: very long aPTT, no bleeding."]],
["Haemophilia",[
{t:[["","A","B (Christmas)","C"],[["Factor","VIII","IX","XI"],["Passed","X-linked","X-linked","Recessive; Ashkenazi"],["Share","80 to 85%","15 to 20%","Rare"]]]},
"Severe under {1%}, moderate 1 to 5%, mild over 5 to 40%. 30% have no family history. Commonest severe mutation: {intron 22 inversion}.",
"Joint bleed (knee first), psoas bleed (hip flexed), brain bleed is the main cause of death. No IM injection, no aspirin.",
{t:[["Dose","Rule"],[["Factor VIII","Units = weight x rise wanted x 0.5; every 8 to 12 h"],["Factor IX","Units = weight x rise wanted x 1; every 18 to 24 h"],["Joint bleed","Aim 40 to 60%"],["Brain, major surgery","Aim 80 to 100%"]]]},
"{Emicizumab} (joins IXa to X) prevents bleeds in A, also with inhibitors; it makes aPTT falsely normal. Inhibitor: recombinant VIIa or FEIBA; immune tolerance. Mild A: desmopressin. Gene therapy: valoctocogene, etranacogene.",
"Acquired haemophilia: old person or after birth, big bruises, no joint bleeds; mixing fails; steroid + bypass agent."]],
["Drugs and their antidotes",[
{t:[["Drug","Test","Antidote"],[["Heparin","aPTT, anti-Xa","Protamine 1 mg per 100 units"],["LMWH","Anti-Xa","Protamine (partial)"],["Warfarin","INR","Vitamin K, four-factor concentrate (PCC); plasma if none"],["Dabigatran","Thrombin time","IDARUCIZUMAB"],["Rivaroxaban, apixaban","Anti-Xa","Andexanet or PCC"],["Alteplase","Fibrinogen","Tranexamic acid, cryoprecipitate"]]]},
{t:[["INR on warfarin","No bleeding"],[["4.5 to 10","Skip a dose; no routine vitamin K"],["Over 10","Oral vitamin K 2.5 to 5 mg"],["Any with serious bleeding","Vitamin K 5 to 10 mg IV slowly + PCC"]]]}]],
["Liver, vitamin K or DIC?",[
{t:[["","Vitamin K lack","Liver failure","DIC"],[["Factor V","Normal","Low","Low"],["Factor VII","Low","Low","Low"],["Factor VIII","Normal","Normal or HIGH","Low"],["Fibrinogen","Normal","Low late","Low, falling"],["Smear","Normal","Target cells","Schistocytes"]]]},
"Snake bite in India: {20 minute whole blood clotting test} in a clean glass tube. Not clotted: Russell or saw-scaled viper; give antivenom."]]],
q:[
["PT normal, aPTT long, corrects on mixing, boy with a swollen knee. The likely lack is","Factor VIII","Factor VII","Factor XIII","Protein C","Haemophilia A is commonest."],
["All clotting tests are normal in a baby bleeding from the cord at day 10. Check","Factor XIII","Factor XII","Factor VII","Fibrinogen","Clot solubility in urea or a specific assay."],
["Which factor separates liver failure from vitamin K lack?","Factor V","Factor VII","Factor IX","Factor X","It is made in the liver but does not need vitamin K."],
["A 60 kg man with haemophilia A and brain bleed, factor level under 1%. First dose to reach 100% is","3000 units","6000 units","1500 units","600 units","60 x 100 x 0.5."],
["Antidote for dabigatran is","Idarucizumab","Andexanet","Protamine","Vitamin K","An antibody fragment that binds the drug."],
["Very long aPTT found before surgery in a man with no bleeding ever. Mixing corrects. Lack of","Factor XII","Factor VIII","Factor XI","Factor IX","It has no bleeding tendency."],
["Thrombin time is long but reptilase time is normal. The cause is","Heparin","Low fibrinogen","DIC","Bad fibrinogen","Reptilase is not blocked by heparin."],
["A woman of 75 has large bruises, aPTT 80 s not corrected after 2 hours of mixing. Diagnosis","Acquired haemophilia A","Von Willebrand disease","Factor XII lack","Warfarin use","An antibody to factor VIII. Treat bleeding with a bypass agent and give steroid."]
]};
FULL["atheroma"]={n:[
["The artery wall and hardening",[
{t:[["Type","Vessel","Point"],[["Atherosclerosis","Large, medium","Intima; the killer"],["Monckeberg","Medium, muscular","Calcium in the MEDIA; lumen open; pipe-stem on X-ray; harmless mostly"],["Hyaline arteriolosclerosis","Arteriole","Benign hypertension, diabetes; pink glassy wall"],["Hyperplastic","Arteriole","Malignant hypertension; ONION SKIN, fibrinoid necrosis"]]]}]],
["Building a plaque",[
{r:[["Endothelial dysfunction","At branches, where flow is disturbed"],["LDL enters and is oxidised",""],["Monocytes stick (VCAM-1)","Become macrophages: FOAM cells"],["Fatty streak","From childhood; flat"],["Smooth muscle moves in","PDGF; makes collagen"],["Fibrous cap over a fat core","Plaque"]]},
"Order of sites: {abdominal aorta} > coronary > popliteal > internal carotid > circle of Willis.",
{t:[["Can change","Cannot"],[["LDL, pressure, smoking, diabetes, obesity, inactivity","Age, male sex, family"],["Others: Lp(a), CRP, homocysteine, kidney disease, HIV",""]]]}]],
["Stable or about to break",[
{t:[["Feature","Stable","Vulnerable"],[["Cap","Thick","THIN (under 65 µm)"],["Fat core","Small","Large"],["Macrophages","Few","Many; metalloproteinase cuts collagen"],["Smooth muscle","Many","Few"],["Narrowing","Often tight","Often under 50%"]]]},
"So most infarcts come from plaques that did {not} look tight. Statins thicken the cap.",
"After a break: clot, bleeding into the plaque, embolus, aneurysm, calcium.",
"Critical narrowing: {70%} (50% in the left main) gives angina on effort; 90% at rest."]],
["Aneurysms",[
{t:[["Type","Cause","Clue"],[["Abdominal aortic","Atheroma, SMOKING, man over 60","Below the kidney arteries; pulsatile lump; repair at 5.5 cm (men), 5 (women), or growth over 1 cm a year"],["Thoracic","Hypertension, Marfan, bicuspid valve","Repair ascending at 5.5 cm; 5 or less in Marfan"],["Syphilitic","Vasa vasorum narrowed","Ascending; TREE BARK; aortic leak; coronary mouth narrowed"],["Mycotic","Salmonella, Staph, endocarditis","Fever"],["Berry","ADPKD, Ehlers-Danlos, hypertension","Circle of Willis, anterior communicating"],["Charcot-Bouchard","Hypertension","Lenticulostriate: brain bleed"],["Popliteal","Man","Both sides in half; look for an aortic one"]]]},
"Screen once by ultrasound: men 65 to 75 who ever smoked. Rupture: back pain, low pressure, pulsatile mass: straight to theatre or endograft.",
"Rupture risk rises with {diameter} (Laplace)."]],
["Dissection",[
"Blood splits the {media}. Hypertension in 70 to 90%; Marfan, bicuspid valve, pregnancy, cocaine. Slide: {cystic medial degeneration}.",
"Tearing pain to the back, unequal pulses, wide chest X-ray. {CT angiogram}; TOE if unstable.",
{t:[["Stanford","DeBakey","Treat"],[["A: ascending","I, II","SURGERY now; 1 to 2% die each hour"],["B: descending only","III","Drugs; stent if leaking or poor flow"]]]},
"First drug: {IV beta blocker (esmolol, labetalol)}, heart rate under 60, then nitroprusside; systolic 100 to 120. Never a vasodilator alone.",
"Death: tamponade."]],
["Vessel tumours",[
{t:[["Tumour","Clue"],[["Infantile (strawberry) haemangioma","GLUT1; grows then goes; propranolol"],["Cherry haemangioma","Age"],["Pyogenic granuloma","Bleeding red lump; pregnancy gum"],["Glomus tumour","Under the nail; pain with cold"],["Kaposi","HHV-8; HIV; spindle cells, slits"],["Angiosarcoma","Old scalp; liver; arm after breast surgery (Stewart-Treves); CD31, ERG"],["Cavernous lymphangioma","Neck, Turner"],["Bacillary angiomatosis","HIV; Bartonella; antibiotics"]]]},
{p:"The outer third of a thick artery is fed by the vasa vasorum and the inner part by the lumen. A thick plaque starves the media, which weakens and balloons."}]]],
q:[
["Which vessel is affected earliest and most by atheroma?","Abdominal aorta","Coronary artery","Internal carotid","Renal artery","Then coronary, popliteal, carotid."],
["A plaque likely to rupture has","A thin cap with many macrophages","A thick cap","A lot of smooth muscle","Heavy calcium only","Enzymes from macrophages thin the cap."],
["Onion skin arterioles are found in","Malignant hypertension","Diabetes","Benign hypertension","Monckeberg sclerosis","Hyaline change is for benign hypertension and diabetes."],
["Tree bark ascending aorta is caused by","Syphilis","Atheroma","Marfan","Takayasu","Endarteritis of the vasa vasorum."],
["Tearing chest pain, ascending aortic dissection. Definitive care is","Emergency surgery","Beta blocker only","Endograft","Thrombolysis","Stanford A. Beta blocker is given on the way."],
["Man of 68 has a 5.7 cm abdominal aortic aneurysm without symptoms. Advise","Elective repair","Scan in a year","Scan in 6 months","Propranolol","Threshold is 5.5 cm in men."],
["Smooth muscle moves into the intima mainly due to","PDGF","VEGF","IL-2","TNF only","It comes from platelets, macrophages and endothelium."],
["A tender blue spot under a nail that hurts in cold water is a","Glomus tumour","Subungual melanoma","Kaposi sarcoma","Pyogenic granuloma","It comes from modified smooth muscle that controls heat."]
]};
FULL["vasculitis"]={n:[
["Sort by size",[
{t:[["Size","Diseases"],[["Large","Giant cell, Takayasu"],["Medium","Polyarteritis nodosa, Kawasaki"],["Small, ANCA","Granulomatosis with polyangiitis, microscopic, eosinophilic"],["Small, complex","IgA, cryoglobulin, anti-GBM, low complement urticarial"],["Any","Behcet, Cogan"]]]}]],
["Large vessel",[
{t:[["Feature","Giant cell (temporal)","Takayasu"],[["Age","Over 50 (mean 75)","Under 40, woman, Asia, INDIA"],["Vessels","Temporal, ophthalmic, aorta","Aortic arch and branches; in India also ABDOMINAL aorta, renal"],["Clues","New headache, jaw pain on chewing, scalp tender, SUDDEN BLINDNESS; polymyalgia rheumatica","No pulse, arm pain, pressure difference, bruits, hypertension"],["Tests","ESR over 50, CRP; ultrasound halo; biopsy 1 cm or more (skip areas)","MR or CT angiogram"],["Slide","Granuloma at the internal elastic lamina, giant cells","The same; cannot be told apart"],["Treat","PREDNISOLONE 40 to 60 mg AT ONCE (1 g IV if eyes); TOCILIZUMAB","Steroid + methotrexate; anti-TNF; stent when quiet"]]]},
{x:"Do not wait for the biopsy in giant cell arteritis. It stays positive for 1 to 2 weeks or more after steroid."}]],
["Medium vessel",[
{t:[["Feature","Polyarteritis nodosa","Kawasaki"],[["Who","Adult; HEPATITIS B in some","Under 5"],["Vessels","Kidney, gut, nerve, skin, testis; SPARES THE LUNG; no glomerulonephritis","CORONARY aneurysm"],["Clues","Weight loss, foot drop, belly pain, hypertension, livedo","CRASH and burn"],["Test","ANCA negative; angiogram: small aneurysms; old and new lesions together","Clinical; echo; platelets rise in week 2 to 3"],["Treat","Steroid + cyclophosphamide; antiviral for HBV","IVIG 2 g/kg once within 10 DAYS + aspirin"]]]},
"{CRASH and burn}: Conjunctivitis (no pus), Rash, Adenopathy (one neck node), Strawberry tongue, Hands and feet swell then peel; fever 5 days or more. Four of five.",
"Childhood polyarteritis with strokes: think {ADA2 lack}."]],
["ANCA disease",[
{t:[["Feature","Granulomatosis with polyangiitis (Wegener)","Microscopic polyangiitis","Eosinophilic (Churg-Strauss)"],[["ANCA","PR3 (cytoplasmic)","MPO (perinuclear)","MPO in 40%"],["Nose, sinus","Crusts, saddle nose","No","Polyps, allergy"],["Lung","Nodules with cavities, bleeding","Bleeding, fibrosis","ASTHMA, moving shadows"],["Kidney","Crescents, pauci-immune","The same, most often","Less"],["Granuloma","Yes","NO","Yes, eosinophils"],["Others","Relapses","","Nerve, HEART (main cause of death)"]]]},
"Start: steroid (lower dose schedule) + {rituximab} or cyclophosphamide; avacopan (C5a receptor) saves steroid. Keep: rituximab every 6 months or azathioprine. Eosinophilic: mepolizumab. {Co-trimoxazole} against Pneumocystis.",
"Cyclophosphamide: bladder bleeding (mesna), infertility, cancer.",
"MPO ANCA also from drugs: {hydralazine, propylthiouracil}, levamisole in cocaine."]],
["Small vessel, complex",[
{t:[["Disease","Clue"],[["IgA vasculitis (Henoch-Schonlein)","Child 3 to 10 after a cold: purpura on buttocks and legs, joints, belly pain (intussusception, ileo-ileal), kidney; IgA1; platelets NORMAL. Check urine for 6 months. Mostly heals."],["Cryoglobulin","Hepatitis C, purpura, joint pain, low C4, RF positive"],["Leucocytoclastic","7 to 10 days after a drug; one age of lesion; neutrophil dust"],["Buerger","Young male smoker or bidi, tobacco chewer; hand and foot, moving vein clots, CORKSCREW vessels; all layers with vein and nerve; only stopping tobacco helps"],["Behcet","Mouth and genital ulcers, uveitis, pathergy, B51, pulmonary aneurysm"]]]}]],
["Lung and kidney together",[
{t:[["Cause","Fluorescence","Test"],[["Anti-GBM (Goodpasture)","LINEAR IgG","Anti-GBM"],["ANCA","Little (pauci-immune)","ANCA"],["Lupus","Granular, full house","ANA, dsDNA"]]]},
"Treat at once: {pulse methylprednisolone + cyclophosphamide}, with plasma exchange for anti-GBM.",
{p:"Neutrophils primed by infection put PR3 and MPO on their surface. ANCA binds, they burst inside small vessels and dig holes in the wall. No complexes settle, so fluorescence is nearly empty."}]]],
q:[
["A woman of 72 has headache, jaw pain and sudden loss of vision in one eye. First step","High-dose steroid now","Temporal artery biopsy, then steroid","CT brain","Aspirin only","It protects the other eye. Biopsy or ultrasound follows."],
["Polyarteritis nodosa typically spares the","Lung","Kidney","Gut","Nerves","Lung bleeding suggests ANCA disease."],
["Saddle nose, lung cavities, blood in urine, PR3 ANCA. The diagnosis is","Granulomatosis with polyangiitis","Microscopic polyangiitis","Eosinophilic granulomatosis","Goodpasture","Upper airway, lung and kidney."],
["A child has fever for 6 days, red eyes, red tongue, peeling fingers. The drug that prevents aneurysm is","Intravenous immunoglobulin","Prednisolone alone","Penicillin","Colchicine","Give 2 g/kg within 10 days, with aspirin."],
["Young woman with no radial pulse on the left, bruits and hypertension. Likely","Takayasu arteritis","Buerger disease","Coarctation only","Giant cell arteritis","In India the abdominal aorta and renal arteries are often involved."],
["Corkscrew collaterals in a man of 32 who smokes. The one treatment that works is","Stopping all tobacco","Warfarin","Steroid","Bypass always","Thromboangiitis obliterans."],
["Purpura on the buttocks with normal platelets, belly pain, in a boy of 6. What needs follow-up?","Urine and blood pressure","Platelets","Echocardiogram and ECG","ANA","Kidney disease decides the long-term outlook."],
["Late asthma, eosinophils 6000, foot drop and MPO ANCA. Main cause of death is","Heart disease","Kidney failure","Asthma","Brain bleed","Eosinophilic myocarditis."],
["Linear IgG on kidney biopsy with lung bleeding is treated with","Plasma exchange, steroid, cyclophosphamide","Steroid only","Rituximab alone for one year","IVIG","The antibody is removed and its making stopped."]
]};
FULL["mi-path"]={n:[
["Which artery, which wall",[
{t:[["Artery","Share","Wall"],[["Left anterior descending","40 to 50%","Front wall, front two thirds of septum, apex"],["Right coronary","30 to 40%","Inferior wall, back third of septum, right ventricle; AV node"],["Circumflex","15 to 20%","Lateral"]]]},
"Damage starts under the {endocardium} at 20 to 40 minutes and moves out; full thickness by 3 to 6 hours.",
"Subendocardial infarct: low pressure or tight three-vessel disease."]],
["The timeline",[
{t:[["Time","Naked eye","Microscope","Danger"],[["0 to 4 h","Nothing (TTC: pale by 2 to 3 h)","Wavy fibres; EM: swollen mitochondria","ARRHYTHMIA (VF)"],["4 to 12 h","Dark mottling starts","Coagulative necrosis begins, oedema","Arrhythmia"],["12 to 24 h","Dark","Pink cells, contraction bands, first neutrophils","Shock"],["1 to 3 days","Yellow centre","NEUTROPHILS at peak","Early pericarditis"],["3 to 7 days","Soft yellow, red edge","MACROPHAGES","RUPTURE (wall, septum, papillary muscle)"],["7 to 14 days","Red-grey edge","GRANULATION tissue",""],["2 to 8 weeks","Grey-white scar","Collagen","Aneurysm, clot, Dressler"]]]},
"After reperfusion: {contraction band} necrosis, bleeding, and markers peak earlier."]],
["What goes wrong",[
{t:[["Problem","Time","Clue"],[["Ventricular fibrillation","First hours","Main cause of death before hospital"],["Free wall rupture","3 to 7 days","Sudden tamponade, PEA; first infarct, old woman"],["Septal rupture","3 to 7 days","New harsh murmur at the left sternal edge, oxygen step-up in right ventricle"],["Papillary muscle rupture","2 to 7 days","Lung oedema, soft murmur; POSTEROMEDIAL muscle (one artery, inferior infarct)"],["True aneurysm","Weeks","ST stays up; clot, arrhythmia; rarely bursts"],["False aneurysm","Weeks","Held by pericardium; bursts"],["Dressler","2 to 10 weeks","Fever, pericarditis; aspirin, colchicine"]]]},
"Markers: troponin 3 to 4 h, peak 24 h, 7 to 14 days; CK-MB back by 2 to 3 days."]],
["Sudden death",[
{t:[["Age","Commonest causes"],[["Over 35","Coronary disease"],["Under 35","Hypertrophic cardiomyopathy, odd coronary, ARVC, myocarditis, ion channel (long QT, Brugada), commotio cordis"]]]}]],
["Cardiomyopathy",[
{t:[["Feature","Dilated (90%)","Hypertrophic","Restrictive"],[["Genes","TTN; also alcohol, virus, doxorubicin, birth, iron, thiamine","Beta MYOSIN heavy chain, MYBPC3; dominant","Amyloid, sarcoid, iron, endomyocardial fibrosis (Kerala), radiation, Loeffler"],["Heart","Big, floppy, four chambers","Thick septum, banana cavity","Normal size, big atria"],["Slide","Stretched, scar","DISARRAY","Depends on cause"],["Fails to","Pump","Fill; outflow block (SAM)","Fill"],["EF","Low","High or normal","Normal"],["Murmur","Mitral leak","Louder on standing, Valsalva",""],["Treat","ACE or ARNI, beta blocker, MRA, SGLT2; ICD if EF 35% or less","Beta blocker, verapamil; MAVACAMTEN; ICD; septal cut","Cause; careful diuretic"]]]},
"In hypertrophic disease avoid {nitrate, diuretic excess, digoxin}, hard sport.",
"{ARVC}: right ventricle replaced by fat and scar; desmosome genes; epsilon wave; Naxos (woolly hair). {Takotsubo}: stress, woman after menopause, apex balloons, clean coronaries, recovers. Non-compaction: spongy apex.",
"Doxorubicin: risk over {450 to 550 mg/m²}; dexrazoxane protects."]],
["Myocarditis and pericardium",[
{t:[["Cause","Clue"],[["Virus (parvovirus B19, HHV-6, COXSACKIE B)","Lymphocytes; young, after a cold"],["Chagas","South America; megacolon"],["Diphtheria toxin","Heart block"],["Giant cell","Young adult, fast, fatal; steroid, ciclosporin; transplant"],["Checkpoint drug","With myositis"],["Lyme","Heart block"],["mRNA vaccine","Boys 12 to 29, mild, rare"]]]},
"Tumours: {metastasis} commonest (lung, breast, melanoma). Primary: {myxoma} in adults (left atrium, oval fossa; ball valve, emboli, fever; Carney), {rhabdomyoma} in children (tuberous sclerosis; shrinks), papillary fibroelastoma (valve).",
"Pericarditis in India: {TB} is a leading cause of effusion and constriction: 6 months of anti-TB drugs."]]],
q:[
["A man dies 5 days after an infarct with sudden tamponade. The main cell in the infarct is the","Macrophage","Neutrophil","Fibroblast","Lymphocyte","They clear dead muscle; the wall is softest at 3 to 7 days."],
["First light microscope change of infarction is","Wavy fibres","Neutrophils","Granulation tissue","Collagen","Seen within 1 to 4 hours at the edge."],
["Commonest cause of death in the first hour of infarction is","Ventricular fibrillation","Rupture","Cardiogenic shock","Embolism","So early defibrillation saves most lives."],
["New lung oedema with a soft systolic murmur on day 4 of an inferior infarct. Think of","Papillary muscle rupture","Septal rupture","Free wall rupture","Dressler syndrome","The posteromedial muscle has one supply."],
["Hypertrophic cardiomyopathy shows on microscopy","Myocyte disarray","Lymphocytes","Amyloid","Fat in the wall","Genes of the sarcomere."],
["Commonest primary heart tumour in an adult is","Myxoma","Rhabdomyoma","Fibroma","Angiosarcoma","Left atrium; it can mimic mitral stenosis."],
["Heart tumour in a baby with ash leaf spots is a","Rhabdomyoma","Myxoma","Teratoma","Fibroma","Tuberous sclerosis; most shrink."],
["A woman of 65 has chest pain after her husband's funeral; ST up, clean coronaries, ballooned apex. It is","Takotsubo cardiomyopathy","Myocarditis","Prinzmetal angina","Pericarditis","Recovery in weeks is usual."],
["Which drug blocks cardiac myosin in obstructive hypertrophic cardiomyopathy?","Mavacamten","Ivabradine","Digoxin","Ranolazine","Watch the ejection fraction."]
]};
FULL["rhd-ie"]={n:[
["Rheumatic fever",[
"{Group A streptococcus of the throat} (not skin, classically), 2 to 4 weeks later; age 5 to 15. M protein mimics heart: type {II} (and T cells).",
{t:[["Major (JONES)","Detail"],[["Joints","Moving large joint arthritis; melts with aspirin; commonest"],["Carditis (O like a heart)","All layers; mitral then aortic; echo counts (2015)"],["Nodules","Painless, over bone; go with carditis"],["Erythema marginatum","Trunk, not face"],["Sydenham chorea","Late, girls; alone is enough"]]]},
"Minor: fever, joint pain, ESR or CRP, long PR. Need {2 major, or 1 major + 2 minor}, with proof of strep (ASO, anti-DNase B, throat test).",
"2015: in {high-risk} groups (India) one-joint arthritis or many-joint pain counts as major; fever 38 and ESR 30 are enough.",
{x:"Do not count joint pain as minor if arthritis is already the major."}]],
["Under the microscope",[
"{Aschoff body}: fibrinoid centre, T cells, {Anitschkow} (caterpillar) cells, Aschoff giant cells. In the myocardium; only in the acute stage.",
"Warts along the line of closure ({verrucae}). {MacCallum patch} in the left atrium. Bread and butter pericardium.",
"Late: {fish mouth} mitral valve, thick joined cords. Rheumatic disease causes 99% of mitral stenosis."]],
["Treat and prevent",[
{t:[["Step","What"],[["Kill strep","Benzathine penicillin 1.2 MU IM once (0.6 under 27 kg)"],["Arthritis","Aspirin or naproxen"],["Severe carditis","Prednisolone 2 mg/kg for 2 to 3 weeks, taper"],["Chorea","Valproate, carbamazepine"],["Prevent again","Benzathine penicillin every 3 to 4 weeks"]]]},
{t:[["State","Prevent for"],[["No carditis","5 years or to 21"],["Carditis, healed","10 years or to 25 (ICMR); to 21 in the American guide"],["Valve disease left","10 years or to 40, or life"]]]}]],
["Four kinds of vegetation",[
{t:[["Disease","Vegetation"],[["Rheumatic","Small, firm, in a row on the line of closure"],["Infective","LARGE, crumbly, destroys; on cusps, can spread to cords"],["Marantic (non-bacterial)","Small, sterile, line of closure; cancer, DIC"],["Libman-Sacks","Small, flat, BOTH sides; lupus"]]]}]],
["Infective endocarditis",[
{t:[["Germ","Setting"],[["STAPH AUREUS","Commonest now; drug user (tricuspid), acute, normal valve"],["Viridans strep","Bad valve, dental; subacute; common in India"],["Staph epidermidis","New valve, under 1 year"],["Enterococcus","Old men, bladder and bowel"],["Strep gallolyticus (bovis)","COLON cancer: colonoscopy"],["HACEK","Slow, large"],["Coxiella, Bartonella","Culture negative; farm, cat, louse"],["Candida","Drip line; huge emboli"]]]},
"{FROM JANE}: Fever, Roth spots, Osler nodes (painful, complexes), Murmur, Janeway (painless, emboli), Anaemia, Nail bleeds, Emboli.",
{t:[["Duke 2023 major",""],[["Blood culture","Typical germ in 2 sets; one set for Coxiella"],["Imaging","Echo, cardiac CT or PET-CT: vegetation, abscess, new leak"],["Seen at surgery",""]]]},
"Definite: 2 major; 1 major + 3 minor; 5 minor. {Three sets} of blood cultures before drugs. TOE is better than chest echo.",
{t:[["Germ","Treat (native valve)"],[["Viridans","Penicillin G or ceftriaxone 4 weeks"],["MSSA","Cefazolin or cloxacillin 6 weeks"],["MRSA","Vancomycin or daptomycin 6 weeks"],["Enterococcus","Ampicillin + ceftriaxone 6 weeks"],["Prosthetic Staph","Add rifampicin, gentamicin"]]]},
"Surgery: {heart failure} (first reason), abscess (long PR), no control, vegetation over 10 mm with emboli, fungus.",
"Prevention (amoxicillin 2 g, 30 to 60 min before gum work) only for: artificial valve, past endocarditis, some congenital disease, transplant valve disease."]],
["Other valve facts",[
{t:[["Valve","Common cause"],[["Mitral stenosis","Rheumatic"],["Mitral leak","Prolapse (myxomatous), infarct; rheumatic in India"],["Aortic stenosis","Old: calcium; under 65: BICUSPID"],["Aortic leak","Root widening, bicuspid, endocarditis"],["Tricuspid leak","Big right ventricle; drug user"],["Pulmonary","Carcinoid, congenital"]]]}]]],
q:[
["The hallmark of rheumatic carditis on microscopy is the","Aschoff body","Granuloma with caseation","Janeway lesion","Psammoma body","With Anitschkow cells."],
["Endocarditis with Streptococcus gallolyticus calls for","Colonoscopy","Dental X-ray","Cystoscopy","Bronchoscopy","It is linked with colon neoplasia."],
["Vegetations on both surfaces of the valve occur in","Lupus","Rheumatic fever","Endocarditis","Marantic disease","Libman-Sacks endocarditis."],
["A child has carditis with chorea after sore throat. How long should penicillin go on if the valve stays leaking?","At least 10 years or to 40","6 months","5 years only","Until ESR is normal","Residual valve disease needs the longest cover."],
["Commonest reason for surgery in endocarditis is","Heart failure","Fever","Anaemia","Small vegetation","New valve damage."],
["Painful finger pulp lumps in endocarditis are","Osler nodes","Janeway lesions","Splinter bleeds","Roth spots","Ouch for Osler."],
["New long PR interval during treatment of aortic endocarditis means","Root abscess","Drug effect","Pericarditis","Rheumatic fever","It needs TOE and usually surgery."],
["Two months after valve replacement, the likely germ of endocarditis is","Staphylococcus epidermidis","Viridans streptococcus","HACEK","Enterococcus","Biofilm on new material."],
["Mitral stenosis in India is nearly always due to","Rheumatic fever","Calcium","Lupus","Congenital disease","Fish mouth valve."]
]};
FULL["copd-ild"]={n:[
["Emphysema",[
"Airspaces beyond the terminal bronchiole become big because {walls are destroyed}, without fibrosis. Protease wins over antiprotease.",
{t:[["Type","Part lost","Cause","Lobe"],[["Centriacinar (95%)","Respiratory bronchiole","SMOKING, BIOMASS smoke","Upper"],["Panacinar","Whole acinus","Alpha-1 antitrypsin lack (PiZZ)","Lower"],["Paraseptal","Outer","Pneumothorax in tall young men","Upper, near pleura"],["Irregular","Scar","Old TB",""]]]},
"Alpha-1 antitrypsin: chromosome 14; PAS-positive, diastase-resistant balls in liver cells. Think of it under 45, non-smoker, liver disease. IV replacement."]],
["Chronic bronchitis and asthma",[
"{Chronic bronchitis}: cough with sputum 3 months a year for 2 years. {Reid index} over 0.4 (gland to wall). Blue bloater; cor pulmonale.",
{t:[["Asthma on the slide",""],[["Curschmann spirals","Twisted mucus"],["Charcot-Leyden crystals","Galectin-10 from eosinophils"],["Creola bodies","Shed epithelium"],["Wall","Thick basement membrane, big muscle, glands, eosinophils"]]]},
"Asthma is TH2: IL-4 (IgE), {IL-5} (eosinophil), IL-13 (mucus). ADAM33.",
"{Bronchiectasis}: fixed wide bronchi. Causes: TB, measles, pertussis (India); cystic fibrosis; Kartagener (dynein: situs inversus, sinusitis, infertility); ABPA (central); low Ig. HRCT signet ring, tram lines."]],
["Interstitial fibrosis",[
{t:[["Pattern","Key slide","CT","Outlook"],[["UIP (idiopathic pulmonary fibrosis)","PATCHY, old and new together, FIBROBLASTIC FOCI, honeycomb","Lower, near pleura, honeycomb","3 to 5 years; nintedanib, pirfenidone, nerandomilast; NO steroid"],["NSIP","Even, one age","Ground glass, spares under the pleura","Better; steroid; connective tissue disease"],["Organising pneumonia","Masson bodies","Moving patches","Steroid works"],["Desquamative, RB-ILD","Brown macrophages","Ground glass","Stop smoking"],["Acute interstitial","Hyaline membranes","White","Half die"],["Lymphoid","Lymphocytes","Cysts","Sjogren, HIV"]]]},
"IPF: man over 60, velcro crackles, clubbing, dry cough; TTF-1 no; {MUC5B, telomerase}.",
"Drugs: {amiodarone, bleomycin, methotrexate, nitrofurantoin}, busulfan."]],
["Dust",[
{t:[["Dust","Work","Lobe","Clue"],[["Coal","Miner","Upper","Macules, black masses; Caplan with rheumatoid"],["SILICA (commonest)","Stone cutting, sandblast, slate pencil, agate","Upper","EGGSHELL nodes, whorled nodules, TB risk (blocks phagolysosome)"],["ASBESTOS","Ship, insulation, brake","LOWER","Pleural plaques (diaphragm), ferruginous bodies, lung cancer, mesothelioma; amphibole worst"],["Beryllium","Aerospace","Upper","Granuloma"],["Cotton (byssinosis)","Textile","","Monday tightness"]]]},
"Only asbestos {spares the upper} zones. Smoking x asbestos: about 50 times the lung cancer risk."]],
["Granuloma and allergy in lung",[
{t:[["Disease","Clue"],[["Sarcoid","Both hilar nodes, upper zones, granuloma along lymphatics, calcium"],["Hypersensitivity pneumonitis","Pigeon, mouldy hay (Saccharopolyspora), air cooler; type III and IV; loose granuloma; lavage lymphocytes over 30 to 40%; avoid the cause"],["Eosinophilic, chronic","Photo negative of oedema; steroid"],["Pulmonary alveolar proteinosis","PAS-positive fluid, crazy paving, anti-GM-CSF; whole lung wash, inhaled GM-CSF"],["Langerhans","Smoker, star nodules, upper cysts"],["Lymphangioleiomyomatosis","Young woman, cysts, pneumothorax, chyle, HMB45; sirolimus"]]]}]],
["ARDS",[
{r:[["Exudative, 0 to 7 days","HYALINE MEMBRANES, fluid, type I cells die"],["Proliferative, 1 to 3 weeks","Type II cells grow"],["Fibrotic","Some"]]},
"Berlin: within 1 week, both lungs white, not heart failure, {PaO2/FiO2}: mild 200 to 300, moderate 100 to 200, severe under 100 (PEEP 5 or more). The 2023 update accepts SpO2/FiO2 and high-flow oxygen.",
"Causes: {sepsis} (commonest), pneumonia, aspiration, trauma, pancreatitis. Care: {tidal volume 6 mL/kg ideal weight}, plateau under 30, prone 16 hours if under 150.",
{p:"Newborn respiratory distress also has hyaline membranes, but from lack of surfactant rather than damage."}]]],
q:[
["Emphysema in a smoker mostly affects the","Respiratory bronchioles of upper lobes","Whole acinus of lower lobes","Pleural edge","Alveolar ducts only","Centriacinar type."],
["Patchy fibrosis of different ages with fibroblastic foci is","Usual interstitial pneumonia","NSIP","Organising pneumonia","Desquamative pneumonia","It is the pattern of idiopathic pulmonary fibrosis."],
["Eggshell calcification of hilar nodes suggests","Silicosis","Asbestosis","Berylliosis","Coal worker only","Also ask for TB: risk is about 3 times or more."],
["Dust disease that starts in the lower zones is","Asbestosis","Silicosis","Coal","Berylliosis","With pleural plaques."],
["Charcot-Leyden crystals come from","Eosinophils","Neutrophils","Mast cells","Goblet cells","Galectin-10."],
["A pigeon keeper has fever and cough 6 hours after cleaning cages. Main treatment","Avoid the birds","Antibiotic","Omalizumab","Salbutamol","Steroid helps short term only."],
["Hyaline membranes in an adult lung indicate","Diffuse alveolar damage","Lobar pneumonia, early stage","Emphysema","Fibrosis","The acute stage of ARDS."],
["Best breath size in ARDS is","6 mL/kg predicted weight","12 mL/kg actual weight","10 mL/kg","15 mL/kg","It lowers deaths by sparing the good lung."],
["Young woman with lung cysts, repeated pneumothorax and chylous fluid. Drug","Sirolimus","Prednisolone","Nintedanib","Tamoxifen","Lymphangioleiomyomatosis; mTOR path."]
]};
FULL["lung-ca"]={n:[
["Types",[
{t:[["Type","Share","Place","Smoking","Markers","Genes, clues"],[["ADENOCARCINOMA","Commonest now","Edge","Least; women, non-smokers","TTF-1, napsin A, mucin","EGFR, ALK, ROS1, KRAS; HPOA"],["Squamous","Second","Centre, cavity","Strong","p40, p63, CK5/6","Keratin pearls; PTHrP; Pancoast"],["Small cell","15%","Centre","Strongest (98%)","Chromogranin, synaptophysin, INSM1, CD56; TTF-1 often","RB, TP53 lost; Azzopardi effect, moulding; ACTH, ADH, Lambert-Eaton"],["Large cell","Under 5%","Edge","Yes","None","Exclusion"],["Carcinoid","1 to 5%","Bronchus","No","Neuroendocrine","Under 40; iceberg; bleeds; MEN 1"]]]},
"{SPhere of Complications}: Squamous and Small cell are Sentral (central).",
"India: patients are about 10 years younger, EGFR mutation in about {23 to 33%} of adenocarcinomas, TB is a common wrong diagnosis."]],
["Before cancer",[
{t:[["Lesion","Leads to"],[["Atypical adenomatous hyperplasia (5 mm or less)","Adenocarcinoma in situ (3 cm or less, lepidic only)"],["Minimally invasive","Invasion 5 mm or less: near 100% cure"],["Squamous dysplasia","Squamous carcinoma"],["Diffuse neuroendocrine hyperplasia","Carcinoid"]]]}]],
["Local trouble",[
{t:[["Structure","Result"],[["Recurrent laryngeal (left)","Hoarse"],["Phrenic","High diaphragm"],["Superior vena cava","Swollen face, arms, neck veins: SMALL CELL often; stent, steroid"],["Sympathetic (Pancoast)","Horner: small pupil, droop, no sweat"],["C8, T1","Hand pain, wasting"],["Pleura","Bloody fluid: stage IV"]]]},
"Spreads to {adrenal}, brain, bone, liver. Pancoast: chemoradiation then surgery."]],
["Working it up",[
{r:[["CT chest and upper abdomen","With contrast"],["Tissue","Centre: bronchoscopy. Edge: CT-guided needle. Fluid: cell block."],["Nodes","EBUS (endobronchial ultrasound) needle"],["PET-CT","Spread; brain MRI"],["Genes","EGFR, ALK, ROS1, BRAF, KRAS G12C, MET ex14, RET, NTRK, HER2; PD-L1"],["Fitness","FEV1, DLCO"]]},
"Screen: low-dose CT yearly at {50 to 80 years with 20 pack-years}, smoking now or within 15 years (US).",
"Coin lesion: benign if fat, popcorn calcium ({hamartoma}), unchanged for 2 years."]],
["Treatment",[
{t:[["Stage","Non-small cell"],[["I, II","Lobectomy (segment if 2 cm or less); add chemo, immunotherapy, osimertinib (EGFR), alectinib (ALK)"],["III","Chemoradiation, then DURVALUMAB; or osimertinib if EGFR"],["IV with gene","Tablet: osimertinib (with or without chemo), alectinib or lorlatinib"],["IV, PD-L1 50% or more","Pembrolizumab alone"],["IV, others","Chemo + pembrolizumab"]]]},
{t:[["Small cell","Care"],[["Limited (one field)","Cisplatin + etoposide + radiation, then durvalumab; brain radiation"],["Extensive","Carboplatin + etoposide + atezolizumab or durvalumab; tarlatamab later"]]]},
"No {bevacizumab} or {pemetrexed} in squamous: bleeding, poor effect."]],
["Pleura and chest space",[
"{Mesothelioma}: asbestos 20 to 40 years ago, NOT smoking. Calretinin, WT1, D2-40, CK5/6; long thin {microvilli}; BAP1 loss. Pleural rind. Nivolumab + ipilimumab.",
{t:[["Mediastinum","Masses"],[["Front","4 T: Thymoma, Teratoma, Thyroid, Terrible lymphoma"],["Middle","Nodes, bronchogenic cyst"],["Back","Nerve tumours"]]]},
"Metastasis is the commonest lung tumour of all: cannon balls (kidney, choriocarcinoma, colon).",
{x:"Hoarse voice or high calcium does not by itself rule out surgery. Pleural fluid with cells, other organs or a paralysed left cord from node invasion usually does."}]]],
q:[
["The commonest lung cancer in a woman who never smoked is","Adenocarcinoma","Squamous","Small cell","Large cell","Test for EGFR, ALK, ROS1."],
["Central mass, high calcium, keratin pearls. Type is","Squamous cell carcinoma","Small cell","Adenocarcinoma in situ","Carcinoid","PTHrP."],
["Small dark moulded nuclei with crush artefact and low sodium. First-line drugs are","Platinum and etoposide with a PD-L1 antibody","Gefitinib","Surgery alone","Pemetrexed with bevacizumab for a year","Small cell cancer has usually spread at diagnosis."],
["Horner syndrome with hand weakness suggests","Pancoast tumour","Small cell cancer of the hilum","Thymoma","Aneurysm","Apex tumour on T1 and the sympathetic chain."],
["TTF-1 and napsin A positive tumour is","Lung adenocarcinoma","Mesothelioma","Squamous carcinoma","Colon metastasis","p40 marks squamous."],
["EGFR exon 19 deletion, stage IV. First choice","Osimertinib","Pembrolizumab alone","Docetaxel","Cetuximab","It also enters the brain."],
["Popcorn calcium in a round lung lesion is","Hamartoma","Carcinoid","Granuloma","Metastasis","Benign: cartilage and fat."],
["Calretinin and WT1 positive pleural tumour is linked with","Asbestos","Smoking","Silica","EBV","Mesothelioma."],
["Man of 35 coughs blood; a smooth red bronchial lump with salt and pepper nuclei. It is","Carcinoid","Small cell carcinoma","Squamous carcinoma","Adenoid cystic carcinoma","Low mitoses; resection cures most."]
]};
FULL["gastro-path"]={n:[
["Oesophagus: not cancer",[
{t:[["Disease","Clue"],[["Reflux","Eosinophils under 15 to 20, long papillae"],["Eosinophilic","Food sticks, allergy; rings, furrows; 15 or MORE eosinophils per high power field; PPI, budesonide, diet, dupilumab"],["Candida","White plaques; HIV; fluconazole"],["Herpes","Punched ulcers, 3 M: multinucleate, moulding, margination; edge"],["CMV","Long shallow ulcer, owl eye; base"],["Achalasia","No ganglion cells (Auerbach); squamous cancer risk"],["Mallory-Weiss","Tear of mucosa after vomiting"],["Boerhaave","Full tear, air in chest"]]]},
"{Barrett}: squamous to {intestinal} type with GOBLET cells. Man, white, obese, long reflux. Cancer 0.1 to 0.5% a year. Low grade: ablate or 6 to 12 monthly; high grade: {endoscopic resection + ablation}."]],
["Oesophageal cancer",[
{t:[["Feature","Squamous","Adenocarcinoma"],[["World and India","COMMONEST","Rising in the West"],["Place","MIDDLE third","LOWER third"],["Cause","Tobacco, alcohol, hot drinks, betel, achalasia, Plummer-Vinson, lye, tylosis","Barrett, reflux, obesity; H. pylori protects"],["Gene","TP53, SOX2","TP53, HER2"]]]},
"India: high in {Kashmir} (hot salted tea), north-east. No serosa, so early spread to nodes. Trouble with solids, then liquids. EUS for T and N. Chemoradiation then surgery (CROSS) or FLOT for adenocarcinoma."]],
["Gastritis",[
{t:[["Feature","H. pylori (B)","Autoimmune (A)"],[["Place","ANTRUM first","BODY and fundus"],["Acid","Up or normal","None"],["Gastrin","Normal or up","VERY HIGH"],["Antibody","H. pylori","Parietal, intrinsic factor"],["Cancer","Adeno, MALT","Adeno, CARCINOID"],["Slide","Neutrophils, lymph follicles","Lymphocytes in glands, metaplasia"]]]},
"H. pylori: {urease}, flagella, CagA, VacA. Tests: breath test, stool antigen (stop PPI for 2 weeks); rapid urease at endoscopy. Stain: Giemsa, Warthin-Starry.",
"Treat 14 days: {bismuth four-drug} (PPI, bismuth, tetracycline, metronidazole); clarithromycin resistance is high in India. Check cure after 4 weeks.",
"{Menetrier}: giant folds, TGF alpha, protein loss, low acid; cetuximab. {Zollinger-Ellison}: giant folds from parietal cells.",
"Stress ulcers: {Curling} (burn), {Cushing} (brain, vagus)."]],
["Peptic ulcer",[
{t:[["Feature","Duodenal","Gastric"],[["H. pylori","90%","70%"],["Pain","Better with food, night","Worse with food"],["Place","Front wall, first part (perforates); BACK wall bleeds (gastroduodenal artery)","Lesser curve, incisura (left gastric)"],["Cancer","No","BIOPSY all; repeat scope at 6 to 8 weeks"]]]},
"Four layers: exudate, necrosis, granulation, scar.",
"Benign: round, flat edge, folds reach the edge. Malignant: raised, heaped edge."]],
["Stomach cancer",[
{t:[["Lauren","Intestinal","Diffuse"],[["Cells","Glands","SIGNET RING, no glands"],["Before it","H. pylori, atrophy, metaplasia, dysplasia (Correa)","None"],["Who","Old men, Japan","Young, women"],["Gene","APC, HER2","CDH1 (E-cadherin), RHOA"],["Looks","Mass, ulcer","LINITIS PLASTICA (leather bottle)"]]]},
"Risk: salted, smoked food, nitrosamine, smoking, blood group A, partial gastrectomy.",
{t:[["Spread sign","Where"],[["Virchow (Troisier)","Left neck node"],["Sister Mary Joseph","Navel"],["Krukenberg","Both ovaries, signet ring"],["Blumer","Rectal pouch"],["Irish","Left armpit"]]]},
"TCGA: chromosomal instability, {EBV} (PD-L1), microsatellite unstable, genomically stable. Early cancer: mucosa and submucosa only, {whatever the nodes}. FLOT with durvalumab around surgery; trastuzumab if HER2; zolbetuximab if claudin 18.2."]],
["Other stomach tumours",[
{t:[["Tumour","Clue"],[["GIST","Cajal cell; CD117 (KIT), DOG1, CD34; stomach 60%; size and mitoses; Carney (SDH); imatinib"],["MALT lymphoma","H. pylori"],["Carcinoid","Type 1 with atrophic gastritis: small, many, mild"],["Fundic gland polyp","PPI, FAP"],["Hyperplastic polyp","Commonest; inflammation"],["Adenoma","Precancer"]]]},
{x:"PDGFRA D842V GIST does not respond to imatinib: use avapritinib."}]]],
q:[
["Barrett oesophagus is defined by","Goblet cells in the lower oesophagus","Squamous hyperplasia at the top end","Eosinophils","Pancreatic cells","Intestinal metaplasia (some guidelines accept gastric type)."],
["Commonest cancer of the oesophagus in India is","Squamous cell carcinoma","Adenocarcinoma of the lower end","Small cell","Melanoma","Middle third."],
["No acid, very high gastrin, low B12. The gastritis is in the","Body and fundus","Antrum","Pylorus","Duodenum","Autoimmune; carcinoids may follow."],
["Leather bottle stomach with signet ring cells has lost","E-cadherin","APC","KRAS","MLH1","CDH1; family cases need preventive gastrectomy."],
["A duodenal ulcer that bleeds a lot has eaten into the","Gastroduodenal artery","Left gastric artery","Splenic artery","Right gastric artery","Back wall ulcer."],
["Spindle cell tumour of the stomach, CD117 and DOG1 positive. Comes from","Interstitial cells of Cajal","Smooth muscle of the wall","Schwann cells","Fibroblasts","GIST; imatinib for high risk or spread."],
["Punched-out ulcers with multinucleate cells at the edge are due to","Herpes simplex","CMV","Candida","Pills","CMV changes are at the base."],
["Test of cure for H. pylori is best done with","Urea breath test at 4 weeks","Blood antibody","Repeat endoscopy in all","Serum gastrin","Antibody stays positive for months."],
["Burn patient with stomach bleeding has a","Curling ulcer","Cushing ulcer","Cameron lesion","Dieulafoy lesion","From poor mucosal blood flow."]
]};
