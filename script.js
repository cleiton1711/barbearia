const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{document.querySelector('#serviceSelect').value=link.dataset.service}));
document.querySelector('#bookingForm').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const text=`Fala! Meu nome é ${data.get('nome')}. Gostaria de agendar ${data.get('servico')}. ${data.get('mensagem')||''}`;window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(text)}`,'_blank')});

// Scroll reveal (native browser API; no external library required)
const revealTargets=document.querySelectorAll('main section, .service-row, .gallery-grid img, .review-card, .location-copy, .map-frame');
revealTargets.forEach((el,i)=>{el.classList.add('reveal');if(i%4===1)el.classList.add('reveal-delay-1');if(i%4===2)el.classList.add('reveal-delay-2');if(i%4===3)el.classList.add('reveal-delay-3')});
if('IntersectionObserver' in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -45px 0px'});revealTargets.forEach(el=>revealObserver.observe(el));}else{revealTargets.forEach(el=>el.classList.add('is-visible'));}
