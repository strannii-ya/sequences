// Salamander Grand Piano, Alexander Holm. Source and license in Piano/PianoCredits.txt.
let ac, output, live=null, generation=0;
const cache=new Map(), voices=new Set();
// Separate keys can share one sample. Track pending attacks by actual pitch.
const pendingKeys=new Map();
export function pitch(note){
  if(typeof note==='number') return note;
  const m=/^([A-G])([b#♭♯]*)(-?\d+)$/.exec(note);
  if(!m) throw Error('Invalid pitch '+note);
  return (Number(m[3])+1)*12+[0,2,4,5,7,9,11]['CDEFGAB'.indexOf(m[1])]+[...m[2]].reduce((n,c)=>n+('b♭'.includes(c)?-1:1),0)
}
export function eventParts(e){
  if(e.upperNotes||e.bassNotes)return [e.upperNotes||[],e.bassNotes||[]]
  return [e.notes.slice(1),e.notes.slice(0,1)]
}
function base(n){return Math.min(96,Math.max(21,3*Math.round(n/3)))}
// Warm the keyboard without claiming an audio session before a gesture.
const samples=new Map();
async function within(promise,ms){
  let timer;
  try{
    return await Promise.race([promise,new Promise((_,reject)=>{
      timer=setTimeout(()=>reject(Error('Piano timeout')),ms)
    })])
  }finally{clearTimeout(timer)}
}
async function download(url){
  const controller=new AbortController();
  const request=fetch(url,{signal:controller.signal}).then(response=>{
    if(!response.ok)throw Error('Missing audio '+url);
    return response.arrayBuffer()
  });
  try{return await within(request,6500)}
  catch(error){controller.abort();throw error}
}
function sampleBytes(k){
  if(!samples.has(k)){
    const bytes=download('./Piano/'+k+'.mp3');
    samples.set(k,bytes);
    bytes.catch(()=>{if(samples.get(k)===bytes)samples.delete(k)});
  }
  return samples.get(k)
}
export function preparePiano(start,end){
  if(window.pianoMP3 || navigator.connection?.saveData)return;
  for(let k=base(start);k<=base(end);k+=3)if(!cache.has(k))sampleBytes(k)
}
// Older embedded WebKit may have Web Audio but no usable compressed media
// decoder. This secondary bank keeps both channels of the original piano.
const imaSteps=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767];
const imaDelta=[-1,-1,-1,-1,2,4,6,8];
async function fallback(k,ctx){
  let bytes;
  if(window.pianoIMA)bytes=Uint8Array.from(atob(window.pianoIMA[k]),c=>c.charCodeAt(0));
  else bytes=new Uint8Array(await download('./Piano/ima/'+k+'.bin'));
  if(bytes.length!==138914)throw Error('Bad piano data');
  const buffer=ctx.createBuffer(2,bytes.length,44100);
  for(let ch=0;ch<2;ch++){
    const channel=buffer.getChannelData(ch);
    let value=0,index=0;
    for(let i=0;i<bytes.length;i++){
      const b=bytes[(ch*bytes.length+i)>>1],code=(i&1)?b&15:b>>4;
      const s=imaSteps[index];
      const diff=(s>>3)+((code&4)?s:0)+((code&2)?s>>1:0)+((code&1)?s>>2:0);
      value=Math.max(-32768,Math.min(32767,value+((code&8)?-diff:diff)));
      index=Math.max(0,Math.min(88,index+imaDelta[code&7]));
      channel[i]=value/32768;
    }
  }
  return buffer
}
function loadSample(k,ctx){
  if(!cache.has(k)){
    const sample=(async()=>{
      let bytes;
      if(window.pianoMP3) bytes=Uint8Array.from(atob(window.pianoMP3[k]), b=>b.charCodeAt(0)).buffer;
      else {bytes=await sampleBytes(k);samples.delete(k)}
      return within(ctx.decodeAudioData(bytes),3500)
    })().catch(()=>fallback(k,ctx));
    cache.set(k,sample);
    sample.catch(()=>{if(cache.get(k)===sample)cache.delete(k)})
  }
  return cache.get(k)
}
// Decoded buffers can be reused when the browser drops the output device.
function closeOutput(){
  const ctx=ac;
  if(!ctx)return;
  output.disconnect();
  voices.clear();midiVoices.clear();pedals.clear();
  ac=output=null;
  if(ctx.state!=='closed')ctx.close().catch(()=>{})
}
function openOutput(){
  const Context=window.AudioContext||window.webkitAudioContext;
  const ctx=ac=new Context({latencyHint:'interactive'});
  ctx.addEventListener('statechange',()=>{
    if(ac===ctx && ctx.state!=='running')releaseMidi()
  });
  output=ctx.createDynamicsCompressor();
  output.threshold.value=-12;output.knee.value=9;output.ratio.value=5;
  output.connect(ctx.destination);
  return ctx
}
async function checkOutput(ctx){
  if(ctx.state!=='running'){
    try{await within(ctx.resume(),850)}
    catch(error){
      // A later touch can unlock the context before this resume settles.
      if(ctx.state!=='running')throw error
    }
  }
  // WebKit can report "running" while the audio clock is still frozen.
  const start=performance.now(),time=ctx.currentTime;
  while(ctx.currentTime===time){
    if(ctx!==ac || ctx.state!=='running' || performance.now()-start>250)
      throw Error('Piano clock stopped');
    await new Promise(resolve=>setTimeout(resolve,6))
  }
  if(ctx!==ac || ctx.state!=='running')throw Error('Piano interrupted')
}
async function ensureOutput(){
  if(ac?.state==='closed')closeOutput();
  const ctx=ac||openOutput();
  try{await checkOutput(ctx)}
  catch(error){
    // Another key may already have replaced this context. Retry only once.
    if(!ac || document.hidden)throw error;
    if(ac===ctx)closeOutput();
    const retry=ac||openOutput();
    try{await checkOutput(retry)}
    catch(err){if(ac===retry)closeOutput();throw err}
  }
}
async function ready(notes) {
  // Only claim media playback on a user-initiated sound, never at launch.
  try {
    const session=navigator.audioSession;
    if(session && session.type!=='playback')session.type='playback';
  } catch { /* Older WebViews can restrict the session type. */ }
  const keys=[...new Set(notes.map(n=>base(pitch(n))))];
  const outputReady=ensureOutput();
  await Promise.all([outputReady,...keys.map(k=>loadSample(k,ac))]);
  if(ac?.state!=='running')throw Error('Piano unavailable')
}
function makeVoice(bank,n,time,buffer){
  const source=ac.createBufferSource(), gain=ac.createGain();
  source.buffer=buffer;source.playbackRate.value=2**((n-base(n))/12);
  source.connect(gain);gain.connect(output);
  const voice={source,gain,n,time};bank.add(voice);
  source.onended=()=>{bank.delete(voice);source.disconnect();gain.disconnect()};
  return voice
}
function fade(voice,seconds){
  const {source,gain,time}=voice,t=gain.context.currentTime;
  if(t<time){source.stop(t);return}
  const level=gain.gain;
  if(level.cancelAndHoldAtTime)level.cancelAndHoldAtTime(t);
  else{
    const current=level.value;
    level.cancelScheduledValues(t);
    level.setValueAtTime(current,t);
  }
  level.setTargetAtTime(0,t,seconds/5);
  source.stop(t+seconds)
}
function noteOn(n,time,duration,volume,attack=null){
  const k=base(n), buf=cache.get(k),stamp=generation,ctx=ac;
  buf.then(buffer=>{
    if(stamp!==generation||ctx!==ac)return;
    if(attack){
      if(pendingKeys.get(n)!==attack)return;
      pendingKeys.delete(n);
    }
    const {source,gain}=makeVoice(voices,n,time,buffer);
    if(attack?.piano){
      // Let the recorded piano ring out, tapering before the sample ends.
      const length=Math.min(3,buffer.duration/source.playbackRate.value);
      gain.gain.setValueAtTime(0,time);
      gain.gain.linearRampToValueAtTime(volume,time+.001);
      gain.gain.setValueAtTime(volume,time+length-Math.min(1/3,length/2));
      gain.gain.linearRampToValueAtTime(0,time+length);
      source.start(time);source.stop(time+length);
      return;
    }
    const release=Math.min(.36,duration*.38+.06);
    gain.gain.setValueAtTime(volume,time);
    gain.gain.setValueAtTime(volume,time+duration*.95);
    gain.gain.exponentialRampToValueAtTime(.0001,time+duration+release);
    source.start(time);source.stop(time+duration+release+.02)
  });
}
function quiet(pitch){
  if(pitch===undefined)pendingKeys.clear();else pendingKeys.delete(pitch);
  for(const voice of voices){
    if(voice.releasing || (pitch!==undefined && pitch!==voice.n))continue;
    voice.releasing=true;
    fade(voice,.06)
  }
}
export function stop(){
  generation++;quiet();
  if(live){const old=live;live=null;clearInterval(old.timer);old.finish()}
}
async function preview(pitches,piano){
  const attack={piano};
  for(const n of pitches)pendingKeys.set(n,attack);
  try{await ready(pitches)}
  catch(error){
    let active=false;
    for(const n of pitches)if(pendingKeys.get(n)===attack){pendingKeys.delete(n);active=true}
    if(active)throw error;
    return;
  }
  const now=ac.currentTime+.008;
  for(const n of pitches)if(pendingKeys.get(n)===attack)noteOn(n,now,1.35,.96,attack)
}
export async function playKeys(notes){
  stop();
  if(notes.length)await preview(notes.map(pitch),false);
}
export async function setPianoKey(n,selected){
  if(live)stop();
  if(!selected){quiet(n);return}
  await preview([n],true)
}
// Share the decoded piano and output, but give the instrument its own voices.
// Navigating the site or stopping a lesson must never stop the player's hands.
const midiSamples=new Map(), midiVoices=new Set(), pedals=new Set();
const sampleKeys=Array.from({length:26},(_,i)=>21+3*i);
function attackOffset(buffer){
  // Skip codec padding and leading silence, keeping the hammer transient.
  const data=buffer.getChannelData(0),rate=buffer.sampleRate;
  for(let i=0;i<rate*.06;i++)if(Math.abs(data[i])>.01)return Math.max(0,i/rate-.003);
  return 0
}
export async function prepareMidiPiano(){
  // Call from a user gesture. A warm instrument only needs the audio session.
  if(midiSamples.size===sampleKeys.length)return ready([]);
  await ready(sampleKeys);
  for(const k of sampleKeys){
    if(midiSamples.has(k))continue;
    const buffer=await cache.get(k);
    midiSamples.set(k,{buffer,offset:attackOffset(buffer)})
  }
}
export function midiPianoReady(){
  return ac?.state==='running' && midiSamples.size===sampleKeys.length
}
function damp(v,seconds=.19){
  v.releasing=true;
  fade(v,seconds)
}
export function midiNoteOn(channel,note,velocity){
  if(!velocity){midiNoteOff(channel,note);return true}
  if(!midiPianoReady()||document.hidden)return false;
  const {buffer,offset}=midiSamples.get(base(note)),now=ac.currentTime;
  for(const v of midiVoices){
    if(v.channel===channel&&v.n===note&&!v.releasing)damp(v,.045)
  }
  if(midiVoices.size>=48){
    // Steal a fading voice first, then a pedalled one, then the oldest key.
    const all=[...midiVoices],v=all.find(v=>v.releasing)||all.find(v=>!v.held)||all[0];
    midiVoices.delete(v);
    damp(v,.014)
  }
  const v=makeVoice(midiVoices,note,now,buffer);
  v.channel=channel;v.held=true;
  const length=(buffer.duration-offset)/v.source.playbackRate.value;
  const volume=.035+1.18*(velocity/127)**1.15;
  const level=v.gain.gain;
  level.setValueAtTime(0,now);
  level.linearRampToValueAtTime(volume,now+.001);
  level.setValueAtTime(volume,now+length-Math.min(.35,length/2));
  level.linearRampToValueAtTime(0,now+length);
  v.source.start(now,offset);
  return true
}
export function midiNoteOff(channel,note){
  for(const v of midiVoices){
    if(v.channel!==channel||v.n!==note||v.releasing||!v.held)continue;
    v.held=false;
    if(!pedals.has(channel))damp(v)
  }
}
export function midiSustain(channel,down){
  if(down){pedals.add(channel);return}
  pedals.delete(channel);
  for(const v of midiVoices)if(v.channel===channel&&!v.held&&!v.releasing)damp(v)
}
export function releaseMidi(channel){
  if(channel===undefined)pedals.clear();else pedals.delete(channel);
  for(const v of midiVoices){
    if(channel!==undefined&&channel!==v.channel)continue;
    midiVoices.delete(v);
    if(ac.state==='running')damp(v,.024);
    else {v.gain.disconnect();v.source.stop()}
  }
}
// Schedule both hands against the audio clock. Independent durations avoid
// re-striking pedal notes when only one staff changes.
export async function perform(events,opt){
  stop();
  if(!events.length)return;
  const token=generation;
  const session=live={finish:opt.finish};
  try{
    await ready(events.flatMap(e=>eventParts(e).flat()));
    if(generation!==token)return;
    const ctx=ac;
    let next=ac.currentTime+.043,i=0,pass=0;
    const queue=[];
    function tick(){
      if(live!==session)return;
      if(ctx!==ac || ctx.state==='closed'){stop();return}
      const now=ac.currentTime;
      if(next<now-.3)next=now+.018;
      while(next<now+.12){
        if(i===events.length){
          if(!opt.loop()&&pass+1>=(opt.twice?2:1)){
            if(next<=now){clearInterval(session.timer);live=null;session.finish()}
            break
          }
          pass++;i=0
        }
        const e=events[i],unit=60/opt.speed()/4, beats=e.length??4,parts=eventParts(e);
        const duration=unit*beats;
        const playPart=(notes,len,vol)=>{
          if(len===0)return;
          for(const n of notes)noteOn(pitch(n),next,unit*(len??beats),vol)
        };
        playPart(parts[0],e.upperLength,.86);
        if(opt.bass())playPart(parts[1],e.bassLength,.78);
        queue.push({time:next,index:i++});
        next+=duration
      }
      while(queue.length&&queue[0].time<=now+.009)opt.frame(queue.shift().index)
    }
    session.timer=setInterval(tick,18);tick()
  }catch(err){
    if(live===session){stop();throw err}
  }
}
export function pausePiano(){
  releaseMidi();stop();
  // Start with a fresh output on the next tap. Keep a connected MIDI
  // instrument playable without an extra tap when switching apps.
  if(!midiSamples.size)closeOutput()
}
export function wakePiano(){
  if(ac&&!document.hidden)ensureOutput().catch(()=>{})
}
document.addEventListener('visibilitychange',()=>document.hidden?pausePiano():wakePiano());
window.addEventListener('pagehide',pausePiano);
window.addEventListener('pageshow',wakePiano);
// Touch pointerdown in the builder can precede browser user activation.
document.addEventListener('touchend',()=>{
  if(ac && ac.state!=='running' && ac.state!=='closed')ac.resume().catch(()=>{})
},{capture:true,passive:true});

