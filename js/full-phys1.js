/* Full notes, Physiology: cells, nerve, muscle, blood, heart. */
FULL["cellmem-ph"]={n:[
["Body water",[
"Total body water is about {60%} of weight in a young man, 50% in a woman, 75 to 80% in a newborn. Fat holds little water, so an obese person has a lower percentage.",
{t:[["Compartment","Share of weight","70 kg man","Measured with"],[["Total body water","60%","42 L","Deuterium oxide, tritiated water, antipyrine"],["Extracellular","20%","14 L","Inulin (best), mannitol, sucrose"],["Plasma","5%","3 to 3.5 L","Evans blue, radio-iodinated albumin"],["Interstitial","15%","10.5 L","Calculated: extracellular minus plasma"],["Intracellular","40%","28 L","Calculated: total minus extracellular"]]]},
"Volume = {amount given minus amount lost} divided by concentration at equilibrium.",
"Blood volume = plasma volume / (1 minus haematocrit). About 70 mL/kg in adults, 80 to 90 mL/kg in newborns.",
{x:"Interstitial and intracellular fluid cannot be measured directly. No marker stays only there."}]],
["What is in each fluid",[
{t:[["Ion","Outside (mmol/L)","Inside (mmol/L)","Equilibrium potential"],[["Sodium","140 to 145","10 to 15","+60 mV"],["Potassium","4 to 5","140 to 150","about -90 mV"],["Chloride","100 to 110","5 to 10","about -70 mV"],["Calcium (free)","1 to 1.2","0.0001","+130 mV"]]]},
"Main intracellular anions are {phosphate and protein}. Main extracellular anion is {chloride}.",
"Plasma osmolality is 280 to 295 mOsm/kg. Estimate: {2 x Na + glucose/18 + BUN/2.8} (glucose and BUN in mg/dL).",
"Osmolar gap above 10 suggests an unmeasured solute: ethanol, methanol, ethylene glycol, mannitol.",
"{Tonicity} counts only solutes that cannot cross the membrane. Urea adds to osmolality but not to tonicity."]],
["What a drip does to the compartments",[
{t:[["Change","Extracellular volume","Intracellular volume","Osmolality"],[["Isotonic saline infusion","Up","Same","Same"],["Isotonic loss (diarrhoea, burns)","Down","Same","Same"],["Hypertonic saline","Up","Down","Up"],["Water loss (sweat, diabetes insipidus)","Down","Down","Up"],["Water gain (SIADH)","Up","Up","Down"],["Salt loss (adrenal failure)","Down","Up","Down"]]]},
{p:"Water crosses cell membranes until osmolality is equal on both sides. So a change in osmolality always moves cells; an isotonic change never does."},
"One litre of 0.9% saline: only about {250 mL} stays in the vessels. One litre of 5% dextrose: only about {80 mL}."]],
["Membrane and transport",[
"Fluid mosaic model (Singer and Nicolson): lipid bilayer with floating proteins. {Cholesterol} buffers fluidity. The outer leaflet has phosphatidylcholine and sphingomyelin, the inner has {phosphatidylserine}. Its move to the outside marks a cell for {apoptosis}.",
{t:[["Type","Energy","Carrier","Saturates","Example"],[["Simple diffusion","No","No","No","Oxygen, carbon dioxide, steroids"],["Facilitated diffusion","No","Yes","Yes","GLUT glucose carriers"],["Primary active","ATP directly","Yes","Yes","Na/K ATPase, Ca ATPase, H/K ATPase"],["Secondary active, same way","Sodium gradient","Yes","Yes","SGLT, amino acids, NKCC2"],["Secondary active, opposite way","Sodium gradient","Yes","Yes","Na/Ca exchanger, Na/H exchanger"]]]},
"Fick law: diffusion rises with {area, solubility and gradient}, and falls with thickness and the square root of molecular weight.",
"{Na/K ATPase}: 3 sodium out, 2 potassium in, one ATP. Blocked by {ouabain and digoxin}. It uses about a third of resting energy.",
"Channels are far faster than carriers. Gated by voltage, ligand or stretch."]],
["Glucose carriers",[
{t:[["Carrier","Where","Point to remember"],[["GLUT1","Red cells, brain barrier, placenta","Basal uptake; lack gives seizures with low CSF glucose"],["GLUT2","Liver, beta cell, kidney, gut (basolateral)","Low affinity, two way: a glucose sensor"],["GLUT3","Neurones, placenta","Highest affinity"],["GLUT4","Skeletal muscle, heart, fat","Insulin and exercise bring it to the surface"],["GLUT5","Gut, sperm","Fructose"],["SGLT1","Gut, late proximal tubule","2 Na with 1 glucose; basis of oral rehydration"],["SGLT2","Early proximal tubule","1 Na with 1 glucose; reabsorbs about 90%; target of the gliflozins"]]]}]],
["Resting potential",[
"Nernst potential for a single ion at 37 °C: {61 / z x log (outside/inside)}.",
"Goldman equation weighs all ions by {permeability}. At rest potassium permeability is highest, so the resting potential lies near potassium equilibrium.",
{t:[["Cell","Resting potential"],[["Skeletal muscle","-90 mV"],["Ventricle","-90 mV"],["Large nerve","-70 to -90 mV"],["SA node","-55 to -60 mV, never steady"],["Smooth muscle","-50 to -60 mV"],["Red cell","-10 mV"]]]},
"The pump adds only about {4 mV} directly. Its real job is to keep the gradients.",
"Gibbs-Donnan effect: protein that cannot leave makes the ions share unevenly, with slightly more positive ions on the protein side.",
{x:"High potassium outside depolarises (less negative). Low potassium hyperpolarises. Low calcium makes nerves MORE excitable, because sodium channels open sooner."}]],
["Signals between cells",[
{t:[["Pathway","Messenger","Examples"],[["Gs","cAMP up","Beta 1, beta 2, glucagon, TSH, LH, FSH, ACTH, PTH, V2"],["Gi","cAMP down","Alpha 2, M2, D2, somatostatin"],["Gq","IP3 and DAG, calcium up","Alpha 1, M1, M3, V1, angiotensin II, oxytocin, GnRH, TRH"],["cGMP","Guanylate cyclase","ANP (membrane), nitric oxide (soluble)"],["Tyrosine kinase","Built into receptor","Insulin, IGF-1, growth factors"],["JAK-STAT","Borrowed kinase","Growth hormone, prolactin, erythropoietin, leptin, cytokines"],["Inside the cell","Gene transcription","Steroids, thyroid hormone, vitamin D, retinoids"]]]},
"Cholera toxin locks {Gs} on. Pertussis toxin blocks {Gi}.",
"Junctions: {tight} (seal), {gap} (connexin, passage of small molecules), desmosome (cadherin to intermediate filament), hemidesmosome (integrin to basement membrane)."]]],
q:[
["Which substance is best for measuring extracellular fluid volume?","Inulin","Evans blue","Tritiated water","Radio-iodinated albumin","Inulin crosses capillaries but not cell membranes. Evans blue and albumin stay in plasma; tritiated water spreads through all body water."],
["A man drinks no water in a desert for a day. What happens to his fluid compartments?","Both fall and osmolality rises","Extracellular falls and intracellular rises","Extracellular falls and intracellular is the same","Both rise and osmolality falls","Sweat is hypotonic, so more water than salt is lost. Osmolality rises and water leaves the cells as well."],
["Plasma sodium 140 mmol/L, glucose 180 mg/dL, BUN 28 mg/dL. What is the calculated osmolality?","300 mOsm/kg","280 mOsm/kg","290 mOsm/kg","320 mOsm/kg","2 x 140 = 280, plus 180/18 = 10, plus 28/2.8 = 10."],
["Which glucose carrier is moved to the surface by insulin?","GLUT4","GLUT2","GLUT1","SGLT2","GLUT4 in muscle and fat waits in vesicles. GLUT2 in the beta cell works without insulin."],
["Which of these uses secondary active transport?","Glucose uptake from the gut by SGLT1","Glucose entry into red cells","Potassium entry by the Na/K ATPase","Oxygen crossing the alveolus","SGLT1 uses the sodium gradient made by the pump. Red cells use facilitated diffusion."],
["Doubling which value would halve simple diffusion across a membrane?","Membrane thickness","Surface area","Lipid solubility","Concentration difference","In the Fick law thickness is in the denominator. The other three increase diffusion."],
["A hormone acts through a receptor joined to JAK-STAT. Which is it?","Growth hormone","Insulin","Glucagon","Cortisol","Growth hormone, prolactin and erythropoietin use JAK-STAT. Insulin has its own tyrosine kinase, glucagon uses cAMP."],
["Extracellular potassium rises from 4 to 8 mmol/L. What happens to the resting potential of a muscle cell?","It becomes less negative","It becomes more negative","It does not change","It reverses to positive","A smaller potassium gradient brings the potassium equilibrium potential closer to zero."],
["Which phospholipid on the outer surface marks a cell for removal in apoptosis?","Phosphatidylserine","Phosphatidylcholine","Sphingomyelin","Cholesterol","It normally stays on the inner leaflet. Annexin V binds it in the laboratory test."]
]};
FULL["action-pot"]={n:[
["The nerve action potential",[
{r:[["Rest (-70 mV)","Potassium leak channels are open. Sodium channels are closed but ready."],["Threshold (-55 mV)","Enough voltage-gated sodium channels open to start a self-driving rise."],["Upstroke","Sodium rushes in. The potential heads for +60 but stops near +35 mV."],["Peak","Sodium channels INACTIVATE. Voltage-gated potassium channels are now open."],["Downstroke","Potassium leaves the cell."],["After-hyperpolarisation","Potassium channels close slowly, so the potential dips below rest."],["Back to rest","The extra potassium channels close. The pump restores gradients over many impulses."]]},
"The action potential is {all or none}: a stronger stimulus raises the frequency, not the height.",
"The number of ions that move is tiny. Blocking the pump does not stop the next few action potentials.",
"The sodium channel has two gates: activation (m, fast) and inactivation ({h}, slow)."]],
["Refractory periods",[
{t:[["Period","State","Can it fire?"],[["Absolute","Sodium channels open, then inactivated","No, whatever the stimulus"],["Relative","Some channels recovered, potassium still leaving","Yes, with a stronger stimulus"]]]},
{p:"The absolute refractory period limits the maximum firing rate, and stops the impulse from turning back."},
"{Accommodation}: a slowly rising current may never fire the nerve, because sodium channels inactivate as it rises.",
"{Rheobase} is the smallest current that fires with unlimited time. {Chronaxie} is the time needed at {twice} rheobase. A short chronaxie means an excitable tissue."]],
["Graded potential against action potential",[
{t:[["Feature","Graded (receptor, synaptic)","Action potential"],[["Size","Depends on stimulus","Fixed"],["Spread","Fades with distance","No loss"],["Adds up","Yes","No"],["Refractory period","None","Present"],["Direction","Up or down","Up"]]]},
"The action potential starts at the {axon hillock (initial segment)}, where sodium channels are most dense."]],
["Conduction speed",[
"Speed rises with {diameter and myelin}. In myelinated fibres speed is proportional to diameter; in bare fibres to its square root.",
"Myelin raises membrane resistance and lowers capacitance. The impulse jumps between {nodes of Ranvier} (saltatory conduction).",
"Myelin is made by {Schwann cells} outside the brain (one cell, one segment) and {oligodendrocytes} inside (one cell, many axons).",
{t:[["Fibre","Diameter (µm)","Speed (m/s)","Job"],[["A alpha (Ia, Ib)","12 to 20","70 to 120","Motor to muscle, spindle, tendon organ"],["A beta (II)","5 to 12","30 to 70","Touch, pressure, vibration"],["A gamma","3 to 6","15 to 30","Motor to spindle"],["A delta (III)","2 to 5","12 to 30","Fast pain, cold"],["B","under 3","3 to 15","Preganglionic autonomic"],["C (IV)","0.4 to 1.2","0.5 to 2","Slow pain, warmth, postganglionic"]]]},
{t:[["Insult","Fails first","Fails last"],[["Pressure","A","C"],["Lack of oxygen","B","C"],["Local anaesthetic","C and small fibres (classic teaching)","A alpha"]]]},
{x:"Pressure: A before C. Local anaesthetic: small before large. Lack of oxygen: B first."}]],
["Synapse",[
{r:[["Impulse arrives","The end of the axon depolarises."],["Calcium enters","Through voltage-gated P/Q (or N) type channels."],["Vesicles fuse","SNARE proteins: synaptobrevin, syntaxin, SNAP-25. Synaptotagmin is the calcium sensor."],["Transmitter crosses","A delay of about 0.5 ms."],["Receptor opens","EPSP (sodium in) or IPSP (chloride in or potassium out)."],["Signal ends","Reuptake, enzyme breakdown or diffusion."]]},
"{Temporal} summation: one input firing fast. {Spatial} summation: many inputs together.",
"Presynaptic inhibition uses an axo-axonic synapse and {GABA}. It reduces calcium entry and so transmitter release.",
"{Renshaw cells} inhibit the motor neurone that excites them, using {glycine}.",
{t:[["Toxin","Target","Effect"],[["Tetanus","Synaptobrevin, in inhibitory interneurones","No glycine or GABA: spasm"],["Botulinum","SNARE proteins, at the neuromuscular junction","No acetylcholine: flaccid paralysis"],["Tetrodotoxin (puffer fish), saxitoxin","Sodium channel, from outside","No action potential"],["Strychnine","Glycine receptor","Convulsions with clear mind"],["Tetraethylammonium","Potassium channel","Long action potential"]]]}]],
["Nerve injury",[
{t:[["Seddon","Sunderland","What is damaged","Outlook"],[["Neurapraxia","I","Myelin only, conduction block","Full, in days to weeks"],["Axonotmesis","II to IV","Axon cut, sheath partly or wholly kept","Slow, about 1 mm a day"],["Neurotmesis","V","The whole nerve","None without surgery"]]]},
"{Wallerian degeneration} is beyond the cut. The cell body shows {chromatolysis}: it swells, the nucleus moves to the side and Nissl bodies scatter.",
"Regrowth is about {1 mm a day} (an inch a month). Tinel sign moves down with it.",
"Central axons hardly regrow: oligodendrocyte proteins such as Nogo and the glial scar block them."]]],
q:[
["What ends the upstroke of the nerve action potential?","Inactivation of sodium channels","Closure of potassium leak channels","Activity of the Na/K ATPase","Opening of chloride channels","The h gate closes within a millisecond. Potassium leaving the cell then brings the potential down."],
["Which nerve fibres are blocked first by pressure?","Type A","Type B","Type C","All together","Large fibres are most sensitive to pressure, so touch and power go before slow pain."],
["Which nerve fibres are most sensitive to lack of oxygen?","Type B","Type A alpha","Type C","Type A delta","Preganglionic autonomic B fibres fail first, C fibres last."],
["Chronaxie is measured at which current strength?","Twice rheobase","Equal to rheobase","Half of rheobase","Four times rheobase","It is the shortest time for a current of twice rheobase to excite the tissue."],
["Tetanus toxin causes spasm because it prevents release of which transmitter?","Glycine","Acetylcholine","Glutamate","Dopamine","It cuts synaptobrevin in inhibitory interneurones, so glycine and GABA are not released."],
["Which fibres carry slow, burning pain?","C fibres","A delta fibres","A beta fibres","B fibres","C fibres have no myelin and conduct at 0.5 to 2 m/s. A delta carries sharp, fast pain."],
["Myelin speeds conduction mainly by which change?","Lower membrane capacitance and higher resistance","Higher capacitance and lower resistance","More sodium channels under the myelin","A thinner axon","Less charge is stored and less leaks, so current reaches the next node quickly."],
["After a cut nerve is repaired, about how fast does it regrow?","1 mm a day","1 cm a day","1 mm a week","5 cm a month","About an inch a month. This helps in predicting when a muscle may recover."],
["A nerve with myelin damage only and full recovery in weeks has which injury?","Neurapraxia","Axonotmesis","Neurotmesis","Wallerian degeneration","The axon is intact. Saturday night palsy is a common example."],
["Which protein in the nerve ending senses calcium and triggers vesicle fusion?","Synaptotagmin","Syntaxin","Dynein","Connexin","Syntaxin and SNAP-25 are parts of the docking complex; synaptotagmin is the calcium sensor."]
]};
FULL["muscle-ph"]={n:[
["The sarcomere",[
"A sarcomere runs from {Z line to Z line}, about 2 to 2.2 µm at rest.",
{t:[["Band","Contains","On contraction"],[["A","Whole thick filament","Same length"],["I","Thin filament only","Shortens"],["H","Thick filament only","Shortens"],["M line","Middle, holds myosin","Same"],["Z line","Holds actin (alpha-actinin)","Come closer"]]]},
"{Titin} is the largest protein; it gives elastic recoil. {Nebulin} sets the length of actin. {Dystrophin} ties actin to the membrane complex; its loss causes Duchenne dystrophy.",
"Troponin has three parts: {T} binds tropomyosin, {I} inhibits actin and myosin binding, {C} binds calcium.",
{x:"A band is Always the same. H and I shorten."}]],
["Neuromuscular junction",[
{r:[["Nerve ending","Calcium enters by P/Q channels. About 100 or more vesicles of acetylcholine are released."],["Cleft","Acetylcholinesterase on the basal lamina breaks acetylcholine to choline and acetate."],["End plate","Two acetylcholine molecules open one nicotinic (Nm) channel."],["End plate potential","Sodium enters. This always exceeds threshold in health (safety margin)."],["Muscle action potential","Spreads over the membrane and into the T tubules."]]},
{t:[["Feature","Myasthenia gravis","Lambert-Eaton"],[["Antibody to","Nicotinic receptor (or MuSK)","Presynaptic P/Q calcium channel"],["On exercise","Weaker","Stronger for a short while"],["Reflexes","Kept","Reduced"],["Eyes","Ptosis, double vision early","Mostly spared"],["Autonomic","None","Dry mouth, impotence"],["Repeated stimulation","Falls","Rises at high rate"],["Linked with","Thymoma, thymic hyperplasia","Small cell lung cancer"]]]},
"{Miniature end plate potentials}: single vesicles released at random at rest."]],
["Excitation to contraction",[
{r:[["T tubule","The action potential reaches the DHP receptor, a voltage sensor."],["Sarcoplasmic reticulum","In skeletal muscle the sensor pulls open the ryanodine receptor (RyR1). Calcium pours out."],["Troponin C","Binds calcium. Tropomyosin moves off the binding sites."],["Cross bridge","Myosin head binds actin and swings (power stroke) as phosphate leaves."],["Release","New ATP binds and lets the head go."],["Relaxation","SERCA pumps calcium back. Calsequestrin stores it."]]},
{p:"ATP is needed to let go, not only to pull. With no ATP the heads stay locked: rigor mortis."},
"Skeletal muscle needs no outside calcium. {Cardiac} muscle needs calcium entry to release more ({calcium-induced calcium release}, RyR2).",
"Skeletal triad (one T tubule, two cisterns) lies at the {A-I junction}. Cardiac diad lies at the {Z line}.",
"{Malignant hyperthermia}: RyR1 mutation; suxamethonium or volatile anaesthetic gives rigid muscles, rising CO2 and heat. Treat with {dantrolene}."]],
["Three muscle types compared",[
{t:[["Feature","Skeletal","Cardiac","Smooth"],[["Calcium sensor","Troponin C","Troponin C","Calmodulin"],["Calcium source","Reticulum","Outside and reticulum","Outside and reticulum"],["Gap junctions","No","Yes","Yes (single unit)"],["Tetanus possible","Yes","No, long refractory period","Yes"],["Nuclei","Many, at the edge","One or two, central","One, central"],["T tubules","Yes","Yes, wider","No, caveolae"],["Speed","Fast","Medium","Slow, low energy"]]]},
"Smooth muscle: calcium with {calmodulin} activates {myosin light chain kinase}. Phosphorylated myosin contracts. {Phosphatase} relaxes it; nitric oxide works through this with cGMP.",
"{Latch state}: smooth muscle holds tension for long with little ATP."]],
["Fibre types",[
{t:[["Feature","Type 1 (slow, red)","Type 2 (fast, white)"],[["Myoglobin, mitochondria","High","Low"],["Fuel","Fat, oxidative","Glycogen, glycolytic"],["Tires","Slowly","Quickly"],["Myosin ATPase","Low","High"],["Example","Soleus, back","Eye muscles, biceps"],["Lost in","Long bed rest, space flight","Ageing, steroids"]]]},
"{Motor unit}: one motor neurone and its fibres. Small units are called first ({Henneman size principle}).",
"Force is raised by using more units and by firing faster."]],
["Length, load and spindles",[
"Isometric: tension without shortening. Isotonic: shortening at constant load.",
"Active tension is greatest at {resting length}, where most cross bridges overlap.",
"Speed of shortening is greatest at {zero load}. Power is greatest at about a third of maximum load.",
{t:[["Receptor","Placed","Fibre","Senses","Reflex"],[["Muscle spindle","In parallel","Ia, II","Length and its rate","Contracts the muscle (stretch reflex)"],["Golgi tendon organ","In series","Ib","Tension","Relaxes the muscle"]]]},
"{Gamma} motor neurones set spindle sensitivity. The knee jerk is the only {monosynaptic} type of reflex.",
"Energy: phosphocreatine for about 8 to 10 seconds, then anaerobic glycolysis for 1 to 2 minutes, then oxidation."]]],
q:[
["During contraction which band keeps its length?","A band","I band","H zone","Distance between Z lines","The A band is the full length of the thick filament, which never shortens."],
["Calcium binds to which protein to start contraction in smooth muscle?","Calmodulin","Troponin C","Tropomyosin","Calsequestrin","Smooth muscle has no troponin. Calcium-calmodulin activates myosin light chain kinase."],
["Rigor mortis is due to lack of which substance?","ATP","Calcium","Acetylcholine","Lactate","ATP must bind myosin for it to let go of actin."],
["Heart muscle cannot be tetanised because of its","Long refractory period","Short sarcomeres","Lack of T tubules","Low calcium","The refractory period lasts almost as long as the contraction, so twitches cannot add up."],
["A patient with ptosis worse by evening has a decremental response to repeated stimulation. The antibody is usually against","The nicotinic acetylcholine receptor","The presynaptic calcium channel","The ryanodine receptor","Acetylcholinesterase","This is myasthenia gravis. Antibody to the calcium channel is Lambert-Eaton."],
["The voltage sensor in the T tubule of skeletal muscle is the","Dihydropyridine receptor","Ryanodine receptor","Nicotinic receptor","SERCA pump","It is mechanically linked to the ryanodine receptor of the reticulum."],
["Which receptor lies in series with muscle fibres and responds to tension?","Golgi tendon organ","Muscle spindle","Pacinian corpuscle","Ruffini ending","Its Ib fibre inhibits the same muscle. The spindle lies in parallel and senses length."],
["During general anaesthesia a boy becomes rigid with fast rising CO2 and temperature. Which drug is specific?","Dantrolene","Neostigmine","Atropine","Propofol","It blocks calcium release at the ryanodine receptor in malignant hyperthermia."],
["Which fibres have most mitochondria and myoglobin?","Type 1","Type 2A","Type 2B (2X)","All are equal","Slow red fibres are built for long work, as in the soleus."]
]};
FULL["haemo-ph"]={n:[
["Making blood cells",[
"Sites: {yolk sac} (from week 3), {liver} (from week 6, main site until about 30 weeks), spleen, then {bone marrow}. In adults it is flat bones and the ends of long bones.",
{r:[["Proerythroblast","First sure red cell stage"],["Basophilic erythroblast","Full of ribosomes, deep blue"],["Polychromatic erythroblast","Haemoglobin first visible under the microscope; last stage that divides"],["Orthochromatic erythroblast","Nucleus is pushed out"],["Reticulocyte","No nucleus, some RNA; 1 to 2 days in marrow, 1 day in blood"],["Red cell","Lives 120 days"]]},
"{Erythropoietin} comes from peritubular interstitial cells of the kidney (about 85 to 90%) and the liver. The signal is low oxygen through {HIF}.",
"It saves early red precursors from apoptosis, and it uses JAK2. A JAK2 mutation gives polycythaemia vera, with {low} erythropoietin.",
"Thrombopoietin (liver) drives platelets. G-CSF drives neutrophils. IL-5 drives eosinophils."]],
["Haemoglobin",[
{t:[["Type","Chains","Share in adults"],[["HbA","alpha 2 beta 2","95 to 97%"],["HbA2","alpha 2 delta 2","1.5 to 3.5%"],["HbF","alpha 2 gamma 2","under 1 to 2%"],["Gower 1","zeta 2 epsilon 2","Embryo only"]]]},
"HbF holds {less 2,3-BPG}, so it has a higher oxygen affinity. HbA takes over by about 6 months, which is when beta thalassaemia and sickle cell disease appear.",
"One gram carries {1.34 mL} oxygen. Iron must be {ferrous} (Fe2+). Ferric iron gives methaemoglobin.",
"Haem breaks to biliverdin, then bilirubin. Iron goes back on transferrin."]],
["Red cell numbers",[
{t:[["Index","How","Normal"],[["MCV","Haematocrit / red cell count","80 to 100 fL"],["MCH","Haemoglobin / red cell count","27 to 32 pg"],["MCHC","Haemoglobin / haematocrit","32 to 36 g/dL"],["RDW","Spread of cell size","11.5 to 14.5%"],["Reticulocytes","Count of young cells","0.5 to 2%"]]]},
"MCHC is raised in {hereditary spherocytosis}. Raised RDW with small cells suggests iron lack rather than thalassaemia trait.",
"ESR rises with fibrinogen, globulins, anaemia, age, pregnancy. It falls with polycythaemia, {sickle cells}, spherocytes, low fibrinogen.",
"Osmotic fragility: normal red cells begin to burst at about 0.5% saline and all burst by 0.3%. Fragility is raised in {spherocytosis}, lowered in thalassaemia and sickle cell."]],
["Iron, B12 and folate",[
"Iron is absorbed in the {duodenum} as Fe2+, by DMT1. It leaves the cell by {ferroportin}. {Hepcidin} from the liver closes ferroportin; inflammation raises it.",
"Total iron 3 to 4 g, of which two thirds is in haemoglobin. Loss about 1 mg a day in men, 2 mg in menstruating women.",
"Vitamin B12 binds {intrinsic factor} (parietal cells) and is absorbed in the {terminal ileum}. Stores last 3 to 5 years.",
"Folate is absorbed in the {jejunum}. Stores last 3 to 4 months."]],
["White cells",[
{t:[["Cell","Share","Main work"],[["Neutrophil","50 to 70%","First to a bacterial infection; lives hours in blood"],["Lymphocyte","20 to 40%","B: antibody. T: cell immunity. NK: virus and tumour"],["Monocyte","2 to 8%","Becomes macrophage; arrives at 24 to 48 hours"],["Eosinophil","1 to 4%","Worms, allergy; major basic protein"],["Basophil","under 1%","Histamine, heparin; IgE receptor"]]]},
{r:[["Margination","White cells move to the vessel wall"],["Rolling","Selectins"],["Firm adhesion","Integrins (CD18) with ICAM-1"],["Crossing","PECAM-1 (CD31)"],["Chemotaxis","C5a, IL-8, LTB4, bacterial peptides"],["Killing","Oxidative burst: NADPH oxidase, then myeloperoxidase"]]},
"CD18 lack: late cord separation, no pus. NADPH oxidase lack: {chronic granulomatous disease}, with catalase-positive infections."]],
["Stopping bleeding",[
{r:[["Vessel narrows","Endothelin and nerve reflex"],["Adhesion","Platelet GpIb binds von Willebrand factor on collagen"],["Activation","ADP, thromboxane A2, serotonin, calcium released"],["Aggregation","GpIIb/IIIa joins platelets through fibrinogen"],["Coagulation","Thrombin turns fibrinogen to fibrin"],["Cross-linking","Factor XIII"],["Clot removal","Plasmin, from plasminogen by tPA"]]},
{t:[["Path","Factors","Test"],[["Extrinsic","Tissue factor, VII","PT, INR"],["Intrinsic","XII, XI, IX, VIII","aPTT"],["Common","X, V, II, I","Both"],["Fibrin formation","I","Thrombin time"],["Platelets","Number and function","Platelet count, bleeding time"]]]},
"Vitamin K is needed for {II, VII, IX, X}, protein C and S. Factor {VII} has the shortest half-life, so PT rises first.",
"Factor VIII is made mainly by {endothelium}, not the liver cell. Calcium is factor IV.",
"Natural brakes: {antithrombin} (thrombin and Xa; boosted by heparin), protein C and S (cut Va and VIIIa), tissue factor pathway inhibitor.",
"Factor V Leiden resists protein C: the commonest inherited clotting tendency in Europeans, uncommon in Indians.",
{x:"Haemophilia: aPTT long, PT and bleeding time normal. Von Willebrand disease: bleeding time long, aPTT may be long."}]],
["Blood groups",[
{t:[["Group","Antigen","Antibody in plasma","Can receive red cells from"],[["A","A","Anti-B","A, O"],["B","B","Anti-A","B, O"],["AB","A and B","None","All"],["O","H","Anti-A and anti-B","O only"]]]},
"{Bombay group} (first found in Mumbai): no H antigen, so anti-H as well. They look like O but can receive only Bombay blood.",
"ABO antibodies are natural {IgM}. Rh antibodies are {IgG}, form after exposure and cross the placenta.",
"ABO genes are on chromosome {9}, Rh on chromosome 1.",
"Anti-D is given at {28 weeks} and within {72 hours} of birth of an Rh-positive baby. 300 µg covers about 30 mL of fetal whole blood."]]],
q:[
["What is the main site of blood formation in a fetus of 20 weeks?","Liver","Yolk sac","Spleen","Bone marrow","The liver leads from week 6 until about week 30. Bone marrow takes over near term."],
["At which stage does haemoglobin first become visible in the developing red cell?","Polychromatic erythroblast","Proerythroblast","Reticulocyte","Orthochromatic erythroblast","It mixes pink haemoglobin with blue ribosomes, hence the many colours."],
["A boy has bleeding into joints, long aPTT, normal PT and normal bleeding time. Which factor is most likely lacking?","Factor VIII","Factor VII","Factor XIII","Von Willebrand factor","This is haemophilia A. Von Willebrand disease would prolong the bleeding time."],
["Which clotting factor falls first when warfarin is started?","Factor VII","Factor II","Factor IX","Factor X","It has the shortest half-life, about 6 hours, so the PT responds first."],
["Platelets stick to exposed collagen through which receptor?","GpIb with von Willebrand factor","GpIIb/IIIa with fibrinogen","P2Y12 with ADP","PAR-1 with thrombin","GpIb is adhesion. GpIIb/IIIa is aggregation. Bernard-Soulier lacks GpIb."],
["Hepcidin lowers plasma iron by acting on","Ferroportin","Transferrin","DMT1 directly","Ferritin","It makes ferroportin be taken in and destroyed, so iron stays inside the cells."],
["A patient typed as group O reacts with group O red cells from every donor. What is the likely group?","Bombay","AB negative","O negative","A2","Bombay people lack H antigen, so anti-H destroys group O cells, which are rich in H."],
["Which of these lowers the ESR?","Sickle cell disease","Pregnancy","Multiple myeloma","Anaemia of chronic disease","Sickled cells cannot stack into rouleaux. The others raise it."],
["Which step of white cell movement uses selectins?","Rolling","Firm adhesion","Crossing the vessel wall","Phagocytosis","Selectins roll, integrins hold, PECAM-1 lets it cross."],
["Bleeding time is normal but aPTT and PT are both long in jaundice with blocked bile ducts. The best first treatment is","Vitamin K by injection","Factor VIII concentrate","Platelets","Desmopressin","Without bile, vitamin K is not absorbed. It corrects II, VII, IX and X in hours."]
]};
FULL["heartel-ph"]={n:[
["Path of the heartbeat",[
{r:[["SA node","Right atrium, near the superior vena cava. 60 to 100 beats a minute."],["Atria","Bachmann bundle carries it to the left atrium. About 1 m/s."],["AV node","Slowest part: about 0.05 m/s. Delay of about 0.1 s lets the ventricles fill. 40 to 60 a minute."],["Bundle of His","The only normal bridge from atria to ventricles."],["Bundle branches","Right; left with anterior and posterior fascicles."],["Purkinje fibres","Fastest: about 4 m/s. 20 to 40 a minute."],["Ventricles","The septum first, from left to right. Endocardium to epicardium."]]},
"Speed order: {Purkinje} > atria > ventricle > {AV node}.",
"Repolarisation goes the other way, {epicardium first}. That is why the T wave points the same way as the QRS.",
"The denervated heart beats at about 100: at rest {vagal tone} holds the SA node down."]],
["Ventricular action potential",[
{t:[["Phase","Event","Current","Blocked by"],[["0","Fast rise","Sodium in","Class I drugs"],["1","Small dip","Potassium out (Ito)",""],["2","Plateau","Calcium in (L type) balances potassium out","Class IV drugs"],["3","Fall","Potassium out (IKr, IKs)","Class III drugs"],["4","Rest, -90 mV","Potassium leak (IK1)",""]]]},
"The {plateau} gives a long refractory period (about 250 ms), so tetanus is impossible.",
"Calcium entering in phase 2 triggers more calcium release from the reticulum."]],
["Pacemaker action potential",[
{t:[["Phase","Event","Current"],[["4","Slow drift up from -60 mV","If (funny, mainly sodium in), then T-type calcium"],["0","Slow rise","L-type calcium in"],["3","Fall","Potassium out"]]]},
"No phase 1 or 2. The rise depends on {calcium}, so calcium blockers slow the nodes.",
{t:[["Nerve","Receptor","Effect on phase 4","Result"],[["Sympathetic","Beta 1, cAMP up","Steeper","Faster heart, faster AV conduction, stronger"],["Vagus","M2, opens potassium channels","Flatter and starts lower","Slower heart, slower AV conduction"]]]},
"{Ivabradine} blocks the funny current: it slows the heart without weakening it.",
"The right vagus acts mostly on the SA node, the left on the AV node."]],
["The ECG",[
{t:[["Part","Means","Normal"],[["P wave","Atrial depolarisation","under 0.12 s, under 2.5 mm"],["PR interval","Atria plus AV node delay","0.12 to 0.20 s"],["QRS","Ventricular depolarisation","under 0.12 s"],["ST segment","Plateau","Level"],["QT interval","Whole ventricular activity","QTc under 0.44 s (men), 0.46 s (women)"],["T wave","Ventricular repolarisation","Upright except aVR and V1"],["U wave","Late repolarisation","Seen in low potassium"]]]},
"Paper speed 25 mm/s: small square {0.04 s}, large square {0.2 s}. Height: 10 mm = 1 mV.",
"Rate = {300 / large squares} between R waves, or 1500 / small squares.",
"QTc (Bazett) = QT / square root of RR.",
"Atrial repolarisation is hidden in the QRS."]],
["Axis",[
"Normal axis is {-30 to +90 degrees}. Look at leads I and aVF.",
{t:[["Lead I","aVF","Axis"],[["Up","Up","Normal"],["Up","Down","Left (check lead II: if down, it is true left axis)"],["Down","Up","Right"],["Down","Down","Extreme"]]]},
"Left axis: left anterior hemiblock, inferior infarct. Right axis: right ventricular hypertrophy, lung embolism, left posterior hemiblock, normal children.",
"Einthoven: {lead II = lead I + lead III}.",
{t:[["Leads","Wall","Artery"],[["II, III, aVF","Inferior","Right coronary (usually)"],["V1 to V4","Anterior and septal","Left anterior descending"],["I, aVL, V5, V6","Lateral","Circumflex"],["V7 to V9 (ST down in V1 to V3)","Posterior","Right coronary or circumflex"]]]}]],
["Ions and the ECG",[
{t:[["Change","ECG"],[["High potassium","Tall peaked T, then flat P, wide QRS, sine wave, arrest"],["Low potassium","Flat T, U wave, ST down"],["High calcium","Short QT"],["Low calcium","Long QT (long ST segment)"],["Low magnesium","Long QT, torsades de pointes"],["Low body temperature","Osborn (J) wave"]]]},
{x:"Potassium high: the first ECG sign is the tall, narrow, peaked T. Give calcium gluconate first: it protects the heart but does not lower potassium."}]],
["Blocks and re-entry",[
{t:[["Block","ECG"],[["First degree","PR over 0.20 s, every beat conducted"],["Second, Mobitz I (Wenckebach)","PR grows until a beat drops; AV node; usually benign"],["Second, Mobitz II","PR fixed, sudden drop; below the node; needs pacing"],["Third degree","P and QRS unrelated"],["Right bundle branch","rSR' in V1, wide S in V6"],["Left bundle branch","Broad QRS, deep V1, broad notched R in V6"]]]},
"{Wolff-Parkinson-White}: bundle of Kent bypasses the AV node. Short PR, delta wave, wide QRS. In atrial fibrillation avoid {AV node blockers}: verapamil, digoxin, adenosine.",
"Re-entry needs two paths, block one way in one of them, and slow conduction in the other."]]],
q:[
["Where in the heart is conduction slowest?","AV node","Purkinje fibres","Atrial muscle","Bundle of His","It has small cells and few gap junctions. The delay gives time for ventricular filling."],
["The upstroke of the SA node action potential is due to","Calcium entry","Fast sodium entry","Potassium exit","Chloride entry","Nodal cells rest too high for fast sodium channels, so L-type calcium channels do the job."],
["The plateau of the ventricular action potential is kept by","Calcium entry balancing potassium exit","Sodium entry balancing chloride exit","Chloride exit","The Na/K pump","The balance holds the membrane near zero for about 200 ms."],
["An ECG has 4 large squares between R waves. The heart rate is","75 a minute","60 a minute","100 a minute","150 a minute","300 divided by 4 is 75."],
["A patient on dialysis missed two sessions. The first ECG change expected is","Tall peaked T waves","Prominent U waves","Long QT interval","Delta waves","Raised potassium speeds repolarisation. Wide QRS and sine wave come later."],
["Lead I is negative and aVF is positive. What is the axis?","Right axis deviation","Normal axis","Left axis deviation","Extreme axis","The vector points down and to the right."],
["The PR interval lengthens beat by beat until a QRS is dropped. This is","Mobitz I block","Mobitz II block","First degree block","Complete heart block","Wenckebach block is at the AV node and often needs no treatment."],
["Vagal stimulation slows the SA node by","Raising potassium conductance","Raising the funny current","Raising calcium conductance","Blocking potassium channels","M2 receptors open potassium channels and lower cAMP, so phase 4 is flatter and starts lower."],
["The T wave is upright in most leads because","The epicardium repolarises first","The endocardium repolarises first","The atria repolarise at the same time","The septum repolarises last","Repolarisation runs opposite to depolarisation, so the wave points the same way."],
["A short QT interval is most typical of","Raised calcium","Low calcium","Low potassium","Low magnesium","High calcium shortens the plateau. Low calcium lengthens it."]
]};
FULL["cardiac-cycle"]={n:[
["The cycle, phase by phase",[
"At 75 beats a minute one cycle lasts {0.8 s}: systole 0.3 s, diastole 0.5 s. When the heart speeds up, {diastole} shortens most.",
{t:[["Phase","Valves","What happens"],[["Atrial systole","Mitral open","Last 15 to 25% of filling; a wave; S4 if the ventricle is stiff"],["Isovolumetric contraction","All closed","Pressure rises steeply, volume the same; S1 at its start; c wave"],["Rapid ejection","Aortic open","About two thirds of the stroke volume"],["Reduced ejection","Aortic open","T wave; pressure begins to fall"],["Isovolumetric relaxation","All closed","Pressure falls, volume the same; S2 at its start; v wave peaks"],["Rapid filling","Mitral open","Most of the filling; S3 here"],["Slow filling (diastasis)","Mitral open","Little flow; first to vanish at a fast rate"]]]},
{x:"Volume is constant in the two isovolumetric phases, when all four valves are shut. Lowest volume in the cycle: isovolumetric relaxation."}]],
["Pressures",[
{t:[["Chamber","Pressure (mmHg)"],[["Right atrium","0 to 8 (mean about 4)"],["Right ventricle","15 to 30 / 0 to 8"],["Pulmonary artery","15 to 30 / 4 to 12 (mean about 14; high if over 20)"],["Wedge (left atrium)","4 to 12"],["Left ventricle","100 to 140 / 4 to 12"],["Aorta","100 to 140 / 60 to 90"]]]},
"The wedge pressure stands for {left atrial} pressure. Raised in left heart failure and mitral stenosis; normal in lung causes of oedema (ARDS)."]],
["Heart sounds",[
{t:[["Sound","Cause","Heard in"],[["S1","Mitral then tricuspid close","Loud in mitral stenosis, short PR; soft in mitral leak, long PR"],["S2","Aortic then pulmonary close","Loud with high pressure in either circuit"],["S3","Rapid filling of a loose, volume-loaded ventricle","Children, pregnancy, heart failure, mitral leak"],["S4","Atrium pushes into a stiff ventricle","Hypertension, aortic stenosis; never in atrial fibrillation"]]]},
{t:[["Split of S2","Cause"],[["Wider on inspiration","Normal: more blood returns to the right heart"],["Wide and fixed","Atrial septal defect"],["Wide, moves","Right bundle branch block, pulmonary stenosis"],["Reversed (on expiration)","Left bundle branch block, aortic stenosis"]]]}]],
["Neck vein waves",[
{t:[["Wave","Means","Altered in"],[["a","Atrium contracts","Absent in atrial fibrillation; giant in tricuspid stenosis, lung hypertension; cannon in complete heart block"],["c","Tricuspid bulges back",""],["x descent","Atrium relaxes, tricuspid ring pulled down","Deep in tamponade; lost in tricuspid leak"],["v","Atrium fills, tricuspid shut","Large in tricuspid leak"],["y descent","Tricuspid opens","Steep in constrictive pericarditis; absent in tamponade"]]]},
"{Kussmaul sign}: neck veins rise on breathing in. Typical of constrictive pericarditis, not of pure tamponade.",
"{Pulsus paradoxus}: systolic pressure falls more than 10 mmHg on inspiration. Tamponade, severe asthma."]],
["Pressure-volume loop",[
{r:[["Bottom left","Mitral opens. Filling along the bottom."],["Bottom right","Mitral closes: end-diastolic volume, about 120 mL."],["Right side","Isovolumetric contraction, straight up."],["Top right","Aortic valve opens. Ejection along the top."],["Top left","Aortic closes: end-systolic volume, about 50 mL."],["Left side","Isovolumetric relaxation, straight down."]]},
"Width = {stroke volume} (about 70 mL). Area = {stroke work}.",
{t:[["Change","Loop"],[["More preload","Wider to the right"],["More afterload","Taller and narrower; end-systolic volume up"],["More contractility","Wider to the left; end-systolic volume down"],["Aortic stenosis","Very tall"],["Mitral stenosis","Narrow, low filling"],["Mitral or aortic leak","Wide, with no true isovolumetric phase"]]]}]],
["Reading murmurs from the cycle",[
{t:[["Murmur","Time and shape","Best heard"],[["Aortic stenosis","Ejection systolic, diamond","Right 2nd space, to the neck"],["Mitral leak","Pansystolic","Apex, to the axilla"],["Tricuspid leak","Pansystolic, louder on inspiration","Lower left sternal edge"],["Ventricular septal defect","Pansystolic, harsh","Lower left sternal edge"],["Mitral prolapse","Click, then late systolic","Apex"],["Aortic leak","Early diastolic, blowing","Left sternal edge, leaning forward"],["Mitral stenosis","Opening snap, mid-diastolic rumble","Apex, left side"],["Patent ductus","Continuous","Left infraclavicular"]]]},
"Valsalva and standing {reduce} most murmurs, but make {hypertrophic cardiomyopathy} louder and prolapse earlier.",
"Squatting does the reverse. Hand grip makes leaks louder."]]],
q:[
["In which phase is the ventricular volume lowest?","Isovolumetric relaxation","Isovolumetric contraction","Rapid filling","Atrial systole","Ejection has ended and the mitral valve has not opened yet."],
["When the heart rate rises, which part of the cycle shortens most?","Diastole","Systole","Isovolumetric contraction","Rapid ejection","This is why a fast rate harms coronary flow and filling in mitral stenosis."],
["Cannon a waves in the neck are typical of","Complete heart block","Atrial fibrillation","Tricuspid regurgitation","Constrictive pericarditis","Now and then the right atrium contracts against a closed tricuspid valve."],
["A wide, fixed split second sound suggests","Atrial septal defect","Left bundle branch block","Aortic stenosis","Normal inspiration","The shunt keeps the right ventricle full in both phases of breathing."],
["The width of the pressure-volume loop stands for","Stroke volume","Cardiac output","End-diastolic volume","Stroke work","It is end-diastolic minus end-systolic volume. The area is stroke work."],
["A fourth heart sound cannot be present in","Atrial fibrillation","Aortic stenosis","Hypertension","Hypertrophic cardiomyopathy","S4 needs atrial contraction."],
["Which neck vein finding fits cardiac tamponade?","Absent y descent","Steep y descent","Absent a wave","Giant v wave","Fluid presses all through diastole, so the ventricle cannot fill early. A steep y descent is constriction."],
["Which murmur gets louder on standing or Valsalva?","Hypertrophic cardiomyopathy","Aortic stenosis","Mitral regurgitation","Ventricular septal defect","A smaller ventricle makes the outflow block worse. The other murmurs soften."],
["Pulmonary wedge pressure is normal in lung oedema due to","ARDS","Left ventricular failure","Mitral stenosis","Fluid overload","The leak is in the capillary wall, not from raised left atrial pressure."]
]};
FULL["output-ph"]={n:[
["The numbers",[
"Cardiac output = {stroke volume x heart rate}, about 5 L/min. Cardiac index = output / body surface, 2.5 to 4 L/min/m².",
"Ejection fraction = {stroke volume / end-diastolic volume}, normal 55 to 70%.",
"Fick: output = {oxygen used / (arterial minus mixed venous oxygen content)}. Example: 250 / (200 - 150 mL per L) = 5 L/min.",
"Mean arterial pressure = diastolic + {one third of pulse pressure}. Also = output x total peripheral resistance.",
{t:[["Method","How"],[["Fick","Oxygen use and content; needs mixed venous blood from the pulmonary artery"],["Dye dilution","Dye injected, curve measured"],["Thermodilution","Cold saline by a Swan-Ganz catheter; clinical standard"],["Echocardiography, Doppler","No needle, used daily"]]]}]],
["What sets stroke volume",[
{t:[["Factor","Means","Raised by","Lowered by"],[["Preload","Stretch at end-diastole","Fluids, lying down, slow rate","Bleeding, nitrates, diuretics, standing"],["Afterload","Load during ejection","Hypertension, aortic stenosis","Vasodilators"],["Contractility","Strength at the same length","Sympathetic, digoxin, calcium","Beta blockers, acidosis, low oxygen"]]]},
"{Frank-Starling law}: more filling gives a stronger beat, because the sarcomere stretches towards the best length and becomes more sensitive to calcium.",
"It matches the output of the {two ventricles} beat by beat.",
"Afterload by Laplace: wall stress = {pressure x radius / (2 x wall thickness)}. A dilated heart has more wall stress; thickening lowers it.",
"{Bowditch effect}: a faster rate raises contractility. {Anrep effect}: a sudden rise in afterload raises contractility after some minutes."]],
["Venous return and the Guyton curves",[
"Venous return = ({mean systemic filling pressure} minus right atrial pressure) / resistance to venous return.",
"Mean systemic filling pressure is about {7 mmHg}: the pressure everywhere if the heart stops. It depends on blood volume and venous tone.",
"The curves for output and return cross at the working point: about 5 L/min, right atrial pressure near 0.",
{t:[["Event","Output curve","Return curve"],[["Transfusion","Same","Moves right and up"],["Bleeding","Same","Moves left and down"],["Heart failure","Down","Later moves right as fluid is kept"],["Exercise","Up","Up, less resistance"],["Arteriovenous fistula","Up","Steeper"]]]},
"Helped by: muscle pump, breathing in (chest pressure falls), venous tone, lying down."]],
["Regional blood flow",[
{t:[["Organ","Share at rest","Main control"],[["Liver and gut","25 to 30%","Local, sympathetic"],["Kidney","20 to 25%","Autoregulation"],["Muscle","15 to 20%; up to 80% in exercise","Local metabolites"],["Brain","15%, 50 to 55 mL/100 g/min","CO2 (most powerful), autoregulation"],["Heart","4 to 5%, 70 to 80 mL/100 g/min","Adenosine, low oxygen"],["Skin","5%","Temperature, sympathetic"]]]},
"The {heart} takes the most oxygen from blood (70 to 80%). So it can only get more oxygen by {more flow}.",
"The {kidney} takes the least (arteriovenous difference is small), as flow is for filtering.",
"Left coronary flow is mostly in {diastole}. The left {subendocardium} suffers first.",
"The lung is the only bed that {narrows} in low oxygen.",
"Highest flow for its weight: {carotid body}, then kidney."]],
["Exercise",[
{t:[["Measure","Dynamic exercise (running)","Static exercise (lifting)"],[["Heart rate","Up","Up, less"],["Stroke volume","Up","Little change"],["Total resistance","Falls","Rises"],["Systolic pressure","Up","Up a lot"],["Diastolic pressure","Same or lower","Up"]]]},
"Oxygen use can rise from 250 mL to 3 L/min or more. The heart rises 4 to 6 times in output, mostly by {rate}.",
"Maximum heart rate is about 220 minus age.",
"Training gives a bigger stroke volume and a slower resting pulse; the output at rest is unchanged.",
"In exercise arterial PO2, PCO2 and pH stay {near normal} until heavy work, when lactate drops pH and breathing blows off CO2."]],
["When the heart fails",[
{r:[["Output falls","Kidney and baroreceptors sense low flow"],["Sympathetic system","Faster rate, narrow vessels, more renin"],["Renin-angiotensin-aldosterone","Salt and water kept, vessels narrow"],["Preload rises","Helps for a time by Starling"],["Too much","Lung and leg oedema, dilated heart, more wall stress"],["Remodelling","Angiotensin and aldosterone cause fibrosis"]]},
"{BNP} is released by stretched ventricles. It dilates vessels and loses salt. Under 100 pg/mL makes acute heart failure unlikely.",
"{High output} failure: anaemia, thyrotoxicosis, beriberi, arteriovenous fistula, Paget disease, sepsis.",
{x:"The drugs that prolong life in failure with low ejection fraction block these responses: ACE inhibitor or ARNI, beta blocker, aldosterone blocker, SGLT2 inhibitor. Diuretics and digoxin relieve symptoms."}]]],
q:[
["Oxygen use is 300 mL/min, arterial content 200 mL/L and mixed venous 140 mL/L. What is the cardiac output?","5 L/min","4 L/min","6 L/min","3 L/min","Fick: 300 / (200 - 140) = 5."],
["End-diastolic volume 120 mL and end-systolic volume 48 mL. What is the ejection fraction?","60%","40%","72%","50%","Stroke volume is 72. 72/120 is 0.6."],
["Which tissue takes the largest fraction of oxygen from its blood at rest?","Heart","Brain","Kidney","Skin","Extraction is 70 to 80%, so the heart depends on more flow in exercise."],
["Which vascular bed constricts in response to low oxygen?","Pulmonary","Coronary","Cerebral","Skeletal muscle","This sends blood to better aired parts of the lung."],
["Blood pressure is 120/75. The mean arterial pressure is about","90 mmHg","97 mmHg","105 mmHg","82 mmHg","75 + (45/3) = 90."],
["Which change increases afterload on the left ventricle?","Aortic stenosis","Nitrate tablet","Haemorrhage","Standing up","The ventricle must build more pressure to eject. The others lower preload."],
["During running, total peripheral resistance","Falls, as muscle vessels open","Rises, as gut vessels close","Does not change","Rises due to angiotensin II","Muscle vessel opening outweighs narrowing elsewhere, so diastolic pressure is steady or falls."],
["The most powerful control of brain blood flow is","Arterial CO2","Sympathetic nerves","Arterial glucose","Angiotensin II","High CO2 widens brain vessels. Hyperventilation narrows them and lowers brain pressure."],
["Which is a cause of high output heart failure?","Wet beriberi","Aortic stenosis","Dilated cardiomyopathy","Constrictive pericarditis","Low thiamine opens the vessels, so output is high yet tissues are poorly served."]
]};
FULL["bp-ph"]={n:[
["Vessels and flow",[
{t:[["Vessel","Role","Point"],[["Aorta","Windkessel","Stretch keeps flow going in diastole"],["Arteriole","Resistance","Largest pressure drop, controls TPR"],["Capillary","Exchange","Largest total cross-section, slowest flow"],["Vein","Capacitance","Holds 60 to 70% of blood"]]]},
"Poiseuille: flow = {pressure difference x pi x r to the 4th / (8 x viscosity x length)}. Halve the radius and resistance rises {16 times}.",
"Reynolds number = density x diameter x speed / viscosity. Above about 2000 to 3000 the flow is turbulent: murmurs in {anaemia} and narrowing.",
"Laplace: wall tension = pressure x radius. A wider aneurysm has more tension, so it bursts. Capillaries are thin but safe, since the radius is tiny.",
"Pulse pressure rises with stiff aorta, aortic leak, fever, thyrotoxicosis. It falls in aortic stenosis, tamponade, shock."]],
["Fast control: baroreceptor reflex",[
{r:[["Stand up","Blood pools in the legs, venous return falls, pressure falls"],["Less stretch","Carotid sinus (IX) and aortic arch (X) fire less"],["Nucleus tractus solitarius","In the medulla"],["More sympathetic, less vagal","Heart faster and stronger, arterioles and veins narrow"],["Pressure back","In seconds"]]},
"The carotid sinus works from about 60 to 180 mmHg and is most sensitive near the {normal} pressure. The aortic one starts higher.",
"It resets in lasting hypertension within days, so it does {not} control long-term pressure.",
"{Postural hypotension}: fall of 20 systolic or 10 diastolic within 3 minutes of standing.",
{t:[["Reflex","Trigger","Response"],[["Bainbridge","Atrial stretch","Heart faster"],["Bezold-Jarisch","Ventricular receptors, veratridine, inferior infarct","Slow heart, low pressure, no breath"],["Cushing","Raised brain pressure","High pressure, slow heart, irregular breathing"],["Oculocardiac","Pull on eye muscles","Slow heart (V to X)"],["Chemoreceptor","Low oxygen","Narrow vessels, more breathing"]]]}]],
["Slower control",[
{t:[["System","Starts in","Works by"],[["Baroreceptor, chemoreceptor, brain ischaemia","Seconds","Nerves"],["Renin-angiotensin, stress relaxation, capillary shift","Minutes to hours","Hormones, fluid"],["Kidney (pressure natriuresis)","Hours to days","Salt and water: the strongest in the long run"]]]},
"Renin is released from {juxtaglomerular} cells by: low renal pressure, low salt at the macula densa, and {beta 1} stimulation.",
"Angiotensin II: narrows vessels, releases aldosterone and ADH, causes thirst, narrows the {efferent} arteriole.",
"ANP and BNP do the reverse. {ADH} narrows vessels at high levels through V1.",
{p:"The kidney decides long-term pressure: whatever raises pressure for good must change the salt and water balance of the kidney."}]],
["Capillary exchange",[
"Starling: movement = Kf [({Pc minus Pi}) minus ({πc minus πi})].",
{t:[["Force (mmHg)","Arterial end","Venous end"],[["Capillary pressure (out)","32 to 35","15"],["Oncotic pressure of plasma (in)","25 to 28","25 to 28"],["Net","Out","In (small); the rest goes to lymph"]]]},
"About 20 L leaves a day. Lymph returns {2 to 4 L}, with leaked protein.",
{t:[["Cause of oedema","Example"],[["Higher capillary pressure","Heart failure, vein clot"],["Lower oncotic pressure","Nephrotic, liver failure, kwashiorkor"],["Leaky capillary","Burns, sepsis, allergy"],["Blocked lymph","Filariasis, node removal"]]]},
"Newer view: in most tissues little fluid is reabsorbed at the venous end; the {glycocalyx} sets the oncotic force and lymph does most of the return. Exam questions still use the classic scheme."]],
["Local control of flow",[
"{Autoregulation}: steady flow from mean pressures of about 60 to 140 to 160 mmHg in brain and 75 to 160 in kidney. Myogenic and metabolic.",
"Wideners: {nitric oxide} (from L-arginine, cGMP), prostacyclin, adenosine, potassium, CO2, low oxygen, bradykinin, histamine.",
"Narrowers: {endothelin-1} (strongest), angiotensin II, thromboxane A2, noradrenaline.",
"Active hyperaemia: more flow with work. Reactive hyperaemia: more flow after a block is released.",
"In long-standing hypertension the brain curve shifts {right}, so a sudden fall in pressure can cause a stroke."]],
["Shock",[
{t:[["Type","Output","Resistance","Wedge or filling","Skin"],[["Hypovolaemic","Down","Up","Down","Cold"],["Cardiogenic","Down","Up","Up","Cold"],["Obstructive (tamponade, embolism)","Down","Up","Right side up","Cold"],["Septic (early), anaphylactic","Up or normal","Down","Down","Warm"],["Neurogenic","Down or normal","Down","Down","Warm, slow pulse"]]]},
{t:[["Haemorrhage class","Loss (70 kg)","Pulse","Pressure","Mind"],[["I","up to 750 mL (15%)","under 100","Normal","Slight anxiety"],["II","750 to 1500 mL (15 to 30%)","100 to 120","Systolic normal, pulse pressure narrow","Anxious"],["III","1500 to 2000 mL (30 to 40%)","120 to 140","Falls","Confused"],["IV","over 2000 mL (over 40%)","over 140","Very low","Drowsy"]]]},
{x:"The first pressure change in bleeding is a narrow pulse pressure, not a low systolic. Systolic falls in class III."}]],
["Measuring pressure",[
"Cuff bladder: width {40%} and length 80% of arm circumference. A small cuff reads {too high}.",
"Korotkoff I is systolic. Korotkoff V (silence) is diastolic; phase IV is used if sounds go on to zero (pregnancy, aortic leak).",
"{Auscultatory gap} makes systolic look too low. Feel the pulse first.",
"Arm at heart level: each cm below adds about 0.8 mmHg.",
"Hypertension: 140/90 or more in clinic (Indian and European guidance). American guidance uses 130/80."]]],
q:[
["If the radius of an arteriole is halved, its resistance becomes","16 times","2 times","4 times","8 times","Resistance varies with 1 over the fourth power of radius."],
["Which vessels account for most of the total peripheral resistance?","Arterioles","Capillaries","Large arteries","Veins","The largest pressure drop is across them, and they are rich in alpha 1 receptors."],
["Velocity of blood flow is lowest in","Capillaries","Arterioles","Venules","The aorta","Their total cross-section is the largest."],
["On standing, the first compensating event is","Fewer impulses from the carotid sinus","More impulses from the carotid sinus","Release of aldosterone","Release of ANP","Less stretch means less firing, which frees the sympathetic outflow."],
["A trauma patient has pulse 110, blood pressure 118/92 and is anxious. His class of haemorrhage is","Class II","Class I","Class III","Class IV","Systolic is kept but pulse pressure is narrow, at a loss of 15 to 30%."],
["Which system is most powerful for long-term control of blood pressure?","Kidney and body fluid system","Baroreceptors","Chemoreceptors","Brain ischaemic response","Pressure natriuresis keeps working until pressure returns. Baroreceptors reset."],
["Warm skin, high output and low resistance fit which shock?","Early septic","Cardiogenic","Hypovolaemic","Cardiac tamponade","Nitric oxide opens the vessels. The other three are cold with high resistance."],
["Using a cuff that is too small for an obese arm gives a reading that is","Falsely high","Falsely low","Correct","Low for systolic only","More pressure is needed to close the artery."],
["A head injury patient has rising pressure and a slow pulse. This reflex is","Cushing","Bainbridge","Bezold-Jarisch","Oculocardiac","Brain ischaemia raises pressure; the baroreceptors then slow the heart. It warns of herniation."],
["Which is the most potent vasoconstrictor made by the endothelium?","Endothelin-1","Prostacyclin","Nitric oxide","Bradykinin","The others widen vessels. Endothelin blockers such as bosentan treat pulmonary hypertension."]
]};
