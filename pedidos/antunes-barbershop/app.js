const services=[['Corte Infantil até 10 anos',35,30],['Corte',45,30],['Alisante',50,15],['Barba Express',35,20],['Barba top (com toalha quente)',45,30],['Botox',70,30],['Combo (corte + barba Express + sobrancelha)',80,30],['Combo (corte + barba top)',80,45],['Combo (corte + barba Express)',70,30],['Combo (corte + barba top + sobrancelha)',90,40],['Combo (corte + barba + pigmentação)',90,40],['Combo (corte + sobrancelha)',55,30],['Corte raspado (1 pente + pezinho)',25,30],['Depilação nariz com cera',20,15],['Luzes',70,30],['Pezinho',15,15],['Pigmentação na barba',25,30],['Platinado',120,60],['Progressiva',80,30],['Sobrancelha',20,15]];
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const sel=document.querySelector('#serviceSelect'),grid=document.querySelector('#services');
services.forEach(([name,price,min])=>{let c=document.createElement('article');c.className='service';c.innerHTML=`<h3>${name}</h3><p>${money(price)}</p><small>${min} minutos</small><button type="button">AGENDAR ↗</button>`;c.querySelector('button').onclick=()=>{sel.value=name;document.querySelector('#agendar').scrollIntoView({behavior:'smooth'})};grid.append(c);let o=document.createElement('option');o.value=name;o.textContent=name+' — '+money(price);o.dataset.duration=min;sel.append(o)});

// Agenda: somente datas futuras, até 30 dias; horários em intervalos de 30 minutos.
const dateInput=document.querySelector('[name="date"]'),timeInput=document.querySelector('[name="time"]');
const pad=n=>String(n).padStart(2,'0');
const dateKey=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today=new Date();const maxDate=new Date(today.getFullYear(),today.getMonth(),today.getDate()+30);
dateInput.min=dateKey(today);dateInput.max=dateKey(maxDate);
const openingHours={0:null,1:['10:00','19:30'],2:['10:00','19:30'],3:['09:00','19:30'],4:['10:00','19:30'],5:['10:00','19:30'],6:['10:00','19:00']};
function updateTimes(){const chosen=dateInput.value;timeInput.innerHTML='<option value="">Selecione uma data primeiro</option>';timeInput.disabled=true;if(!chosen)return;const [y,m,d]=chosen.split('-').map(Number);const day=new Date(y,m-1,d).getDay();const hours=openingHours[day];if(!hours){timeInput.innerHTML='<option value="">Fechado aos domingos</option>';return;}const [openH,openM]=hours[0].split(':').map(Number),[closeH,closeM]=hours[1].split(':').map(Number);const start=openH*60+openM,end=closeH*60+closeM;const now=new Date();const minAllowed=new Date(now.getTime()+60*60*1000);let options='<option value="">Escolha um horário</option>';for(let t=start;t<end;t+=30){const hh=Math.floor(t/60),mm=t%60;const slot=new Date(y,m-1,d,hh,mm);if(t<minAllowed.getHours()*60+minAllowed.getMinutes()&&chosen===dateKey(now))continue;const duration=Number(sel.selectedOptions[0]?.dataset.duration||30);if(t+duration>end)continue;const slotDate=`${pad(d)}/${pad(m)}/${y}`;options+=`<option value="${pad(hh)}:${pad(mm)}">${pad(hh)}:${pad(mm)}</option>`;}timeInput.innerHTML=options;timeInput.disabled=false;if(options==='<option value="">Escolha um horário</option>')timeInput.innerHTML='<option value="">Sem horários disponíveis</option>';}
dateInput.addEventListener('change',updateTimes);sel.addEventListener('change',updateTimes);

const bookingForm=document.querySelector('#bookingForm');
const bookingStatus=document.querySelector('#bookingStatus');
const readBookings=()=>{try{const value=JSON.parse(localStorage.getItem('antunes_bookings')||'[]');return Array.isArray(value)?value:[]}catch{return []}};
bookingForm.addEventListener('submit',async e=>{
  e.preventDefault();
  const f=new FormData(bookingForm),chosen=f.get('date'),time=f.get('time');
  if(!bookingForm.reportValidity())return;
  if(!chosen||!time){bookingStatus.textContent='Escolha uma data e um horário disponíveis.';return;}
  const [y,m,d]=chosen.split('-').map(Number),[hh,mm]=time.split(':').map(Number);
  const day=new Date(y,m-1,d).getDay(),hours=openingHours[day];
  const start=hh*60+mm, duration=Number(sel.selectedOptions[0]?.dataset.duration||30);
  const open=hours?Number(hours[0].slice(0,2))*60+Number(hours[0].slice(3)):0;
  const close=hours?Number(hours[1].slice(0,2))*60+Number(hours[1].slice(3)):0;
  const requested=new Date(y,m-1,d,hh,mm),minimum=new Date(Date.now()+60*60*1000);
  if(!hours||start<open||start+duration>close||requested<minimum){bookingStatus.textContent='Esse horário não está disponível. Escolha outro dentro do expediente.';return;}
  if(!window.db){bookingStatus.textContent='Não foi possível conectar à agenda. Tente novamente.';return;}
  const button=bookingForm.querySelector('button[type="submit"],button:not([type])');button.disabled=true;button.textContent='Enviando...';
  try{
    const {data:businessId,error:businessError}=await db.rpc('get_public_business_id');
    if(businessError||!businessId)throw new Error('Agenda indisponível no momento.');
    const {error}=await db.from('bookings').insert({business_id:businessId,customer_name:f.get('name').trim(),phone:f.get('phone').trim(),service:f.get('service'),booking_date:chosen,booking_time:time,notes:f.get('notes')?.trim()||'',status:'Pendente'});
    if(error)throw error;
    bookingStatus.textContent='Solicitação enviada! A barbearia recebeu seu pedido e entrará em contato para confirmar.';
    bookingStatus.classList.add('success-message');bookingForm.reset();timeInput.innerHTML='<option value="">Selecione uma data primeiro</option>';timeInput.disabled=true;
    document.querySelector('#bookingStatus').scrollIntoView({behavior:'smooth',block:'center'});
  }catch(error){bookingStatus.textContent=error.message||'Não foi possível enviar o pedido. Tente novamente.';bookingStatus.classList.remove('success-message')}
  finally{button.disabled=false;button.textContent='Solicitar agendamento'}
});

