/* Interactive 3D models. Each part is a separate mesh in models/<key>.glb; the name here must match the mesh name.
   p: part -> one line to learn. t: topics that show the model. dir: starting view. push: how far a part moves when taken apart.
   Teaching models, simplified. Draft, awaiting doctor review. */
var MODELS={
heart:{n:'The heart',s:'Chambers, great vessels and coronary arteries',dir:[-.1,.12,-1],t:['coronary','heartel-ph','output-ph','thorax-an','heart-ra','cardiac-cycle','acs-med','mi-path','atheroma','hf-med','valve-med','ie-med','antianginal','chd'],p:{
 'Left ventricle':'Forms the apex. Its wall is about three times thicker than the right, as it pumps to the whole body.',
 'Right ventricle':'Forms most of the front surface, so stab wounds hit it most often.',
 'Left atrium':'Forms the base, at the back. It lies in front of the oesophagus and presses on it when it enlarges.',
 'Right atrium':'Receives the venae cavae and the coronary sinus. The SA node lies near the opening of the superior vena cava.',
 'Aorta':'Leaves the left ventricle. The coronary arteries are its first branches.',
 'Pulmonary trunk':'Carries blood low in oxygen from the right ventricle to the lungs.',
 'Venae cavae':'Bring blood back from the body to the right atrium.',
 'Pulmonary veins':'Usually four. They carry blood rich in oxygen to the left atrium. Many attacks of atrial fibrillation start here.',
 'Coronary arteries':'The left anterior descending supplies the front of the septum and the left ventricle. It is the artery blocked most often.',
 'Cardiac veins':'Most drain into the coronary sinus, which opens into the right atrium.'}},
brain:{n:'The brain',s:'Lobes, cerebellum and brainstem',dir:[-1,.15,-.35],t:['stroke-med','cortex-an','basal-an','mse-ps','child-ps','mri-ra','head-ct','cns-path','seizure-med','headache-med','braintum-sx','head-tr','antiep','parkinson','mening-med','delirium'],push:{'Cerebellum':[0,-.35,-.6],'Midbrain':[0,-.25,0],'Pons':[0,-.5,0],'Medulla oblongata':[0,-.8,0]},p:{
 'Frontal lobe':'Movement, planning, behaviour. Broca area lies here on the dominant side.',
 'Parietal lobe':'Touch and body position. Damage on the right side causes neglect of the left.',
 'Temporal lobe':'Hearing, memory, Wernicke area. Herpes encephalitis and many focal seizures start here.',
 'Occipital lobe':'Vision. Its artery is the posterior cerebral.',
 'Cerebellum':'Balance and smooth movement. Signs appear on the same side as the damage.',
 'Midbrain':'Holds the nuclei of nerves 3 and 4 and the substantia nigra.',
 'Pons':'Holds the nuclei of nerves 5 to 8. A bleed here gives pinpoint pupils and deep coma.',
 'Medulla oblongata':'Holds nerves 9 to 12 and the centres for breathing and heart rate. The motor tracts cross here.'}},
eye:{n:'The eye',s:'Three coats, lens and chambers, cut open',dir:[.9,.55,.6],t:['glaucoma','lens-op','retina-op','uvea-op','senses-ph','refr-op','visual'],p:{
 'Sclera':'The white outer coat. It is thinnest behind the insertions of the rectus muscles.',
 'Cornea':'Gives about two-thirds of the focusing power. It has no blood vessels.',
 'Choroid':'The layer of vessels that feeds the outer retina.',
 'Retina':'Holds the rods and cones. The outer third is fed by the choroid, the inner two-thirds by the central retinal artery.',
 'Iris':'Controls the light that enters. The sphincter is parasympathetic, the dilator sympathetic.',
 'Ciliary body':'Makes aqueous humour and changes the shape of the lens.',
 'Lens':'Clear, without vessels or nerves. It goes on growing through life, and clouding is a cataract.',
 'Vitreous body':'Gel that fills the back of the eye. When it pulls on the retina, the patient sees flashes.',
 'Macula':'Gives sharp central vision. The fovea has only cones.',
 'Optic disc':'Where the nerve leaves. It has no receptors, so it is the blind spot. It swells in papilloedema.',
 'Optic nerve':'Covered by meninges, as it is an outgrowth of the brain.'}},
ear:{n:'The inner ear',s:'Hearing and balance',dir:[.3,.9,.75],t:['hearing','otitis-en','deaf-en','vertigo-en'],p:{
 'Cochlea':'About two and three-quarter turns. High notes are heard at the base, low notes at the apex.',
 'Vestibule':'Holds the utricle and saccule, which sense straight-line movement and gravity.',
 'Anterior semicircular canal':'Senses nodding. Its nerve is the superior vestibular nerve.',
 'Posterior semicircular canal':'The commonest canal in positional vertigo. Test with Dix-Hallpike, treat with Epley.',
 'Lateral semicircular canal':'Tested by the caloric test. Cold water: fast beat to the opposite side.',
 'Cochlear nerve':'Its cell bodies lie in the spiral ganglion.'}},
spine:{n:'Lumbar spine',s:'Vertebrae, discs and nerve roots',dir:[-.9,.15,-.75],t:['neuraxial','cord-an','spine-or','infect-or','pm-changes','ms-cord','bone','calcium-med','fracture-nerve'],push:{'Vertebral body':[0,0,.55],'Intervertebral disc':[0,0,1.05],'Spinous process':[0,0,-.75],'Articular processes':[0,0,-.4],'Pedicle and lamina':[0,0,0],'Transverse process':[0,0,-.2],'Cauda equina':[0,0,.15]},p:{
 'Vertebral body':'Carries the weight. In the lumbar spine it is large and kidney-shaped.',
 'Intervertebral disc':'A soft centre inside a fibrous ring. L4-5 slips most often and presses on the L5 root.',
 'Spinous process':'The part you feel in the midline. A line joining the iliac crests crosses L4, a guide for lumbar puncture.',
 'Transverse process':'Gives attachment to muscles and ligaments.',
 'Articular processes':'Form the facet joints, which guide movement.',
 'Pedicle and lamina':'Form the arch round the canal. A break in the pars between the facets lets the vertebra slip forward.',
 'Cauda equina':'Nerve roots below the end of the cord, which is at about L1 to L2 in adults. A needle at L3-4 is therefore safe.'}},
neuron:{n:'A neuron',s:'From dendrite to nerve ending',dir:[.1,.1,1],t:['action-pot','cellmem-ph','local-as','cholinergic','gbs-mg'],p:{
 'Cell body':'Holds the nucleus and Nissl bodies, which make protein.',
 'Nucleus':'Moves to the side when the axon is cut (chromatolysis).',
 'Dendrites':'Receive signals from other cells.',
 'Axon':'Carries the impulse away. Transport towards the ending uses kinesin, and back uses dynein.',
 'Myelin sheath':'Made by Schwann cells in nerves and by oligodendrocytes in the brain and cord. It is lost in Guillain-Barré syndrome and multiple sclerosis.',
 'Nodes of Ranvier':'Gaps full of sodium channels. The impulse jumps from node to node.',
 'Axon terminals':'Release the transmitter when calcium enters. Botulinum toxin blocks this step.'}},
skin:{n:'The skin',s:'Layers, glands, hair and vessels',dir:[.55,.35,1],t:['bullous','lesion-de','eczema-de','skin-path','wound-sx','burn-sx','skin-sx'],push:{'Epidermis':[0,.75,0],'Hair':[0,1.05,0],'Dermis':[0,.15,0],'Subcutaneous fat':[0,-.45,0],'Artery':[0,-.15,.35],'Vein':[0,-.15,.35],'Nerve':[0,-.15,.35],'Hair follicle':[0,.15,.45],'Sebaceous gland':[0,.15,.45],'Sweat gland':[0,.15,.45]},p:{
 'Epidermis':'Has no vessels. Melanocytes and the dividing cells lie in the basal layer.',
 'Dermis':'Collagen, elastic fibres, vessels and nerves. A burn that spares part of it can heal by itself.',
 'Subcutaneous fat':'Insulates and cushions. Insulin is injected here.',
 'Hair':'Dead keratin above the skin.',
 'Hair follicle':'Holds stem cells that help to cover a wound.',
 'Sebaceous gland':'Opens into the follicle. Blocked and inflamed, it causes acne.',
 'Sweat gland':'Eccrine glands are sympathetic, but use acetylcholine.',
 'Artery':'Its branches widen to lose heat.','Vein':'Drains the plexus under the dermis.','Nerve':'Free endings sense pain and heat. Leprosy damages these nerves early.'}},
uterus:{n:'Uterus, tubes and ovaries',s:'Cut open to show the cavity',dir:[.1,.05,1],t:['female-path','repro-ph','ovary-path','sexhorm','contra-og','infert-og','aub-og','endomet-og','ectopic-og','amenor-og','cervix-og','endoca-og','ovaryca-og','pid-og','pcos-og','miscar-og'],p:{
 'Fundus':'The part above the openings of the tubes. Its height is used to follow a pregnancy.',
 'Body of the uterus':'Smooth muscle. Its crossed fibres squeeze the vessels shut after delivery, like living ligatures.',
 'Cervix':'Most cancers start at the transformation zone, where the two linings meet.',
 'Endometrial cavity':'A flat triangle. Its lining sheds down to the basal layer in each period.',
 'Fallopian tube':'Fertilisation happens in the ampulla, which is also the commonest site of ectopic pregnancy.',
 'Fimbriae':'Catch the egg. Many high-grade serous cancers begin here.',
 'Ovary':'Its artery comes straight from the aorta. The right vein joins the vena cava, the left joins the left renal vein.',
 'Ovarian ligament':'Joins the ovary to the uterus. It is a remnant of the gubernaculum.'}},
nephron:{n:'The nephron',s:'From filter to collecting duct',dir:[0,.05,1],t:['diuretics','gfr-ph','tubule-ph','raas','nephritic','renal-path','aki-med','nephrotic-med','acid-base','sodium-med','ckd-med'],p:{
 'Glomerulus':'A knot of capillaries that filters about 125 mL a minute.',
 'Bowman capsule':'Catches the filtrate. Podocytes form its inner layer.',
 'Afferent arteriole':'Kept open by prostaglandins. NSAIDs narrow it.',
 'Efferent arteriole':'Narrowed by angiotensin II. ACE inhibitors widen it.',
 'Proximal convoluted tubule':'Takes back about two-thirds of sodium and water, and nearly all glucose. SGLT2 inhibitors and acetazolamide act here.',
 'Descending limb of Henle':'Lets water out, not salt.',
 'Ascending limb of Henle':'Lets salt out, not water. Loop diuretics block its Na-K-2Cl pump.',
 'Distal convoluted tubule':'Thiazides block its Na-Cl pump. Parathyroid hormone saves calcium here.',
 'Collecting duct':'Aldosterone acts on principal cells. ADH puts in aquaporin 2.',
 'Vasa recta':'Slow blood flow that keeps the medulla salty.'}},
dna:{n:'DNA',s:'Two strands and four bases',dir:[1,.1,.3],t:['genetic-path','dna-bc','rna-bc','nucleo-bc','genetic-pe','tools-bc','oncogenes','gsd'],p:{
 'Strand 5′ to 3′':'Sugar and phosphate. New DNA is always built in this direction.',
 'Strand 3′ to 5′':'Runs the opposite way (antiparallel).',
 'Adenine':'A purine. Pairs with thymine.','Thymine':'A pyrimidine. Found only in DNA. RNA uses uracil.',
 'Guanine':'A purine. Pairs with cytosine.','Cytosine':'A pyrimidine. Its methylation usually silences a gene.',
 'Hydrogen bonds':'Two between A and T, three between G and C. More GC means a higher melting temperature.'}},
virus:{n:'An enveloped virus',s:'Cut open to show the genome',dir:[-1,.3,.35],t:['hiv','hivhep-mi','hiv-cm','dnavir-mi','antiviral','hiv-med'],p:{
 'Envelope':'A lipid coat taken from the host cell. Soap, alcohol and drying destroy it.',
 'Surface spikes':'Proteins that bind the host cell. They are the main target of antibodies and vaccines.',
 'Matrix protein':'Links the envelope to the core.',
 'Genome with nucleocapsid protein':'RNA or DNA wrapped in protein.'}},
fskull:{n:'The fetal skull',s:'Bones, sutures, fontanelles and diameters',dir:[-.85,.6,.7],t:['pelvis-og','lower-or','labour-og','malpres-og','operat-og'],p:{
 'Frontal bones':'Two bones at birth, joined later.',
 'Parietal bones':'Two bones. The distance between their bumps is the biparietal diameter.',
 'Occipital bone':'The guide point in a vertex presentation.',
 'Anterior fontanelle':'Diamond shaped, where four sutures meet. Closes by about 18 months. Sunken in dehydration, bulging in raised pressure.',
 'Posterior fontanelle':'Small triangle, where three sutures meet. Closes by about 6 to 8 weeks. Felt easily when the head is well bent.',
 'Sagittal suture':'Between the parietal bones. Its direction tells the position of the head in labour.',
 'Frontal suture':'Between the two frontal bones.','Coronal suture':'Between frontal and parietal bones.','Lambdoid suture':'Between parietal and occipital bones.',
 'Face and skull base':'The base does not mould. In a face presentation the chin is the guide point.',
 'Suboccipitobregmatic diameter':'9.5 cm. The smallest one, in a well bent vertex.',
 'Occipitofrontal diameter':'11.5 cm. A poorly bent head, as in occipitoposterior position.',
 'Mentovertical diameter':'13.5 to 14 cm. The largest, in a brow presentation, which cannot deliver at term.',
 'Biparietal diameter':'9.5 cm. The head is engaged when this has passed the pelvic inlet.'}}
};
var M3=(()=>{const ic=(k,c='')=>`<svg class="i ${c}" viewBox="0 0 256 256" aria-hidden="true"><path d="${UI[k]}"/></svg>`;let v=null,key=null,sel=null,quiz=null,load=null;const $=s=>document.querySelector(s),E=x=>String(x).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
  const ofTopic=id=>Object.keys(MODELS).filter(k=>MODELS[k].t.includes(id));
  const lib=()=>window.M3V?Promise.resolve():load||(load=new Promise((r,j)=>{const s=document.createElement('script');s.src='vendor/three3d.js';s.onload=r;s.onerror=()=>{load=null;j(1)};document.head.append(s)}));
  const html=(k,big)=>{const m=MODELS[k],P=Object.keys(m.p);return`<div class="m3" data-m3="${k}"><div class="m3v ${big?'big':''}" id="m3v" role="img" aria-label="3D model: ${E(m.n)}. Parts are listed below."><img class="m3p" src="img/m3/${k}.webp" alt=""><span class="m3l" id="m3l" hidden></span><span class="m3h" id="m3h">Loading the model</span></div>
  <div class="m3b"><button data-a="m3spin" id="m3s" aria-pressed="true">${ic('spin','s')}Spin</button><label class="m3x">Take apart<input id="m3x" type="range" min="0" max="100" value="0"></label><button data-a="m3zoom" data-v="0.8" aria-label="Zoom in">+</button><button data-a="m3zoom" data-v="1.25" aria-label="Zoom out">−</button><button data-a="m3quiz" id="m3q">Quiz me</button><button data-a="m3reset">Reset</button></div>
  <div class="m3i" id="m3i" aria-live="polite"><p class="mut">Drag to turn, pinch to zoom, tap a part to learn it.</p></div><div class="m3c" id="m3c">${P.map((n,i)=>`<button data-a="m3pick" data-v="${E(n)}" aria-pressed="false"><i></i>${E(n)}</button>`).join('')}</div></div>`};
  function info(){const m=MODELS[key],i=$('#m3i');if(!i)return;
    if(quiz){const q=quiz;if(q.i>=q.L.length){i.innerHTML=`<b>${q.ok} of ${q.L.length} found first time</b><p class="mut">${q.ok===q.L.length?'Every part, first time. Try naming them from memory tomorrow.':'Turn the model and look again at: '+q.bad.map(E).join(', ')+'.'}</p><div class="row"><button class="go" data-a="m3quiz">Again</button><button data-a="m3reset">Done</button></div>`;return}
      i.innerHTML=`<small>${q.i+1} of ${q.L.length}</small><b>Find and tap: ${E(q.L[q.i])}</b><p class="${q.msg&&!q.good?'err':'mut'}">${E(q.msg||'Turn the model if you cannot see it.')}</p>`;return}
    i.innerHTML=sel?`<b>${E(sel)}</b><p>${E(m.p[sel]||'')}</p>`:'<p class="mut">Drag to turn, pinch to zoom, tap a part to learn it.</p>'}
  function chips(){document.querySelectorAll('#m3c button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===sel));const c=$('#m3c');if(c)c.hidden=!!quiz}
  function pick(n){if(!v)return;
    if(quiz){const q=quiz,w=q.L[q.i];if(!n||q.lock||q.i>=q.L.length)return;const ok=n===w;if(!q.miss&&ok)q.ok++;if(!ok&&!q.miss){q.miss=1;q.bad.push(w)}M.log({k:'m',md:key,ok:ok&&!q.miss?1:0});q.good=ok;q.msg=ok?'Yes. '+(MODELS[key].p[w]||''):`That is the ${n.toLowerCase()}. Look again.`;
      if(ok){q.lock=1;sel=w;v.select(w);setTimeout(()=>{if(quiz!==q)return;q.i++;q.miss=0;q.lock=0;q.msg='';sel=null;v&&v.select(null);info()},2600)}info();return}
    sel=n===sel?null:n;v.select(sel);info();chips()}
  let at='';function mount(old){const b=$('[data-m3]');
    /* the same page drawn again: keep the running model instead of loading it anew */
    if(b&&old&&key&&at===location.hash&&b.dataset.m3===old.dataset.m3){b.replaceWith(old);return}
    at=location.hash;if(v){v.dispose();v=null}sel=null;quiz=null;if(!b){key=null;return}key=b.dataset.m3;const el=$('#m3v'),k=key;
    const go=()=>lib().then(()=>{if(!document.contains(el)||key!==k)return;const l=$('#m3l');try{v=M3V.mount(el,`models/${k}.glb`,{dir:MODELS[k].dir,push:MODELS[k].push,onPick:pick,onSpin:s=>{const x=$('#m3s');x&&x.setAttribute('aria-pressed',s)},onFrame:p=>{const a=sel&&!quiz&&p(sel);l.hidden=!a;if(a){l.textContent=sel;l.style.transform=`translate(${Math.max(4,Math.min(el.clientWidth-l.offsetWidth-4,a[0]-l.offsetWidth/2))}px,${Math.max(4,a[1]-38)}px)`}}})}catch(e){$('#m3h').textContent='This device cannot show 3D. The parts are listed below.';return}
      v.ready.then(ps=>{el.classList.add('on');const h=$('#m3h');h&&h.remove();ps.forEach(p=>{const c=[...document.querySelectorAll('#m3c button')].find(x=>x.dataset.v===p.name);if(c)c.firstChild.style.background=p.col})}).catch(()=>{const h=$('#m3h');if(h)h.textContent='The model did not load. Check your connection and open this page again.'})}).catch(()=>{const h=$('#m3h');if(h)h.textContent='The 3D viewer did not load. Check your connection.'});
    if('IntersectionObserver'in window){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();go()}},{rootMargin:'200px'});io.observe(el)}else go()}
  document.addEventListener('input',e=>{if(e.target.id==='m3x'&&v)v.explode(e.target.value/100*1.1)});
  return{html,mount,pick,zoom(k){v&&v.zoom(+k)},ofTopic,get v(){return v},spin(){if(!v)return;const b=$('#m3s'),s=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',s);v.spin(s)},reset(){if(!v)return;quiz=null;sel=null;v.reset();const x=$('#m3x');if(x)x.value=0;info();chips()},
    quiz(){if(!v)return;sel=null;v.select(null);v.spin(false);const s=$('#m3s');s&&s.setAttribute('aria-pressed',false);const L=Object.keys(MODELS[key].p).sort(()=>Math.random()-.5).slice(0,6);quiz={L,i:0,ok:0,bad:[],miss:0};info();chips()},
    done(k){const L=M.logs().filter(l=>l.k==='m'&&l.md===k);return{n:L.length,ok:L.filter(l=>l.ok).length}}}})();
