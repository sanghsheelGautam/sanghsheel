 const field = document.getElementById('via-field');
  const N = 26;
  for(let i=0;i<N;i++){
    const v = document.createElement('div');
    v.className = 'via';
    v.style.left = Math.random()*100 + 'vw';
    v.style.top = Math.random()*100 + 'vh';
    v.style.animationDelay = (Math.random()*10) + 's';
    v.style.animationDuration = (10 + Math.random()*10) + 's';
    field.appendChild(v);
  }

  // via nodes on the trace line, aligned to sections
  const traceWrap = document.querySelector('.trace-wrap');
  const anchors = ['#top', '#workflow', '#skills', '#projects', '#contact'];
  window.addEventListener('load', () => {
    anchors.forEach(sel => {
      const el = document.querySelector(sel);
      if(!el) return;
      const node = document.createElement('div');
      node.className = 'via-node';
      const top = el.offsetTop + 40;
      node.style.top = top + 'px';
      traceWrap.appendChild(node);
    });
  });

  // scroll reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));