const initial=[['Sebastian Vargas jimenez','06/11/2026','Barbeiro top de mais'],['Humberto Menezes','14/10/2026',''],['Ottmar Landenberger','28/04/2026',''],['Jose Ailson Silva Lima','23/11/2025',''],['Luiz Alberto Correia','04/07/2025','Excelente atendimento e agendamento funciona.'],['Kauan','26/06/2025',''],['Kainan Santos','28/05/2025',''],['Mateus Diniz','24/04/2025','Barbearia excelente, ótimo atendimento, planos e cortes!!'],['Douglas da Silva','17/04/2025','Melhor Barbearia da Zona Norte ✨'],['Ruan Silva','14/04/2025','']];let reviews=JSON.parse(localStorage.getItem('antunes_reviews')||'null')||initial.map(([name,date,comment])=>({name,date,comment,rating:5}));const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));function showReviews(){document.querySelector('#reviewList').innerHTML=reviews.map(r=>`<article class="review-card"><div class="stars-text">${'★'.repeat(r.rating||5)}${'☆'.repeat(5-(r.rating||5))}</div><h3>${safe(r.name)}</h3><small>${safe(r.date||'Avaliação')}</small><p>${safe(r.comment||'')}</p></article>`).join('')}showReviews();let rating=5;document.querySelectorAll('[data-star]').forEach(b=>{b.onclick=()=>{rating=Number(b.dataset.star);document.querySelectorAll('[data-star]').forEach(x=>x.classList.toggle('selected',Number(x.dataset.star)<=rating))};b.classList.add('selected')});document.querySelector('#reviewForm').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);reviews.unshift({name:f.get('name'),comment:f.get('comment'),rating,date:new Date().toLocaleDateString('pt-BR')});localStorage.setItem('antunes_reviews',JSON.stringify(reviews));showReviews();document.querySelector('#reviewStatus').textContent='Obrigado pela avaliação!';e.target.reset();rating=5;document.querySelectorAll('[data-star]').forEach(x=>x.classList.add('selected'))};

// Reveal animations for page sections and cards.
const revealTargets=document.querySelectorAll('section, .service, .review-card, .review-form');
revealTargets.forEach((el,index)=>{el.classList.add('reveal');el.style.transitionDelay=`${Math.min(index%4,3)*70}ms`;});
if('IntersectionObserver' in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}}),{threshold:.08});revealTargets.forEach(el=>revealObserver.observe(el));}else{revealTargets.forEach(el=>el.classList.add('is-visible'));}


// Carrossel de cortes: navegação por setas, pontos, toque e avanço automático.
(()=>{
  const track=document.querySelector('#cutGallery');
  const dots=document.querySelector('#carouselDots');
  if(!track||!dots)return;
  const cards=[...track.querySelectorAll('figure')];
  const prev=document.querySelector('.carousel-prev');
  const next=document.querySelector('.carousel-next');
  let current=0,timer;
  cards.forEach((_,i)=>{const dot=document.createElement('button');dot.type='button';dot.setAttribute('aria-label',`Ir para imagem ${i+1}`);dot.addEventListener('click',()=>go(i));dots.append(dot)});
  const dotButtons=[...dots.children];
  function go(index){current=(index+cards.length)%cards.length;cards[current].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});dotButtons.forEach((d,i)=>d.classList.toggle('active',i===current));}
  function restart(){clearInterval(timer);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>go(current+1),4500)}
  prev?.addEventListener('click',()=>{go(current-1);restart()});
  next?.addEventListener('click',()=>{go(current+1);restart()});
  let startX=0;
  track.addEventListener('touchstart',e=>{startX=e.touches[0].clientX},{passive:true});
  track.addEventListener('touchend',e=>{const delta=e.changedTouches[0].clientX-startX;if(Math.abs(delta)>45){go(current+(delta<0?1:-1));restart()}},{passive:true});
  track.addEventListener('mouseenter',()=>clearInterval(timer));
  track.addEventListener('mouseleave',restart);
  go(0);restart();
})();
