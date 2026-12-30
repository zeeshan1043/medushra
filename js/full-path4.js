/* Full notes, Pathology: gut, liver, kidney, reproductive, endocrine, bone, brain, skin. */
(function(){const add=(id,...s)=>FULL[id].n.push(...s);
add("platelet-dis",["Case: heavy periods since the first one",[
{r:[["Girl of 14, Hb 7.8, bleeds 9 days each month","Up to 1 in 5 such girls has a bleeding disorder"],["Ask","Nose bleeds, tooth removal, mother's history, bruises"],["Tests","Count and smear, PT, aPTT, ferritin, vWF antigen, activity, factor VIII"],["Do not test","On the pill or in severe anaemia: levels rise falsely; repeat later"],["Result","vWF antigen 32, activity 30, multimers normal: type 1"],["Treat","Iron, tranexamic acid in periods, hormone pill, desmopressin before surgery"]]},
{p:"Activity to antigen ratio under 0.7 means the vWF is poor in quality (type 2). A ratio near 1 with both low means too little (type 1)."}]]);
add("lung-ca",["Case: a shadow that did not clear",[
{r:[["Man of 58, smoker, treated for TB for 4 months without proof","Shadow is larger: stop and think again"],["Never","Give a second course of TB drugs without CBNAAT"],["CT","5 cm mass in the right upper lobe, nodes at the carina, adrenal lump"],["Bronchoscopy","Biopsy: p40 positive: squamous"],["PET-CT, brain MRI","Adrenal lights up: stage IV"],["PD-L1 60%","Pembrolizumab alone or with chemotherapy"],["All along","Stop smoking, pain relief, early palliative care: it lengthens life"]]},
{t:[["T stage (9th edition, 2025)","Size"],[["T1","3 cm or less"],["T2","Over 3 to 5 cm, or main bronchus, visceral pleura"],["T3","Over 5 to 7 cm, chest wall, second nodule in the same lobe"],["T4","Over 7 cm, or heart, great vessel, trachea, spine; nodule in another lobe of the same side"]]]},
"N1 same hilum, N2 same side mediastinum (now N2a one station, N2b many), N3 other side or neck. M1a pleura, M1b one spot outside, M1c many."]]);
})();
FULL["crc-malabs"]={n:[
["Malabsorption",[
{t:[["Disease","Slide","Test","Treat"],[["Coeliac (DQ2, DQ8)","Flat villi, deep crypts, lymphocytes in the epithelium; DUODENUM","tTG IgA + total IgA; biopsy (4 to 6 pieces)","No wheat, barley, rye for life"],["Tropical sprue","Whole small bowel, ileum too; low folate and B12","Exclude","Doxycycline + folate 3 to 6 months"],["Whipple","PAS-positive macrophages, Tropheryma","PCR","Ceftriaxone, then co-trimoxazole 1 year"],["Lactose intolerance","Normal","Hydrogen breath","Less milk"],["Abetalipoproteinaemia","Fat in cells","No apo B","Vitamin E"],["Giardia","Pear-shaped on the surface","Stool antigen","Tinidazole"],["Lymphangiectasia","Wide lacteals","Low protein, low lymphocytes","MCT oil"]]]},
"Coeliac in India: mostly the wheat-eating {north}; about 1% there. Marsh stage 1 to 3. Clues: iron lack not helped by tablets, short child, {dermatitis herpetiformis} (IgA at papilla tips). Risk: T cell lymphoma, small bowel cancer. In children tTG IgA over 10 times with EMA may spare biopsy.",
"D-xylose: low in mucosal disease, normal in pancreatic disease."]],
["Crohn and ulcerative colitis",[
{t:[["Feature","Crohn","Ulcerative colitis"],[["Place","Mouth to anus; ILEUM; skips; rectum spared","RECTUM up, unbroken"],["Depth","Whole wall","Mucosa"],["Looks","Cobblestone, creeping fat, string sign, linear ulcers","Pseudopolyps, lead pipe"],["Slide","GRANULOMA (a third)","CRYPT ABSCESS, bent crypts"],["Trouble","Stricture, fistula, B12 lack, gallstone, oxalate stone","Toxic megacolon, more cancer, bleeding"],["Smoking","Worse","Better"],["Antibody","ASCA","p-ANCA; sclerosing cholangitis"],["Surgery","Returns","Cures"]]]},
"Crohn or intestinal {TB}? TB: caseation, ulcers across the bowel, short segment, pulled-up caecum, AFB; ascites. Doubtful: 2 to 3 months of TB drugs and look again.",
"Cancer watch: 8 years after start, then every 1 to 3 years; with cholangitis every year.",
"Microscopic colitis: old woman, watery diarrhoea, normal scope: collagenous band or lymphocytes. Budesonide."]],
["Polyps",[
{t:[["Polyp","Cancer risk","Note"],[["Hyperplastic, small, left","None","Commonest non-neoplastic"],["Adenoma: tubular","Low","Commonest neoplastic"],["Adenoma: villous","HIGH; over 2 cm; mucus, low K",""],["Sessile serrated, right","Yes","BRAF, methylation"],["Juvenile","Low if single; high in SMAD4 syndrome","Child, bleeds, falls off"],["Peutz-Jeghers","Polyp itself low; many cancers","STK11; spots on lips; intussusception"]]]},
{t:[["Syndrome","Gene","Clue"],[["FAP","APC","Over 100 polyps; cancer by 40 in all; COLECTOMY in teens; duodenum next"],["Gardner","APC","Osteoma, desmoid, extra teeth"],["Turcot","APC, MMR","Medulloblastoma; glioblastoma"],["Attenuated, MUTYH","MUTYH recessive","10 to 100"],["Lynch","MLH1, MSH2, MSH6, PMS2","No polyposis; right colon, ENDOMETRIUM; scope from 20 to 25 every 1 to 2 years; aspirin"]]]}]],
["Colorectal cancer",[
{t:[["Right","Left, rectum"],[["Polyp-like mass, bleeds: IRON LACK","Ring, narrow: change of habit, block"],["Unstable, mucin","APC path; blood on stool"]]]},
{t:[["Stage","Means","5 year"],[["I","To muscle (T1, T2)","Over 90%"],["II","Through muscle, no nodes","70 to 85%"],["III","NODES","50 to 70%"],["IV","Liver, lung","15%"]]]},
"All tumours: test {mismatch repair}. Stage III: FOLFOX or CAPOX 3 to 6 months. Spread: + bevacizumab, or cetuximab if RAS and BRAF normal and {left} sided; unstable: {pembrolizumab}. Rectum T3 or nodes: chemoradiation first; unstable rectum: dostarlimab may avoid surgery.",
"Screen from {45}: scope every 10 years or FIT yearly. Relative under 60: start at 40, or 10 years before."]],
["Appendix and others",[
{t:[["Site","Fact"],[["Appendix","Commonest tumour: neuroendocrine at the tip, under 1 cm: appendicectomy is enough; over 2 cm: right hemicolectomy"],["Pseudomyxoma","Low grade mucinous appendix tumour"],["Hirschsprung","No ganglion cells; RET; rectum first; suction biopsy, calretinin negative, AChE up"],["Meckel","2 inches, 2 feet, 2%, 2 types (stomach, pancreas), under 2 years; bleeding; technetium scan"],["Ischaemic colitis","Splenic flexure"],["Pseudomembranous","C. difficile; fidaxomicin or oral vancomycin"],["Amoebic","Flask ulcer, red cells in trophozoite; caecum"],["Typhoid","Long ulcer along the bowel, ileum, bleeds and bursts week 3"],["TB","Ulcer ACROSS the bowel"]]]}]]],
q:[
["The first antibody test for coeliac disease is","tTG IgA with total IgA","Anti-gliadin","ASCA","Anti-endomysial IgG","IgA lack gives a false negative."],
["Crypt abscesses and unbroken disease from the rectum mean","Ulcerative colitis","Crohn disease","Tuberculosis","Ischaemia","Granulomas point to Crohn or TB."],
["Highest cancer risk is in which polyp?","Villous adenoma of 4 cm","Hyperplastic polyp","Single juvenile polyp","Inflammatory polyp","Size, villous type and dysplasia decide."],
["Colon cancer at 38, mother had endometrial cancer at 45. Suspect","Lynch syndrome","FAP","Peutz-Jeghers","Gardner","Test the tumour for mismatch repair proteins."],
["A man of 60 with iron lack and a mass in the caecum. The cancer is usually","A bleeding polyp-like growth","A tight ring-like stricture","Squamous","Linitis plastica","The right colon is wide, so block is late."],
["Dark spots on the lips and intussusception come from mutation in","STK11","APC","SMAD4","MLH1","Peutz-Jeghers syndrome."],
["PAS-positive macrophages in the gut wall, joint pain and memory loss. Treat with","Ceftriaxone then co-trimoxazole","Gluten-free diet and iron","Steroid","Tinidazole","Whipple disease."],
["Stage III colon cancer after surgery needs","Oxaliplatin-based chemotherapy","Nothing","Radiotherapy","Imatinib tablets for 3 years","It cuts the risk of return by about a third."],
["Smooth yellow 0.8 cm tumour at the tip of the appendix. Further treatment","None","Right hemicolectomy","Chemotherapy","Octreotide","Neuroendocrine tumour under 1 cm (to 2 cm) is cured."]
]};
FULL["cirrhosis"]={n:[
["Hepatitis on the slide",[
{t:[["Pattern","Clue"],[["Acute viral","Ballooning, Councilman bodies, lobular disarray"],["Chronic","Portal lymphocytes, INTERFACE hepatitis (piecemeal), bridging"],["HBV","GROUND GLASS cytoplasm (HBsAg), sanded nuclei"],["HCV","Lymph follicles, FATTY change, bile duct damage"],["Autoimmune","PLASMA cells, rosettes; ANA, SMA (type 1), LKM-1 (type 2); IgG up; steroid + azathioprine"],["Alcohol, fatty","Mallory-Denk bodies, neutrophils, chicken wire scar round zone 3"],["Paracetamol, shock","Zone 3 death"],["Yellow fever","Midzone; also eclampsia zone 1 (with phosphorus)"]]]},
{t:[["Virus","Family","Route","Becomes chronic"],[["A","Picorna, RNA","Mouth","No"],["B","Hepadna, DNA","Blood, birth, sex","90% newborn, 5% adult"],["C","Flavi, RNA","Blood","75 to 85%"],["D","Defective RNA","With B","Superinfection yes"],["E","Hepe, RNA","Water","No, except weak immunity (genotype 3); DEADLY IN PREGNANCY"]]]}]],
["Reading hepatitis B",[
{t:[["State","HBsAg","Anti-HBs","Anti-HBc","HBeAg","DNA"],[["Acute","+","-","IgM","+","High"],["Window","-","-","IgM","-","Low"],["Recovered","-","+","IgG","-","-"],["Vaccinated","-","+","-","-","-"],["Chronic, active","+","-","IgG","+ or -","High"],["Chronic, inactive","+","-","IgG","-","Under 2000"]]]},
"Precore mutant: HBeAg negative but DNA high."]],
["Cirrhosis",[
"Whole liver: {bridging scar + regenerating nodules}. {Stellate (Ito)} cells turned on by TGF beta and PDGF make collagen in the space of Disse.",
{t:[["Small nodules (under 3 mm)","Large"],[["Alcohol, haemochromatosis, biliary","Viral, Wilson, autoimmune, alpha-1"]]]},
"India: {alcohol} and fatty liver lead now, then hepatitis B and C.",
{t:[["Portal hypertension over 10 mmHg gradient",""],[["Ascites","SAAG 1.1 or more"],["Varices","Bleed over 12"],["Spleen","Low platelets"],["Encephalopathy","Ammonia"],["Hepatorenal","Terlipressin + albumin"],["Hepatopulmonary","Worse on sitting up; bubble echo"]]]},
"Child-Pugh: bilirubin, albumin, INR, ascites, encephalopathy. MELD(-Na): bilirubin, INR, creatinine, sodium.",
"India: {non-cirrhotic portal fibrosis} and extrahepatic portal vein block: big spleen, varices, near normal liver."]],
["Alcohol and fatty liver",[
{r:[["Fat (steatosis)","Days; goes when alcohol stops"],["Hepatitis","AST:ALT over 2, both under 400; neutrophils; Maddrey 32 or more: prednisolone, stop at day 7 if Lille over 0.45"],["Cirrhosis","10 to 20%"]]},
"{MASLD} (new name of NAFLD, 2023): fat + one metabolic risk. MASH adds ballooning. First test {FIB-4}, then elastography. Weight loss of 7 to 10%; resmetirom, semaglutide for F2 to F3. ALT over AST until cirrhosis."]],
["Metal and duct disease",[
{t:[["Disease","Gene or antibody","Clues","Treat"],[["Haemochromatosis","HFE C282Y","Bronze diabetes, cirrhosis, 2nd and 3rd MCP joints, heart; ferritin, saturation over 45%; cancer risk 200 times","BLEED"],["Wilson","ATP7B","5 to 35 years; Kayser-Fleischer; low ceruloplasmin, urine copper over 100, liver copper over 250","Trientine or penicillamine; zinc"],["Alpha-1 lack","PiZZ","PAS-D globules; lung","Transplant"],["Primary biliary cholangitis","AMA (M2)","Woman, itch, ALP; florid duct lesion, granuloma","URSODEOXYCHOLIC acid; obeticholic acid withdrawn (Europe 2024, US 2025); elafibranor, seladelpar"],["Primary sclerosing cholangitis","p-ANCA","Man, ULCERATIVE COLITIS; beads on MRCP; onion skin scar; cholangiocarcinoma","Transplant"]]]},
"Raised liver iron in cells (parenchyma): genetic. In {Kupffer} cells first: transfusion."]],
["Vessels and drugs",[
{t:[["Block","Cause"],[["Budd-Chiari (hepatic vein)","JAK2, PNH, pill; in India also IVC WEB; pain, big liver, ascites"],["Sinusoidal obstruction","Transplant conditioning, bush tea; defibrotide"],["Portal vein","Newborn umbilical sepsis, cancer"]]]},
{t:[["Drug","Injury"],[["Paracetamol","Dose-dependent, zone 3; N-acetylcysteine"],["Isoniazid, rifampicin, pyrazinamide","Hepatitis: commonest drug cause in India"],["Halothane","Fever, second use"],["Amiodarone","Like alcohol"],["Co-amoxiclav","Cholestasis"],["Methotrexate","Scar"],["Pill","Adenoma, clots, cholestasis"],["Herbal, Giloy, Ayurvedic mix","Autoimmune-like hepatitis reported"]]]},
"Hy's law: ALT over 3 times + bilirubin over 2 times: 10% risk of death. {Reye}: small-droplet fat, aspirin, child."]]],
q:[
["Ground glass liver cells are due to","Hepatitis B surface antigen","Hepatitis C core","Iron","Alpha-1 antitrypsin","Smooth ER is packed with it."],
["HBsAg negative, anti-HBs negative, IgM anti-HBc positive means","Window period","Vaccination","Chronic infection","Past recovery","The core antibody is the only marker."],
["The cell that makes scar in cirrhosis is the","Stellate cell","Kupffer cell","Hepatocyte","Endothelial cell","It normally stores vitamin A."],
["Woman of 48, itch, ALP 4 times normal, AMA positive. Give","Ursodeoxycholic acid","Prednisolone","Penicillamine","Azathioprine","Primary biliary cholangitis."],
["Jaundice in late pregnancy with high death rate in an Indian outbreak is due to","Hepatitis E","Hepatitis A","Hepatitis C","Hepatitis D","Genotype 1, by water."],
["Beaded bile ducts in a man with ulcerative colitis raise the risk of","Cholangiocarcinoma","Hepatic adenoma","Angiosarcoma","Hepatoblastoma","Primary sclerosing cholangitis; colon cancer risk also rises."],
["AST 220, ALT 90, neutrophils and Mallory-Denk bodies suggest","Alcoholic hepatitis","Viral hepatitis","Wilson disease","Paracetamol","AST:ALT over 2 with both under 400."],
["Child of 10, liver failure, haemolysis, low ALP, low ceruloplasmin. This is","Wilson disease","Autoimmune hepatitis","Reye syndrome","Haemochromatosis","Copper released from the liver breaks red cells. Transplant is often needed."],
["Man of 50: diabetes, dark skin, hand joint pain, ferritin 2400, saturation 78%. Treat with","Venesection","Deferasirox first","Zinc","Steroid","Weekly until ferritin is about 50."]
]};
FULL["liver-tumours"]={n:[
["Benign liver lumps",[
{t:[["Lump","Who","Clue","Care"],[["Haemangioma (commonest)","Any","Edge fills first, slowly to the centre; do NOT biopsy","Leave"],["Focal nodular hyperplasia","Woman","CENTRAL SCAR; bright then even; Kupffer cells","Leave"],["Adenoma","Woman on the PILL, steroid user","Bleeds, bursts; no ducts; beta-catenin type turns to cancer","Stop pill; remove if over 5 cm, man, beta-catenin"],["Simple cyst","","Clear","Leave"],["Hydatid","Sheep and dog","Daughter cysts, water lily; Echinococcus","Albendazole + PAIR or surgery"]]]}]],
["Liver cell cancer",[
"Cirrhosis in {80 to 90%}. Hepatitis B can cause it {without} cirrhosis. Others: HCV, alcohol, MASLD, aflatoxin (TP53 249), haemochromatosis.",
{r:[["Watch","Ultrasound with or without AFP every 6 months in cirrhosis"],["Nodule 1 cm or more","Four-phase CT or MRI"],["Bright in ARTERIAL phase, WASHOUT in portal","Diagnosis made: no biopsy needed in cirrhosis"],["Else","Biopsy: glypican-3, HepPar-1, glutamine synthetase"]]},
"Spreads into {portal vein}; lung is the first distant site. Paraneoplastic: high Hb, low glucose, high calcium.",
{t:[["BCLC","Who","Treat"],[["0, A","One, or 3 under 3 cm","Resection, TRANSPLANT, ablation"],["B","Many","TACE"],["C","Vein, spread","Atezolizumab + bevacizumab, or durvalumab + tremelimumab, or nivolumab + ipilimumab"],["D","Failing liver","Comfort"]]]},
"{Milan}: one 5 cm or less, or up to 3 each 3 cm or less.",
"{Fibrolamellar}: 20 to 40 years, no cirrhosis, AFP normal, central scar, large pink cells with bands; DNAJB1-PRKACA; better outlook."]],
["Other primary liver cancers",[
{t:[["Tumour","Clue"],[["Hepatoblastoma","Child under 3; AFP very high; Beckwith-Wiedemann, FAP, low birth weight"],["Angiosarcoma","Vinyl chloride, thorotrast, arsenic; CD31"],["Cholangiocarcinoma","Sclerosing cholangitis, liver fluke, choledochal cyst, stones; Klatskin at the junction; CA 19-9; CK7+; FGFR2, IDH1; gemcitabine + cisplatin + durvalumab"],["METASTASIS","Commonest liver cancer of all; dimpled; colon"]]]}]],
["Gall bladder",[
{t:[["Stone","From"],[["Cholesterol (West, 75%)","Fat, Female, Forty, Fertile; fast weight loss; ileal disease"],["Black pigment","Haemolysis, cirrhosis"],["Brown pigment","Infected ducts; calcium bilirubinate"]]]},
"{Gall bladder cancer}: {north India (Ganga belt)} has one of the highest rates of the world; woman, stones over 3 cm, porcelain (partly calcified) wall, typhoid carrier, polyp over 1 cm. Mostly adenocarcinoma, silent, found late. T1a: simple removal enough; T1b or more: extended.",
"Strawberry gall bladder: cholesterolosis, harmless. Rokitansky-Aschoff sinuses: chronic cholecystitis."]],
["Pancreatic cancer",[
"Duct adenocarcinoma: head 60 to 65%. {KRAS (95%), CDKN2A, TP53, SMAD4}. Scar-rich, creeps along nerves.",
"Risk: {smoking}, old, chronic and hereditary (PRSS1) pancreatitis, diabetes, BRCA2, tropical calcific pancreatitis (Kerala).",
"Painless jaundice, {Courvoisier} (gall bladder felt), weight loss, new diabetes, Trousseau. CT: double duct sign.",
"Whipple operation if free of the superior mesenteric artery; then FOLFIRINOX. 5 years: 10 to 13%.",
{t:[["Cyst","Who","Cancer risk"],[["Pseudocyst (commonest)","After pancreatitis; no lining; amylase high","None"],["Serous","Grandmother; honeycomb, central scar; VHL","None"],["Mucinous","MOTHER; body or tail; ovary-type stroma; CEA high","Yes: remove"],["IPMN","GRANDFATHER; joined to duct; fish-mouth papilla; GNAS","Main duct high"],["Solid pseudopapillary","DAUGHTER; beta-catenin","Low; remove"]]]}]],
["Islet tumours",[
{t:[["Tumour","Clue"],[["Insulinoma (commonest)","Whipple triad; 90% benign, single, small; 72 h fast"],["Gastrinoma","Triangle: duodenum, pancreas; often malignant; MEN 1"],["Glucagonoma","Red migrating rash, diabetes, clots, low mood"],["VIPoma","WDHA: watery diarrhoea, low K, no acid"],["Somatostatinoma","Stones, diabetes, fatty stool"]]]},
"Find with {gallium-68 DOTATATE} PET. Grade by Ki-67: under 3, 3 to 20, over 20%. Treat: surgery, octreotide, everolimus, sunitinib, lutetium-177."]]],
q:[
["In a cirrhotic, a 2.5 cm nodule is bright in the arterial phase and washes out. Next","Treat as liver cell cancer","Biopsy","Repeat in a year","AFP must be over 400 first","Imaging alone is diagnostic."],
["Woman of 28 on the pill has a 6 cm bleeding liver tumour without ducts. It is an","Adenoma","FNH","Haemangioma","Fibrolamellar carcinoma","Stop the pill and remove it after bleeding is controlled."],
["Central scar in a well woman's liver mass with Kupffer cell uptake is","Focal nodular hyperplasia","Adenoma","Liver cell cancer","Metastasis","It needs no treatment."],
["Commonest malignant tumour in the liver is","Metastasis","Hepatocellular carcinoma","Cholangiocarcinoma","Angiosarcoma","Colon is the leading source."],
["Man of 24, large liver tumour, normal AFP, no cirrhosis, pink cells in bands. It is","Fibrolamellar carcinoma","Hepatoblastoma, adult type","Adenoma","Angiosarcoma","Resection offers a good chance."],
["Painless jaundice with a palpable gall bladder suggests","Cancer of the head of the pancreas","Stone in the common duct","Hepatitis","Mirizzi syndrome","A stone-bearing gall bladder is scarred and cannot stretch."],
["Mutation found in over 90% of pancreatic duct cancers is","KRAS","APC","VHL","RET","It appears early in PanIN."],
["Pancreatic cyst joined to the main duct with mucus from the papilla in a man of 70 is","IPMN","Pseudocyst","Serous cystadenoma","Mucinous cystic neoplasm","Main duct type should be removed."],
["Itchy migrating rash, diabetes and weight loss point to","Glucagonoma","VIPoma","Insulinoma","Gastrinoma","Alpha cell tumour, often of the tail."]
]};
FULL["nephritic"]={n:[
["Two syndromes",[
{t:[["Feature","Nephritic","Nephrotic"],[["Urine","RED CELL CASTS, blood","Protein over 3.5 g a day (child: 40 mg/m²/h or ratio over 2), fatty casts, maltese cross"],["Pressure","High","Normal at first"],["Swelling","Mild, face","Severe"],["Blood","Creatinine up","Albumin under 3 (2.5), LIPID up"],["Danger","Failure, brain (PRES)","CLOTS (renal vein), INFECTION (pneumococcus peritonitis)"]]]},
"Nephrotic blood clots from loss of {antithrombin III}. Also loss of IgG, transferrin, vitamin D binding protein, TBG."]],
["Words you need",[
{t:[["Word","Means"],[["Focal, diffuse","Under or over half the glomeruli"],["Segmental, global","Part or all of one"],["Crescent","Parietal cells and macrophages in Bowman space, called by FIBRIN"],["Subepithelial","Humps: post-strep; spikes: membranous"],["Subendothelial","MPGN I, lupus IV"],["Mesangial","IgA"]]]}]],
["Nephritic diseases",[
{t:[["Disease","Clue","Light, IF, EM","C3"],[["POST-STREP","Child, 1 to 3 weeks after throat (up to 6 after SKIN); cola urine","Big, cellular; starry sky IgG, C3; HUMPS","LOW, normal by 6 to 8 weeks"],["IgA (Berger): commonest in the world","Blood 1 to 3 DAYS after a cold; young man","Mesangial IgA","Normal"],["Anti-GBM","Lung + kidney","Crescents; LINEAR IgG","Normal"],["ANCA","Vasculitis","Crescents; nothing on IF","Normal"],["MPGN","Hep C, lupus, C3 disease","TRAM TRACKS","Low, lasting"],["Alport","Boy, DEAF, eye (lenticonus)","Basket weave; COL4A5","Normal"],["Thin membrane","Family, blood only","Thin","Normal"]]]},
"Low C3: {post-strep, MPGN, lupus, endocarditis, shunt, cryoglobulin (C4 lower)}.",
"Post-strep: treat salt and pressure; ASO (throat), {anti-DNase B} (skin). 95% of children recover. Biopsy if C3 is low after 8 to 12 weeks or creatinine keeps rising.",
"IgA: ACE inhibitor or ARB, SGLT2 inhibitor; targeted-release budesonide, sparsentan; steroid in high risk. Oxford MEST-C."]],
["Nephrotic diseases",[
{t:[["Disease","Who","Look","Cause","Treat"],[["MINIMAL CHANGE","Child 2 to 6","Normal light; feet FUSED on EM","Virus; NSAID, HODGKIN","PREDNISOLONE 60 mg/m² for 6 weeks, then 40 on alternate days 6 weeks; 90% respond"],["FSGS","Adult, Black, obese","Segment scar; IgM, C3","HIV and heroin; APOL1; one kidney; reflux","ACE, SGLT2; steroid if primary; return after transplant"],["MEMBRANOUS","White or Asian adult over 40","SPIKE AND DOME; granular IgG, C3","PLA2R (70 to 80%); hep B, cancer, lupus V, NSAID, gold","ACE; RITUXIMAB if high risk"],["DIABETIC","10 to 15 years","KIMMELSTIEL-WILSON nodule, thick membrane","Glucose, high GFR first","ACE or ARB, SGLT2, finerenone, semaglutide"],["AMYLOID","Old, TB, myeloma","Congo red","",""]]]},
"Minimal change relapse: protein 3+ for 3 days. Frequent: 2 or more in 6 months. Then levamisole, mycophenolate, ciclosporin, rituximab.",
"Commonest nephrotic cause: children {minimal change}; adults worldwide {diabetes} (secondary), membranous or FSGS (primary)."]],
["Rapidly progressive disease",[
{t:[["Type","IF","Example"],[["I (10 to 20%)","Linear","Anti-GBM"],["II (20 to 40%)","Granular","Lupus, post-strep, IgA"],["III (50% or more)","None","ANCA"]]]},
"Half the function lost in weeks. Pulse steroid + cyclophosphamide or rituximab, plus {plasma exchange} in anti-GBM. Do not wait for biopsy if lungs bleed."]],
["Blood in urine: sort it",[
{r:[["Red strip, no cells","Myoglobin or haemoglobin"],["Cells odd in shape, casts, protein","Kidney filter"],["Cells normal, clots","Below: stone, tumour, infection"],["Over 40 or smoker","CT urogram + cystoscopy"]]},
{x:"Days, not weeks, after a sore throat: IgA. One to three weeks: post-strep. C3 low: post-strep. C3 normal: IgA."}]]],
q:[
["Cola urine 2 days after a cold in a man of 20, C3 normal. It is","IgA nephropathy","Post-streptococcal","Lupus","MPGN","Same time as the infection."],
["Humps under the epithelial cells are seen in","Post-streptococcal disease","Membranous nephropathy","Minimal change","Diabetes","C3 is low and returns by 8 weeks."],
["A child of 4 with puffy face, protein 4+, no blood, normal pressure. Next","Start prednisolone","Kidney biopsy","Cyclophosphamide","ACE inhibitor only","Typical minimal change needs no biopsy."],
["Spike and dome with anti-PLA2R antibody is","Membranous nephropathy","FSGS","MPGN with double contours","Amyloid","Look for cancer and hepatitis B."],
["Nodules in the mesangium of a man with 15 years of diabetes are","Kimmelstiel-Wilson","Aschoff","Gamna-Gandy","Durck","Light chain disease can look alike."],
["Boy with blood in urine, hearing loss and a maternal uncle on dialysis has a fault in","Type IV collagen","Nephrin","Type I collagen","Fibrillin","Alport, usually COL4A5."],
["Sudden flank pain, blood in urine and rising creatinine in membranous disease means","Renal vein thrombosis","Stone","Pyelonephritis","Papillary necrosis","Antithrombin is lost in urine."],
["Pauci-immune crescents suggest","ANCA vasculitis","Anti-GBM disease","Lupus","IgA vasculitis","Little is seen on fluorescence."],
["Lowest and most lasting C3 is typical of","Membranoproliferative disease","Minimal change disease","IgA","Alport","C3 nephritic factor keeps the alternative path on."]
]};
FULL["renal-path"]={n:[
["Acute kidney injury",[
{t:[["","Prerenal","Acute tubular"],[["Urine sodium","Under 20","Over 40"],["FENa","Under 1%","Over 2%"],["Urine osmolality","Over 500","Under 350"],["BUN:creatinine","Over 20","10 to 15"],["Sediment","Clear, hyaline casts","MUDDY BROWN casts"]]]},
"On a diuretic use fractional {urea} (under 35% prerenal).",
{t:[["Tubular injury","Cause","Part"],[["Ischaemic","Shock","Patchy; straight proximal (S3), thick limb"],["Toxic","Aminoglycoside, cisplatin, amphotericin, contrast, myoglobin, ethylene glycol (oxalate)","Proximal, unbroken"]]]},
"Start, low urine (days to 3 weeks; potassium HIGH), high urine (potassium LOW), recovery.",
"Cortical necrosis: {abruption}, HUS, snake bite (India): no urine, may not recover."]],
["Tubule and interstitium",[
{t:[["Disease","Clue"],[["Acute interstitial nephritis","5 to 15 days after PENICILLIN, NSAID, PPI, rifampicin: fever, rash, EOSINOPHILS; white cell casts; stop drug, steroid"],["Acute pyelonephritis","E. coli; white cell casts; abscess; spares glomeruli"],["Emphysematous","Diabetes; gas"],["Chronic pyelonephritis","Reflux or stone; scar at POLES over blunt calyx; THYROIDIZATION"],["Xanthogranulomatous","Staghorn, Proteus; foam cells; bear paw; like cancer"],["Papillary necrosis","POSTCARD: Pyelonephritis, Obstruction, Sickle, TB, Cirrhosis, Analgesic, Renal vein, Diabetes; ring sign"],["Analgesic, Aristolochia (Balkan)","Urothelial cancer"],["Myeloma cast","Hard casts, giant cells"],["Urate, oxalate","Tumour lysis; ethylene glycol"],["CKD of unknown cause","Farm workers, Andhra (Uddanam), Sri Lanka"]]]}]],
["Vessels",[
{t:[["Benign nephrosclerosis","Malignant"],[["Hyaline arterioles, grainy surface","Onion skin, fibrinoid; FLEA BITTEN"],["Slow","Over 180/120 with eye and kidney damage; renin very high"]]]},
"Renal artery stenosis: {atheroma} at the mouth in old men; {fibromuscular dysplasia} (string of beads, mid) in young women: balloon works. Clue: creatinine up over 30% on ACE inhibitor, flash lung oedema."]],
["Cysts",[
{t:[["Disease","Gene","Clue"],[["ADPKD","PKD1 (16p, 85%, worse), PKD2","30 to 40 years; huge; hypertension, liver cysts, BERRY ANEURYSM, mitral prolapse; tolvaptan"],["ARPKD","PKHD1 (6p)","Baby; smooth big kidneys, radial cysts; HEPATIC FIBROSIS; Potter"],["Medullary sponge","","Stones, bouquet; harmless"],["Nephronophthisis","NPHP","Child; thirst; SMALL kidneys; eye; commonest gene cause of failure in children"],["Tubulointerstitial (UMOD)","Dominant","Gout early"],["Multicystic dysplastic","","Newborn mass; one side, no function"],["Dialysis","","Cancer risk"],["VHL, tuberous sclerosis","","Cancer; angiomyolipoma"]]]}]],
["Stones",[
{t:[["Stone","Share","Shape","X-ray","pH","Note"],[["Calcium oxalate","70 to 80%","Envelope, dumb-bell","White","Any","High urine Ca, low citrate; thiazide, citrate"],["Struvite","10 to 15%","Coffin lid","White, STAGHORN","ALKALINE","Proteus, urease; remove all"],["Uric acid","5 to 10%","Rhomboid, rosette","CLEAR (seen on CT)","ACID","Gout; alkalinise to 6.5"],["Cystine","1 to 2%","Hexagon","Faint","Acid","COLA; tiopronin"],["Indinavir","","","Not seen on CT","",""]]]},
"Test: {non-contrast CT}. Under 5 mm pass; 5 to 10 mm tamsulosin; over 10 mm: ureteroscopy, ESWL; over 2 cm: PCNL. Fever with block: {drain today}.",
"Do {not} cut dietary calcium; low calcium raises oxalate."]],
["Chronic kidney disease",[
{r:[["Fewer nephrons","The rest work harder and scar"],["Low erythropoietin","Normal-size anaemia"],["Phosphate up, FGF23 up, calcitriol down","Calcium falls, PTH rises: bone disease, vessel calcium"],["Acid, potassium","Late"],["Heart","Main cause of death"]]},
"Small shrunken kidneys, except: diabetes, amyloid, ADPKD, HIV, myeloma. Uraemia: pericarditis, asterixis, platelets that do not stick.",
"Hydronephrosis: thin cortex. {Post-obstruction} diuresis: replace half to two thirds of the loss."]]],
q:[
["Creatinine rises after 3 days of shock. FENa 3.4%, muddy brown casts. It is","Acute tubular injury","Prerenal","Glomerulonephritis","Obstruction","The straight proximal tubule suffers most."],
["Fever, rash, eosinophils and rising creatinine 10 days after starting a PPI. First step","Stop the drug","Steroid at once","Dialysis","Antibiotics","Steroid may follow if there is no early recovery."],
["Headache, thunderclap, in a man with big cystic kidneys. The gene is most often","PKD1","PKHD1","VHL","NPHP1","Berry aneurysm has burst."],
["Hexagonal crystals and stones since childhood point to","Cystinuria","Hyperoxaluria","Gout","Proteus infection","Transport fault of COLA."],
["A staghorn stone with urine pH 8 grew because of","Urease-making bacteria","Low citrate","High uric acid","Cystine","Struvite; mostly Proteus."],
["Stone not seen on plain X-ray but clear on CT, urine pH 5. Treat with","Potassium citrate","Thiazide","Low calcium diet","Ammonium chloride","Uric acid dissolves in alkaline urine."],
["Baby with smooth, big kidneys and little amniotic fluid may later have","Hepatic fibrosis","Berry aneurysm","Pancreatic cancer","Retinal angioma","ARPKD."],
["Flea bitten kidney is a sign of","Malignant hypertension","Benign hypertension","Diabetes","Amyloid","Also endocarditis, HUS and acute glomerulonephritis."],
["Woman of 28, blood pressure 170/110, bruit, beads on angiogram. Best treatment","Balloon angioplasty","Stent for all","ACE inhibitor for life only","Nephrectomy","Fibromuscular dysplasia responds well."]
]};
FULL["gu-tumours"]={n:[
["Kidney",[
{t:[["Type","Share","Gene","Slide"],[["CLEAR CELL","70 to 75%","VHL, 3p; sporadic too","Clear (fat, glycogen), thin vessels; proximal tubule; CAIX"],["Papillary","10 to 15%","MET, trisomy 7, 17; FH (hereditary leiomyoma)","Foam cells, psammoma; many, both sides; dialysis"],["Chromophobe","5%","Lost 1, Y; Birt-Hogg-Dube (FLCN)","Pale, halo; Hale colloidal iron; good"],["Collecting duct, medullary","Under 1%","SMARCB1; SICKLE TRAIT","Very bad"],["Oncocytoma","Benign","","Mahogany, central scar, mitochondria"],["Angiomyolipoma","Benign","TSC","FAT on CT; bleeds over 4 cm; everolimus"]]]},
"Risk: {smoking}, obesity, hypertension. Triad (blood, pain, lump) in 10%. Grows into the {renal vein and IVC}; left varicocele that does not empty; cannon ball lungs. Paraneoplastic: high Hb, calcium, fever, Stauffer (liver tests).",
"Partial nephrectomy to 7 cm. Spread: {nivolumab + ipilimumab}, or pembrolizumab + axitinib or lenvatinib; belzutifan (HIF-2) in VHL. Not chemotherapy or radiotherapy sensitive.",
"{Wilms}: 2 to 5 years, smooth lump; blastema, stroma, epithelium. WAGR, Denys-Drash, {Beckwith-Wiedemann}. Anaplasia is the bad sign. 90% cured. Neuroblastoma crosses the midline; Wilms usually does not."]],
["Bladder",[
"{Painless blood} in urine: cancer until proved otherwise. Urothelial 90%.",
{t:[["Risk",""],[["SMOKING","Main"],["Aniline dye, rubber","Naphthylamine"],["Cyclophosphamide",""],["Schistosoma, stone, catheter","SQUAMOUS"],["Urachus, exstrophy","Adenocarcinoma, dome"]]]},
{t:[["Path","Papillary","Flat"],[["Gene","FGFR3, HRAS","TP53, RB"],["Behaviour","Returns, seldom invades","CARCINOMA IN SITU: invades"]]]},
{t:[["Stage","Treat"],[["Ta, T1","TURBT + one dose of mitomycin or gemcitabine"],["High grade, in situ, T1","BCG into the bladder"],["T2 (MUSCLE) or more","Cisplatin chemo + durvalumab, cystectomy; or chemoradiation"],["Spread","ENFORTUMAB VEDOTIN + pembrolizumab; erdafitinib if FGFR3"]]]},
"The key question for the pathologist: is {muscularis propria} there, and is it invaded?"]],
["Prostate",[
{t:[["","Hyperplasia","Cancer"],[["Zone","TRANSITION","PERIPHERAL (back)"],["Feel","Smooth, rubbery","Hard, uneven"],["Slide","Glands with two layers, corpora amylacea","Small glands, NO BASAL layer, big nucleoli, nerve invasion"],["Stains","p63, HMWCK positive","p63 NEGATIVE, AMACR (racemase) positive"],["Before cancer?","No","High grade PIN"]]]},
{t:[["Gleason sum","Grade group"],[["6 or less","1"],["3 + 4","2"],["4 + 3","3"],["8","4"],["9, 10","5"]]]},
"PSA over 4, or density over 0.15, free PSA under 10 to 25%, fast rise. {MRI first (PI-RADS), then targeted biopsy}. Bone spread {sclerotic}, by Batson veins; ALP up. PSMA PET.",
"Group 1: {active surveillance}. Local: surgery or radiation. Spread: leuprolide or degarelix (give bicalutamide first to stop flare) + abiraterone, enzalutamide or darolutamide, with or without docetaxel; olaparib if BRCA; lutetium-PSMA. Small cell change: PSA low."]],
["Testis",[
{t:[["Tumour","Age","AFP","hCG","Clue"],[["SEMINOMA","30 to 40","NEVER","10 to 15% slight","Fried egg cells, lymphocytes; PLAP, OCT4, KIT; radiosensitive"],["Embryonal","20 to 30","May","May","Bleeds; CD30"],["YOLK SAC","Under 3 (child commonest)","HIGH","No","SCHILLER-DUVAL body; good in child"],["CHORIOCARCINOMA","20 to 30","No","VERY HIGH","Blood spread to lung, brain; tiny primary; breast swelling"],["Teratoma","Child benign, ADULT malignant","","","Three layers; not chemo sensitive"],["Leydig","Any","","","REINKE crystals; early puberty"],["Sertoli","","","","Carney, Peutz-Jeghers"],["LYMPHOMA","Over 60: commonest","","","Both sides, large B cell; brain"]]]},
"Risk: {undescended testis} (also the other side), Klinefelter, i(12p). Before: germ cell neoplasia in situ.",
"Lump: ultrasound, markers, CT, then {inguinal} orchidectomy. Never a needle or scrotal cut. Nodes: {para-aortic}. Freeze sperm. BEP chemotherapy: cure over 95%. A mass left after non-seminoma: remove."]],
["Penis and scrotum",[
"Penis: squamous; {HPV 16}, no circumcision, smegma, phimosis. Bowen (shaft), erythroplasia of Queyrat (glans), bowenoid papulosis. Nodes: groin.",
"{Buschke-Lowenstein}: giant wart, HPV 6, 11. Scrotum: chimney sweeps, first occupational cancer.",
{x:"Varicocele that appears suddenly on the left in a man over 40: scan the kidney."}]]],
q:[
["Clear cell kidney cancer is linked with loss of","VHL on 3p","MET on 7","FLCN","WT1","HIF then stays up and makes VEGF and erythropoietin."],
["Red blood in urine with no pain in a smoker of 60. Best next test","CT urogram and cystoscopy","Urine culture and wait","PSA","Ultrasound in 6 months","Bladder cancer must be excluded."],
["Prostate cancer usually starts in the","Peripheral zone","Transition zone","Central zone","Urethra","So it is felt on rectal examination and blocks late."],
["In prostate biopsy, which stain is lost in cancer?","p63","PSA","AMACR","NKX3.1","Basal cells vanish."],
["Boy of 2 with testis lump, AFP 4000. It is","Yolk sac tumour","Seminoma","Choriocarcinoma","Leydig tumour","Schiller-Duval bodies."],
["Commonest testicular tumour over 60 is","Lymphoma","Seminoma","Spermatocytic tumour","Teratoma","Diffuse large B cell."],
["High grade T1 bladder cancer after full resection should have","Intravesical BCG","No more treatment","Cystectomy in all","Radiotherapy only","It lowers return and progression."],
["Man of 30, hard testis lump. The right operation is","Inguinal orchidectomy","Scrotal biopsy","Needle aspiration","Scrotal orchidectomy","Scrotal cuts open a new lymph path."],
["Child of 3 with a smooth flank mass, missing irises. Gene region","11p13","3p25","13q14","17p13","WAGR syndrome, WT1 and PAX6."]
]};
FULL["female-path"]={n:[
["Vulva and vagina",[
{t:[["Lesion","Clue"],[["Lichen sclerosus","Thin, white, parchment; figure of 8; small cancer risk; clobetasol"],["Lichen simplex","Thick, itch"],["Condyloma","HPV 6, 11; koilocytes"],["HPV-type VIN","Young, 16, 18; basaloid cancer"],["Differentiated VIN","Old, lichen sclerosus, p53; keratinising cancer (70%)"],["Paget of vulva","Red, itchy; usually no cancer below (unlike breast); CK7+"],["Sarcoma botryoides","Girl under 5, grapes; cambium layer; desmin"],["Clear cell of vagina","Mother took DES; adenosis"]]]}]],
["Cervix",[
{r:[["HPV 16 (60%), 18","Infects basal cells at the TRANSFORMATION ZONE"],["90% clear in 2 years","The rest persist"],["E6 breaks p53, E7 frees E2F","p16 rises (block stain)"],["CIN 1 (LSIL)","Lower third; most go"],["CIN 2, 3 (HSIL)","Up to full; 30% of CIN 3 invade in 10 to 30 years"],["Invasion","Squamous 75 to 80%; adeno 20% (HPV 18)"]]},
"Risk: early sex, many partners, smoking, HIV, long pill use, many births. Koilocyte: wrinkled nucleus with halo.",
"Death is from {ureter block}: kidney failure.",
{t:[["FIGO 2018","Meaning","Treat"],[["IA1","3 mm deep or less","Cone or simple hysterectomy"],["IB1, IB2, IIA1","Up to 4 cm","Radical hysterectomy (OPEN) or radiation; simple may do if 2 cm or less"],["IB3 to IVA","Over 4 cm, parametrium (IIB), wall or hydronephrosis (IIIB), nodes (IIIC)","CISPLATIN + radiation, with pembrolizumab"],["IVB","Far","Chemo + pembrolizumab + bevacizumab"]]]},
"Screen: HPV test every 5 years from 30 (WHO: 30 to 49, twice by 35 and 45). India: {VIA} at 30 to 65 every 5 years, moving to HPV tests. HSIL: LLETZ. Vaccine at 9 to 14: WHO accepts {one dose}; WHO aim 90-70-90 by 2030."]],
["Endometrium",[
{t:[["","Type I (80%)","Type II"],[["Before","HYPERPLASIA, too much oestrogen","Thin, old; no hyperplasia"],["Type","ENDOMETRIOID","SEROUS, clear cell"],["Gene","PTEN, mismatch repair, KRAS","TP53, HER2"],["Outlook","Good","Bad; spreads like ovary"]]]},
"Risk: obesity, no births, PCOS, late menopause, {tamoxifen}, diabetes, granulosa tumour, Lynch. Protect: pill, births, smoking.",
"Four gene groups: {POLE} (best), unstable, no specific, {p53 abnormal} (worst). FIGO 2023 uses them.",
"Hyperplasia without atypia: 1 to 3%; {with atypia (EIN): 25 to 30%}: hysterectomy, or progestin (IUS) if she wants children.",
"Bleeding after menopause: ultrasound; over {4 mm} take a biopsy. Treat: hysterectomy, both tubes and ovaries, sentinel nodes; dostarlimab or pembrolizumab + carboplatin-paclitaxel for advanced."]],
["Muscle and misplaced lining",[
{t:[["Lesion","Clue"],[["Fibroid (leiomyoma)","Commonest tumour; oestrogen; whorls; MED12; RED degeneration in pregnancy; hardly ever turns malignant"],["Leiomyosarcoma","New; 10 or more mitoses, necrosis, atypia; lung"],["Adenomyosis","Glands in muscle over 2.5 mm; round, soft, tender uterus; heavy pain"],["Endometriosis","Ovary (chocolate cyst), pouch of Douglas; two of: glands, stroma, iron; retrograde flow; clear cell and endometrioid cancer"],["Polyp","Tamoxifen; bleeding"]]]}]],
["Placenta and moles",[
{t:[["Feature","Complete mole","Partial mole"],[["Set","46,XX (90%), all FATHER's","69,XXY: two sperm + egg"],["Fetus","None","Parts"],["Villi","All swollen","Some"],["p57","NEGATIVE","Positive"],["hCG","Very high (over 100,000)","Slight"],["Uterus","Big for dates; theca lutein cysts","Small"],["Needs chemo later","15 to 20%","Under 5%"]]]},
"Snowstorm. Suction, never induction. Follow hCG weekly to normal, then monthly (partial: 1 month; complete: up to 6 months in most guidelines, 3 in some newer ones), with contraception.",
"{Choriocarcinoma}: no villi; blood spread to {lung} (cannon balls), vagina, brain. After mole 50%, abortion 25%, normal birth 22%. FIGO score 0 to 6: {methotrexate}; 7 or more: {EMA-CO}. Cure over 90%.",
"Placental site tumour: hPL high, hCG low; surgery."]]],
q:[
["HPV E7 acts on","RB","p53","p16","MYC","E2F is freed, and p16 rises as a marker."],
["Death in cervical cancer is most often from","Kidney failure","Brain spread","Lung spread","Liver failure","Tumour blocks both ureters."],
["Hydronephrosis from cervical cancer makes it at least stage","IIIB","IIB","IVA","IB3","Treat with chemoradiation."],
["The gene most often lost in endometrioid cancer is","PTEN","TP53","BRCA1","VHL","TP53 is for the serous type."],
["Bleeding at 62, lining 9 mm. Next step","Endometrial biopsy","Repeat scan in 6 months","Hysterectomy","Progesterone","Over 4 mm needs tissue."],
["A mole with no fetal parts, p57 negative. Its chromosomes come from","The father only","The mother only","Both, equally","Two eggs and one sperm","Empty egg fertilised by one sperm that doubles, or by two."],
["Breathless woman 3 months after a mole, cannon ball lungs, hCG 90,000. Next","Chemotherapy without biopsy","Biopsy of the lung lesion first","Hysterectomy","Radiotherapy","Biopsy may bleed badly; hCG is enough."],
["Grape-like mass at the vagina of a girl of 3 is","Embryonal rhabdomyosarcoma","Clear cell carcinoma","Polyp","Yolk sac tumour","Sarcoma botryoides."],
["Hyperplasia with atypia in a woman of 50 who has completed her family. Best treatment","Hysterectomy","Repeat biopsy in a year","Oral contraceptive","Tamoxifen","Up to 4 in 10 already have cancer."]
]};
FULL["ovary-path"]={n:[
["Simple cysts",[
{t:[["Cyst","Clue"],[["Follicular","Commonest; under 8 to 10 cm; goes in 1 to 3 cycles"],["Corpus luteum","Bleeds, late period"],["Theca lutein","hCG high: mole, twins; both sides"],["PCOS","20 or more follicles; LH up; insulin"],["Chocolate","Endometriosis"]]]}]],
["Three families",[
{t:[["Origin","Share","Age"],[["SURFACE EPITHELIUM","65 to 70%; 90% of cancers","Over 20, mostly over 50"],["GERM CELL","15 to 20%","Under 25"],["Sex cord and stroma","5 to 10%","All"],["Metastasis","5%",""]]]}]],
["Epithelial tumours",[
{t:[["Type","Like","Clue"],[["SEROUS","Tube","Commonest cancer; both sides; PSAMMOMA; HIGH GRADE: TP53, BRCA, from the TUBE (STIC); low grade: KRAS, BRAF"],["MUCINOUS","Gut, cervix","Huge, one side; KRAS; both sides or under 10 cm: look for bowel"],["ENDOMETRIOID","Endometrium","Endometriosis, Lynch; second cancer in uterus"],["CLEAR CELL","","Hobnail; endometriosis; clots, high calcium; resists platinum"],["BRENNER","Bladder","Coffee bean nuclei; mostly benign"]]]},
"{Borderline}: atypia, no invasion of stroma; young; very good outlook.",
"Risk up: many ovulations, no births, BRCA1 (40%), BRCA2 (15 to 20%), endometriosis. Down: {pill, births, breastfeeding, tied or removed tubes}.",
"Spreads by {seeding}: omentum cake, right diaphragm. CA-125 (85% late, 50% early). Remove all visible, then carboplatin + paclitaxel, bevacizumab; {olaparib or niraparib} to keep. Stage III at diagnosis in most. BRCA1 carriers: remove tubes and ovaries at 35 to 40."]],
["Germ cell tumours",[
{t:[["Tumour","Marker","Clue"],[["MATURE TERATOMA (dermoid)","","Commonest under 20 to 30; Rokitansky knob, hair, teeth; TORSION; 1% squamous cancer; struma ovarii (thyroid)"],["IMMATURE TERATOMA","AFP slight","Neural tissue decides grade"],["DYSGERMINOMA","LDH, PLAP; hCG 5%","Like seminoma; commonest malignant; Turner mosaics with Y; radiosensitive; both sides 10 to 15%"],["YOLK SAC","AFP","Schiller-Duval; fast"],["CHORIOCARCINOMA","hCG",""],["Gonadoblastoma","","Y chromosome: remove both gonads"]]]},
"Young: keep the uterus and other ovary. BEP: over 90% cure."]],
["Sex cord and stroma",[
{t:[["Tumour","Makes","Clue"],[["GRANULOSA cell","OESTROGEN, inhibin","CALL-EXNER bodies, coffee bean nuclei; FOXL2; early puberty, endometrial cancer; returns after 20 years"],["Thecoma","Oestrogen","Yellow, benign"],["FIBROMA","None","MEIGS: ascites + RIGHT pleural fluid; Gorlin"],["SERTOLI-LEYDIG","TESTOSTERONE","DICER1; deep voice"],["Steroid cell","Testosterone",""]]]}]],
["Spread to the ovary, and a scoring sheet",[
"{Krukenberg}: both sides, signet ring, mucin; stomach first, then colon, breast.",
{t:[["Marker","Tumour"],[["CA-125","Serous"],["CEA, CA 19-9","Mucinous"],["AFP","Yolk sac"],["hCG","Choriocarcinoma"],["LDH","Dysgerminoma"],["Inhibin B, AMH","Granulosa"],["Testosterone","Sertoli-Leydig"]]]},
"{RMI} = ultrasound score (0, 1, 3) x menopause (1 or 3) x CA-125. Over 200: cancer centre. Bad on scan: solid, both sides, ascites, thick walls, flow. IOTA rules.",
{x:"Never drain or needle a suspicious ovarian cyst: spill raises stage from IA to IC."},
{p:"The outer ovary tears at every ovulation, and the open end of the tube lies on it. Early cancer cells from the tube fall there. That is why fewer ovulations and removal of the tubes both lower the risk."}]]],
q:[
["High grade serous cancer mostly arises from the","Fimbrial end of the tube","Ovarian stroma","Endometrium","Peritoneum only","STIC lesions with TP53 mutation."],
["Girl of 17 with a fast growing ovarian mass and AFP 9000. It is","Yolk sac tumour","Dysgerminoma","Dermoid","Granulosa tumour","Schiller-Duval bodies."],
["Call-Exner bodies and a thick endometrium at 58 suggest","Granulosa cell tumour","Fibroma","Brenner tumour","Krukenberg tumour","Biopsy the endometrium too."],
["Ovarian fibroma with ascites and right pleural fluid is","Meigs syndrome","Budd-Chiari syndrome","Ovarian hyperstimulation","Krukenberg tumour","All clears after removal."],
["Commonest ovarian tumour complication in a woman of 22 with a dermoid is","Torsion","Rupture","Cancer","Infection","Fat makes it heavy and mobile."],
["Signet ring cells in both ovaries. Look first at the","Stomach","Lung","Kidney","Thyroid","Krukenberg tumour."],
["Which lowers the risk of ovarian cancer most reliably?","Combined pill for 5 years or more","Clomiphene","Hormone therapy after menopause","Talc","By up to half, lasting for decades."],
["Ovarian mass, LDH very high, lymphocytes among large clear cells, age 19. Spread is best treated with","BEP chemotherapy","Carboplatin alone","Tamoxifen","Hysterectomy only","Dysgerminoma; fertility is saved."],
["Coffee bean nuclei in urothelium-like nests are found in","Brenner tumour","Serous tumour","Clear cell tumour","Dysgerminoma","Granulosa cells also have them, but with follicles."]
]};
FULL["breast-path"]={n:[
["Lump by age",[
{t:[["Age","Likely"],[["Under 30","Fibroadenoma"],["30 to 50","Fibrocystic change, cyst"],["Over 50","CANCER"]]]},
"{Triple test}: examination, imaging (ultrasound under 35 to 40, mammogram above), {core biopsy}. All must agree."]],
["Not cancer",[
{t:[["Lesion","Clue"],[["Mastitis","Feeding, Staph; keep feeding; cloxacillin; drain by needle"],["Periductal (Zuska)","SMOKER; fistula at areola"],["Duct ectasia","Old, green thick discharge; plasma cells"],["Fat necrosis","Injury; calcium; looks like cancer"],["Granulomatous mastitis","Young mother, India; exclude TB; Corynebacterium"],["FIBROADENOMA","Mouse; MED12; popcorn calcium"],["PHYLLODES","40s; leaf-like; big; wide cut; malignant type goes to LUNG by blood"],["INTRADUCTAL PAPILLOMA","BLOODY discharge, one duct"],["Gynaecomastia","Cirrhosis, spironolactone, Klinefelter"]]]},
{t:[["Change","Risk of cancer"],[["Cyst, apocrine","None"],["Usual hyperplasia, sclerosing adenosis, papilloma","1.5 to 2 times"],["ATYPICAL hyperplasia","4 to 5"],["In situ","8 to 10"]]]}]],
["In situ",[
{t:[["","Ductal (DCIS)","Lobular (LCIS)"],[["Mammogram","MICROCALCIUM","Nothing"],["E-cadherin","Present","LOST"],["Later cancer","Same place","EITHER breast"],["Treat","Cut out + radiation","Watch, tamoxifen"],["Worst","Comedo","Pleomorphic"]]]},
"{Paget of nipple}: eczema of the {nipple first}, large clear cells, CK7, HER2+; cancer below in nearly all."]],
["Invasive cancer",[
{t:[["Type","Clue"],[["No special type (ductal) 70 to 80%","Hard, gritty"],["LOBULAR 10%","SINGLE FILE, both sides, spreads to gut, meninges, ovary; no E-cadherin"],["Medullary pattern","BRCA1, lymphocytes, triple negative; good"],["Mucinous","Old, jelly; good"],["Tubular","Best"],["INFLAMMATORY","PEAU D'ORANGE: tumour in skin LYMPHATICS; T4d"],["Male","BRCA2, Klinefelter"]]]},
{t:[["Group","ER, PR","HER2","Ki-67","Drugs"],[["Luminal A (40 to 50%)","+","-","Low","Endocrine"],["Luminal B","+","+ or -","High","Endocrine + chemo; CDK4/6 inhibitor"],["HER2","-","+","High","TRASTUZUMAB + PERTUZUMAB + chemo; trastuzumab deruxtecan"],["Basal (triple negative)","-","-","High","Chemo + PEMBROLIZUMAB; olaparib if BRCA; sacituzumab"]]]},
"HER2 3+ is positive; 2+ needs {FISH}; 1+ is HER2-low (deruxtecan if spread). India: younger (about 10 years) and more {triple negative (about 30%)}."]],
["Risk and outlook",[
{t:[["Risk",""],[["Greatest","Female sex, age, BRCA1 (70%), BRCA2 (65 to 70%), TP53, chest radiation"],["Moderate","First birth after 30, no births, early menarche, late menopause, dense breast, obesity after menopause, alcohol, combined HRT"],["Protects","Breastfeeding, births, exercise"]]]},
{t:[["Outlook","Order"],[["1","AXILLARY NODES (without distant spread)"],["2","Size"],["3","Grade (Nottingham: tubules, nuclei, mitoses)"],["4","ER, HER2"],["5","Vessel invasion, age"]]]},
"Nottingham index = 0.2 x size (cm) + node score + grade."]],
["Treatment map",[
{r:[["Small, clinically no nodes","Wide cut + SENTINEL NODE + radiation = mastectomy in survival"],["Sentinel 1 or 2 positive","No full clearance if radiation is planned"],["T2 or more HER2 or triple negative","Drugs FIRST, then surgery"],["ER positive","Tamoxifen before menopause (5 to 10 years; with ovarian suppression if high risk); LETROZOLE after"],["Oncotype DX","ER+, HER2-: who can skip chemo"],["Bone","Zoledronate, denosumab"]]},
"Tamoxifen: clots, {endometrial cancer}, fewer fractures. Aromatase inhibitor: {fractures}, joint pain. Trastuzumab: heart, reversible; echo every 3 months. Doxorubicin: heart, for good.",
"Screen: mammogram every 2 years 40 to 74 (US); BRCA: MRI from 25 to 30. India: clinical breast examination at 30 to 65 every 5 years."]]],
q:[
["Bloody discharge from one nipple duct in a woman of 42. Commonest cause","Intraductal papilloma","Invasive ductal cancer","Duct ectasia","Prolactinoma","Cancer must still be excluded by imaging and removal."],
["Single-file tumour cells lacking E-cadherin are","Invasive lobular carcinoma","Ductal carcinoma","Tubular carcinoma","Medullary carcinoma","CDH1 loss."],
["Best single guide to outlook with no distant spread is","Axillary node status","Age at the first birth","Ki-67","Side","Number of nodes also counts."],
["Peau d'orange is caused by tumour in the","Dermal lymphatics","Cooper ligaments","Nipple ducts","Axillary vein","Cooper ligaments cause dimples."],
["HER2 score is 2+. Next step","FISH","Start trastuzumab","Call it negative","Repeat mammogram","Gene copy number decides."],
["Leaf-like large breast lump in a woman of 45. Treat with","Wide excision","Simple shelling out","Axillary clearance","Tamoxifen","Phyllodes returns if margins are narrow; nodes are rarely involved."],
["Grouped fine calcium on mammogram, no lump. Biopsy shows comedo necrosis within ducts. This is","DCIS","LCIS","Fibroadenoma","Fat necrosis","Basement membrane is whole."],
["Woman of 66, ER positive. Preferred endocrine drug","Letrozole","Tamoxifen first always","Goserelin","Clomiphene","Most oestrogen after menopause comes from aromatase in fat."],
["Before trastuzumab the test needed is","Echocardiogram","Lung function","Eye examination","Audiogram","It can weaken the heart, mostly reversibly."]
]};
