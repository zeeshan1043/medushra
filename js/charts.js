/* Charts. Each draws at its real width, uses at most two colours, and answers
   touch or pointer with exact values. All values come from saved results. */
var CH=(()=>{
  const e=x=>String(x).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
  const tip=(fig,html,x,W)=>{const t=fig.querySelector('.tip');t.innerHTML=html;t.style.display='block';const w=t.offsetWidth;t.style.left=Math.max(0,Math.min(W-w,x-w/2))+'px'};
  const off=fig=>{const t=fig.querySelector('.tip');if(t)t.style.display='none';fig.querySelectorAll('.on').forEach(n=>n.classList.remove('on'));const c=fig.querySelector('.cross');if(c)c.setAttribute('opacity',0)};
  const pathTop=(x,y,w,b,r)=>{r=Math.min(r,w/2,b-y);return`M${x} ${b}V${y+r}Q${x} ${y} ${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${b}Z`};
  const nice=m=>{const p=10**Math.floor(Math.log10(Math.max(1,m)));for(const k of[1,2,4,5,10])if(k*p>=m)return Math.max(4,k*p);return 10*p};
  const T={};
  /* one value per day; d: [{l,v,tip,now}] */
  T.cols=(d,o)=>(W,H)=>{const L=30,B=H-26,Tp=20,mx=nice(Math.max(...d.map(x=>x.v),o.goal||0)),bw=(W-L)/d.length,w=Math.min(24,bw*.62),Y=v=>B-(B-Tp)*v/mx;
    const g=[0,mx/2,mx].map(v=>`<path class="gr" d="M${L} ${Y(v)}H${W}"/><text class="ax" x="${L-8}" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join('');
    const top=Math.max(...d.map(x=>x.v));
    return{s:g+(o.goal?`<path class="goal" d="M${L} ${Y(o.goal)}H${W}"/>`:'')+d.map((x,i)=>{const cx=L+bw*i+bw/2;return`<g class="hit" data-i="${i}"><rect x="${L+bw*i}" y="0" width="${bw}" height="${H}" fill="transparent"/>${x.v?`<path class="bar1 ${x.now?'now':''}" d="${pathTop(cx-w/2,Math.min(Y(x.v),B-3),w,B,4)}"/>`:`<path class="nil" d="M${cx-w/2} ${B}h${w}"/>`}${x.v&&(x.now||x.v===top)?`<text class="vl" x="${cx}" y="${Y(x.v)-6}" text-anchor="middle">${x.v}</text>`:''}<text class="ax ${x.now?'b':''}" x="${cx}" y="${H-7}" text-anchor="middle">${d.length>10&&i%2?'':e(x.l)}</text></g>`}).join(''),x:i=>L+bw*i+bw/2,t:i=>d[i].tip}};
  /* two 14-day recall curves with the gap between them filled */
  T.curve=o=>(W,H)=>{const L=40,R=W-54,B=H-28,Tp=14,n=o.skip.length-1,all=[...o.skip,...o.keep],lo=Math.max(0,Math.floor((Math.min(...all)-.02)*10)/10),X=i=>L+(R-L)*i/n,Y=v=>B-(B-Tp)*(v-lo)/(1-lo),P=a=>a.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('');
    const mid=(1+lo)/2,a=o.keep[n],b=o.skip[n];let ya=Y(a),yb=Y(b);if(yb-ya<17){const m=(ya+yb)/2;ya=m-8.5;yb=m+8.5}
    const pc=v=>Math.round(v*100)+'%';
    return{s:[1,mid,lo].map(v=>`<path class="gr" d="M${L} ${Y(v)}H${R}"/><text class="ax" x="${L-8}" y="${Y(v)+4}" text-anchor="end">${pc(v)}</text>`).join('')+(o.same?'':`<path d="${P(o.keep)}${o.skip.map((v,i)=>'L'+X(n-i).toFixed(1)+' '+Y(o.skip[n-i]).toFixed(1)).join('')}Z" class="gap"/>`)+`<path class="ln r" d="${P(o.skip)}"/>${o.same?'':`<path class="ln bl" d="${P(o.keep)}"/>`}<g class="cross" opacity="0"><path d="M0 ${Tp}V${B}"/><circle class="r" r="5"/><circle class="bl" r="5"/></g><circle class="dt r" cx="${X(n)}" cy="${Y(b)}" r="4.5"/>${o.same?`<text class="vl" x="${R+10}" y="${Y(b)+5}">${pc(b)}</text>`:`<circle class="dt bl" cx="${X(n)}" cy="${Y(a)}" r="4.5"/><text class="vl" x="${R+10}" y="${ya+5}">${pc(a)}</text><text class="vl" x="${R+10}" y="${yb+5}">${pc(b)}</text>`}${[0,7,14].map(i=>`<text class="ax" x="${X(i)}" y="${H-7}" text-anchor="${i?i===14?'end':'middle':'start'}">${i?'In '+i+' days':'Today'}</text>`).join('')}`,
      pick:x=>Math.max(0,Math.min(n,Math.round((x-L)/(R-L)*n))),mv:(f,i)=>{const c=f.querySelector('.cross');c.setAttribute('opacity',1);c.querySelector('path').setAttribute('transform',`translate(${X(i)} 0)`);const[p,q]=c.querySelectorAll('circle');p.setAttribute('cx',X(i));p.setAttribute('cy',Y(o.skip[i]));q.setAttribute('cx',X(i));q.setAttribute('cy',Y(o.keep[i]));q.style.display=o.same?'none':''},
      x:X,t:i=>`<b>${i?'In '+i+(i===1?' day':' days'):'Today'}</b><br>${o.same?`Estimated recall ${pc(o.skip[i])}`:`<i class="k bl"></i>Revise ${pc(o.keep[i])}<br><i class="k r"></i>Skip ${pc(o.skip[i])}`}`}};
  /* weekly accuracy; gaps are left where nothing was answered */
  T.line=d=>(W,H)=>{const L=40,R=W-22,B=H-26,Tp=16,n=d.length-1,X=i=>L+14+(R-L-14)*i/n,Y=v=>B-(B-Tp)*v;let p='',pen=0;d.forEach((x,i)=>{if(x.v==null){pen=0;return}p+=(pen?'L':'M')+X(i)+' '+Y(x.v);pen=1});const li=d.map(x=>x.v!=null).lastIndexOf(true);
    return{s:[0,.5,1].map(v=>`<path class="gr" d="M${L} ${Y(v)}H${W}"/><text class="ax" x="${L-8}" y="${Y(v)+4}" text-anchor="end">${v*100}%</text>`).join('')+`<path class="ln r" d="${p}"/>`+d.map((x,i)=>`<g class="hit" data-i="${i}"><rect x="${X(i)-22}" y="0" width="44" height="${H}" fill="transparent"/>${x.v!=null?`<circle class="dt r" cx="${X(i)}" cy="${Y(x.v)}" r="4.5"/>`:''}${i===li?`<text class="vl" x="${X(i)}" y="${Y(x.v)-11<12?Y(x.v)+22:Y(x.v)-11}" text-anchor="middle">${Math.round(x.v*100)}%</text>`:''}<text class="ax" x="${X(i)}" y="${H-7}" text-anchor="middle">${e(x.l)}</text></g>`).join(''),x:X,t:i=>d[i].tip}};
  const Q=[];
  const fig=(kind,data,o={},h=190,label='')=>{Q.push([kind,data,o]);return`<div class="fgc" data-c="${Q.length-1}" style="height:${h}px"><svg role="img" aria-label="${e(label)}"></svg><div class="tip" role="status"></div></div>`};
  function draw(f){const q=Q[f.dataset.c];if(!q)return;const W=f.clientWidth,H=f.clientHeight;if(!W)return;const r=T[q[0]](q[1],q[2])(W,H),s=f.querySelector('svg');s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=r.s;
    const go=ev=>{const x=ev.clientX-f.getBoundingClientRect().left;let i;if(r.pick)i=r.pick(x);else{const h=ev.target.closest&&ev.target.closest('.hit');if(!h)return off(f);i=+h.dataset.i;f.querySelectorAll('.on').forEach(n=>n.classList.remove('on'));h.classList.add('on')}if(r.mv)r.mv(f,i);tip(f,r.t(i),r.x(i),W)};
    s.onpointermove=go;s.onpointerdown=go;f.onpointerleave=()=>off(f)}
  const ro=new ResizeObserver(a=>a.forEach(x=>draw(x.target)));
  /* accuracy per subject on one scale: a dot, its count, and a 60% guide */
  const dots=rows=>`<div class="dots"><div class="dh"><span></span><span><i style="left:0">0</i><i style="left:60%">60%</i><i style="left:100%">100%</i></span><span></span></div>${rows.map(r=>`<div><span>${e(r.l)}</span><span class="tr"><u></u>${r.n?`<b class="${r.ok/r.n<.6?'lo':''}" style="left:${100*r.ok/r.n}%"></b><s style="width:${100*r.ok/r.n}%"></s>`:''}</span><span>${r.n?`${r.ok} of ${r.n}`:'–'}</span></div>`).join('')}</div>`;
  /* progress towards a target */
  const goal=(l,v,g)=>`<div class="gl"><div class="row sp nw"><span>${e(l)}</span><b>${v} <small>of ${g}</small></b></div><div class="bar"><i style="width:${Math.min(100,100*v/g)}%"></i></div></div>`;
  return{fig,dots,goal,reset:()=>{Q.length=0;ro.disconnect()},mount:()=>document.querySelectorAll('.fgc').forEach(f=>ro.observe(f))}
})();
