/* Full-screen picture viewer: opens fitted to the screen. Pinch, wheel, double tap or the buttons zoom; drag to move. */
var ZV=(()=>{let d,box,k=1,x=0,y=0,w=0,h=0,last=0,mv=0;const P=new Map();
  const put=()=>{const W=box.clientWidth,H=box.clientHeight,sw=w*k,sh=h*k;x=sw<=W?(W-sw)/2:Math.min(0,Math.max(W-sw,x));y=sh<=H?(H-sh)/2:Math.min(0,Math.max(H-sh,y));const p=box.firstChild;p.style.transform=`translate(${x}px,${y}px) scale(${k})`;d.querySelector('output').textContent=Math.round(k*100)+'%';d.querySelector('[data-z="-"]').disabled=k<=1;d.querySelector('[data-z="+"]').disabled=k>=6};
  const zoom=(n,cx,cy)=>{n=Math.min(6,Math.max(1,n));cx=cx??box.clientWidth/2;cy=cy??box.clientHeight/2;x=cx-(cx-x)*n/k;y=cy-(cy-y)*n/k;k=n;put()};
  const fit=()=>{const p=box.firstChild,r=+p.dataset.r,W=box.clientWidth-28,H=box.clientHeight-28;w=Math.min(W,H*r);h=w/r;p.style.width=w+'px';p.style.height=h+'px';k=1;x=y=0;put()};
  const at=e=>{const r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  function make(){d=document.createElement('dialog');d.id='zv';d.setAttribute('aria-label','Picture viewer');d.innerHTML='<div class="zs"></div><div class="zt"><button data-z="-" aria-label="Zoom out">−</button><output>100%</output><button data-z="+" aria-label="Zoom in">+</button><button data-z="f">Fit</button><button data-z="x">Close</button></div>';document.body.append(d);box=d.firstChild;
    d.addEventListener('click',e=>{const z=e.target.closest('[data-z]');if(!z)return;({'-':()=>zoom(k/1.5),'+':()=>zoom(k*1.5),f:fit,x:()=>d.close()})[z.dataset.z]()});
    box.addEventListener('pointerdown',e=>{box.setPointerCapture(e.pointerId);P.set(e.pointerId,at(e));mv=0});
    box.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const o=[...P.values()].map(p=>[...p]),n=at(e);P.set(e.pointerId,n);const c=[...P.values()];
      if(c.length===1){x+=n[0]-o[0][0];y+=n[1]-o[0][1];mv+=Math.abs(n[0]-o[0][0])+Math.abs(n[1]-o[0][1]);put()}
      else if(c.length===2){mv=99;const D=a=>Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])||1,M=a=>[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2],m0=M(o),m=M(c);x+=m[0]-m0[0];y+=m[1]-m0[1];zoom(k*D(c)/D(o),m[0],m[1])}});
    const up=e=>{if(!P.delete(e.pointerId)||e.type!=='pointerup'||P.size||mv>8)return;const t=Date.now(),[cx,cy]=at(e);if(t-last<320){last=0;k>1.05?fit():zoom(2.5,cx,cy)}else last=t};
    box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
    box.addEventListener('wheel',e=>{e.preventDefault();zoom(k*Math.exp(-e.deltaY/400),...at(e))},{passive:false});
    d.addEventListener('keydown',e=>{if(e.key==='+'||e.key==='=')zoom(k*1.5);else if(e.key==='-')zoom(k/1.5);else if(e.key==='0')fit()});
    addEventListener('resize',()=>d.open&&fit())}
  return{open(el){if(!d)make();P.clear();const c=el.cloneNode(true),r=el.getBoundingClientRect();c.dataset.r=r.width/r.height;c.style.aspectRatio='auto';c.querySelectorAll('.pn').forEach(b=>b.remove());c.querySelectorAll('button').forEach(b=>{b.tabIndex=-1;b.removeAttribute('data-a')});box.replaceChildren(c);d.showModal();fit()}}})();
