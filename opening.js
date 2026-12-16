// Sequences — port of OpeningMotion.swift and OpeningView.swift.
// All poses are absolute functions of elapsed time, including contact between voices.
(() => {
  'use strict';
  const chords = [[5,4,3],[5,3.5,2.5],[5.5,4.5,3],[5,4,3]];
  const beats = [.40,1.04,1.68], radius = .49 * .94;
  const jumps = [
    [null,[.104,.325],[.135,.387]],
    [[.095,.325],[.147,.387],[.174,.420]],
    [[.105,.320],[.135,.367],[.165,.394]]
  ];
  function progress(t, a, b) {
    const p = Math.min(1, Math.max(0,(t-a)/(b-a)));
    return p*p*(3-2*p);
  }
  function pose(voice, step, t) {
    const start = chords[step][voice], end = chords[step+1][voice];
    const jump = jumps[step][voice];
    if (t<=0 || !jump) return {y:start,h:1};
    const [up,down] = jump;
    if (t >= down+.135) return {y:end,h:1};
    function support(at) {
      if (!voice) return Infinity;
      const lower = pose(voice-1,step,at);
      return lower.y - radius*lower.h - .04;
    }
    const pulse = (a,b,c) => progress(t,a,b)-progress(t,b,c);
    const crouch = start===end ? 0 : pulse(up-.095, up-.034, up);
    const landing = pulse(down-.008,down+.024,down+.074);
    const bounce = pulse(down+.036,down+.083,down+.135);
    const stretch = pulse(up,up+.036,down-.04);
    const h = 1-.31*crouch+.14*stretch-.27*landing+.045*bounce;
    let bottom = start+radius;
    if (t>=down) bottom = end+radius-.095*bounce;
    else if (t>up) {
      const from = Math.min(bottom,support(up));
      bottom = from+(end+radius-from)*(t-up)/(down-up)-68*(t-up)*(down-t);
    }
    return {y:Math.min(bottom,support(t))-radius*h,h};
  }

  const leaves = [
    [-114,-19,-18,35,.10], [-114,-19,-69,30,.30], [-31,32,105,14,.76],
    [41,-6,49,22,1.05], [121,15,115,33,.79]
  ];
  const leaf = 'M-.036 .02C-.07 -.15 -.18 -.19 -.11 -.36C-.25 -.65 -.06 -.79 .04 -.84Q.17 -.90 .22 -1C.18 -.79 .38 -.40 -.05 -.32Q-.12 -.19 .037 .015Z';
  const treble = 'M-.12 3.72C-1.18 3.09 -.54 1.92 .27 1.92C1.74 1.92 1.65 4.31 .04 4.31C-.83 4.31 -1.36 3.62 -1.36 2.77C-1.36 1.35 .61 .41 .61 -1.05C.61 -1.58 -.38 -.74 -.26 .08L.46 4.76C.7 6.2 -1.04 6.1 -.95 5.13C-.9 4.53 -.06 4.61 -.14 5.19C-.19 5.5 -.51 5.61 -.67 5.44C-.36 5.97 .45 5.71 .33 4.8L-.41 .03C-.56 -.88 -.28 -1.63 .37 -2.06C.77 -1.77 .91 -1 .76 -.38C.37 1.19 -1.13 1.88 -1.13 3.04C-1.14 3.58 -.67 4.16 .02 4.16C1.28 4.16 1.2 2.35 .2 2.35C-.44 2.35 -.73 3.17 -.07 3.65Z';
  const head = 'M-.86 0a.86 .49 0 1 0 1.72 0a.86 .49 0 1 0 -1.72 0Z M-.2694 .1652a.316 .442 -31.513 1 0 .5388 -.3304a.316 .442 -31.513 1 0 -.5388 .3304Z';
  const palettes = {
    paper:['#50321d','#b3662b','#958979'],
    graphite:['#f7ebd7','#edaa70','#a39b90'],
    sage:['#203d39','#98602d','#7f998f']
  };
  let shown = false;
  window.showSequencesOpening = function() {
    if (shown) return;
    shown = true;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const [ink,copper,staff] = palettes[document.documentElement.dataset.theme] || palettes.paper;
    const cover = document.createElement('div');
    cover.id = 'sequences-opening';
    cover.setAttribute('aria-hidden','true');
    cover.style.cssText = 'position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:var(--bg,#f7f5f0);touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden';
    cover.innerHTML = `<svg viewBox="-195 -172 390 344" width="100%" height="100%" style="max-width:631.8px;max-height:557.28px;min-height:0;direction:ltr" fill="${ink}">
      <defs><linearGradient id="opening-fade" x1="0" x2="1" y1="0" y2="0">
      <stop stop-color="${staff}" stop-opacity="0"/><stop offset=".15" stop-color="${staff}"/>
      <stop offset=".85" stop-color="${staff}"/><stop offset="1" stop-color="${staff}" stop-opacity="0"/></linearGradient></defs>
      <g class="opening-word" opacity="0">
        <path class="opening-vine" d="M-49 28C-39 27 -40 37 -24 30C-15 26 -10 26 -11 31C-12 35 -17 34 -15 31" stroke="${ink}" stroke-linecap="round" stroke-width="1.25" fill="none"/>
        ${leaves.map((_,i)=>`<path class="opening-leaf" d="${leaf}" fill="${i===2 || i===4 ? copper : ink}"/>`).join('')}
        <text text-anchor="middle" style="font:500 54px ui-serif,Georgia,serif">Sequences</text>
      </g>
      <g class="opening-staff" opacity="0" transform="translate(0 18) scale(19.5)">
        <path d="M-6.95 0H6.95 M-6.95 1H6.95 M-6.95 2H6.95 M-6.95 3H6.95 M-6.95 4H6.95" stroke="url(#opening-fade)" stroke-width=".062" fill="none"/>
        <path d="${treble}" transform="translate(-4.22 0)"/>
        <g transform="translate(.86 0)" fill="${copper}" fill-rule="evenodd">
          <path d="M-1.16 5H1.16" stroke="${staff}" stroke-width=".086"/>
          ${[0,1,2].map(()=>`<path class="opening-note" d="${head}"/>`).join('')}
        </g>
      </g></svg>`;
    const word = cover.querySelector('.opening-word'), title = cover.querySelector('text');
    const music = cover.querySelector('.opening-staff'), vine = cover.querySelector('.opening-vine');
    const sprouts = cover.querySelectorAll('.opening-leaf'), notes = cover.querySelectorAll('.opening-note');
    const transform = (el,s) => el.setAttribute('transform',s);
    let frame, timeout;
    const layout = document.getElementById('layout');
    const wasInert = layout?.inert;
    function absorb(e) { e.stopPropagation(); e.preventDefault() }
    function finish() {
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown',absorb,true);
      if (layout) layout.inert = wasInert;
      cover.remove();
    }
    const start = performance.now();
    function draw() {
      const elapsed = (performance.now()-start)/1000;
      if (elapsed>=2.75) return finish();
      const t = reduced.matches ? 2.4 : elapsed;
      const p = (a,b) => progress(t,a,b);
      const appear = p(0,.27);
      cover.style.opacity = 1-p(2.48,2.75);
      word.setAttribute('opacity',appear);
      transform(word,`translate(0 ${-72+5*(1-appear)})`);
      const lag = t - .34;
      const d = lag - beats[lag>=beats[2] ? 2 : lag>=beats[1] ? 1 : 0];
      const sway = d>0 ? Math.sin(24*d)*Math.exp(-7*d) : 0;
      sprouts.forEach((el,i)=>{
        const [x,y,angle,size,a] = leaves[i];
        const growth = p(a,a+.43), curl = p(a+.22,a+.4)-p(a+.4,a+.68);
        const sign = Math.sign(angle), h = size*(growth+.08*curl);
        const rot = angle+sign*(8*curl-Math.min(23,Math.abs(angle))*(1-growth)+7*sway);
        transform(el,`translate(${x} ${y}) rotate(${rot}) scale(${sign*h*(.30+.70*growth)} ${h})`);
      });
      vine.style.strokeDashoffset = (1-p(.48,1.12))*vineLength;
      vine.style.visibility = t<=.48?'hidden':'visible';
      music.setAttribute('opacity',p(.06,.32));
      const step = t>=beats[2] ? 2 : t>=beats[1] ? 1 : 0;
      notes.forEach((el,i)=>{
        const {y,h} = pose(i,step,t-beats[step]);
        transform(el,`translate(0 ${y}) scale(${1/Math.sqrt(h)} ${.94*h})`);
      });
      if (!reduced.matches) frame = requestAnimationFrame(draw);
    }
    document.body.append(cover);
    timeout = setTimeout(finish,2750);
    if (layout) layout.inert = true;
    for (const event of ['click','touchstart','touchmove','touchend','wheel'])
      cover.addEventListener(event,absorb,{passive:false});
    document.addEventListener('keydown',absorb,true);
    const vineLength = vine.getTotalLength();
    vine.style.strokeDasharray = vineLength+' '+(vineLength+2);
    const scale = 254/(title.getComputedTextLength() || 254);
    transform(title,`translate(0 17.5) scale(${scale})`);
    draw();
  };
})();
