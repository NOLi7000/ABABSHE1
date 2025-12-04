// Mobile nav toggle and active link handling
(function(){
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if(toggle && nav){
    toggle.addEventListener('click', ()=>{
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
  // Highlight active link when window.__ACTIVE__ is set
  const active = window.__ACTIVE__;
  if(active){
    document.querySelectorAll('.site-nav a').forEach(a=>{
      const name = a.textContent?.toLowerCase();
      if(name && (name.includes(active) || (active==='home' && a.getAttribute('href')?.includes('index')))){
        a.classList.add('active');
      }
    });
  }
  // Scroll reveal animations
  const reveals = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && reveals.length){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{threshold:.12});
    reveals.forEach(el=>io.observe(el));
  }else{
    reveals.forEach(el=>el.classList.add('in'));
  }
})();


