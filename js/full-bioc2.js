/* Full notes, Biochemistry: more depth for sugar, fats and enzymes, then nitrogen, genes, vitamins. */
(function(){const add=(id,...s)=>FULL[id].n.push(...s);
add("protein-bc",["Haemoglobin and myoglobin as proteins",[
"Myoglobin: one chain, one haem, a {hyperbolic} curve, P50 about 3 mmHg. It stores oxygen in muscle.",
"Haemoglobin: four chains, {sigmoid} curve. T (tense) form has low affinity, R (relaxed) form high. CO2, H+ and 2,3-BPG hold it in T.",
"The {proximal histidine (F8)} binds iron. The distal histidine (E7) steadies oxygen and weakens the grip of carbon monoxide.",
{t:[["Variant","Change","Effect"],[["HbS","Beta 6: glutamate to valine","Sticky when oxygen is low; sickling"],["HbC","Beta 6: glutamate to lysine","Mild haemolysis, target cells, crystals"],["HbE","Beta 26: glutamate to lysine","Thin, like mild thalassaemia; common in north-east India"],["HbM","Histidine to tyrosine near haem","Iron stays ferric: blue skin"],["HbA1c","Glucose on the beta chain N-terminal valine","Tracks blood glucose"]]]},
"On an alkaline gel, from fastest to slowest: {A, F, S, C}. HbS has lost negative charge, HbC has lost more.",
{p:"Valine is oily. On the outside of deoxygenated HbS it fits a pocket on the next molecule, and long stiff fibres form. HbF does not fit, so hydroxyurea helps by raising HbF."}]]);
add("enzyme-bc",["Working a Lineweaver-Burk question",[
{r:[["Find the y intercept","It is 1/Vmax. If it moves up, Vmax fell."],["Find the x intercept","It is -1/Km. If it moves towards zero, Km rose."],["Look at the crossing point","On the y axis: competitive. On the x axis: non-competitive. Nowhere: uncompetitive."],["Check the drug","A competitive drug lowers potency; a non-competitive one lowers efficacy."]]},
"Example: the normal line cuts y at 0.02 and x at -0.1. So Vmax is {50} and Km is {10}. With the drug it cuts y at 0.02 and x at -0.05. Km is now 20 and Vmax is still 50: a {competitive} inhibitor.",
{t:[["Drug","Enzyme","How it blocks"],[["Methotrexate","Dihydrofolate reductase","Competitive"],["Allopurinol","Xanthine oxidase","Suicide (turned to oxypurinol)"],["Aspirin","Cyclo-oxygenase","Acetylates it for good"],["Omeprazole","H/K ATPase","Bond with sulphur, for good"],["Disulfiram","Aldehyde dehydrogenase","For good"],["Fomepizole","Alcohol dehydrogenase","Competitive"],["5-fluorouracil","Thymidylate synthase","Suicide"]]]},
"{Isoenzymes} do the same job with different structure. {Zymogens} are inactive until cut: pepsinogen, trypsinogen, clotting factors."]]);
add("glycolysis",["Three cases that test the pathway",[
{h:"Case 1: the long-distance runner"},
"A sprinter makes lactate because NADH is formed faster than mitochondria can use it. Lactate dehydrogenase gives NAD back, so step 6 can go on. The lactate goes to the liver ({Cori}) and heart, which burns it.",
{h:"Case 2: high anion gap with no ketones"},
{t:[["Lactic acidosis","Cause"],[["Type A: too little oxygen","Shock, severe anaemia, carbon monoxide, fits"],["Type B: enough oxygen","Metformin with kidney failure, liver failure, thiamine lack, leukaemia, cyanide, linezolid, some HIV drugs"]]]},
{h:"Case 3: the jaundiced student who ate beans"},
"Anaemia, dark urine, bite cells. {Heinz bodies} need a supravital stain (crystal violet). In India three variants make up most cases: {Mediterranean} (severe, common in cities), {Orissa} (milder, the main one in tribal groups) and {Kerala-Kalyan}. The African A- form is also milder, because {young} red cells still have enzyme.",
{p:"In the A- form the attack stops by itself after the old cells are gone. In the Mediterranean form even young cells lack enzyme, so haemolysis can go on."},
"Before {primaquine or tafenoquine} for vivax malaria, test G6PD. It is not given in pregnancy."]]);
add("tca-bc",["Counting ATP without mistakes",[
{t:[["Fuel","Steps","ATP (new count)"],[["Glucose, full","2 + 2 NADH outside (3 to 5) + 5 (PDH) + 20 (cycle)","30 to 32"],["Pyruvate","2.5 + 10","12.5"],["Lactate","2.5 (LDH, by malate shuttle) + 12.5","15"],["Acetyl-CoA","3 NADH + 1 FADH2 + 1 GTP","10"],["Palmitate","7 x 4 + 8 x 10 - 2","106"],["Glutamate to CO2","From alpha-ketoglutarate, twice through","about 20 or more"]]]},
"New values: NADH 2.5, FADH2 1.5. Old values: 3 and 2. Exam options show which is wanted: {30 or 32} against {36 or 38}."]],
["Moving things across the inner membrane",[
"NADH cannot cross. Two shuttles carry its electrons.",
{t:[["Shuttle","Where","Delivers"],[["Malate-aspartate","Liver, heart, kidney","NADH: 2.5 ATP"],["Glycerol 3-phosphate","Brain, white muscle","FADH2: 1.5 ATP"]]]},
"ADP goes in and ATP out by a {translocase} (blocked by atractyloside). Pyruvate and phosphate enter with protons.",
"Oxygen use is set by {ADP}: more work, more ADP, more oxygen. This is respiratory control.",
{p:"Isoniazid, alcohol and poor diet can take away several helpers at once. That is why a drinker may have lactic acidosis, Wernicke disease, pellagra and neuropathy together."},
"{Wernicke}: confusion, eye movement loss, ataxia (all three in only a minority). {Korsakoff}: lost new memory, made-up stories. Give thiamine by vein at once, without waiting for tests."]]);
add("gluco-bc",["Insulin signal, step by step",[
{r:[["Insulin binds","Alpha chains outside, beta chains cross the membrane"],["Tyrosine kinase","The receptor phosphorylates itself and IRS-1"],["PI3 kinase and Akt","GLUT4 to the surface, glycogen synthase on (GSK-3 off), protein made"],["Ras and MAP kinase","Growth"]]},
"{Insulin resistance}: serine phosphorylation of IRS-1 by free fatty acids and cytokines.",
"{AMPK} is the fuel gauge: high AMP turns on fat burning and glucose uptake, turns off building. Metformin and exercise raise it.",
{t:[["Pathway","Rate-limiting enzyme"],[["Glycolysis","PFK-1"],["Gluconeogenesis","Fructose 1,6-bisphosphatase"],["Citric acid cycle","Isocitrate dehydrogenase"],["Glycogen making","Glycogen synthase"],["Glycogen breakdown","Glycogen phosphorylase"],["Pentose path","G6PD"],["Fatty acid making","Acetyl-CoA carboxylase"],["Fatty acid burning","CPT I"],["Ketones","HMG-CoA synthase"],["Cholesterol","HMG-CoA reductase"],["Bile acids","7-alpha-hydroxylase"],["Urea","CPS I"],["Haem","ALA synthase"],["Purine","PRPP amidotransferase"],["Pyrimidine","CPS II"]]]},
{x:"This table alone answers a question in most papers. Say it aloud once a week."},
"{Both} places, cytosol and mitochondria: haem, urea, gluconeogenesis. {HUG takes two}."]]);
add("gsd",["Why each sign appears",[
{t:[["Sign","Reason"],[["Fasting low glucose","Liver cannot send glucose out (0, I, III, VI)"],["Fits in the morning","Night fast is the longest"],["Big liver","Stored glycogen and fat"],["Hyperuricaemia","More purine made, and lactate blocks its exit"],["Bleeding in type I","Platelets work poorly when metabolism is out of control"],["Cramps","No ATP from muscle glycogen in the first minutes"],["Dark urine","Myoglobin from broken muscle"],["Thick heart","Glycogen in lysosomes (Pompe) or cytosol (III, PRKAG2)"]]]},
"The same enzyme serves {both} glycogen breakdown and gluconeogenesis in type I. So a type I child gets low glucose within {3 to 4 hours}, while type III and VI children can still make glucose from amino acids and manage longer."]],
["Tests in the right order",[
{r:[["Glucose, lactate, ketones, uric acid, triglyceride, CK during a low","The pattern gives the type"],["Ultrasound and echo","Liver, kidney, heart"],["Gene panel","First-line test now"],["Enzyme test or biopsy","If genes are unclear"]]},
"Glucagon after a meal raises glucose in type III (outer branches can be used) but {not} after a fast. In type I it never does.",
"Liver transplant is used in type IV, and in type I with poor control or many adenomas.",
{p:"Sucrose and fructose are cut in type I because they enter below the block and end up as lactate, uric acid and fat."}]]);
add("fattyacid-bc",["Working out the ATP of a fatty acid",[
{r:[["Count carbons","Palmitate 16, stearate 18"],["Turns","Half the carbons minus 1: 7 or 8"],["Acetyl-CoA","Half the carbons: 8 or 9"],["ATP","Turns x 4 + acetyl-CoA x 10"],["Subtract 2","For activation"]]},
"Palmitate: 28 + 80 - 2 = {106}. Stearate: 32 + 90 - 2 = {120}."]],
["Fatty acids by name",[
{t:[["Acid","Carbons : double bonds","Note"],[["Palmitic","16:0","First made in the body"],["Stearic","18:0",""],["Oleic","18:1 (n-9)","Olive, mustard oil"],["Linoleic","18:2 (n-6)","Essential; sunflower, safflower oil"],["Alpha-linolenic","18:3 (n-3)","Essential; flax, mustard oil"],["Arachidonic","20:4 (n-6)","Source of prostaglandins"],["EPA, DHA","20:5, 22:6 (n-3)","Fish; DHA for brain and retina"],["Trans","From partly hydrogenated oil","Raises LDL, lowers HDL"]]]},
"Cis bonds bend the chain and make fats liquid. {Iodine number} measures double bonds. {Saponification number} is higher for shorter chains.",
"Rancid fat is oxidised; vitamin E protects.",
{p:"In long fasting and ketoacidosis fat gives ketones because oxaloacetate has been pulled away to make glucose. With little oxaloacetate, acetyl-CoA cannot enter the cycle."}]]);
add("cholest-bc",["Steroid and bile paths from cholesterol",[
{t:[["Product","First step","Point"],[["Steroid hormones","Side-chain cleavage enzyme (CYP11A1), carried in by StAR","ACTH and LH speed StAR"],["Bile acids","7-alpha-hydroxylase","Bile acids switch it off by FXR"],["Vitamin D","7-dehydrocholesterol in skin","UVB light"]]]},
"The liver joins bile acids to {glycine or taurine} (3 : 1), which makes them better detergents."]],
["Reading a lipid profile",[
{r:[["Look at triglyceride first","Over 500: pancreatitis risk"],["LDL over 190","Think familial disease; look at tendons and relatives"],["Exclude other causes","Hypothyroid (LDL), nephrotic, cholestasis, diabetes, alcohol, steroids, retinoids"],["Judge total risk","Age, pressure, smoking, diabetes, family"],["Treat to target","Very high risk: LDL under 55 to 70 mg/dL"]]},
"{Non-HDL cholesterol} = total minus HDL. It needs no fasting and counts all harmful particles. Goal is LDL goal + 30.",
"{Lipid Association of India} sets lower goals than most (LDL under 50 in very high risk), as heart disease comes about ten years earlier in Indians."]]);
add("lysosome-bc",["Reach the diagnosis in four questions",[
{r:[["Is there a cherry-red spot?","Yes: Tay-Sachs, Sandhoff, Niemann-Pick, GM1"],["Are liver and spleen big?","No: Tay-Sachs. Yes: the others, and Gaucher (no spot)"],["Is there white matter disease?","Krabbe (irritable, stiff, optic atrophy) or metachromatic"],["Is it an adult with pain and kidney disease?","Fabry"]]},
"{Gaucher}: type 1 no brain disease; type 2 infant, fatal; type 3 slower brain disease. Ferritin, ACE and chitotriosidase are raised. A single GBA1 gene fault raises the risk of {Parkinson disease}.",
"{Niemann-Pick C} is different: cholesterol cannot leave the lysosome (NPC1). Clues: upward gaze palsy, falls with laughter, slow liver disease."]],
["What the enzymes break",[
{t:[["Sugar chain","Found in","Broken badly in"],[["Dermatan sulfate","Skin, valves, vessels","Hurler, Hunter, Maroteaux-Lamy"],["Heparan sulfate","Membranes, brain","Hurler, Hunter, Sanfilippo"],["Keratan sulfate","Cornea, cartilage","Morquio"],["Hyaluronic acid","Joint fluid, vitreous","The only one with no sulfate and no protein core"],["Chondroitin sulfate","Cartilage, bone","The most plentiful"],["Heparin","Mast cells","The only one inside cells; most negative"]]]},
{p:"Heparan sulfate matters to the brain, so types that store it (I, II, III) harm the mind. Morquio stores keratan sulfate, so the mind is normal and the skeleton is not."},
"{Neuronal ceroid lipofuscinosis} (Batten): fits, blindness and loss of skills; granules in cells. Cystinosis: cystine crystals in cornea and Fanconi syndrome; give cysteamine.",
"Newborn and first-year signs that should raise the thought: hydrops, coarse face, hernias in both groins, large tongue, repeated ear infections, kyphosis."]]);
})();
FULL["amino-bc"]={n:[
["Moving the amino group",[
{r:[["Transamination","Amino acid + alpha-ketoglutarate gives keto acid + glutamate. Needs B6."],["Glutamate dehydrogenase","Frees ammonia in the liver mitochondria. ADP on, GTP off."],["Transport","Glutamine from most tissues, alanine from muscle"],["Glutaminase","Frees ammonia in gut, kidney"],["Urea cycle","Liver"]]},
"Not transaminated: {lysine, threonine, proline}.",
"{Glucose-alanine (Cahill) cycle}: muscle sends alanine, the liver returns glucose.",
"A gain fault of glutamate dehydrogenase (no GTP brake) gives low glucose with high ammonia after protein."]],
["Phenylalanine and tyrosine",[
{r:[["Phenylalanine","Hydroxylase + BH4"],["Tyrosine","Tyrosine hydroxylase + BH4 (rate-limiting)"],["DOPA","Decarboxylase + B6"],["Dopamine","Beta hydroxylase + vitamin C, copper"],["Noradrenaline","PNMT + SAM"],["Adrenaline",""]]},
{t:[["Disease","Enzyme","Clues"],[["Phenylketonuria","Phenylalanine hydroxylase (or BH4)","Mousy smell, fair, eczema, low mind if untreated; screen after 24 to 48 h of milk"],["Alkaptonuria","Homogentisate oxidase","Urine turns black on standing, dark ear and sclera, arthritis; nitisinone"],["Tyrosinaemia I","Fumarylacetoacetate hydrolase","Cabbage smell, liver failure, liver cancer; nitisinone"],["Tyrosinaemia II","Tyrosine aminotransferase","Corneal ulcers, thick palms"],["Albinism","Tyrosinase (OCA1), P gene (OCA2)","No melanin, poor sight, skin cancer"]]]},
"PKU treatment: low phenylalanine, {tyrosine becomes essential}, no aspartame. Sapropterin helps some; pegvaliase in adults.",
"{Maternal PKU}: small head, heart defects, low mind in a baby who may not have PKU. Control must start {before} conception."]],
["Sulphur amino acids",[
{r:[["Methionine","+ ATP gives SAM"],["SAM","Gives its methyl group: the universal donor"],["Homocysteine","Back to methionine: methionine synthase with B12 and folate"],["Or to cystathionine","Cystathionine beta synthase with B6"],["Cysteine","Glutathione, taurine"]]},
{t:[["Feature","Homocystinuria","Marfan"],[["Lens","Down and in","Up and out"],["Mind","Often low","Normal"],["Clots","Yes","No"],["Aorta","Rare","Root widening, tear"],["Joints","Stiff","Loose"],["Inheritance","Recessive","Dominant"]]]},
"Treat: {B6} (about half respond), folate, B12, betaine, low methionine.",
"{Cystinuria}: tubule cannot take back {COLA}: cystine, ornithine, lysine, arginine. Hexagonal crystals, stones. Test: cyanide-nitroprusside. Treat: water, alkali, tiopronin."]],
["Branched chain and others",[
{t:[["Disease","Fault","Clues"],[["Maple syrup urine disease","Branched chain ketoacid dehydrogenase (B1)","Burnt sugar smell, poor feeding and stiffness in week 1; high leucine"],["Methylmalonic acidaemia","Mutase (B12)","Acidosis, ketones, high ammonia, low cells"],["Propionic acidaemia","Propionyl-CoA carboxylase (biotin)","Same picture"],["Isovaleric acidaemia","Isovaleryl-CoA dehydrogenase","Sweaty feet smell"],["Hartnup","Neutral amino acid transport","Pellagra-like rash, ataxia; niacin"],["Nonketotic hyperglycinaemia","Glycine cleavage","Fits, hiccups in a newborn"]]]},
"{Dinitrophenylhydrazine} test is positive in maple syrup urine disease; {ferric chloride} is green in PKU."]],
["What amino acids become",[
{t:[["From","Product"],[["Tryptophan","Serotonin, melatonin, niacin (60 mg gives 1 mg)"],["Glycine","Haem, creatine, purine, glutathione"],["Arginine","Nitric oxide, urea, creatine"],["Glutamate","GABA (B6), glutathione"],["Histidine","Histamine (B6)"],["Tyrosine","Catecholamines, thyroid hormone, melanin"],["Methionine","SAM, cysteine"]]]},
"{Creatine} = glycine + arginine + SAM. {Glutathione} = glutamate + cysteine + glycine.",
"Catecholamines end as {VMA}; dopamine as {HVA}; serotonin as {5-HIAA}. Best test for phaeochromocytoma: plasma free or urine {metanephrines}.",
{p:"Isoniazid uses up B6, so GABA falls and fits follow. Pyridoxine by vein is the antidote."}]],
["Sick newborn: think in this order",[
{r:[["Well at birth, then drowsy, vomiting at 2 to 5 days","Take glucose, blood gas, ammonia, lactate, ketones"],["High ammonia, no acidosis","Urea cycle"],["Acidosis with ketones, high ammonia","Organic acidaemia"],["Odd smell, near-normal gas, stiffness","Maple syrup urine disease"],["Stop protein, give 10% glucose","Then look for the exact enzyme"]]},
{x:"A baby treated for sepsis who does not improve needs an ammonia level. Time in coma decides the outcome."}]]],
q:[
["A fair child with eczema, slow learning and a mousy smell. Which amino acid becomes essential?","Tyrosine","Tryptophan","Cysteine","Glycine","It cannot be made from phenylalanine in PKU."],
["Urine turns black on standing. The missing enzyme is","Homogentisate oxidase","Tyrosinase","Phenylalanine hydroxylase","Fumarylacetoacetate hydrolase","Alkaptonuria: dark cartilage and early arthritis follow."],
["Tall boy, lens displaced downwards, low mind, deep vein clot. The likely treatment is","Vitamin B6","Vitamin B1","Beta blocker only","Copper","Homocystinuria. About half respond to pyridoxine."],
["Hexagonal crystals in urine are made of","Cystine","Uric acid","Oxalate","Struvite","Cystinuria: transport fault for cystine, ornithine, lysine, arginine."],
["Which amino acid is not transaminated?","Lysine","Alanine","Aspartate","Leucine","Lysine, threonine and proline are the exceptions."],
["A newborn with burnt sugar smell has a block in breakdown of","Leucine, isoleucine, valine","Phenylalanine and tyrosine","Methionine","Glycine","Maple syrup urine disease; leucine is the most toxic."],
["Isoniazid poisoning causes fits because of low","GABA","Glycine","Serotonin","Dopamine","Glutamate decarboxylase needs B6. Give pyridoxine gram for gram."],
["The universal methyl donor is","S-adenosylmethionine","Methyl folate","Methylcobalamin","Betaine","Noradrenaline becomes adrenaline with it."],
["A carcinoid tumour patient develops a rash on sun-exposed skin, diarrhoea and confusion. The reason is","Tryptophan used up for serotonin","Tyrosine used up for melanin","Excess niacin","Lack of B12","Little is left to make niacin: pellagra."]
]};
FULL["urea-bc"]={n:[
["Why a cycle is needed",[
"Ammonia is toxic to the brain. It takes alpha-ketoglutarate and makes {glutamine} in astrocytes, which swell.",
"Urea has two nitrogens: one from {ammonia}, one from {aspartate}. The carbon is from bicarbonate.",
"Cost: {4 high-energy phosphates} (3 ATP used) for one urea.",
"Place: {periportal liver cells}, first two steps in mitochondria, the rest in the cytosol."]],
["Step by step",[
{r:[["Ammonia + bicarbonate","CPS I, mitochondria, 2 ATP: RATE-LIMITING. Needs N-acetylglutamate."],["Carbamoyl phosphate + ornithine","OTC, mitochondria: citrulline"],["Citrulline + aspartate","Argininosuccinate synthetase, ATP to AMP"],["Argininosuccinate","Lyase: arginine + fumarate (link to the citric acid cycle)"],["Arginine","Arginase: urea + ornithine, which goes back in"]]},
"{Ordinarily, Careful Cooks Are Also Fussy About Utensils}: ornithine, carbamoyl phosphate, citrulline, aspartate, argininosuccinate, fumarate, arginine, urea.",
{t:[["Feature","CPS I","CPS II"],[["Path","Urea","Pyrimidine"],["Place","Mitochondria, liver","Cytosol, all cells"],["Nitrogen from","Ammonia","Glutamine"],["Switched on by","N-acetylglutamate","PRPP, ATP"],["Switched off by","","UTP"]]]}]],
["Disorders",[
{t:[["Lack of","Ammonia","Citrulline","Orotic acid in urine","Other clue"],[["CPS I or NAGS","Very high","Low","Low or normal","NAGS lack responds to carglumic acid"],["OTC (commonest)","Very high","Low","HIGH","X-LINKED; carrier women ill after birth or steroids"],["Argininosuccinate synthetase","High","Very high","High","Citrullinaemia I"],["Argininosuccinate lyase","High","High","High","Brittle hair, liver disease"],["Arginase","Mild","Normal","High","Stiff legs, slow mind, high arginine"]]]},
{x:"High ammonia + high orotic acid: OTC lack. High orotic acid + big red cells, normal ammonia: orotic aciduria (UMP synthase)."},
"All recessive except OTC."]],
["Picture and tests",[
"Newborn: well for 24 to 72 hours, then poor feeding, vomiting, {fast breathing} (respiratory alkalosis), drowsy, coma.",
"Ammonia over {150 to 200 µmol/L} in a sick newborn needs action at once.",
"Sample: free-flowing blood, on {ice}, to the laboratory within 15 to 30 minutes, or it reads high.",
{p:"Ammonia drives the breathing centre, so respiratory alkalosis is an early clue. A septic baby would more often be acidotic."},
"BUN is {low} in these children."]],
["Treatment",[
{r:[["Stop protein","For no more than 24 to 48 hours"],["Glucose 10% and lipid","To stop the body burning its own protein"],["Sodium benzoate and phenylacetate (or phenylbutyrate)","Benzoate takes glycine (hippurate), phenylacetate takes glutamine: a side door for nitrogen"],["Arginine by vein","Except in arginase lack"],["Haemodialysis","If ammonia is over about 500 or rising, or coma"],["Later","Low protein diet, citrulline or arginine; liver transplant cures"]]}]],
["High ammonia in adults",[
{t:[["Cause","How"],[["Cirrhosis, shunt","Liver bypassed"],["Bleeding in the gut","Protein load"],["Valproate","Lowers N-acetylglutamate and carnitine; give carnitine"],["Urease bacteria","Proteus infection"],["Reye syndrome","Mitochondria fail after aspirin in viral illness"],["Late OTC lack","After steroids, birth, high protein diet"]]]},
"In hepatic encephalopathy {lactulose} turns ammonia into ammonium, which cannot be absorbed. {Rifaximin} cuts the bacteria. Do not restrict protein: keep 1.2 to 1.5 g/kg.",
"The ammonia level does not show how deep the coma is in cirrhosis. It is of most use when {normal}, as it makes the diagnosis doubtful.",
"BUN rises with dehydration, gut bleeding, steroids, high protein; it falls with liver failure, pregnancy, low protein."]]],
q:[
["The rate-limiting enzyme of the urea cycle is","Carbamoyl phosphate synthetase I","Arginase","Ornithine transcarbamylase","Argininosuccinate lyase","It works only with N-acetylglutamate."],
["A 3-day-old boy is in coma. Ammonia 900, citrulline low, urine orotic acid high. The enzyme is","Ornithine transcarbamylase","Carbamoyl phosphate synthetase I","Arginase","UMP synthase","Unused carbamoyl phosphate leaks to pyrimidine synthesis and makes orotic acid."],
["The second nitrogen of urea comes from","Aspartate","Glutamine","Alanine","Glycine","It enters with citrulline to form argininosuccinate."],
["Which urea cycle disorder is X-linked?","OTC deficiency","Citrullinaemia","Argininaemia","CPS I deficiency","Carrier girls may fall ill later in life."],
["The early blood gas change in a newborn with a urea cycle fault is","Respiratory alkalosis","Metabolic acidosis","Respiratory acidosis","Normal","Ammonia stimulates breathing."],
["Sodium benzoate lowers ammonia by joining with","Glycine","Glutamine","Alanine","Ornithine","Hippurate goes out in urine, taking nitrogen with it. Phenylacetate joins glutamine."],
["Which step links the urea and citric acid cycles?","Release of fumarate","Release of ornithine","Use of bicarbonate","Entry of citrulline","Argininosuccinate lyase gives fumarate, which becomes malate."],
["A man on valproate is drowsy with normal liver tests. The most useful test is","Ammonia","Amylase","Calcium","Ceruloplasmin","Valproate can raise ammonia without liver failure. Stop it and give carnitine."],
["In a cirrhotic with confusion, protein intake should be","Kept at 1.2 to 1.5 g/kg","Stopped","Cut to 0.3 g/kg","Only from meat","Muscle clears ammonia too, so wasting makes things worse."]
]};
FULL["haem-bc"]={n:[
["Making haem",[
{r:[["Glycine + succinyl-CoA","ALA synthase, B6, mitochondria: RATE-LIMITING; haem switches it off"],["ALA","ALA dehydratase (zinc): LEAD blocks"],["Porphobilinogen","PBG deaminase: acute intermittent porphyria"],["Hydroxymethylbilane","Uroporphyrinogen III synthase: congenital erythropoietic porphyria"],["Uroporphyrinogen","Decarboxylase: porphyria cutanea tarda"],["Coproporphyrinogen","Oxidase: hereditary coproporphyria"],["Protoporphyrin","Oxidase: variegate porphyria"],["Haem","Ferrochelatase adds iron: LEAD blocks; erythropoietic protoporphyria"]]},
"First step and last three in {mitochondria}, the middle in the cytosol. 85% in red cell precursors, most of the rest in the liver for P450.",
"ALAS2 (red cell) fault: X-linked {sideroblastic anaemia}; try B6."]],
["Porphyria: the rule",[
"Block {before} ring closure: ALA and PBG pile up: {pain and nerves}. Block {after}: porphyrins pile up: {skin} burnt by light (400 to 410 nm). Coproporphyria and variegate do both.",
{t:[["Type","Enzyme","Skin","Attacks","Clue"],[["Acute intermittent","PBG deaminase","No","Yes","Belly pain, neuropathy, low sodium, dark urine; dominant"],["Cutanea tarda (commonest)","UROD","Blisters, fragile hands","No","Alcohol, hepatitis C, HIV, iron, oestrogen"],["Congenital erythropoietic (Gunther)","URO III synthase","Severe scarring","No","Red teeth and urine in infancy; recessive"],["Erythropoietic protoporphyria","Ferrochelatase","Burning without blisters","No","Child cries in the sun; gallstones"],["Variegate","PPO","Yes","Yes","South Africa"]]]}]],
["An acute attack",[
"Woman of 20 to 40, severe belly pain with a {soft} belly, constipation, fast pulse, anxiety, then weakness of the arms.",
"Triggers: {barbiturates, sulfonamides, phenytoin, rifampicin, alcohol, fasting, progesterone}, infection.",
"Test: {spot urine PBG} during the attack. Genes later.",
"Treat: {haemin} by vein, glucose if delayed, stop the trigger, opioids for pain. Givosiran (against ALAS1) prevents attacks.",
"Safe for fits: levetiracetam, gabapentin, benzodiazepine.",
"Cutanea tarda: {bleed} (venesection) or low-dose hydroxychloroquine, no alcohol, shade."]],
["Lead poisoning",[
{t:[["System","Signs"],[["Blood","Small cell anaemia, coarse basophilic stippling (pyrimidine 5-nucleotidase blocked), ring sideroblasts"],["Nerves","Wrist and foot drop in adults; brain swelling in children"],["Gut","Colic, constipation, Burton line on gums"],["Bone","Dense metaphyseal lines"],["Kidney","Fanconi, gout"]]]},
"Tests: venous blood lead; raised {zinc protoporphyrin} and urine ALA (PBG normal).",
"Sources: batteries, old paint, traditional medicines, some turmeric and kohl (surma), glazed pots.",
"Treat: remove the source. Child at {45 µg/dL} or more: succimer by mouth. Over 70 or brain signs: {dimercaprol first, then calcium EDTA}."]],
["Breaking haem",[
{r:[["Haem oxygenase","Haem to biliverdin; gives carbon monoxide and iron"],["Biliverdin reductase","To bilirubin (unconjugated)"],["Blood","On albumin"],["Liver","UGT1A1 joins two glucuronic acids"],["Bile","MRP2 pumps it out: rate-limiting"],["Gut bacteria","Urobilinogen, then stercobilin (brown stool)"],["Back to blood","A little; urobilin colours urine"]]},
{t:[["Jaundice","Unconjugated","Conjugated","Urine bilirubin","Urine urobilinogen","Stool"],[["Haemolytic","High","Normal","None","High","Dark"],["Liver cell","High","High","Present","High or normal","Normal or pale"],["Blocked duct","Normal","High","Present","None","Pale"]]]}]],
["Inherited jaundice",[
{t:[["Name","Fault","Bilirubin","Point"],[["Gilbert","UGT1A1 about 30%","Unconjugated, under 3 to 5","Rises with fasting, illness; harmless; irinotecan toxic"],["Crigler-Najjar I","UGT1A1 absent","Unconjugated over 20","Kernicterus; light, transplant"],["Crigler-Najjar II","UGT1A1 under 10%","Unconjugated 6 to 20","Falls with PHENOBARBITAL"],["Dubin-Johnson","MRP2","Conjugated","BLACK liver; total urine coproporphyrin normal, mostly type I"],["Rotor","OATP1B1 and 1B3","Conjugated","Normal liver; urine coproporphyrin raised"]]]}]]],
q:[
["The rate-limiting enzyme in haem synthesis is","ALA synthase","ALA dehydratase","Ferrochelatase","PBG deaminase","It is in mitochondria, needs B6, and is held down by haem."],
["Lead blocks ferrochelatase and","ALA dehydratase","ALA synthase","PBG deaminase","Uroporphyrinogen decarboxylase","So ALA and protoporphyrin rise."],
["Severe belly pain, soft abdomen, weakness and low sodium after a sulfonamide. Best first test is","Spot urine porphobilinogen","Serum lipase","Stool porphyrin","CT of the abdomen","It is greatly raised in acute intermittent porphyria."],
["Blisters on the backs of the hands in a man with hepatitis C suggest","Porphyria cutanea tarda","Acute intermittent porphyria","Erythropoietic protoporphyria","Pellagra","Uroporphyrin glows pink under Wood lamp. Venesection helps."],
["Bilirubin in urine with no urobilinogen and pale stool means","Blocked bile duct","Haemolysis","Gilbert syndrome","Crigler-Najjar syndrome","No bile reaches the gut, so bacteria have nothing to change."],
["A student's bilirubin is 2.8, all unconjugated, after skipping meals. Blood count and enzymes are normal. This is","Gilbert syndrome","Rotor syndrome","Dubin-Johnson syndrome","Viral hepatitis","Tell him it is harmless."],
["A black liver at surgery with mild conjugated jaundice is due to a fault in","MRP2","UGT1A1","OATP1B1","Haem oxygenase","Dubin-Johnson syndrome."],
["A child has blood lead 80 µg/dL and is drowsy. Start with","Dimercaprol, then calcium EDTA","Calcium EDTA alone, then succimer","Oral succimer","Iron tablets","EDTA alone can move lead to the brain."],
["Phenobarbital lowers bilirubin in","Crigler-Najjar type II","Crigler-Najjar type I","Dubin-Johnson","Obstructive jaundice from stone","Some enzyme is left to be induced."]
]};
FULL["nucleo-bc"]={n:[
["Building blocks",[
"Purines: {adenine, guanine} (two rings). Pyrimidines: {cytosine, uracil, thymine} (one ring). {PURe As Gold; CUT the Py}.",
"Nucleoside = base + sugar. Nucleotide adds phosphate.",
"G with C has {three} hydrogen bonds, A with T two. More GC, higher melting point."]],
["Making purines",[
"Built on ribose. {PRPP amidotransferase} is rate-limiting: blocked by AMP, GMP, IMP; raised by PRPP.",
"Atoms from {glycine, aspartate, glutamine, CO2, formyl folate}. First full purine: {IMP}.",
"{Salvage}: HGPRT brings back hypoxanthine and guanine, cheaper than making new. It is vital to brain and lymphocytes."]],
["Making pyrimidines",[
{r:[["CPS II","Cytosol, glutamine: rate-limiting"],["Orotic acid","Dihydroorotate dehydrogenase (mitochondria): LEFLUNOMIDE"],["UMP","UMP synthase, adds PRPP"],["dUMP to dTMP","Thymidylate synthase with methylene folate: 5-FLUOROURACIL"]]},
"The ring is made first, and then the sugar is joined (the reverse of purines).",
"{Orotic aciduria}: UMP synthase lack. Megaloblastic anaemia that ignores B12 and folate, crystals, normal ammonia. Give {uridine}.",
"{Ribonucleotide reductase} makes deoxy forms; hydroxyurea blocks it."]],
["Drugs that starve DNA",[
{t:[["Drug","Blocks","Use"],[["Methotrexate","Dihydrofolate reductase; rescue with folinic acid","Leukaemia, arthritis, ectopic pregnancy"],["6-Mercaptopurine, azathioprine","Purine making","Bowel disease, transplant; cut the dose to a quarter with ALLOPURINOL; check TPMT, NUDT15"],["Mycophenolate","IMP dehydrogenase","Transplant, lupus"],["Hydroxyurea","Ribonucleotide reductase","Sickle cell, polycythaemia"],["Cladribine","Builds up in lymphocytes, as adenosine deaminase cannot break it","Hairy cell leukaemia"],["Trimethoprim, pyrimethamine","Microbe DHFR","Infection"]]]},
"{NUDT15} faults are more common than TPMT faults in Indians and East Asians, so test both where possible."]],
["Uric acid and gout",[
{r:[["AMP, GMP","To hypoxanthine and guanine"],["Xanthine oxidase","Hypoxanthine to xanthine to uric acid. Needs molybdenum."],["Kidney","URAT1 takes 90% back"],["Over 6.8 mg/dL","Crystals can form"]]},
{t:[["Too much made","Too little lost (90%)"],[["Lesch-Nyhan, PRPP synthetase overactive","Kidney disease"],["Tumour lysis, psoriasis, haemolysis","Thiazide, loop diuretic, low-dose aspirin"],["Von Gierke","Pyrazinamide, ethambutol, ciclosporin"],["Alcohol, fructose, red meat","Lead, lactic acid, ketones"]]]},
"Joint fluid: {needle-shaped, negatively birefringent}: yellow when parallel. Pseudogout: rhomboid, weakly positive, blue when parallel.",
"Acute: NSAID, colchicine or steroid. Do not {stop} allopurinol in an attack if already taken.",
"Long term: allopurinol from 100 mg, target {under 6 mg/dL}, with colchicine cover for 3 to 6 months. {HLA-B*58:01} raises the risk of a severe rash, mostly in Han Chinese, Thai and Korean people.",
"Rasburicase turns uric acid to allantoin: never in {G6PD lack}."]],
["Two diseases to know",[
{t:[["Disease","Fault","Picture"],[["Lesch-Nyhan","HGPRT absent, X-linked","High uric acid, gout, stones; slow development, dystonia; bites lips and fingers; orange crystals in the nappy"],["Adenosine deaminase lack","dATP rises and blocks ribonucleotide reductase","SEVERE COMBINED IMMUNE DEFICIENCY; no thymus shadow, odd rib ends; transplant, enzyme or gene therapy"]]]},
"Allopurinol lowers uric acid in Lesch-Nyhan but does {not} change behaviour.",
{p:"In tumour lysis, dying cells release purine, phosphate and potassium. Phosphate binds calcium, so calcium falls. Give fluids and allopurinol before treatment, and rasburicase if the risk is high."}]]],
q:[
["A boy of 3 bites his lips and fingers and has orange sand in the nappy. The missing enzyme is","HGPRT","Adenosine deaminase","Xanthine oxidase","PRPP synthetase","Lesch-Nyhan syndrome, X-linked."],
["Rate-limiting enzyme of new purine synthesis is","PRPP amidotransferase","HGPRT","CPS II","Xanthine oxidase","It is stopped by the end products AMP and GMP."],
["Megaloblastic anaemia not helped by B12 or folate, urine orotic acid high, ammonia normal. Give","Uridine","Thymidine kinase","Arginine","Biotin","UMP synthase lack; uridine goes round the block and slows CPS II."],
["Azathioprine dose must be cut when the patient takes","Allopurinol","Colchicine","Prednisolone","Losartan","Xanthine oxidase breaks 6-mercaptopurine. Febuxostat blocks the enzyme too and is just as unsafe."],
["Crystals of gout under polarised light are","Needle-shaped and negatively birefringent","Rhomboid and positively birefringent","Needle-shaped and positively birefringent","Envelope-shaped","They look yellow when parallel to the compensator axis."],
["Leflunomide blocks","Dihydroorotate dehydrogenase","Dihydrofolate reductase","Thymidylate synthase","IMP dehydrogenase","It stops pyrimidine making in activated lymphocytes."],
["Recurrent infection from birth, no T or B cells and flared ribs suggest lack of","Adenosine deaminase","HGPRT","BTK","NADPH oxidase","Toxic dATP kills lymphocytes."],
["Rasburicase must be avoided in","G6PD deficiency","Gout","Kidney failure","Tumour lysis","It makes hydrogen peroxide and causes haemolysis."],
["Which bases pair with three hydrogen bonds?","Guanine and cytosine","Adenine and thymine","Adenine and uracil","Guanine and thymine","DNA rich in GC melts at a higher temperature."]
]};
