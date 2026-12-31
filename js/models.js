/* Interactive 3D models. Source meshes and the renderer are kept outside the app.
   p: part -> one line to learn. t: topics that show the model. dir: starting view. push: how far a part moves when taken apart (used by the renderer).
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
 'Ascending limb of Henle':'Lets salt out, not water. Loop diuretics block its Na-K-2Cl carrier.',
 'Distal convoluted tubule':'Thiazides block its Na-Cl carrier. Parathyroid hormone saves calcium here.',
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
/* The viewer shows pictures of each model rendered beforehand from 32 sides, level, from above, from below and taken apart.
   No graphics chip is used, so it cannot stop the page. One pack file per view: models/<key>-<view>.bin
   = 4 bytes header length, header JSON {p:[[part,colour]],m:[per side, per part: [x,y,area] in 1/1000 or 0],a:[picture sizes],b:[part map sizes]}, pictures, part maps (run lengths). */
var M3=(()=>{const N=32,Q=234,ic=(k,c='')=>`<svg class="i ${c}" viewBox="0 0 256 256" aria-hidden="true"><path d="${UI[k]}"/></svg>`,$=s=>document.querySelector(s),E=x=>String(x).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  let v=null,key=null,sel=null,quiz=null,at='';
  const ofTopic=id=>Object.keys(MODELS).filter(k=>MODELS[k].t.includes(id));
  function view(el,k,on){
    const cv=document.createElement('canvas'),g=cv.getContext('2d'),mk=document.createElement('canvas'),mg=mk.getContext('2d');cv.setAttribute('aria-hidden','true');mk.width=mk.height=Q;el.appendChild(cv);
    const packs={},pics=new Map();let row=0,f=0,z=1,part=0,dead=false,raf=0,w=0,h=0,spin=false,vel=0,goal=null,last=0,W=0;
    const load=r=>packs[r]||(packs[r]=fetch(`models/${k}-${r}.bin`).then(x=>{if(!x.ok)throw 0;return x.arrayBuffer()}).then(b=>{const n=new DataView(b).getUint32(0,true),d=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));let o=4+n;d.A=d.a.map(s=>{const x=new Blob([new Uint8Array(b,o,s)],{type:'image/webp'});o+=s;return x});d.B=d.b.map(s=>{const x=new Uint8Array(b,o,s);o+=s;return x});packs[r].d=d;return d}).catch(e=>{delete packs[r];throw e}));
    const cur=()=>((Math.round(f)%N)+N)%N,data=()=>packs[row]&&packs[row].d;
    function pic(r,i){const id=r+':'+i,o=pics.get(id);if(o){pics.delete(id);pics.set(id,o);return o.i}const d=packs[r]&&packs[r].d;if(!d)return null;const s={i:null};pics.set(id,s);
      const u=URL.createObjectURL(d.A[i]),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);const fin=()=>{s.i=im;if(!dead&&r===row)paint()};im.decode?im.decode().then(fin,fin):fin()};im.onerror=()=>pics.delete(id);im.src=u;
      while(pics.size>20)pics.delete(pics.keys().next().value);return null}
    function map(i){const d=data();if(!d)return null;if(d.M&&d.Mi===i)return d.M;const o=new Uint8Array(Q*Q),b=d.B[i];let p=0;for(let j=0;j<b.length;j+=2){o.fill(b[j+1],p,p+b[j]);p+=b[j]}d.M=o;d.Mi=i;return o}
    const size=()=>{const b=el.getBoundingClientRect();if(!b.width)return;w=b.width;h=b.height;const r=Math.min(devicePixelRatio||1,2);cv.width=w*r;cv.height=h*r;g.setTransform(r,0,0,r,0,0);W=Math.min(w,h);paint()};
    const box=()=>{const s=W*z,d=data(),c=z>1&&part&&d&&d.m[cur()][part-1];let x=(w-s)/2,y=(h-s)/2;if(c){x=Math.min(0,Math.max(w-s,w/2-c[0]/1000*s));y=Math.min(0,Math.max(h-s,h/2-c[1]/1000*s))}return[x,y,s]};
    let shown=null;
    function paint(){if(dead||!w)return;const i=cur();let im=pic(row,i);for(const j of[1,-1,2])pic(row,(i+j+N)%N);if(!im){if(!shown)return;im=shown}else shown=im;const[x,y,s]=box();g.clearRect(0,0,w,h);g.imageSmoothingQuality='high';g.drawImage(im,x,y,s,s);
      if(part){const M=map(i);if(M){const D=mg.createImageData(Q,Q),c=getComputedStyle(document.documentElement).colorScheme.includes('dark')&&matchMedia('(prefers-color-scheme:dark)').matches?[36,28,25]:[250,243,230];for(let p=0;p<M.length;p++)if(M[p]!==part){D.data[p*4]=c[0];D.data[p*4+1]=c[1];D.data[p*4+2]=c[2];D.data[p*4+3]=196}mg.putImageData(D,0,0);g.globalCompositeOperation='source-atop';g.drawImage(mk,x,y,s,s);g.globalCompositeOperation='source-over'}}
      on.frame&&on.frame(n=>{const d=data(),j=d?d.p.findIndex(q=>q[0]===n):-1,c=j>=0&&d.m[i][j];return c?[x+c[0]/1000*s,y+c[1]/1000*s]:null})}
    function step(t){raf=0;if(dead)return;const dt=Math.min(50,t-last||16);last=t;const a=cur();if(goal!==null){const d=goal-f;if(Math.abs(d)<.3){f=goal;goal=null}else f+=d*Math.min(1,dt/90)}else if(spin)f+=dt/1000*5;else if(Math.abs(vel)>.002){f+=vel*dt;vel*=Math.pow(.994,dt)}else vel=0;if(cur()!==a)paint();if(goal!==null||spin||vel)kick();else last=0}
    const kick=()=>{if(!raf&&!dead&&!document.hidden)raf=requestAnimationFrame(step)};
    const stop=()=>{if(spin){spin=false;on.spin&&on.spin(false)}};
    const to=r=>{if(r===row)return Promise.resolve();el.classList.add('wait');return load(r).then(()=>{if(dead)return;row=r;el.classList.remove('wait');paint();on.row&&on.row(r)}).catch(()=>el.classList.remove('wait'))};
    let dn=null;
    cv.addEventListener('pointerdown',e=>{dn={x:e.clientX,y:e.clientY,t:Date.now(),f,m:0,px:e.clientX,pt:e.timeStamp,dy:0};vel=0;goal=null;stop();if(e.pointerType==='mouse')try{cv.setPointerCapture(e.pointerId)}catch(_){}});
    cv.addEventListener('pointermove',e=>{if(!dn)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y;if(Math.hypot(dx,dy)>6)dn.m=1;if(!dn.m)return;f=dn.f-dx/Math.max(220,W)*N*.62;const dt=e.timeStamp-dn.pt;if(dt>0)vel=.6*vel+.4*(-(e.clientX-dn.px)/Math.max(220,W)*N*.62/dt);dn.px=e.clientX;dn.pt=e.timeStamp;if(e.pointerType==='mouse'&&row!==3&&Math.abs(dy-dn.dy)>70){const d=Math.sign(dy-dn.dy);dn.dy=dy;tilt(d)}paint()});
    const up=e=>{if(!dn)return;const d=dn;dn=null;if(d.m){if(e.timeStamp-d.pt>80)vel=0;kick();return}if(e.type==='pointercancel'||Date.now()-d.t>600)return;const b=cv.getBoundingClientRect(),[x,y,s]=box(),X=Math.floor((e.clientX-b.left-x)/s*Q),Y=Math.floor((e.clientY-b.top-y)/s*Q),M=map(cur()),D=data();if(!M)return;let n=0;for(let r=0;r<=5&&!n;r++)for(let a=0;a<8&&!n;a++){const i=Math.round(X+r*Math.cos(a*.785)),j=Math.round(Y+r*Math.sin(a*.785));if(i>=0&&j>=0&&i<Q&&j<Q)n=M[j*Q+i]}on.pick(n?D.p[n-1][0]:null,1)};
    cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    const ORD=[2,0,1],tilt=d=>{if(row===3)return;const i=Math.max(0,Math.min(2,ORD.indexOf(row)+d));to(ORD[i])};
    const ro=new ResizeObserver(size);ro.observe(el);const vis=()=>{if(!document.hidden&&(spin||vel))kick()};document.addEventListener('visibilitychange',vis);
    const ready=load(0).then(d=>{if(dead)return d.p;size();return d.p});
    return{ready,tilt,get apart(){return row===3},apart_(b){return to(b?3:0)},zoom(q){z=Math.max(1,Math.min(3,z/q));paint()},spin(b){spin=b;vel=0;goal=null;if(b)kick()},
      select(n,turn){const d=data();part=n&&d?d.p.findIndex(q=>q[0]===n)+1:0;if(!part||!turn)return paint();const best=D=>{let b=-1,a=0;D.m.forEach((m,i)=>{const c=m[part-1];if(c){const s=c[2]*(1-.012*Math.abs(((i-f)%N+N*1.5)%N-N/2));if(s>a){a=s;b=i}}});return[b,a]};
        const face=()=>{const[b]=best(data());if(b<0)return paint();let g0=b+N*Math.round((f-b)/N);if(still())f=g0;else{goal=g0;vel=0;kick()}paint()};const[,a]=best(d);if(a<90&&row!==3)load(3).then(D=>{if(best(D)[1]>a*1.5)return to(3)}).then(face,face);else face()},
      reset(){z=1;part=0;vel=0;goal=null;f=0;to(0).then(paint);paint()},dispose(){dead=true;cancelAnimationFrame(raf);ro.disconnect();document.removeEventListener('visibilitychange',vis);pics.clear();cv.remove()}}}
  const html=(k,big)=>{const m=MODELS[k],P=Object.keys(m.p);return`<div class="m3" data-m3="${k}"><div class="m3v ${big?'big':''}" id="m3v" role="img" aria-label="3D model: ${E(m.n)}. Parts are listed below."><img class="m3p" src="img/m3/${k}.webp" alt=""><span class="m3l" id="m3l" hidden></span><span class="m3h" id="m3h">Loading the model</span></div>
  <div class="m3b"><button data-a="m3apart" id="m3a" aria-pressed="false">Take apart</button><button data-a="m3quiz" id="m3q">Quiz me</button><button data-a="m3spin" id="m3s" aria-pressed="false">${ic('spin','s')}Spin</button><span class="m3g"><button data-a="m3tilt" data-v="1" aria-label="Look from above">Top</button><button data-a="m3tilt" data-v="-1" aria-label="Look from below">Under</button></span><span class="m3g"><button data-a="m3zoom" data-v="0.75" aria-label="Zoom in">+</button><button data-a="m3zoom" data-v="1.34" aria-label="Zoom out">−</button></span><button data-a="m3reset">Reset</button></div>
  <div class="m3i" id="m3i" aria-live="polite"><p class="mut">Slide left or right to turn it. Tap a part to learn it.</p></div><div class="m3c" id="m3c">${P.map(n=>`<button data-a="m3pick" data-v="${E(n)}" aria-pressed="false"><i></i>${E(n)}</button>`).join('')}</div></div>`};
  function info(){const m=MODELS[key],i=$('#m3i');if(!i)return;
    if(quiz){const q=quiz;if(q.i>=q.L.length){i.innerHTML=`<b>${q.ok} of ${q.L.length} found first time</b><p class="mut">${q.ok===q.L.length?'Every part, first time. Try naming them from memory tomorrow.':'Turn the model and look again at: '+q.bad.map(E).join(', ')+'.'}</p><div class="row"><button class="go" data-a="m3quiz">Again</button><button data-a="m3reset">Done</button></div>`;return}
      i.innerHTML=`<small>${q.i+1} of ${q.L.length}</small><b>Find and tap: ${E(q.L[q.i])}</b><p class="${q.msg&&!q.good?'err':'mut'}">${E(q.msg||'Turn it, or take it apart, if you cannot see it.')}</p>`;return}
    i.innerHTML=sel?`<b>${E(sel)}</b><p>${E(m.p[sel]||'')}</p>`:'<p class="mut">Slide left or right to turn it. Tap a part to learn it.</p>'}
  function chips(){document.querySelectorAll('#m3c button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===sel));const c=$('#m3c');if(c)c.hidden=!!quiz}
  function pick(n,tap){if(!v)return;
    if(quiz){const q=quiz,w=q.L[q.i];if(!n||q.lock||q.i>=q.L.length)return;const ok=n===w;if(!q.miss&&ok)q.ok++;if(!ok&&!q.miss){q.miss=1;q.bad.push(w)}M.log({k:'m',md:key,ok:ok&&!q.miss?1:0});q.good=ok;q.msg=ok?'Yes. '+(MODELS[key].p[w]||''):`That is the ${n.toLowerCase()}. Look again.`;
      if(ok){q.lock=1;sel=w;v.select(w);setTimeout(()=>{if(quiz!==q)return;q.i++;q.miss=0;q.lock=0;q.msg='';sel=null;v&&v.select(null);info()},2600)}info();return}
    sel=n===sel?null:n;v.select(sel,!tap);info();chips()}
  function mount(old){const b=$('[data-m3]');
    /* the same page drawn again: keep the running model instead of loading it anew */
    if(b&&old&&key&&at===location.hash&&b.dataset.m3===old.dataset.m3){b.replaceWith(old);return}
    at=location.hash;if(v){v.dispose();v=null}sel=null;quiz=null;if(!b){key=null;return}key=b.dataset.m3;const el=$('#m3v'),k=key;
    const go=()=>{if(!document.contains(el)||key!==k)return;const l=$('#m3l');v=view(el,k,{pick,spin:s=>{const x=$('#m3s');x&&x.setAttribute('aria-pressed',s)},row:r=>{const x=$('#m3a');if(x){x.setAttribute('aria-pressed',r===3);x.textContent=r===3?'Put together':'Take apart'}},frame:p=>{const a=sel&&!quiz&&p(sel);l.hidden=!a;if(a){l.textContent=sel;l.style.transform='translate(12px,12px)'}}});
      v.ready.then(ps=>{el.classList.add('on');const h=$('#m3h');h&&h.remove();ps.forEach(p=>{const c=[...document.querySelectorAll('#m3c button')].find(x=>x.dataset.v===p[0]);if(c)c.firstChild.style.background=p[1]})}).catch(()=>{const h=$('#m3h');if(h)h.textContent='The model did not load. Check your connection and open this page again.'})};
    if('IntersectionObserver'in window){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();go()}},{rootMargin:'200px'});io.observe(el)}else go()}
  return{html,mount,pick,zoom(k){v&&v.zoom(+k)},tilt(d){v&&(v.apart?v.apart_(0).then(()=>v.tilt(+d)):v.tilt(+d))},apart(){v&&v.apart_(!v.apart)},ofTopic,get v(){return v},spin(){if(!v)return;const b=$('#m3s'),s=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',s);v.spin(s)},reset(){if(!v)return;quiz=null;sel=null;v.reset();info();chips()},
    quiz(){if(!v)return;sel=null;v.select(null);v.spin(false);const s=$('#m3s');s&&s.setAttribute('aria-pressed',false);const L=Object.keys(MODELS[key].p).sort(()=>Math.random()-.5).slice(0,6);quiz={L,i:0,ok:0,bad:[],miss:0};info();chips()},
    done(k){const L=M.logs().filter(l=>l.k==='m'&&l.md===k);return{n:L.length,ok:L.filter(l=>l.ok).length}}}})();
