const menu=document.querySelector('.menu'),links=document.querySelector('.links');menu?.addEventListener('click',()=>links.classList.toggle('open'));document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(e=>io.observe(e));document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());

// Impressora 3D interativa: o cabeçote acompanha o ponteiro dentro da área.
document.querySelectorAll('.printer-scene').forEach(scene=>{
  const head=scene.querySelector('.print-head');
  const beam=scene.querySelector('.print-beam');
  const svg=scene.querySelector('.printer-svg');
  if(!head||!svg)return;
  const move=(ev)=>{
    const r=scene.getBoundingClientRect();
    const px=Math.max(0,Math.min(1,(ev.clientX-r.left)/r.width));
    const py=Math.max(0,Math.min(1,(ev.clientY-r.top)/r.height));
    // A faixa limita o cabeçote à área útil da impressora.
    const x=(px-.5)*116;
    const y=(py-.37)*66;
    head.style.setProperty('--unused','0');
    head.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    // O feixe parte do bico e acompanha o cabeçote até a peça.
    const nozzleX=263+x, nozzleY=158+y;
    beam.setAttribute('d',`M${nozzleX.toFixed(1)} ${nozzleY.toFixed(1)}V${Math.max(198,nozzleY+24).toFixed(1)}`);
    svg.style.setProperty('--machine-y',`${((px-.5)*-5).toFixed(1)}deg`);
    scene.classList.add('is-active');
  };
  const reset=()=>{
    head.style.transform='translate(0px,0px)';
    beam.setAttribute('d','M263 158V265');
    svg.style.setProperty('--machine-y','0deg');
    scene.classList.remove('is-active');
  };
  scene.addEventListener('pointermove',move);
  scene.addEventListener('pointerleave',reset);
  scene.addEventListener('pointerdown',move);
});
