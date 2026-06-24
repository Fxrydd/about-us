/* ===== Our Memories — vanilla JS ===== */
(function(){
  // Year
  document.querySelectorAll('#y').forEach(el => el.textContent = new Date().getFullYear());

  // Active nav link
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = (a.getAttribute('href')||'').toLowerCase();
    if(href === path) a.classList.add('active');
  });

  // Mobile menu
  const menuBtn = document.querySelector('[data-menu-btn]');
  const navLinks = document.querySelector('.nav-links');
  if(menuBtn && navLinks){
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  // Theme toggle (persisted)
  const saved = localStorage.getItem('memories-theme');
  if(saved) document.documentElement.setAttribute('data-theme', saved);
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? '' : 'dark';
      if(cur) document.documentElement.setAttribute('data-theme', cur);
      else document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('memories-theme', cur);
    });
  });

  // Hero carousel
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.slider-dots button');
  if(slides.length){
    let idx = 0;
    const go = i => {
      slides.forEach((s,k) => s.classList.toggle('active', k===i));
      dots.forEach((d,k) => d.classList.toggle('active', k===i));
      idx = i;
    };
    go(0);
    dots.forEach((d,k) => d.addEventListener('click', () => go(k)));
    setInterval(() => go((idx+1) % slides.length), 5000);
  }

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  }, {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Back to top
  const topBtn = document.querySelector('.top-btn');
  if(topBtn){
    window.addEventListener('scroll', () => topBtn.classList.toggle('show', window.scrollY > 400));
    topBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  }

  // Lightbox
  const lb = document.querySelector('.lightbox');
  if(lb){
    const lbImg = lb.querySelector('img');
    document.querySelectorAll('.gallery img').forEach(img => {
      img.addEventListener('click', () => { lbImg.src = img.src; lb.classList.add('open'); });
    });
    lb.addEventListener('click', () => lb.classList.remove('open'));
  }

  // Custom cursor
  if(matchMedia('(pointer:fine)').matches){
    const c = document.createElement('div'); c.className='cursor';
    const r = document.createElement('div'); r.className='cursor-ring';
    document.body.append(c,r);
    window.addEventListener('mousemove', e => {
      c.style.left = r.style.left = e.clientX + 'px';
      c.style.top  = r.style.top  = e.clientY + 'px';
    });
    document.querySelectorAll('a,button,.card,.gallery img').forEach(el => {
      el.addEventListener('mouseenter', () => r.classList.add('hover'));
      el.addEventListener('mouseleave', () => r.classList.remove('hover'));
    });
  }

  // Parallax (hero zoom on scroll)
  const heroSlides = document.querySelector('.slides');
  if(heroSlides){
    window.addEventListener('scroll', () => {
      const y = Math.min(window.scrollY, 600);
      heroSlides.style.transform = `translateY(${y*0.3}px)`;
    });
  }

  // Background music
  const SRC = 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-chill-medium-version-159456.mp3';
  const audio = new Audio(SRC);
  audio.loop = true; audio.volume = 0.4; audio.preload = 'auto';
  const muted = localStorage.getItem('memories-muted') === '1';
  audio.muted = muted;
  const savedTime = parseFloat(sessionStorage.getItem('memories-time')||'0');
  if(!isNaN(savedTime)) audio.currentTime = savedTime;
  setInterval(() => sessionStorage.setItem('memories-time', audio.currentTime||0), 1000);
  const tryPlay = () => audio.play().catch(()=>{});
  tryPlay();
  ['click','keydown','touchstart','scroll'].forEach(ev =>
    window.addEventListener(ev, () => tryPlay(), {once:true, passive:true}));

  const mBtn = document.createElement('button');
  mBtn.className = 'music-btn';
  mBtn.setAttribute('aria-label','Toggle music');
  const setIcon = () => mBtn.textContent = audio.muted ? '🔈' : '🔊';
  setIcon();
  mBtn.addEventListener('click', () => {
    audio.muted = !audio.muted;
    localStorage.setItem('memories-muted', audio.muted ? '1' : '0');
    setIcon();
    if(!audio.muted) tryPlay();
  });
  document.body.appendChild(mBtn);
})();
