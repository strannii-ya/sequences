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

  // The lettering and its animated stems share the same coordinates.
  // A system font can move the crown of the S and the foot of the q independently.
  const ePath = 'M23.9 12H6.65C6.65 20 9.7 25.2 16.4 25.2Q20.2 25.2 23.3 22.4L23.65 22.8Q20.1 27.5 13.25 27.5C5.4 27.5 0 22.3 0 14.1C0 5.5 5.65 0 13 0C20.8 0 24.05 5.5 23.9 12ZM6.65 11.25H17.6C17.7 4.65 16.55 .75 12.35 .75C8.6 .75 6.85 5.1 6.65 11.25Z';
  const lettering = [
    [-124,-23,'M24.4 10.8H23.8C22 3.95 18.7 .85 12 .85C6.7 .85 4.75 3.95 4.75 7.7C4.75 12 7.8 14.7 14.05 17.1C22.7 20.25 26.9 23.1 26.9 30.1C26.9 37 21.3 41 13.2 41Q5.9 41 .4 38.8L0 28.1H.6C2.4 36.3 6.9 40.1 13.5 40.1C19.2 40.1 21.3 36.45 21.3 32C21.3 27.65 18.5 25.45 11.3 22.6C3.85 19.65 .1 16.1 .1 10.5C.1 3.85 5.1 0 12.55 0Q19.45 0 24 2.45Z'],
    [-94,-9.5,ePath],
    [-67,-9.5,'M26.55 0V37.1Q26.55 38.55 27.9 39.5L27.4 39.65H16.95V39Q20 38.65 20 36.2V23.1Q17.25 27.5 11.65 27.5C4.1 27.5 0 21.55 0 14.2C0 5.4 5.65 0 13 0Q18 0 20.8 3.4L24 0ZM20 4.55Q17.9 1.3 14.1 1.3C9.15 1.3 6.9 6.35 6.9 13.8C6.9 21.7 9.2 25.55 14.05 25.55Q17.8 25.55 20 21.7Z'],
    [-36.5,-9.5,'M8.8 0V17.9C8.8 23.3 10.1 25.55 13.7 25.55Q17.5 25.55 20.5 21.1V4.5Q20.5 2.2 17.15 2.2V1.6L27 0V22.3Q27 25.3 30 25.1V25.75L20.65 27.35V22.5Q17.1 27.5 11 27.5C5 27.5 2.3 24.15 2.3 18.65V4.5Q2.3 2.3 0 2.2V1.6Z'],
    [-5,-9.5,ePath],
    [20.4,-9.5,'M0 27V26.4Q3.1 26.15 3.1 23.9V4.4Q3.1 2.2 0 2.1V1.5L9.5 0V4.3Q13 0 19 0C25.2 0 27.65 3.65 27.65 9.2V23.9Q27.65 26.15 30.5 26.4V27H18.1V26.4Q21.15 26.15 21.15 23.9V8.7C21.15 4.05 19.4 2.1 15.8 2.1Q12 2.1 9.65 5.6V23.9Q9.65 26.15 12.55 26.4V27Z'],
    [53.2,-9.5,'M23.1 22.55Q19.65 27.5 13.1 27.5C5.45 27.5 0 22.15 0 14.4C0 5.9 6.25 0 14.75 0C20.45 0 23.1 2.6 23.1 5.4C23.1 9.9 17.1 10.2 17.1 6.1Q17.1 3.25 20.25 3.2Q19.1 1 14.9 1C9.5 1 6.7 5.95 6.7 12.9C6.7 20.5 10 25.15 16.25 25.15Q20 25.15 22.8 22.15Z'],
    [79.2,-9.5,ePath],
    [106.3,-9.5,'M18.5 8H18C16.9 3.1 14.15 .8 10.4 .8C6.8 .8 5.05 2.3 5.05 4.9C5.05 7.5 7.1 8.8 11.5 10.4C17.3 12.5 19.85 14.9 19.85 19.1C19.85 24.55 15.55 27.5 9.4 27.5Q4.1 27.5 .55 25.9L.3 18.4H.9C2.55 24.6 5.35 26.7 9.6 26.7C13.2 26.7 15.05 24.65 15.05 22C15.05 19.3 12.85 17.95 8.4 16.2C3.2 14.2 .4 12.05 .4 7.75C.4 3.35 4.25 0 10.45 0Q14.85 0 18.3 1.65Z']
  ];
  const leaves = [
    [-113.5,-22.55,-18,35,.10], [-113.5,-22.55,-69,30,.30], [-31,32.4,105,14,.76],
    [42,-8.6,49,22,1.05], [123,14.2,115,33,.79]
  ];
  const leaf = 'M-.021 0C-.07 -.15 -.18 -.19 -.11 -.36C-.25 -.65 -.06 -.79 .04 -.84Q.17 -.90 .22 -1C.18 -.79 .38 -.40 -.05 -.32Q-.12 -.19 .021 0Z';
  const treble = 'M-.12 3.72C-1.18 3.09 -.54 1.92 .27 1.92C1.74 1.92 1.65 4.31 .04 4.31C-.83 4.31 -1.36 3.62 -1.36 2.77C-1.36 1.35 .61 .41 .61 -1.05C.61 -1.58 -.38 -.74 -.26 .08L.46 4.76C.7 6.2 -1.04 6.1 -.95 5.13C-.9 4.53 -.06 4.61 -.14 5.19C-.19 5.5 -.51 5.61 -.67 5.44C-.36 5.97 .45 5.71 .33 4.8L-.41 .03C-.56 -.88 -.28 -1.63 .37 -2.06C.77 -1.77 .91 -1 .76 -.38C.37 1.19 -1.13 1.88 -1.13 3.04C-1.14 3.58 -.67 4.16 .02 4.16C1.28 4.16 1.2 2.35 .2 2.35C-.44 2.35 -.73 3.17 -.07 3.65Z';
  const head = 'M-.86 0a.86 .49 0 1 0 1.72 0a.86 .49 0 1 0 -1.72 0Z M-.2694 .1652a.316 .442 -31.513 1 0 .5388 -.3304a.316 .442 -31.513 1 0 -.5388 .3304Z';
  // Start directly from the page, without waiting for Telegram or the course.
  function showOpening() {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const ink='var(--opening-ink,#50321d)', copper='var(--opening-copper,#b3662b)', staff='var(--opening-staff,#958979)';
    const cover = document.createElement('div');
    cover.id = 'sequences-opening';
    cover.setAttribute('aria-hidden','true');
    cover.style.cssText = 'position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:var(--bg,#f4f1eb);touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden';
    cover.innerHTML = `<svg viewBox="-195 -172 390 344" width="100%" height="100%" style="max-width:631.8px;max-height:557.28px;min-height:0;direction:ltr" fill="${ink}">
      <defs><linearGradient id="opening-fade" x1="0" x2="1" y1="0" y2="0">
      <stop stop-color="${staff}" stop-opacity="0"/><stop offset=".15" stop-color="${staff}"/>
      <stop offset=".85" stop-color="${staff}"/><stop offset="1" stop-color="${staff}" stop-opacity="0"/></linearGradient></defs>
      <g class="opening-word" opacity="0">
        <path class="opening-vine" d="M-43 28.4C-39 30 -37 35 -24 30C-15 26 -10 26 -11 31C-12 35 -17 34 -15 31" stroke="${ink}" stroke-linecap="round" stroke-width="1.25" fill="none"/>
        ${leaves.map((_,i)=>`<path class="opening-leaf" d="${leaf}" fill="${i===2 || i===4 ? copper : ink}"/>`).join('')}
        <g fill-rule="evenodd">${lettering.map(([x,y,d])=>`<path transform="translate(${x} ${y})" d="${d}"/>`).join('')}</g>
      </g>
      <g class="opening-staff" opacity="0" transform="translate(0 18) scale(19.5)">
        <path d="M-6.95 0H6.95 M-6.95 1H6.95 M-6.95 2H6.95 M-6.95 3H6.95 M-6.95 4H6.95" stroke="url(#opening-fade)" stroke-width=".062" fill="none"/>
        <path d="${treble}" transform="translate(-4.22 0)"/>
        <g transform="translate(.86 0)" fill="${copper}" fill-rule="evenodd">
          <path d="M-1.16 5H1.16" stroke="${staff}" stroke-width=".086"/>
          ${[0,1,2].map(()=>`<path class="opening-note" d="${head}"/>`).join('')}
        </g>
      </g></svg>`;
    const word = cover.querySelector('.opening-word');
    const music = cover.querySelector('.opening-staff'), vine = cover.querySelector('.opening-vine');
    const sprouts = cover.querySelectorAll('.opening-leaf'), notes = cover.querySelectorAll('.opening-note');
    const transform = (el,s) => el.setAttribute('transform',s);
    let frame, timeout;
    const layout = document.getElementById('layout');
    const wasInert = layout?.inert;
    function absorb(e) { e.stopPropagation(); e.preventDefault() }
    function finish() {
      delete window.finishSequencesOpening;
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown',absorb,true);
      if (layout) layout.inert = wasInert;
      cover.remove();
    }
    const start = performance.now(), phrase = 2.48, fade = .27;
    let fadeAt = Infinity;
    window.finishSequencesOpening = () => {
      if (Number.isFinite(fadeAt)) return;
      const elapsed = (performance.now()-start)/1000;
      fadeAt = Math.max(phrase,elapsed);
      // Some background WebViews suspend animation frames.
      timeout = setTimeout(finish,(fadeAt+fade-elapsed)*1000);
    };
    function draw() {
      const elapsed = (performance.now()-start)/1000;
      if (elapsed>=fadeAt+fade) return finish();
      // Keep the lettering in place. The notes return to their first chord.
      const t = reduced.matches ? 2.4 : elapsed % phrase;
      const intro = reduced.matches ? 2.4 : elapsed;
      const p = (a,b) => progress(intro,a,b);
      const appear = p(0,.27);
      if (elapsed>=fadeAt) cover.style.opacity = 1-progress(elapsed,fadeAt,fadeAt+fade);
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
      vine.style.visibility = intro<=.48?'hidden':'visible';
      music.setAttribute('opacity',p(.06,.32));
      const step = t>=beats[2] ? 2 : t>=beats[1] ? 1 : 0;
      notes.forEach((el,i)=>{
        const {y,h} = pose(i,step,t-beats[step]);
        transform(el,`translate(0 ${y}) scale(${1/Math.sqrt(h)} ${.94*h})`);
      });
      if (!reduced.matches) frame = requestAnimationFrame(draw);
    }
    document.body.append(cover);
    if (layout) layout.inert = true;
    for (const event of ['click','touchstart','touchmove','touchend','wheel'])
      cover.addEventListener(event,absorb,{passive:false});
    document.addEventListener('keydown',absorb,true);
    const vineLength = vine.getTotalLength();
    vine.style.strokeDasharray = vineLength+' '+(vineLength+2);
    draw();
  }
  showOpening();
})();
