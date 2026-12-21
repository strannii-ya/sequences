/*
 * Sequences. Two-staff notation from the same written pitches as playback.
 * Based on the app's GrandScore.swift and TriadScore.swift, including the
 * vector outlines. One drawing unit is the distance between two staff lines.
 */
const treble = 'M-.12 3.72C-1.18 3.09 -.54 1.92 .27 1.92C1.74 1.92 1.65 4.31 .04 4.31C-.83 4.31 -1.36 3.62 -1.36 2.77C-1.36 1.35 .61 .41 .61 -1.05C.61 -1.58 -.38 -.74 -.26 .08L.46 4.76C.7 6.2 -1.04 6.1 -.95 5.13C-.9 4.53 -.06 4.61 -.14 5.19C-.19 5.5 -.51 5.61 -.67 5.44C-.36 5.97 .45 5.71 .33 4.8L-.41 .03C-.56 -.88 -.28 -1.63 .37 -2.06C.77 -1.77 .91 -1 .76 -.38C.37 1.19 -1.13 1.88 -1.13 3.04C-1.14 3.58 -.67 4.16 .02 4.16C1.28 4.16 1.2 2.35 .2 2.35C-.44 2.35 -.73 3.17 -.07 3.65Z';
const bassClef = 'M-1.39 3.55C-.34 2.95 .19 2.14 .19 1.08C.19 -.24 -1.02 -.08 -1.23 .74C-.96 .32 -.36 .62 -.52 1.13C-.7 1.68 -1.5 1.46 -1.4 .84C-1.34 .32 -.93 -.06 -.34 -.06C1.26 -.06 1.55 2.62 -1.37 3.64Z';
const brace = 'M.9 0C-.5 .12 1.31 .39 0 .5C1.31 .61 -.5 .88 .9 1C.07 .86 1.55 .58 .26 .5C1.55 .42 .07 .14 .9 0Z';
const flat = '<path fill-rule="evenodd" d="M-.39 -1.72L-.27 -1.75L-.27 -.3C-.06 -.55 .39 -.57 .39 -.16C.39 .21 -.14 .55 -.39 .71ZM-.27 -.1C-.12 -.34 .11 -.37 .11 -.11C.11 .14 -.09 .34 -.27 .5Z"/>';
const sharp = '<path d="M-.28 -1.17h.12v2.56h-.12zM.16 -1.37h.12v2.56h-.12zM-.49 -.43l.98 -.42v.3l-.98 .42zM-.49 .54l.98 -.42v.3l-.98 .42z"/>';
const natural = '<path d="M-.36 -1.42h.12V.8h-.12zM.24 -.8h.12v2.22H.24zM-.36 -.4l.72 -.4v.28l-.72 .4zM-.36 .52l.72 -.4v.28l-.72 .4z"/>';
const doubleSharp = '<path d="M-.5 -.5h.31v.2L0 -.1l.19 -.2v-.2H.5v.31H.3L.1 0l.2 .19h.2V.5H.19V.3L0 .1l-.19 .2v.2H-.5V.19h.2L-.1 0l-.2 -.19h-.2Z"/>';
const signs = {
  '-3': at(-.8,0,flat)+flat+at(.8,0,flat),
  '-2': at(-.4,0,flat)+at(.4,0,flat), '-1':flat, 0:natural, 1:sharp,
  2:doubleSharp, 3:at(-.58,0,sharp)+at(.58,0,doubleSharp)
};
const whole = '<path fill-rule="evenodd" d="M-.86 0a.86 .49 0 1 0 1.72 0a.86 .49 0 1 0 -1.72 0M-.27 .165a.316 .442 -31.5 1 0 .54 -.33a.316 .442 -31.5 1 0 -.54 .33"/>';
const half = '<path transform="rotate(-26)" fill-rule="evenodd" d="M-.65 0a.65 .435 0 1 0 1.3 0a.65 .435 0 1 0 -1.3 0M-.52 .05a.523 .22 -5.7 1 0 1.04 -.1a.523 .22 -5.7 1 0 -1.04 .1"/>';
const quarter = '<ellipse rx=".65" ry=".435" transform="rotate(-26)"/>';
const ink = 'var(--ink,#302920)', accent = 'var(--accent,#93572e)';
const clean = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function num(n){ return Math.round(n*1000)/1000; }
function at(x,y,content){ return `<g transform="translate(${num(x)} ${num(y)})">${content}</g>`; }
function strokes(d,width) {
  return `<path fill="none" stroke="var(--muted,#978b7f)" stroke-opacity=".68" stroke-width="${width}" d="${d}"/>`;
}
const canon = v => String(v || '').replace(/♯/g,'#').replace(/♭/g,'b').replace(/𝄪/g,'##').replace(/𝄫/g,'bb');
const alteration = s => s[0]==='b' ? -s.length : s.length;
function pitch(token) {
  const match = /^([A-G])(#{1,3}|b{1,3})?(-?\d+)$/i.exec(canon(token));
  if (!match) return null;
  const letter = 'CDEFGAB'.indexOf(match[1].toUpperCase());
  return {letter,step:letter+7*(Number(match[3])-4),alter:alteration(match[2] || '')};
}
function signature(key) {
  const m = /^([A-G])(#+|b+)?(m?)$/.exec(canon(key));
  if (!m) return 0;
  const fifths = {C:0,D:2,E:4,F:-1,G:1,A:3,B:5}[m[1]] + 7*alteration(m[2]||'') - (m[3]?3:0);
  // Distant keys use written accidentals rather than a double-sharp signature.
  return Math.abs(fifths)>7 ? 0 : fifths;
}
const order = n => (n<0 ? [6,9,5,8,4,7,3] : [10,7,11,8,5,9,6]).slice(0,Math.abs(n));
function signatureMarks(prev,n,first) {
  if (!first && prev===n) return [];
  const keep = Math.sign(prev)===Math.sign(n) ? Math.abs(n) : 0;
  const cancelled = order(prev).slice(keep).map(step=>({step,sign:0,width:1.04}));
  return cancelled.concat(order(n).map(step=>({step,sign:Math.sign(n),width:n<0?.96:1.15})));
}
const marksWidth = marks => marks.length ? marks.reduce((w,m)=>w+m.width,.68) : 0;

// The accidental map belongs to one staff, octave and measure. In particular,
// a natural in the right hand does not affect a held note in the bass.
function hand(tokens,topLine,duration,key,memory) {
  const h = {top:0,bottom:4,left:1.2,right:1.2,svg:''};
  if (!duration || !tokens.length) return h;
  const notes = tokens.map(pitch).filter(Boolean).sort((a,b)=>b.step-a.step || b.alter-a.alter);
  if (!notes.length) return h;
  const high = (topLine-notes[0].step)/2, low = (topLine-notes[notes.length-1].step)/2;
  const stem = duration<4, up = stem && high+low>4;
  const adjacent = notes.some((p,i)=>i && notes[i-1].step-p.step<=1);
  const primary = stem && !up && adjacent ? 1.12 : 0;
  const expected = order(key).map(n=>n%7);
  const heads=[], accidentals=[], ledger=new Map();
  if (up) notes.reverse();
  for (const p of notes) {
    const y = (topLine-p.step)/2;
    let x = primary;
    const occupied = heads.filter(head=>Math.abs(head.y-y)<1);
    if (primary && occupied.some(head=>head.x===primary)) x=0;
    while (occupied.some(head=>head.x===x)) x+=stem?1.12:1.68;
    heads.push({x,y});
    h.top = Math.min(h.top,y-.5);
    h.bottom = Math.max(h.bottom,y+.5);
    h.right = Math.max(h.right,x+(duration===3?1.68:1.2));
    for (let k=1; k<=Math.max(-y,y-4); ++k) {
      const row = y<0 ? -k : 4+k;
      ledger.set(row,Math.max(ledger.get(row)||0,x+1.2));
    }

    const old = memory.get(p.step) ?? (expected.includes(p.letter) ? Math.sign(key) : 0);
    if (p.alter===old && !notes.some(q=>q.step===p.step && q.alter!==p.alter)) continue;
    const top = y-(p.alter<0?1.82:1.45), bottom = y+(p.alter<0?.8:1.45);
    const w = p.alter===-3 ? 2.4 : p.alter===3 ? 2.2 : p.alter===-2 ? 1.6 : p.alter===-1 ? .8 : 1;
    const lanes = accidentals.filter(a=>a.top<=bottom && a.bottom>=top).sort((a,b)=>a.start-b.start);
    let start = 1.34;
    for (const lane of lanes) {
      if (start+w+.12<=lane.start) break;
      start = Math.max(start,lane.end+.12);
    }
    accidentals.push({top,bottom,start,end:start+w,svg:at(-start-w/2,y,signs[p.alter])});
    h.left = Math.max(h.left,start+w);
    h.top = Math.min(h.top,top);
    h.bottom = Math.max(h.bottom,bottom);
  }
  for (const note of notes) memory.set(note.step,note.alter);
  if (ledger.size) h.svg += strokes(Array.from(ledger,([y,x])=>`M-1.2 ${y}H${num(x)}`).join(''),.12);
  if (stem) {
    const y1=up?Math.min(2,high-3.5):high+.1, y2=up?low-.1:Math.max(2,low+3.5);
    h.top=Math.min(h.top,y1);
    h.bottom=Math.max(h.bottom,y2);
    h.svg+=`<rect x="${num(primary+(up?.56:-.56)-.065)}" y="${num(y1)}" width=".13" height="${num(y2-y1)}"/>`;
  }
  const glyph=duration===1 ? quarter : stem ? half : whole;
  const dotX = Math.max(...heads.map(n=>n.x))+1.12, dots=new Set();
  for (const head of heads.sort((a,b)=>a.y-b.y)) {
    h.svg+=at(head.x,head.y,glyph);
    if(duration===3) {
      let y=Math.ceil(head.y)-.5;
      while(dots.has(y)) ++y;
      dots.add(y);
      h.top=Math.min(h.top,y-.16);
      h.bottom=Math.max(h.bottom,y+.16);
      h.svg+=`<circle cx="${num(dotX)}" cy="${y}" r=".16"/>`;
    }
  }
  for (const sign of accidentals) h.svg+=sign.svg;
  return h;
}

function columns(events,{bass,key,singleLine}) {
  const high = new Map(), low = new Map();
  let current=signature(key);
  return events.map((e,i)=>{
    const prev=current;
    if (e.key) current=signature(e.key);
    if (current!==prev) { high.clear(); low.clear(); }
    const explicit = Array.isArray(e.upperNotes) || Array.isArray(e.bassNotes);
    const upper = explicit ? (e.upperNotes || []) : (e.notes || []).slice(1);
    const lower = explicit ? (e.bassNotes || []) : (e.notes || []).slice(0,1);
    const treblePart=hand(upper,10,e.upperLength ?? e.length ?? 4,current,high);
    const bassPart=hand(bass ? lower : [],-2,e.bassLength ?? e.length ?? 4,current,low);
    const end=e.end!==false || i===events.length-1;
    if (end) { high.clear(); low.clear(); }
    const name=String(e.upperLength===0?'':e.name??''), degree=String(e.upperLength===0?'':e.degree??'');
    const left=Math.max(treblePart.left,bassPart.left), right=Math.max(treblePart.right,bassPart.right);
    const minWidth=singleLine ? left+right+.35 : Math.max(4.4,Math.min(14,name.length*.74+.66),Math.min(11,degree.length*.72+.66),left+right+.65);
    const start=signatureMarks(i?prev:current,current,true), middle=signatureMarks(i?prev:current,current,false);
    return {i,end,treblePart,bassPart,name,degree,left,right,minWidth,start,middle,
      spoken:[e.name,e.degree,...(bass?lower:[]),...upper].filter(Boolean).join(', ')};
  });
}

// Dynamic programming balances systems without dividing a measure. A line
// reprints its key signature, including any cancellations at a modulation.
function layout(cols,width,initial) {
  const n=cols.length, after=Array(n+1).fill(Infinity), next=[];
  after[n]=0;
  for(let i=n-1;i>=0;--i) {
    if(i>0 && !cols[i-1].end) continue;
    let used=initial;
    for(let j=i;j<n;++j) {
      used+=cols[j].minWidth+marksWidth(j===i?cols[j].start:cols[j].middle);
      if(!cols[j].end) continue;
      const count=j-i+1;
      const penalty=1+Math.pow(Math.max(0,1-used/width),2)+(count===1 && n>1 ? .35 : 0);
      if(used>width && next[i]) break;
      if(penalty+after[j+1]<after[i]) {
        after[i]=penalty+after[j+1];
        next[i]=j+1;
      }
    }
  }
  const lines=[];
  for(let i=0;i<n;i=next[i]) lines.push(cols.slice(i,next[i]));
  return lines;
}
function label(text,x,y,width,isDegree,scale) {
  if(!text) return '';
  // Work in typographic units to avoid subpixel font-size limits in WebKit.
  const nominal = (isDegree?14:16)*(scale ?? 1), available = Math.max(1,width*10-4);
  const approx=Array.from(text).reduce((sum,c)=>sum+(/[IWMW@]/.test(c)? .93 : /[il1.(),\s]/.test(c)? .38 : .68),0);
  const size=scale ? nominal : Math.max(11, Math.min(nominal,available/approx));
  const squeeze=size*approx>available+.01?` textLength="${num(available)}" lengthAdjust="spacingAndGlyphs"`:'';
  const face=isDegree ? 'Georgia,Times New Roman,serif' : '-apple-system,BlinkMacSystemFont,Arial,sans-serif';
  return `<text x="${num(x*10)}" y="${num(y*10)}" transform="scale(.1)" font-family="${face}" font-weight="${isDegree?500:600}" font-size="${num(size)}"${squeeze} text-anchor="middle">${clean(text)}</text>`;
}
function system(line,width,initial,options,uniformScale) {
  const labelScale=uniformScale ?? 1;
  const {bass,onTap,active}=options;
  const showNames=line.some(c=>c.name), showDegrees=line.some(c=>c.degree);
  const marks=line.map((c,i)=>i?c.middle:c.start);
  const hasSigns=marks.some(m=>m.length);
  const upperBottom=Math.max(...line.map(c=>c.treblePart.bottom));
  const bassTop=Math.min(...line.map(c=>c.bassPart.top));
  const distance=bass?Math.max(7.5,upperBottom-bassTop+1):0;
  const lastBottom=bass?Math.max(...line.map(c=>c.bassPart.bottom)):upperBottom;
  const above=Math.max(showNames?.78:2.22,hasSigns?2.06:0,...line.map(c=>.45-c.treblePart.top));
  const top=(showNames?2.65*labelScale:0)+above;
  const bottom=Math.max(!bass && !showDegrees?6:4.5,hasSigns?5.03:0,lastBottom+.45);
  const height=top+distance+bottom+(showDegrees?2.34*labelScale:.42);
  const first=bass?1.05:.06, clef=first+1.86;
  const end=width-.06;
  const totalMarks=marks.reduce((total,m)=>total+marksWidth(m),0);
  const available=Math.max(1,end-initial-totalMarks);
  const request=line.reduce((total,c)=>total+c.minWidth,0);
  const extra=(available-request)/line.length;
  const canTap=typeof onTap==='function';
  let staff=`M${first} 0V${num(distance+4)}M${num(end)} 0V${num(distance+4)}`;
  for (const baseline of bass?[0,distance]:[0]) {
    for(let k=0;k<5;++k) staff+=`M${first} ${num(baseline+k)}H${num(end)}`;
  }
  let inked=at(clef,0,`<path d="${treble}"/>`);
  if(bass) {
    inked+=`<path transform="scale(1 ${num(distance+4)})" d="${brace}"/>`;
    inked+=at(clef,distance,`<path d="${bassClef}"/><circle cx="1.25" cy=".5" r=".2"/><circle cx="1.25" cy="1.5" r=".2"/>`);
  }
  let x=initial,cells='';
  line.forEach((c,j)=>{
    if (j && line[j-1].end) staff+=`M${num(x)} 0V${num(distance+4)}`;
    if (marks[j].length) {
      x+=.34;
      for(const m of marks[j]) {
        inked+=at(x+m.width/2,(10-m.step)/2,signs[m.sign]);
        if(bass) inked+=at(x+m.width/2,distance+(12-m.step)/2,signs[m.sign]);
        x+=m.width;
      }
      x+=.34;
    }
    const w=extra>=0 ? c.minWidth+extra : available*c.minWidth/request;
    const pad=options.singleLine ? .15 : .26;
    const squeeze=Math.max(.1,Math.min(1,(w-2*pad)/(c.left+c.right)));
    const cx=Math.min(w-pad-squeeze*c.right,Math.max(w/2,pad+squeeze*c.left));
    const selected=c.i===active;
    const hit=canTap?'role="button" tabindex="0" style="cursor:pointer;touch-action:manipulation"':'role="img"';
    let part=`<g data-score-index="${c.i}" ${hit} aria-label="${clean(c.spoken)}" aria-current="${selected}" class="score-chord${selected?' is-active':''}" color="${selected?accent:ink}" fill="currentColor">`;
    const box=Math.min(9.8,w-.16);
    part+=`<rect data-score-highlight="" x="${num((w-box)/2)}" y=".05" width="${num(box)}" height="${num(height-.1)}" rx=".95" opacity="${selected?.14:0}"/>`;
    part+=label(c.name,w/2,1.9*labelScale,w,false,uniformScale);
    const notes=c.treblePart.svg+(bass && c.bassPart.svg?at(0,distance,c.bassPart.svg):'');
    part+=at(cx,top,`<g transform="scale(${num(squeeze)} 1)">${notes}</g>`);
    part+=label(c.degree,w/2,height-.64*labelScale,w,true,uniformScale);
    if(canTap) part+=`<rect data-score-focus="" x=".18" y=".18" width="${num(w-.36)}" height="${num(height-.36)}" rx=".8" fill="none" pointer-events="none" aria-hidden="true"/>`;
    if(canTap) part+=`<rect width="${num(w)}" height="${num(height)}" fill="transparent" pointer-events="all"/>`;
    part+='</g>';
    cells+=at(x,0,part);
    x+=w;
  });
  return {svg:at(0,top,strokes(staff,.084)+inked)+cells,height};
}

const scores = new WeakMap();
const observer = typeof ResizeObserver==='undefined' ? null : new ResizeObserver(entries=>{
  for (const {target,contentRect:{width}} of entries) {
    if (!target.isConnected) { observer.unobserve(target); continue; }
    const state=scores.get(target);
    if(state && width>0 && Math.abs(width-state.width)>.65) paint(target,state,width);
  }
});
function paint(root,state,pixels) {
  state.width=pixels;
  const {cols,options}=state;
  if (!cols.length) { root.replaceChildren(); return; }
  const compact=root.id==='score' && matchMedia('(orientation:landscape) and (max-height:520px)').matches;
  const space=(compact?Math.max(8,Math.min(10,innerHeight/48)):pixels>=640?11.5:pixels>=480?10.6:10)*options.zoom;
  const initial=options.bass?4.65:3.66;
  let width=Math.max(22,pixels/space), labelScale;
  if (options.singleLine) {
    // Fit a complete scale, preserving measures and room for each accidental.
    const fixed=cols.reduce((sum,c,i)=>sum+marksWidth(i?c.middle:c.start),initial+.06);
    width=Math.max(width, fixed+.9*cols.reduce((sum,c)=>sum+c.minWidth,0));
    // Keep a consistent letter height across a run, even for double accidentals.
    labelScale=Math.min(width*space/pixels,.42*(width-fixed)/cols.length);
  }
  const lines=options.singleLine?[cols]:layout(cols,width,initial);
  let body='',height=0;
  for (const line of lines) {
    const row=system(line,width,initial,options,labelScale);
    if (height) height+=1.2;
    body+=at(0,height,row.svg);
    height+=row.height;
  }
  root.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" class="score-notation" viewBox="0 0 ${num(width*10)} ${num(height*10)}" width="100%" style="display:block;width:100%;height:auto;max-width:none;direction:ltr;user-select:none;-webkit-user-select:none" color="${ink}" fill="currentColor"><g transform="scale(10)">${body}</g></svg>`;
}
function handleTap(event) {
  if (event.type==='keydown' && (event.repeat || !['Enter',' '].includes(event.key))) return;
  const target=event.target.closest?.('[data-score-index]');
  const state=scores.get(event.currentTarget);
  if (!target || !state?.options.onTap) return;
  if (event.type==='keydown') event.preventDefault();
  state.options.onTap(Number(target.dataset.scoreIndex));
}

/**
 * events accept {notes:[bass,...upper]} or {upperNotes, bassNotes}, with
 * written pitches such as C4, Eb3 and F##5. Lengths are quarter-note units,
 * 0 means the hand continues to hold a note from the preceding event.
 */
export function drawScore(root,events,{bass=true,onTap=null,active=-1,key='C',zoom=1,singleLine=false}={}) {
  const options={bass,onTap,active,key,singleLine,zoom:Math.min(1.8,Math.max(.65,Number(zoom)||1))};
  const state={options,cols:columns(events,options)};
  scores.set(root,state);
  root.addEventListener('click',handleTap);
  root.addEventListener('keydown',handleTap);
  paint(root,state,root.clientWidth || 320);
  observer?.observe(root);
}

/** Set -1 to clear. Does not rebuild the DOM or disturb keyboard focus. */
export function markScore(root,index) {
  const state=scores.get(root);
  if (!state) return;
  const previous=state.options.active;
  const current=Number.isInteger(index)?index:-1;
  if(previous===current) return;
  state.options.active=current;
  for (const i of [previous,current]) {
    if (!Number.isInteger(i) || i<0) continue;
    const g=root.querySelector(`[data-score-index="${i}"]`);
    if (!g) continue;
    const selected=i===current;
    g.classList.toggle('is-active',selected);
    g.setAttribute('aria-current',String(selected));
    g.setAttribute('color',selected?accent:ink);
    g.querySelector('[data-score-highlight]').setAttribute('opacity',selected?'.14':'0');
  }
}
