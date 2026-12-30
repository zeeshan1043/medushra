/* Full notes, Biochemistry: proteins, enzymes, sugar, energy, fats. */
FULL["protein-bc"]={n:[
["Amino acids",[
"Twenty common ones, all {L} form, all alpha. {Glycine} has no asymmetric carbon. Proline is an imino acid.",
{t:[["Group","Members"],[["Non-polar","Gly, Ala, Val, Leu, Ile, Met, Pro, Phe, Trp"],["Polar, no charge","Ser, Thr, Tyr, Cys, Asn, Gln"],["Acidic","Asp, Glu"],["Basic","Lys, Arg, His"],["Branched chain","Val, Leu, Ile"],["Aromatic","Phe, Tyr, Trp"],["With sulphur","Met, Cys"]]]},
"Essential: {PVT TIM HaLL}: Phe, Val, Thr, Trp, Ile, Met, His, Leu, Lys. Arg is needed in growth.",
"{21st}: selenocysteine (codon UGA). {22nd}: pyrrolysine (UAG, not in humans).",
"Made after translation: hydroxyproline, hydroxylysine (vitamin C), gamma-carboxyglutamate (vitamin K), desmosine.",
"{Histidine} is the only one that buffers well at body pH (pKa about 6). Trp and Tyr absorb light at {280 nm}.",
{x:"Only ketogenic: leucine and lysine. Both: Phe, Tyr, Trp, Ile. All the rest make glucose."}]],
["Charge and pH",[
"At the {isoelectric point} net charge is zero, the molecule does not move in an electric field and is least soluble.",
"pH above pI: negative, moves to the anode. pH below pI: positive.",
"For a neutral amino acid pI = {average of the two pKa}. For acidic, the two lowest; for basic, the two highest."]],
["Four levels of structure",[
{t:[["Level","Held by","Notes"],[["Primary","Peptide bond","Rigid, planar, mostly trans; sets everything else"],["Secondary","Hydrogen bonds of the backbone","Alpha helix (3.6 residues a turn, right-handed); beta sheet"],["Tertiary","Hydrophobic (main), ionic, hydrogen, disulfide","Domains"],["Quaternary","The same, between chains","Haemoglobin, antibodies"]]]},
"{Proline} breaks a helix; glycine also disturbs it.",
"Denaturation loses levels 2, 3, 4 but {not} primary. Hydrolysis breaks primary.",
"{Chaperones} (heat shock proteins) help folding. Bad proteins are tagged with {ubiquitin} and cut in the proteasome."]],
["Folding diseases",[
{t:[["Disease","Protein","Fault"],[["Alzheimer","A beta, tau","Beta sheet deposits"],["Parkinson","Alpha-synuclein","Lewy bodies"],["Prion (CJD)","PrP","Alpha helix turns to beta sheet"],["Cystic fibrosis (F508del)","CFTR","Misfolds, destroyed in the ER"],["Alpha-1 antitrypsin lack (Z)","Antitrypsin","Stuck in the liver cell"]]]}]],
["Collagen",[
{r:[["Ribosome","Gly-X-Y chains; every third is glycine"],["ER","Proline and lysine hydroxylated: needs VITAMIN C, iron, alpha-ketoglutarate"],["ER","Sugar added; triple helix forms from the C end"],["Outside","Peptidases cut the ends: tropocollagen"],["Outside","Lysyl oxidase (COPPER) cross-links"]]},
{t:[["Type","Where","Disease"],[["I","Bone, skin, tendon, scar, cornea","Osteogenesis imperfecta"],["II","Cartilage, vitreous","Some dwarfisms"],["III","Vessels, gut, early wound","Vascular Ehlers-Danlos"],["IV","Basement membrane","Alport (alpha 3, 4, 5); Goodpasture (alpha 3)"],["V","With type I","Classic Ehlers-Danlos"],["VII","Anchoring fibrils","Dystrophic epidermolysis bullosa"]]]},
"{Elastin}: rich in glycine, proline, valine; no triple helix; cross-link is {desmosine}. Fibrillin-1 fault is Marfan. {Menkes}: poor copper uptake, weak collagen, kinky hair."]],
["Taking proteins apart in the laboratory",[
{t:[["Method","Separates by"],[["SDS-PAGE","Size"],["Isoelectric focusing","pI"],["Two-dimensional gel","pI, then size"],["Gel filtration","Size: large ones come out FIRST"],["Ion exchange","Charge"],["Affinity","Specific binding: purest"],["Edman, mass spectrometry","Sequence"]]]},
"Plasma protein bands: {albumin, alpha 1, alpha 2, beta, gamma}. Myeloma: sharp M band in gamma. Cirrhosis: beta-gamma bridge. Nephrotic: low albumin, high alpha 2."]]],
q:[
["Which amino acid is a useful buffer at pH 7.4?","Histidine","Lysine","Glutamate","Arginine","Its side chain has a pKa near 6 and lies in haemoglobin."],
["At a pH above its isoelectric point a protein is","Negative and moves to the anode","Positive and moves to the cathode","Neutral","Negative and moves to the cathode","Protons are lost, so carboxylate charge wins."],
["Which bond survives denaturation by heat?","Peptide","Hydrogen","Ionic","Hydrophobic","Only hydrolysis with acid or enzyme breaks it."],
["Hydroxylation of proline in collagen needs","Vitamin C","Copper","Vitamin K","Biotin","Without it the helix melts at body temperature: scurvy. Copper is for lysyl oxidase."],
["Which is a purely ketogenic amino acid?","Leucine","Isoleucine","Phenylalanine","Valine","Leucine and lysine only."],
["In SDS-PAGE proteins separate by","Molecular weight","Charge","Isoelectric point","Binding to a ligand","SDS coats all of them with the same negative charge per length."],
["Collagen of basement membrane is type","IV","I","II","III","It forms a mesh, not fibrils. Alport and Goodpasture involve it."],
["In gel filtration the first protein to come out is the","Largest","Smallest","Most negative","Most positive","Large ones cannot enter the beads and take the short way."]
]};
FULL["enzyme-bc"]={n:[
["What enzymes do",[
"They lower the {activation energy}. They do not change the free energy, the equilibrium or the direction.",
{t:[["Class","Does","Example"],[["1 Oxidoreductase","Moves electrons","Lactate dehydrogenase"],["2 Transferase","Moves a group","ALT, kinases"],["3 Hydrolase","Splits with water","Amylase, pepsin"],["4 Lyase","Splits without water","Aldolase, HMG-CoA lyase"],["5 Isomerase","Rearranges","Phosphoglucose isomerase"],["6 Ligase","Joins with ATP","Pyruvate carboxylase"],["7 Translocase","Moves across a membrane","ATP synthase"]]]},
"{Over The HILL, Travel}: the seven in order.",
"Synthase does not need ATP; {synthetase} does. Apoenzyme + cofactor = {holoenzyme}."]],
["Speed: Michaelis-Menten",[
"v = {Vmax x [S] / (Km + [S])}.",
"{Km} is the substrate level at half Vmax. Low Km means high affinity.",
"Below Km the speed is first order; far above it is zero order (constant).",
{t:[["Pair","Low Km","High Km"],[["Glucose","Hexokinase (all cells)","Glucokinase (liver, beta cell)"],["Alcohol","Aldehyde dehydrogenase 2 (mitochondria)","Aldehyde dehydrogenase 1"]]]},
"Lineweaver-Burk: plot of 1/v against 1/S. x intercept = {-1/Km}, y intercept = {1/Vmax}, slope = Km/Vmax."]],
["Inhibitors",[
{t:[["Type","Km","Vmax","Lineweaver-Burk","Example"],[["Competitive","Up","Same","Lines cross on the y axis","Statins, methotrexate, malonate"],["Non-competitive (pure)","Same","Down","Cross on the x axis","Cyanide, heavy metals"],["Uncompetitive","Down","Down","Parallel","Lithium on inositol phosphatase"],["Irreversible (suicide)","","Down","","Aspirin, allopurinol, organophosphate, penicillin"]]]},
{x:"Competitive: Km up, more substrate beats it. Non-competitive: Vmax down, substrate does not help."},
"{Allosteric} enzymes give a sigmoid curve. They sit at the committed step: PFK-1, aspartate transcarbamoylase."]],
["How the body controls enzymes",[
{t:[["Way","Time","Example"],[["Allosteric","Seconds","Citrate slows PFK-1"],["Phosphorylation","Minutes","Glucagon turns on glycogen phosphorylase"],["Cutting","Minutes","Trypsinogen, clotting"],["Making more or less","Hours to days","Insulin raises glucokinase"]]]},
"Rule: glucagon and adrenaline {phosphorylate}. Most breakdown enzymes are active with phosphate, most building enzymes without it."]],
["Cofactors",[
{t:[["Metal","Enzymes"],[["Zinc","Carbonic anhydrase, alcohol dehydrogenase, alkaline phosphatase, ALA dehydratase"],["Copper","Cytochrome oxidase, lysyl oxidase, tyrosinase, dopamine beta hydroxylase"],["Magnesium","All kinases"],["Manganese","Arginase, mitochondrial SOD"],["Molybdenum","Xanthine oxidase"],["Selenium","Glutathione peroxidase, deiodinase"],["Iron","Catalase, cytochromes"],["Potassium","Pyruvate kinase"]]]}]],
["Enzymes in the clinic",[
{t:[["Marker","Rises in","Time course"],[["Troponin I, T","Heart muscle injury","Up at 3 to 4 h (high-sensitivity 1 to 3 h), stays 7 to 14 days"],["CK-MB","Heart","Up 4 to 6 h, normal by 2 to 3 days: finds a second infarct"],["Lipase","Pancreas","Up 4 to 8 h, lasts 8 to 14 days; more specific than amylase"],["Amylase","Pancreas, salivary","Up 6 to 12 h, normal by 3 to 5 days"],["ALT","Liver","More specific than AST"],["GGT","Bile duct, alcohol","Shows that a high ALP is from liver"],["ALP","Bile duct, bone (growth, Paget), placenta (heat-stable)",""],["CK-MM","Skeletal muscle","Very high in Duchenne, rhabdomyolysis"]]]},
{t:[["LDH type","Where"],[["1 (HHHH)","Heart, red cells"],["2","White cells; normally the highest in blood"],["3","Lung"],["4","Kidney, pancreas"],["5 (MMMM)","Liver, skeletal muscle"]]]},
"{AST/ALT over 2}: alcohol. Values in the thousands: virus, paracetamol, shock."]]],
q:[
["A drug raises the Km of an enzyme but leaves Vmax the same. It is","A competitive inhibitor","A non-competitive inhibitor","An uncompetitive inhibitor","An irreversible inhibitor","It fights for the active site and can be beaten by more substrate."],
["Enzymes speed a reaction by lowering the","Activation energy","Free energy change","Equilibrium constant","Energy of the products","Start and end points stay the same."],
["When substrate equals Km, the speed is","Half of Vmax","Equal to Vmax","A quarter of Vmax","A third of Vmax","This is the definition of Km."],
["Parallel lines on a Lineweaver-Burk plot mean","Uncompetitive inhibition","Competitive inhibition","Non-competitive inhibition","No inhibition","Km and Vmax fall in the same ratio, so the slope stays."],
["Chest pain returns 4 days after an infarct. Which marker best shows a new infarct?","CK-MB","Troponin first value alone","LDH","AST","CK-MB is back to normal by day 3, so a new rise means new damage. A clear rise between two troponin tests is also used."],
["Glucokinase differs from hexokinase in having","A high Km and high Vmax","A low Km and low Vmax","Inhibition by glucose 6-phosphate","A place in all cells","It works only when glucose is plentiful after a meal."],
["High alkaline phosphatase with normal GGT suggests a source in","Bone","Bile ducts","Liver cells","Pancreas","GGT is not found in bone."],
["Carbonic anhydrase needs","Zinc","Copper","Selenium","Molybdenum","Zinc activates the water molecule that attacks CO2."]
]};
FULL["glycolysis"]={n:[
["The ten steps in short",[
"In the {cytosol} of every cell. Glucose (6 C) to 2 pyruvate (3 C).",
{r:[["Hexokinase or glucokinase","Uses 1 ATP. Traps glucose. IRREVERSIBLE."],["Isomerase","Fructose 6-phosphate"],["Phosphofructokinase-1","Uses 1 ATP. The committed, rate-limiting step. IRREVERSIBLE."],["Aldolase","Splits into two 3-carbon sugars"],["Glyceraldehyde 3-phosphate dehydrogenase","Makes NADH. Blocked by iodoacetate; bypassed by arsenate."],["Phosphoglycerate kinase","Makes ATP"],["Enolase","Blocked by FLUORIDE: used in the grey-top blood tube"],["Pyruvate kinase","Makes ATP. IRREVERSIBLE."]]},
{t:[["Setting","Net ATP"],[["Without oxygen","2"],["With oxygen, malate-aspartate shuttle","7 (2 + 2 NADH x 2.5)"],["With oxygen, glycerol phosphate shuttle","5 (2 + 2 x 1.5)"]]]},
"{Substrate-level} phosphorylation: phosphoglycerate kinase and pyruvate kinase (and succinate thiokinase in the citric acid cycle)."]],
["Control",[
{t:[["Enzyme","Up","Down"],[["Hexokinase","","Glucose 6-phosphate"],["Glucokinase","Insulin, fructose 1-phosphate","Fructose 6-phosphate (regulatory protein)"],["PFK-1","AMP, fructose 2,6-bisphosphate","ATP, citrate, low pH"],["Pyruvate kinase","Fructose 1,6-bisphosphate, insulin","ATP, alanine, glucagon"]]]},
"{Fructose 2,6-bisphosphate} is the strongest switch. Insulin raises it in the liver; glucagon lowers it. One enzyme (PFK-2/FBPase-2) does both jobs, changed by phosphate."]],
["Where pyruvate goes",[
{t:[["To","Enzyme","Needs"],[["Acetyl-CoA","Pyruvate dehydrogenase","B1, B2, B3, B5, lipoic acid"],["Lactate","Lactate dehydrogenase","B3 (NADH)"],["Oxaloacetate","Pyruvate carboxylase","Biotin, ATP"],["Alanine","ALT","B6"]]]},
"{Lactate} is made to regain NAD when there is no oxygen, and always in red cells, lens, cornea and fast muscle.",
"{Cori cycle}: muscle lactate to liver glucose. It costs the body {4 ATP} each turn (6 used, 2 gained).",
"{Warburg effect}: cancer cells make lactate even with oxygen. FDG-PET scanning uses this hunger for glucose."]],
["Red cells",[
"They have no mitochondria. All their ATP is from glycolysis.",
"{Rapoport-Luebering} shunt: 1,3-BPG to 2,3-BPG. It skips one ATP step, so the net gain is zero, but it lets oxygen go.",
"{Pyruvate kinase} lack: haemolysis, high 2,3-BPG, burr cells, no Heinz bodies. It is second to G6PD as a cause of enzyme haemolysis.",
"Hexokinase lack lowers 2,3-BPG: oxygen is held tightly."]],
["Pentose phosphate pathway",[
"Also in the cytosol. Makes {NADPH} and {ribose 5-phosphate}. No ATP.",
"First enzyme {G6PD} is the slow step. Transketolase needs {vitamin B1}; its red cell activity tests for lack of B1.",
"NADPH is for: fat and steroid synthesis, {glutathione}, the oxidative burst, cytochrome P450.",
{t:[["G6PD lack",""],[["Inheritance","X-linked; gives some protection from falciparum malaria"],["Triggers","Fava beans, primaquine, dapsone, sulfonamides, nitrofurantoin, rasburicase, infection"],["Smear","Heinz bodies, bite cells"],["Test","May be normal just after an attack; repeat after 2 to 3 months"]]]}]],
["Fructose and galactose",[
{t:[["Disease","Enzyme","Picture"],[["Essential fructosuria","Fructokinase","Harmless"],["Hereditary fructose intolerance","Aldolase B","Vomiting, low glucose, jaundice after fruit or sucrose; dislikes sweets, few cavities"],["Classic galactosaemia","GALT","Jaundice, cataract, E. coli sepsis in the first days of milk"],["Galactokinase lack","Galactokinase","Cataract only"]]]},
"{Reducing sugar} in urine with a negative glucose strip: think of galactose or fructose.",
"{Sorbitol} (aldose reductase) builds up in lens, nerve, retina in diabetes. The harm is worst where sorbitol dehydrogenase is low."]]],
q:[
["The rate-limiting enzyme of glycolysis is","Phosphofructokinase-1","Hexokinase","Pyruvate kinase","Aldolase","It is the first step that commits sugar to glycolysis."],
["Fluoride in a blood glucose tube blocks","Enolase","Hexokinase","Pyruvate kinase","Phosphofructokinase-1","It stops blood cells from using up the glucose before the test."],
["The strongest activator of liver PFK-1 is","Fructose 2,6-bisphosphate","Citrate with ATP","Citrate","Glucagon","Its level rises with insulin."],
["Net ATP from one glucose by glycolysis without oxygen is","2","4","7","1","4 are made, 2 are spent."],
["A boy given primaquine passes dark urine and has Heinz bodies. His red cells lack","NADPH to renew glutathione","ATP from pyruvate kinase","2,3-BPG","Spectrin","G6PD lack leaves haemoglobin open to oxidation."],
["A baby becomes jaundiced on milk, with cataract and E. coli sepsis. The missing enzyme is","GALT","Galactokinase","Aldolase B","Lactase","Stop breast milk and use lactose-free (soy) feeds."],
["Vomiting and low glucose begin when fruit is added to the diet. The missing enzyme is","Aldolase B","Fructokinase","GALT","Glucose 6-phosphatase","Fructose 1-phosphate traps phosphate and blocks glucose output."],
["Activity of which red cell enzyme tests for thiamine lack?","Transketolase","Glutathione reductase","Aminotransferase","G6PD","It rises when thiamine is added in the tube. Glutathione reductase is for B2."],
["Pyruvate kinase lack makes tissues get oxygen more easily because","2,3-BPG rises","2,3-BPG falls","Haemoglobin F rises","pH rises","The block is below 1,3-BPG, so more goes to the shunt."]
]};
FULL["tca-bc"]={n:[
["Pyruvate dehydrogenase",[
"In the {mitochondrial matrix}. One way only: fat cannot turn back into sugar.",
"Three enzymes, five helpers: {TPP (B1), lipoate, CoA (B5), FAD (B2), NAD (B3)}. Tender Loving Care For Nancy.",
"Off when phosphorylated: ATP, NADH, acetyl-CoA. On: insulin, calcium, ADP.",
"Lack of B1 (alcohol): glucose given alone can bring on Wernicke disease and lactic acidosis. Give {thiamine first or with it}.",
"{Arsenite} blocks lipoate: garlic breath, vomiting, neuropathy.",
"Inherited lack: lactic acidosis, fits. Treated with a {ketogenic diet}."]],
["The cycle",[
{r:[["Acetyl-CoA + oxaloacetate","Citrate (citrate synthase)"],["Isocitrate","Aconitase, blocked by fluoroacetate"],["Alpha-ketoglutarate","Isocitrate dehydrogenase: RATE-LIMITING, NADH, CO2"],["Succinyl-CoA","Alpha-ketoglutarate dehydrogenase: same five helpers, NADH, CO2"],["Succinate","Succinate thiokinase: GTP"],["Fumarate","Succinate dehydrogenase: FADH2; sits in the membrane as complex II; blocked by malonate"],["Malate","Fumarase"],["Oxaloacetate","Malate dehydrogenase: NADH"]]},
"One turn: {3 NADH, 1 FADH2, 1 GTP} = 10 ATP.",
"Glucose, fully burnt: {30 to 32} ATP (older books 36 to 38).",
{t:[["Leaves the cycle","To make"],[["Citrate","Fatty acids, cholesterol"],["Alpha-ketoglutarate","Glutamate, GABA"],["Succinyl-CoA","Haem"],["Oxaloacetate","Glucose, aspartate"]]]},
"{Anaplerotic} (filling up): pyruvate carboxylase is the main one."]],
["Electron transport chain",[
{t:[["Complex","Takes from","Protons","Blocked by"],[["I","NADH","4","Rotenone, barbiturate, (metformin, weakly)"],["II","FADH2 (succinate)","0","Malonate, carboxin"],["III","Coenzyme Q","4","Antimycin A"],["IV","Cytochrome c to oxygen; copper and haem a","2","Cyanide, CO, azide, H2S"],["V","ATP synthase","","Oligomycin"]]]},
"{Coenzyme Q} (fat-soluble) and {cytochrome c} (outer face of the inner membrane) are the mobile carriers.",
"NADH gives {2.5} ATP, FADH2 {1.5} (P:O ratio).",
"{Chemiosmotic} theory (Mitchell): the proton gradient turns the F0-F1 motor."]],
["Uncouplers",[
"They let protons leak back: {oxygen use rises, ATP falls, heat rises}.",
"Dinitrophenol, high-dose {aspirin}, {thermogenin} (UCP1) in brown fat of newborns.",
{x:"Inhibitor: oxygen use falls. Uncoupler: oxygen use rises. Oligomycin: oxygen use falls, and an uncoupler brings it back."}]],
["Cyanide and mitochondrial disease",[
"{Cyanide}: binds ferric iron of complex IV. Sources: fires, bitter almonds, nitroprusside. High lactate, venous blood bright red.",
"Treat with {hydroxocobalamin} (first choice); or nitrite, which makes methaemoglobin to hold cyanide, with thiosulfate. In smoke inhalation avoid nitrite.",
{t:[["Mitochondrial disease","Clue"],[["MELAS","Stroke-like attacks, lactic acidosis, deafness, diabetes"],["MERRF","Myoclonus, ragged red fibres"],["Leber optic neuropathy","Sudden painless loss of central sight, young men"],["Kearns-Sayre","Eye muscle weakness, retinitis, heart block"]]]},
"Passed on by the {mother} to all children; severity varies ({heteroplasmy})."]],
["Free radicals",[
"Superoxide, hydrogen peroxide, {hydroxyl} (most harmful; Fenton reaction with ferrous iron).",
{t:[["Defence","Does"],[["Superoxide dismutase","Superoxide to peroxide"],["Catalase","Peroxide to water"],["Glutathione peroxidase (selenium)","Peroxide to water"],["Vitamin E","Stops chain reaction in membranes"],["Vitamin C","Renews vitamin E"]]]}]]],
q:[
["Which is the rate-limiting enzyme of the citric acid cycle?","Isocitrate dehydrogenase","Citrate synthase","Fumarase","Succinate dehydrogenase","It is switched on by ADP and calcium and off by ATP and NADH."],
["Which enzyme of the cycle is part of the electron chain?","Succinate dehydrogenase","Malate dehydrogenase","Aconitase","Isocitrate dehydrogenase","It is complex II in the inner membrane."],
["A drug raises oxygen use and heat but lowers ATP. It is","An uncoupler","A complex IV blocker","A complex I blocker","An ATP synthase blocker","Aspirin poisoning causes fever in this way."],
["Which vitamin must be given with glucose to a drowsy alcoholic?","Thiamine","Riboflavin","Pyridoxine","Folate","Pyruvate and ketoglutarate dehydrogenases need it."],
["Cyanide stops which complex?","IV","I","II","III","It binds iron in cytochrome a3."],
["One acetyl-CoA burnt in the cycle gives about how many ATP?","10","12","15","38","3 x 2.5 + 1.5 + 1 = 10. Older books give 12."],
["A disease that every child of an affected mother gets, and none from an affected father, is due to","Mitochondrial DNA","An X-linked dominant gene","An autosomal dominant gene","Imprinting","Mitochondria come from the egg."],
["Brown fat makes heat by","Thermogenin","ATP synthase","Creatine kinase","Glycogen phosphorylase","This protein (UCP1) lets protons back in without making ATP."],
["Haem synthesis takes which part of the cycle?","Succinyl-CoA","Citrate","Fumarate","Malate","It joins with glycine to make ALA."]
]};
FULL["gluco-bc"]={n:[
["Why and where",[
"New glucose from lactate, glycerol, {alanine} and other amino acids, and propionyl-CoA. {Liver} 90%, kidney 10% (up to 40% in long fasting).",
"Muscle cannot release glucose: it has no {glucose 6-phosphatase}.",
{t:[["Time without food","Main source of glucose"],[["0 to 4 h","The meal"],["4 to 16 h","Liver glycogen"],["16 h to 2 days","Gluconeogenesis, some glycogen"],["Days to weeks","Gluconeogenesis falls; brain uses ketones"]]]}]],
["Four bypass enzymes",[
{t:[["Goes round","Enzyme","Place","Needs"],[["Pyruvate kinase, step 1","Pyruvate carboxylase","Mitochondria","Biotin, ATP; switched on by acetyl-CoA"],["Pyruvate kinase, step 2","PEP carboxykinase","Cytosol (and mitochondria)","GTP; raised by cortisol, glucagon"],["PFK-1","Fructose 1,6-bisphosphatase","Cytosol","Off with fructose 2,6-BP and AMP: RATE-LIMITING"],["Hexokinase","Glucose 6-phosphatase","ER of liver, kidney, gut",""]]]},
"Making one glucose from two pyruvate costs {6 high-energy phosphates} (4 ATP, 2 GTP) and 2 NADH. Energy comes from burning {fat}.",
{p:"Even-chain fatty acids cannot make glucose, because acetyl-CoA loses two carbons as CO2 in the cycle. Odd-chain ones can, through propionyl-CoA."}]],
["Glycogen",[
{t:[["Feature","Liver","Muscle"],[["Amount","About 100 g (up to 10% of weight)","About 400 g (1 to 2%)"],["For","Blood glucose","Its own work"],["Glucagon receptor","Yes","No (adrenaline, calcium, AMP)"]]]},
{r:[["Building","UDP-glucose. Glycogenin starts, glycogen SYNTHASE adds alpha 1,4 (rate-limiting), branching enzyme makes alpha 1,6"],["Breaking","PHOSPHORYLASE (needs B6) frees glucose 1-phosphate, stops 4 units from a branch"],["Debranching","Moves three, then cuts the last as free glucose"]]},
"Glucagon or adrenaline: cAMP, protein kinase A, phosphorylase kinase, phosphorylase {a}. The same signal turns synthase off."]],
["Hormones and the fed or fasting state",[
{t:[["Hormone","Glycolysis","Gluconeogenesis","Glycogen","Fat"],[["Insulin","Up","Down","Builds","Builds"],["Glucagon","Down (liver)","Up","Breaks (liver)","Breaks"],["Adrenaline","Up in muscle","Up","Breaks","Breaks"],["Cortisol","","Up","Builds in liver","Moves"]]]},
"Insulin needs no help to enter: brain, red cell, liver, kidney, beta cell and gut take glucose {without} insulin."]],
["When glucose runs low",[
{t:[["Cause","Ketones","Clue"],[["Alcohol","Up","NADH turns pyruvate to lactate, so no gluconeogenesis; fasting drinker"],["MCAD lack","Low","Illness with fasting in a toddler"],["Von Gierke","Some, with lactate and uric acid high","Large liver"],["Insulinoma","Low","High insulin and C-peptide"],["Fructose 1,6-bisphosphatase lack","Up","Fasting, lactate high"],["Premature baby","","Little glycogen"]]]},
"{Whipple triad}: symptoms, low glucose (under 55 mg/dL), relief with glucose.",
"{HbA1c} shows the last {8 to 12 weeks}. False low in haemolysis, bleeding, recent transfusion. False high in iron lack."]],
["Diabetic ketoacidosis explained",[
{r:[["No insulin, high glucagon","Fat breaks down"],["Fatty acids flood the liver","Carnitine shuttle open (malonyl-CoA low)"],["Ketones","Acetoacetate, beta-hydroxybutyrate"],["Acid","High anion gap, deep breathing"],["Glucose in urine","Water, sodium and potassium lost"],["Total potassium low","Though plasma may be high or normal"]]},
"In long fasting insulin is low but not zero, so ketones stay in check.",
{x:"Insulin drives potassium into cells. If potassium is under 3.5 mmol/L (3.3 in older guidance), replace it before starting insulin."}]]],
q:[
["Which enzyme is found in liver but not in muscle?","Glucose 6-phosphatase","Glycogen phosphorylase","Hexokinase","Glycogen synthase","So muscle glycogen cannot raise blood glucose directly."],
["Pyruvate carboxylase is switched on by","Acetyl-CoA","ADP","Fructose 2,6-bisphosphate","Insulin","Plenty of acetyl-CoA from fat signals that fuel is present and sugar is needed."],
["After 10 hours without food blood glucose comes mainly from","Liver glycogen","Muscle glycogen","Fatty acids","Ketone bodies","It lasts to about 16 to 24 hours."],
["Which cannot be a source of new glucose?","Palmitic acid","Lactate","Glycerol","Alanine","Even-chain fatty acids give only acetyl-CoA."],
["Alcohol after a day without food lowers glucose because it","Raises NADH, so pyruvate becomes lactate","Raises insulin","Blocks glycogen phosphorylase","Stops glucose uptake by the gut","Oxaloacetate is also turned to malate, so the raw material is missing."],
["Glycogen phosphorylase needs which vitamin?","B6","B1","B12","Biotin","Most of the body's pyridoxal phosphate is bound to it in muscle."],
["Which tissue needs insulin to take up glucose?","Skeletal muscle at rest","Brain cells while fasting","Red cell","Liver","GLUT4 is moved by insulin. Exercise moves it as well."],
["HbA1c reads falsely low in","Haemolytic anaemia","Iron deficiency","Splenectomy","Chronic kidney disease on no treatment","Red cells live for less time, so less glucose is attached."]
]};
FULL["gsd"]={n:[
["The table to learn",[
{t:[["Type","Name","Enzyme","Organ","Key clues"],[["I","Von Gierke","Glucose 6-phosphatase","Liver, kidney","Severe fasting low glucose, lactate, uric acid, fat high; big liver and kidneys, doll face"],["II","Pompe","Lysosomal acid alpha-glucosidase","Heart, muscle","Floppy baby, huge heart, short PR, normal glucose"],["III","Cori, Forbes","Debranching","Liver, muscle","Like I but milder; lactate normal when fasting"],["IV","Andersen","Branching","Liver","Cirrhosis in infancy"],["V","McArdle","Muscle phosphorylase","Muscle","Cramps, dark urine, second wind"],["VI","Hers","Liver phosphorylase","Liver","Mild, big liver"],["VII","Tarui","Phosphofructokinase","Muscle, red cell","Cramps with haemolysis"],["0","","Glycogen synthase","Liver","Fasting ketosis, SMALL liver"]]]},
"{Very Poor Carbohydrate Metabolism}: Von Gierke, Pompe, Cori, McArdle (I, II, III, V).",
"All are autosomal recessive, except phosphorylase kinase lack (type IX), often {X-linked}."]],
["Von Gierke in depth",[
{r:[["No glucose 6-phosphatase","Neither glycogen nor new glucose can leave the liver"],["Glucose 6-phosphate piles up","Pushed into glycolysis"],["Lactate high","Competes with uric acid in the kidney"],["Pentose path","More purine: uric acid high, gout"],["Acetyl-CoA","Triglyceride high, xanthomas, fatty liver"]]},
"Ia: the enzyme. {Ib}: the transporter, with {low neutrophils} and bowel disease like Crohn.",
"Late: liver {adenomas}, kidney failure, short stature, osteoporosis.",
"Treat: feeds often, {uncooked cornstarch}, night feeds; avoid fructose and galactose; allopurinol. Type Ib neutropenia: G-CSF, or {empagliflozin}.",
"Old test: glucagon does not raise glucose but raises lactate. Now {gene testing}."]],
["Pompe in depth",[
"The only one that is a {lysosomal} disease. Glucose is normal, as cell glycogen use is normal.",
"Infant form: floppy, big tongue, thick heart, giant QRS, short PR; fatal by about one year without treatment.",
"Late form: weak hips and breathing muscles, normal heart.",
"Test: enzyme activity in a dried blood spot. Treat: {alglucosidase alfa} (enzyme replacement)."]],
["McArdle in depth",[
"Cramps early in exercise, then easier after about 10 minutes ({second wind}) as blood glucose and fat arrive.",
"Forearm exercise test: {lactate does not rise}, ammonia rises a lot.",
"CK is high at rest. Danger: {myoglobin} blocks the kidney.",
"A little sucrose before exercise helps."]],
["Telling them apart at the bedside",[
{t:[["Finding","Think of"],[["Low glucose, high lactate, big liver","Type I"],["Low glucose, ketones, normal lactate, big liver, high CK","Type III"],["Big heart, floppy, normal glucose","Type II"],["Cramps, no lactate rise, normal red cells","Type V"],["Cramps, no lactate rise, haemolysis","Type VII"],["Rhabdomyolysis after LONG exercise or fasting","Fat disorder: CPT II"],["Cirrhosis by 2 years","Type IV"]]]},
{x:"Type I: fasting ketones are low for the degree of low glucose, lactate high. Type III: ketones high, lactate normal."}]]],
q:[
["A floppy infant has a huge heart, short PR interval and normal glucose. The missing enzyme is","Acid alpha-glucosidase","Glucose 6-phosphatase","Debranching enzyme","Muscle phosphorylase","Pompe disease: glycogen fills lysosomes. Enzyme replacement is available."],
["A child has a big liver, fasting low glucose, high lactate and high uric acid. The disease is","Von Gierke","Pompe","Hers","McArdle","Glucose cannot leave the liver cell and is pushed to lactate and purine."],
["Second wind in exercise is typical of","McArdle disease","Tarui disease","CPT II lack","Myasthenia gravis","Blood glucose and fatty acids step in after about ten minutes. In Tarui glucose does not help."],
["Which feature separates type Ib from Ia?","Low neutrophils","High uric acid","Big liver","Low glucose","The transporter is also needed by neutrophils, so infections and bowel ulcers occur."],
["Uncooked cornstarch is used in type I disease as it","Releases glucose slowly","Contains no glucose","Blocks lactate","Replaces the enzyme","One dose keeps glucose up for hours, also at night."],
["Which has a small liver with ketotic low glucose?","Glycogen synthase lack","Von Gierke disease","Cori","Andersen","There is no glycogen to store."],
["In the forearm exercise test of McArdle disease","Lactate stays flat and ammonia rises","Both rise","Lactate rises and ammonia is flat","Both stay flat","Without phosphorylase there is no fuel for lactate. Flat ammonia suggests AMP deaminase lack or poor effort."],
["Liver cirrhosis in infancy with abnormal long-branched glycogen is due to lack of","Branching enzyme","Debranching enzyme","Liver phosphorylase","Glucose 6-phosphatase","Andersen disease. The glycogen looks like amylopectin and is scarring."]
]};
FULL["fattyacid-bc"]={n:[
["Making fatty acids",[
"Cytosol of liver, fat, breast. Needs acetyl-CoA, {NADPH}, ATP, {biotin}.",
{r:[["Citrate shuttle","Carries acetyl-CoA out of the mitochondria"],["Acetyl-CoA carboxylase","To malonyl-CoA. RATE-LIMITING, biotin. On: insulin, citrate. Off: glucagon, palmitoyl-CoA, AMPK"],["Fatty acid synthase","One protein, seven activities, carrier with B5; adds two carbons each turn"],["Palmitate (16:0)","The end product; made longer or unsaturated in the ER"]]},
"NADPH from the pentose path and {malic enzyme}.",
"Humans cannot put a double bond beyond carbon {9}. So {linoleic (omega 6)} and {alpha-linolenic (omega 3)} are essential. Lack: scaly skin, poor growth."]],
["Burning fatty acids",[
{r:[["Fat cell","Hormone-sensitive lipase: on with glucagon, adrenaline, ACTH; off with insulin"],["Blood","Carried on albumin"],["Activation","Acyl-CoA synthetase: costs 2 ATP"],["Carnitine shuttle","CPT I: RATE-LIMITING, blocked by malonyl-CoA"],["Beta oxidation","Oxidise (FAD), add water, oxidise (NAD), split"]]},
"Short and medium chains (12 or fewer) need no carnitine.",
"{Palmitate}: 7 turns, 8 acetyl-CoA, net {106 ATP} (older books 129).",
"Odd chain: propionyl-CoA, then methylmalonyl-CoA (biotin), then succinyl-CoA ({vitamin B12}). So methylmalonic acid is high in B12 lack.",
"Very long chains (over 22): {peroxisome}. Phytanic acid: alpha oxidation, also peroxisome."]],
["Disorders",[
{t:[["Disease","Fault","Clues"],[["MCAD lack","Medium-chain dehydrogenase","Child 3 months to 3 years, fasting illness, low glucose WITHOUT ketones, C8 acylcarnitine; may look like sudden infant death"],["Primary carnitine lack","OCTN2 carrier","Weak muscles, heart failure, low glucose; give carnitine"],["CPT I lack","","Liver type, low ketones, high carnitine"],["CPT II lack","","Adult: rhabdomyolysis after long exercise"],["Zellweger","No peroxisomes","Floppy newborn, odd face, big liver, early death"],["Adrenoleukodystrophy","ABCD1, X-linked","Boy: behaviour change, blindness, adrenal failure; very long chains high"],["Refsum","Phytanic acid","Retinitis, neuropathy, ataxia, scaly skin; avoid dairy and ruminant fat"]]]},
{x:"Low glucose with LOW ketones: fatty acid oxidation fault or too much insulin. Low glucose with HIGH ketones: glycogen or gluconeogenesis fault, or ketotic hypoglycaemia."}]],
["Ketone bodies",[
{r:[["Liver mitochondria","Excess acetyl-CoA"],["HMG-CoA synthase (mitochondrial)","RATE-LIMITING"],["HMG-CoA lyase","Acetoacetate"],["Beta-hydroxybutyrate","Main one in ketoacidosis"],["Acetone","Breathed out"]]},
"The liver makes them but cannot use them: it lacks {thiophorase} (succinyl-CoA transferase). Red cells cannot either, having no mitochondria.",
"Rothera (nitroprusside) test finds acetoacetate and acetone, {not} beta-hydroxybutyrate. So urine ketones may rise as the patient gets better.",
"In long fasting ketones supply up to {two thirds} of the brain's fuel."]],
["Prostaglandins and friends",[
{r:[["Phospholipase A2","Frees arachidonic acid; steroids block it"],["Cyclo-oxygenase","COX-1 always there, COX-2 in inflammation; NSAIDs block it"],["Prostaglandins, prostacyclin, thromboxane","See table"],["5-lipoxygenase","Leukotrienes; zileuton blocks it"]]},
{t:[["Substance","Work"],[["PGE2","Fever, pain, keeps ductus open, softens cervix"],["PGF2 alpha","Uterus contracts, lowers eye pressure"],["PGI2","Widens vessels, stops platelets"],["TXA2","Narrows vessels, clumps platelets"],["LTB4","Calls neutrophils"],["LTC4, D4, E4","Narrow bronchi"]]]},
"Fish oil (omega 3) gives series 3 forms, which clump platelets less."]]],
q:[
["The rate-limiting enzyme in making fatty acids is","Acetyl-CoA carboxylase","Fatty acid synthase","CPT I","HMG-CoA reductase","It needs biotin and is turned on by citrate and insulin."],
["Malonyl-CoA stops fat burning by blocking","CPT I","CPT II","Acyl-CoA synthetase","Thiolase","So building and burning do not run together."],
["A 1-year-old with gastroenteritis has a fit. Glucose is 30, ketones nearly absent. Most likely","MCAD deficiency","Von Gierke disease","Ketotic hypoglycaemia","Growth hormone lack","Fat cannot be burnt, so ketones do not appear. Avoid fasting."],
["Methylmalonic acid is high in lack of","Vitamin B12","Folate","Biotin","Vitamin B6","Methylmalonyl-CoA mutase needs B12, which tells it apart from folate lack."],
["Which tissue makes ketones but cannot use them?","Liver","Heart","Brain","Skeletal muscle","It lacks thiophorase."],
["The routine urine ketone strip does not find","Beta-hydroxybutyrate","Acetoacetate and acetone","Acetone","All ketones","It is the main ketone in ketoacidosis, so blood beta-hydroxybutyrate is a better test."],
["Very long chain fatty acids pile up because of a fault in the","Peroxisome","Lysosome","Mitochondria","Golgi","Zellweger syndrome and adrenoleukodystrophy."],
["Hormone-sensitive lipase is switched off by","Insulin","Glucagon","Adrenaline","ACTH","This is why ketoacidosis needs insulin, not only fluid."],
["Which keeps the ductus arteriosus open?","PGE1 or PGE2","Thromboxane A2","Leukotriene D4","Indometacin","Alprostadil is given in duct-dependent heart disease. Indometacin closes the duct."]
]};
FULL["cholest-bc"]={n:[
["Making and losing cholesterol",[
{r:[["Acetyl-CoA","In the cytosol and ER"],["HMG-CoA","Synthase (cytosolic)"],["Mevalonate","HMG-CoA REDUCTASE: rate-limiting, NADPH; statins block it"],["Isoprene units, squalene, lanosterol","Farnesyl also makes coenzyme Q and dolichol"],["Cholesterol","27 carbons"]]},
"Reductase: up with insulin and thyroxine; down with glucagon, cholesterol; made at night most.",
"Cholesterol makes bile acids, {steroid hormones}, vitamin D, membranes. The ring cannot be broken: it leaves only in {bile}.",
"{Smith-Lemli-Opitz}: 7-dehydrocholesterol reductase lack; joined toes 2 and 3, small head, low cholesterol."]],
["Lipoproteins",[
{t:[["Particle","Carries","Main apoproteins","Made in"],[["Chylomicron","Diet fat","B48, CII, E","Gut"],["VLDL","Liver fat","B100, CII, E","Liver"],["IDL","Remnant","B100, E","Blood"],["LDL","Cholesterol to tissues","B100","Blood"],["HDL","Cholesterol back to liver","AI","Liver, gut"],["Lp(a)","LDL with apo(a)","B100, (a)","Liver; inherited risk"]]]},
"From chylomicron to HDL: density {up}, size down, protein up, triglyceride down.",
"Movement on the gel: chylomicron stays, then LDL (beta), VLDL (pre-beta), {HDL (alpha) fastest}."]],
["The key players",[
{t:[["Name","Job"],[["Apo CII","Switches on lipoprotein lipase"],["Apo CIII","Blocks it"],["Apo E","Remnant uptake by the liver"],["Apo B100","Binds the LDL receptor"],["Apo AI","Switches on LCAT"],["Lipoprotein lipase","On capillary walls; insulin raises it in fat"],["LCAT","Esterifies cholesterol in HDL"],["CETP","Swaps ester for triglyceride"],["ABCA1","Pushes cholesterol out to HDL; lost in Tangier"],["PCSK9","Destroys LDL receptors"]]]},
"{Friedewald}: LDL = total - HDL - TG/5 (mg/dL). Do not use it if TG is over {400}."]],
["Inherited lipid disorders",[
{t:[["Type","Name","Up","Fault","Clue"],[["I","Hyperchylomicronaemia","TG over 1000","Lipase or CII","Pancreatitis, eruptive xanthoma, milky plasma; no early heart disease"],["IIa","Familial hypercholesterolaemia","LDL","LDL receptor (or apo B, PCSK9)","TENDON xanthoma, early heart attack; dominant"],["IIb","Combined","LDL, VLDL","Liver overmakes apo B","Common"],["III","Dysbetalipoproteinaemia","Remnants","Apo E2/E2","PALM xanthoma"],["IV","Hypertriglyceridaemia","VLDL","Overproduction","Diabetes, alcohol"],["V","Mixed","Both TG types","","Pancreatitis"]]]},
"{Abetalipoproteinaemia}: MTP lack. No apo B: fatty stool, acanthocytes, ataxia, retinitis. Give {vitamin E}.",
"Heterozygous familial type is about {1 in 250 to 300}. Homozygotes have LDL over 400 to 500 and heart disease in childhood."]],
["Treatment by mechanism",[
{t:[["Drug","Acts on","LDL","Watch for"],[["Statin","HMG-CoA reductase, more LDL receptors","Down 30 to 55%","Muscle pain, raised ALT; stop in most pregnancies"],["Ezetimibe","NPC1L1 in gut","Down 15 to 20%","Little"],["PCSK9 antibody, inclisiran","Saves receptors","Down 50 to 60%","Injection site"],["Bempedoic acid","ATP citrate lyase","Down 15 to 25%","Gout"],["Resin","Binds bile acids","Down 15 to 25%","TG up, constipation"],["Fibrate","PPAR alpha, lipase up","TG down 30 to 50%","Muscle (gemfibrozil with statin), gallstones"],["Omega 3 (icosapent)","Less VLDL","TG down","Atrial fibrillation"]]]},
"TG over {500 to 1000}: treat it first, to prevent pancreatitis."]],
["Atheroma in six steps",[
{r:[["Damage","Smoke, pressure, sugar"],["LDL enters the wall and is oxidised",""],["Monocytes follow","Become macrophages"],["Foam cells","Take it up by SCAVENGER receptors, which do not switch off"],["Smooth muscle","Moves in (PDGF), makes a cap"],["Plaque cracks","Clot: infarct or stroke"]]}]]],
q:[
["The main apoprotein that turns on lipoprotein lipase is","CII","B100","E","AI","Lack of CII looks just like lack of the lipase: type I."],
["Total cholesterol 240, HDL 40, triglyceride 150 mg/dL. LDL is","170","200","150","190","240 - 40 - 30 = 170."],
["Thick Achilles tendons with xanthoma and a heart attack at 32 suggest a fault in the","LDL receptor","Lipoprotein lipase","Apo E","LCAT","Familial hypercholesterolaemia, autosomal dominant."],
["Yellow palm creases are typical of","Type III","Type I","Type IIa","Type IV","Remnants build up in people with apo E2/E2."],
["Statins lower plasma LDL mainly by","Raising LDL receptors on the liver","Blocking gut uptake","Raising lipoprotein lipase","Lowering apo CIII","Low cholesterol in the liver cell makes it put out more receptors."],
["Which lipoprotein carries most triglyceride from the diet?","Chylomicron","VLDL","LDL","HDL","It has apo B48 and enters lymph first."],
["Large orange tonsils and very low HDL are due to a fault in","ABCA1","CETP","PCSK9","NPC1L1","Tangier disease: cholesterol cannot leave the cell."],
["A child has fatty stools, ataxia, retinitis and acanthocytes. Which lipoproteins are missing?","Those with apo B","HDL only","Those with apo AI","Lp(a) only","Abetalipoproteinaemia from MTP lack. High-dose vitamin E protects nerves."],
["In mild to moderate LDL raise with triglyceride of 1400 mg/dL, treatment first aims to prevent","Pancreatitis","Stroke","Gallstones","Kidney failure","Triglyceride over 1000 can set it off. Fibrate, no alcohol, low fat."]
]};
FULL["lysosome-bc"]={n:[
["Sphingolipid diseases",[
{t:[["Disease","Enzyme","Stored","Clues"],[["Tay-Sachs","Hexosaminidase A","GM2 ganglioside","Cherry-red spot, startle, NO big liver"],["Sandhoff","Hexosaminidase A and B","GM2, globoside","Same, WITH big liver"],["Gaucher (commonest)","Glucocerebrosidase","Glucocerebroside","Big spleen, low platelets, bone pain, crumpled-paper cells, Erlenmeyer flask femur"],["Niemann-Pick A, B","Sphingomyelinase","Sphingomyelin","Cherry-red spot WITH big liver and spleen, foam cells"],["Fabry","Alpha-galactosidase A","Ceramide trihexoside","X-linked; burning hands, angiokeratoma, no sweat, kidney and heart failure"],["Krabbe","Galactocerebrosidase","Galactocerebroside, psychosine","Globoid cells, stiff, blind"],["Metachromatic leukodystrophy","Arylsulfatase A","Sulfatide","Loss of walking, neuropathy, brown granules"],["Farber","Ceramidase","Ceramide","Hoarse, painful joints, nodules"]]]},
{x:"Cherry-red spot: Tay-Sachs, Sandhoff, Niemann-Pick, GM1, sialidosis. With a big liver it is not Tay-Sachs."}]],
["Mucopolysaccharide diseases",[
{t:[["Type","Name","Enzyme","Clues"],[["I","Hurler","Alpha-L-iduronidase","CORNEAL CLOUDING, coarse face, slow mind, big liver"],["II","Hunter","Iduronate sulfatase","X-LINKED, CLEAR cornea, aggressive, milder"],["III","Sanfilippo","Heparan N-sulfatase and others","Mostly mind and behaviour, few body signs"],["IV","Morquio","Galactose 6-sulfatase","Normal mind, short, unstable neck"],["VI","Maroteaux-Lamy","Arylsulfatase B","Normal mind, cloudy cornea"],["VII","Sly","Beta-glucuronidase","Swollen at birth (hydrops)"]]]},
"{Hunters see clearly and aim for the X}: clear cornea, X-linked.",
"X-ray signs: {dysostosis multiplex}, bullet-shaped fingers, beaked vertebrae. Screen: urine glycosaminoglycans; confirm by enzyme."]],
["Inheritance and treatment",[
"All autosomal recessive except {Fabry and Hunter} (and Danon): X-linked.",
{t:[["Disease","Treatment"],[["Gaucher type 1","Imiglucerase; or eliglustat (less substrate)"],["Fabry","Agalsidase; migalastat for suitable mutations"],["Pompe","Alglucosidase alfa"],["Hurler","Laronidase; stem cell transplant before age 2"],["Hunter","Idursulfase"],["Metachromatic leukodystrophy","Gene therapy before symptoms"],["Tay-Sachs","Support only; carrier screening"]]]},
"Enzyme by vein does {not} cross into the brain."]],
["Making and sending enzymes",[
{r:[["Golgi","Adds mannose 6-phosphate: the address label"],["Receptor","Takes the enzyme to the lysosome"],["Lysosome","pH about 4.5 to 5"]]},
"{I-cell disease} (mucolipidosis II): phosphotransferase lack. No label, so the enzymes leak into {plasma} (high) and cells fill with inclusions. Looks like Hurler from birth.",
"Peroxisome proteins need PEX; ER proteins need a signal sequence; staying in the ER needs {KDEL}."]],
["Membrane lipids in brief",[
{t:[["Lipid","Made of","Note"],[["Phosphatidylcholine","Glycerol, two fatty acids, choline","Surfactant"],["Cardiolipin","Two phosphatidic acids","Inner mitochondrial membrane; antigen in VDRL; Barth syndrome"],["Sphingomyelin","Ceramide, phosphocholine","Myelin; the only sphingolipid that is a phospholipid"],["Cerebroside","Ceramide, one sugar","Myelin"],["Ganglioside","Ceramide, sugars, sialic acid","Grey matter; GM1 binds cholera toxin"]]]}]]],
q:[
["A baby has a cherry-red spot and loses milestones. Liver and spleen are normal. The missing enzyme is","Hexosaminidase A","Sphingomyelinase","Glucocerebrosidase","Arylsulfatase A","Tay-Sachs. Niemann-Pick has a big liver and spleen."],
["A man of 25 has burning hands since childhood, dark red spots on the trunk, and protein in urine. The disease is","Fabry","Gaucher","Krabbe","Hunter","Alpha-galactosidase A lack, X-linked. Enzyme replacement protects kidney and heart."],
["Which mucopolysaccharidosis is X-linked with a clear cornea?","Hunter","Hurler","Morquio","Sanfilippo","Hunters need clear sight."],
["Macrophages like crumpled paper in marrow are typical of","Gaucher disease","Niemann-Pick disease","Tay-Sachs disease","Pompe disease","They stain with PAS. Niemann-Pick cells look foamy."],
["In I-cell disease lysosomal enzymes are high in plasma because they lack","Mannose 6-phosphate","KDEL","Ubiquitin","A signal peptide","Without the label they are sent out of the cell."],
["Which lipid is the antigen in the VDRL test?","Cardiolipin","Sphingomyelin","Ganglioside GM1","Cerebroside","It is found in the inner mitochondrial membrane."],
["The commonest lysosomal storage disease is","Gaucher","Fabry","Tay-Sachs","Krabbe","Type 1 has no brain disease and responds to enzyme replacement."],
["Hepatosplenomegaly is absent in","Tay-Sachs","Sandhoff","Gaucher","Niemann-Pick A","This is the bedside point that separates it from Sandhoff."]
]};
