(() => {
  const media = [
    '8411.MP4','8416.MP4','8417.MP4','8418.MP4','8419.JPG','8422.MP4','8423.MP4','8424.MP4',
    '8425.JPG','8426.JPG','8427.JPG','8428.JPG','8429.MP4','8430.JPG','8431.MP4'
  ].map(n => 'images/IMG_' + n);

  const $ = id => document.getElementById(id);
  const isVid = s => /\.mp4$/i.test(s);

  // ---------- carousel (set duplicated => seamless loop) ----------
  const track = $('track');
  function makeItem(src){
    const d = document.createElement('div'); d.className = 'item';
    let el;
    if (isVid(src)){
      el = document.createElement('video');
      el.src = src + '#t=0.1'; el.muted = true; el.loop = true; el.playsInline = true;
      el.setAttribute('playsinline',''); el.autoplay = true; el.preload = 'metadata';
    } else {
      el = document.createElement('img'); el.src = src; el.alt = 'Adaeze';
    }
    d.appendChild(el);
    d.addEventListener('click', () => openLightbox(src));
    return d;
  }
  [...media, ...media].forEach(s => track.appendChild(makeItem(s)));
  track.style.setProperty('--dur', media.length * 5 + 's');
  const playAll = () => track.querySelectorAll('video').forEach(v => v.paused && v.play().catch(() => {}));
  playAll();
  document.addEventListener('touchstart', playAll, { once: true });
  document.addEventListener('click', playAll, { once: true });

  const lb = $('lightbox'), lbc = $('lbContent'), carousel = document.querySelector('.carousel');
  function openLightbox(src){
    lbc.innerHTML = '';
    const el = document.createElement(isVid(src) ? 'video' : 'img');
    el.src = src;
    if (isVid(src)){ el.controls = true; el.autoplay = true; el.loop = true; el.playsInline = true; }
    lbc.appendChild(el); lb.hidden = false; carousel.classList.add('paused');
  }
  function closeLightbox(){ lb.hidden = true; lbc.innerHTML = ''; carousel.classList.remove('paused'); }
  lb.addEventListener('click', closeLightbox);

  // ---------- floating bg hearts ----------
  const hearts = $('hearts'), hs = ['💙','💜','🤍','💙'];
  function heart(){
    const h = document.createElement('span'); h.className = 'bg-heart';
    h.textContent = hs[Math.floor(Math.random()*hs.length)];
    h.style.left = Math.random()*100 + 'vw';
    h.style.fontSize = (10 + Math.random()*16) + 'px';
    const t = 9 + Math.random()*8; h.style.animationDuration = t + 's';
    hearts.appendChild(h); setTimeout(() => h.remove(), t*1000);
  }
  setInterval(heart, 700);

  // ---------- bubbles ----------
  const bubbles = $('bubbles');
  const cols = ['rgba(127,176,255,.45)','rgba(197,176,245,.5)','rgba(160,200,255,.4)','rgba(214,196,250,.5)','rgba(255,255,255,.35)'];
  function bubble(){
    const b = document.createElement('div'); b.className = 'bubble';
    const size = 24 + Math.random()*62, t = 7 + Math.random()*7;
    b.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*96}vw;--c:${cols[Math.floor(Math.random()*cols.length)]};--t:${t}s;--s:${2+Math.random()*2}s`;
    bubbles.appendChild(b); setTimeout(() => b.remove(), t*1000 + 200);
  }
  // bubbles ignore pointer events (so they never block the button/photos);
  // taps are hit-tested here so they still pop
  document.addEventListener('pointerdown', e => {
    bubbles.querySelectorAll('.bubble:not(.pop)').forEach(b => {
      const r = b.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom){
        b.classList.add('pop'); setTimeout(() => b.remove(), 260);
      }
    });
  });
  for (let i = 0; i < 6; i++) setTimeout(bubble, i*350);
  setInterval(bubble, 650);

  // ---------- reveal ----------
  const message = [
    "Happy Birthday to my not-so-little princess, Adaeze Cheryl! 🥹❤️🎂",
    "Watching you grow into the beautiful, amazing person you are today is such a blessing. May life always be kind to you, may your smile never fade, and may your heart always find reasons to be happy.",
    "I pray this new chapter brings you endless joy, divine protection, my beautiful girl",
    "Happy Birthday, my sweet girl. Keep growing, glowing and winning. I love you endlessly! ❤️🥂"
  ];
  const body = $('mBody');
  message.forEach((t,i) => {
    const p = document.createElement('p'); p.textContent = t;
    p.style.animationDelay = (0.5 + i*1.1) + 's'; body.appendChild(p);
  });
  const sig = document.createElement('p'); sig.className = 'sig';
  sig.innerHTML = 'With all my love,<br><strong>Aunty Njideka</strong> 💙';
  sig.style.animationDelay = (0.5 + message.length*1.1) + 's'; body.appendChild(sig);

  const love = $('love'), modal = $('modal'); let opened = false;
  function burst(x,y){
    const em = ['💙','💜','✨','🤍','🎉'];
    for (let i=0;i<22;i++){
      const s = document.createElement('span'); s.className = 'burst';
      s.textContent = em[i % em.length]; s.style.left = x+'px'; s.style.top = y+'px';
      const a = Math.random()*Math.PI*2, d = 90 + Math.random()*180;
      s.style.setProperty('--x', Math.cos(a)*d + 'px'); s.style.setProperty('--y', Math.sin(a)*d + 'px');
      s.style.setProperty('--r', (Math.random()*360-180) + 'deg');
      document.body.appendChild(s); setTimeout(() => s.remove(), 1500);
    }
  }
  $('msgBtn').addEventListener('click', e => {
    if (opened) return; opened = true;
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width/2, r.top + r.height/2);
    $('hint').style.opacity = 0;
    love.classList.add('show');
    setTimeout(() => {
      love.classList.remove('show'); modal.hidden = false; burst(innerWidth/2, innerHeight/3);
      // replay line-by-line reveal each time it opens
      body.querySelectorAll('p').forEach(p => { p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; });
    }, 2200);
  });
  function closeModal(){
    modal.hidden = true; opened = false;
    $('hint').textContent = 'Tap again to read it any time 💙'; $('hint').style.opacity = .85;
  }
  $('close').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape'){ if (!modal.hidden) closeModal(); closeLightbox(); } });
})();
