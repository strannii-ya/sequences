// One piano input for the lifetime of the app. A route change only unmounts
// the settings view, never the device or its held notes.
const serviceID='03b80e5a-ede8-4b33-a751-6ce34ec4c700';
const characteristicID='7772e5db-3868-4112-a1a9-f2669d106bf3';

// BLE-MIDI 1.0, sections 5–6. A packet can contain an entire chord. The
// running channel status is local to this packet. Ignore time stamps for
// live monitoring and skip system messages, including continued SysEx.
function readPacket(value,send){
 if(!value?.byteLength)return;
 const bytes=new Uint8Array(value.buffer,value.byteOffset,value.byteLength);
 if(!(bytes[0]&128))return;
 let i=1,running=0,sysex=bytes[1]<128;
 while(i<bytes.length){
  if(sysex&&bytes[i]<128){i++;continue}
  let status=running;
  if(bytes[i]&128){
   if(++i===bytes.length)return;
   if(bytes[i]&128){
    status=bytes[i++];
    if(status<240)running=status;
   }
  }
  if(!status)return;
  if(status>=240){
   if(status===240)sysex=true;
   if(status===247)sysex=false;
   if(status===255)send(status);
   i+=status===242?2:status===241||status===243?1:0;
   continue
  }
  const size=(status&224)===192?1:2;
  if(i+size>bytes.length||bytes[i]>=128||(size===2&&bytes[i+1]>=128))return;
  if(!sysex&&size===2)send(status,bytes[i],bytes[i+1]);
  i+=size
 }
}

export function createMidi({t,icon,load,save,toast,prepareMidiPiano,midiPianoReady,midiNoteOn,midiNoteOff,midiSustain,releaseMidi}){
 const system=typeof navigator.requestMIDIAccess==='function';
 const bluetooth=typeof navigator.bluetooth?.requestDevice==='function';
 const saved=load('midiInput',null);
 let choice=saved&&typeof saved.id==='string'&&
  ((saved.type==='system'&&system)||(saved.type==='ble'&&bluetooth))?saved:null;
 let view=null,active=null,access=null,knownBle=null,busy=false,attempt=0,notice='';
 let waitingForGesture=!!choice,paused=false,needsAudio=false,retryTimer,retries=0;

 // Observe physical keys separately from the sustained audio voices.
 // Only the open editor subscribes, so an earlier screen cannot seed a chord.
 let observer=null;
 function watchKeys(listener){
  observer=listener;
  listener.source(active?choice.name:'');
  return ()=>{if(observer===listener)observer=null}
 }
 function resetKeys(channel){observer?.reset(channel)}
 function silence(channel){releaseMidi(channel);resetKeys(channel)}

 function input(status,n,v){
  if(paused||document.hidden)return;
  if(status===255){silence();return}
  if(!Number.isInteger(n)||!Number.isInteger(v)||n<0||v<0||n>127||v>127)return;
  const channel=status&15;
  switch(status&240){
   case 144:
    if(v){
     if(!midiNoteOn(channel,n,v)&&!needsAudio){
      needsAudio=true;update();toast(message('resume'))
     }
     observer?.key(channel,n,true);
     return
    }
    // A Note On with zero velocity is a Note Off.
   case 128: midiNoteOff(channel,n);observer?.key(channel,n,false);break;
   case 176:
    if(n===64)midiSustain(channel,v>=64);
    if(n===121)midiSustain(channel,false);
    if(n===120||n>=123)silence(channel);
    break
  }
 }

 function ports(){
  const result=[];
  access?.inputs.forEach(p=>{if(p.state!=='disconnected')result.push(p)});
  return result
 }
 function detach(){
  const old=active;active=null;
  silence();
  observer?.source('');
  old?.close()
 }
 function off(){
  ++attempt;
  if(busy&&(choice||active)){busy=false;notice='';update();return}
  busy=false;
  waitingForGesture=false;needsAudio=false;
  clearTimeout(retryTimer);retries=0;
  if(access)access.onstatechange=null;
  access=null;knownBle=null;choice=null;notice='';
  detach();save('midiInput',null);update()
 }
 function use(source){
  detach();active=source;
  const {type,device}=source;
  choice={type,id:device.id,name:device.name||'MIDI'};
  knownBle=type==='ble'?device:null;
  clearTimeout(retryTimer);retries=0;
  needsAudio=false;notice='';save('midiInput',choice);
  observer?.source(choice.name)
 }
 function portChanged(){
  const list=ports();
  if(active?.type==='system'&&!list.includes(active.device))detach();
  if(!busy&&!active){
   const port=choice?.type==='system'?list.find(p=>p.id===choice.id):!choice&&list.length===1?list[0]:null;
   if(port){connect('system',port);return}
  }
  update()
 }
 async function openPort(port,token){
  if(active?.device===port)return;
  await port.open?.();
  if(token!==attempt||port.state==='disconnected'){
   if(active?.device!==port)port.close?.()?.catch?.(()=>{});
   if(token===attempt)notice='lost';
   return
  }
  const onMessage=({data})=>{if(active?.device===port&&data?.length)input(data[0],data[1],data[2])};
  use({type:'system',device:port,close(){
   port.onmidimessage=null;
   port.close?.()?.catch?.(()=>{})
  }});
  port.onmidimessage=onMessage
 }
 function retryBle(){
  if(!knownBle||busy||paused||document.hidden||retries>=3)return;
  clearTimeout(retryTimer);
  retryTimer=setTimeout(()=>{
   if(!active&&!busy&&knownBle&&!paused&&!document.hidden)connect('ble',knownBle,true)
  },[1000,2500,5000][retries++])
 }
 async function openBle(device,token){
  if(active?.device===device&&device.gatt.connected)return;
  let characteristic,installed=false;
  function changed(e){if(active?.device===device)readPacket(e.target.value,input)}
  function lost(){
   if(active?.device!==device)return;
   detach();notice='lost';update();retryBle()
  }
  function close(){
   device.removeEventListener('gattserverdisconnected',lost);
   characteristic?.removeEventListener('characteristicvaluechanged',changed);
   if(active?.device!==device&&device.gatt.connected)device.gatt.disconnect()
  }
  try{
   const server=await device.gatt.connect();
   if(token!==attempt)return;
   const service=await server.getPrimaryService(serviceID);
   characteristic=await service.getCharacteristic(characteristicID);
   if(token!==attempt)return;
   characteristic.addEventListener('characteristicvaluechanged',changed);
   await characteristic.startNotifications();
   if(token!==attempt||!server.connected)throw Error('Bluetooth disconnected');
   device.addEventListener('gattserverdisconnected',lost);
   use({type:'ble',device,close});
   installed=true
  }finally{if(!installed)close()}
 }

 // Start audio and the browser picker within the same user gesture. Keep
 // the old source active until its replacement has opened successfully.
 // A failed sample download must not produce an unhandled rejection if
 // a permission dialog is cancelled before the piano finishes loading.
 const warmup=()=>prepareMidiPiano().then(()=>true,()=>false);
 async function connect(type,device=null,automatic=false,piano=null){
  if(busy)return;
  clearTimeout(retryTimer);
  const token=++attempt;
  waitingForGesture=false;busy=true;notice='';update();
  if(!automatic)retries=0;
  let opening=false;
  try{
   piano??=warmup();
   const result=await (type==='system'
    ?access||navigator.requestMIDIAccess({sysex:false})
    :device||navigator.bluetooth.requestDevice({filters:[{services:[serviceID]}]}));
   if(token!==attempt)return;
   const ready=await piano;
   if(token!==attempt)return;
   if(!ready){notice='audio';return}
   needsAudio=false;
   opening=true;
   if(type==='ble'){
    await openBle(result,token)
   }else{
    access=result;access.onstatechange=portChanged;
    const list=ports();
    const port=device||list.find(p=>choice?.type==='system'&&p.id===choice.id)||
     (!automatic&&list.length===1?list[0]:null);
    if(port)await openPort(port,token)
   }
  }catch(e){
   if(token!==attempt)return;
   if(!opening&&(e.name==='NotAllowedError'||e.name==='SecurityError'))notice='denied';
   else if(!opening&&e.name==='NotFoundError'&&type==='ble')notice='';
   else notice=type==='ble'?'bleFailed':'failed'
  }finally{
   if(token===attempt){
    busy=false;update();
    if(automatic&&!active&&type==='ble'&&notice==='bleFailed')retryBle()
   }
  }
 }

 // Restoring an existing permission must never open a device chooser on
 // an unrelated click. Browsers without getDevices require a fresh pick.
 async function restore(){
  const token=attempt;
  waitingForGesture=false;
  const piano=warmup();
  try{
   if(choice.type==='system'){
    const permission=await navigator.permissions?.query({name:'midi',sysex:false});
    if(permission?.state==='granted'&&token===attempt)return connect('system',null,true,piano)
   }else{
    const devices=await navigator.bluetooth.getDevices?.();
    if(token!==attempt)return;
    const match=devices?.find(d=>d.id===choice.id);
    if(match){knownBle=match;return connect('ble',match,true,piano)}
   }
  }catch{/* Permission queries are not universal. Use the manual buttons. */}
  if(token===attempt){notice='manual';update();if(!view)toast(message('manual'))}
 }
 function gesture(e){
  if(paused||document.hidden||e.repeat||e.target.closest?.('#midi-controls button,#midi-controls select'))return;
  if(waitingForGesture){restore();return}
  // A background reconnect may still be waiting for AudioContext.resume().
  if((active||busy)&&!midiPianoReady()){
   const token=attempt;
   warmup().then(ok=>{
    if(token!==attempt)return;
    needsAudio=!ok;
    if(ok&&notice==='audio')notice='';
    update()
   })
  }
 }
 if(system||bluetooth){
  document.addEventListener('click',gesture,true);
  document.addEventListener('keydown',gesture,true);
  window.addEventListener('pagehide',()=>resetKeys());
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden)resetKeys();
   else if(!active&&knownBle){retries=0;retryBle()}
  });
 }

 function message(key){
  switch(key){
   case 'intro':return t('Подключите клавиатуру, чтобы играть на рояле Sequences в любом разделе.','Play the Sequences piano anywhere in the app, even while an example is playing.','Toca el piano de Sequences en cualquier sección, incluso mientras suena un ejemplo.','Spiele in allen Bereichen auf dem Sequences-Flügel, auch während ein Beispiel läuft.')
   case 'busy':return t('Подключение…','Connecting…','Conectando…','Verbindung wird hergestellt…')
   case 'resume':return t('Коснитесь экрана, чтобы включить звук.','Tap the screen to enable sound.','Toca la pantalla para activar el sonido.','Tippe auf den Bildschirm, um den Ton zu aktivieren.')
   case 'manual':return t('Выберите клавиатуру ещё раз в настройках MIDI.','Select your keyboard again in MIDI settings.','Vuelve a elegir el teclado en los ajustes MIDI.','Wähle die Tastatur in den MIDI-Einstellungen erneut aus.')
   case 'audio':return t('Не удалось загрузить звуки рояля. Попробуйте ещё раз.','Piano sounds could not be loaded. Try again.','No se han podido cargar los sonidos del piano. Inténtalo de nuevo.','Die Klavierklänge konnten nicht geladen werden. Versuche es erneut.')
   case 'denied':return t('Разрешите сайту доступ к устройству в настройках браузера.','Allow device access for this site in your browser settings.','Permite el acceso al dispositivo en la configuración del sitio.','Erlaube dieser Website den Gerätezugriff in den Browsereinstellungen.')
   case 'bleFailed':return t('Проверьте, включён ли Bluetooth MIDI на инструменте. Если клавиатура уже подключена к другому приложению, отключите её там.','Check that Bluetooth MIDI is on. Disconnect the keyboard from other apps and try again.','Activa Bluetooth MIDI en el instrumento. Desconecta el teclado de otras aplicaciones y vuelve a intentarlo.','Aktiviere Bluetooth MIDI am Instrument. Trenne die Tastatur von anderen Apps und versuche es erneut.')
   case 'failed':return t('Не удалось открыть MIDI-вход. Проверьте подключение и повторите попытку.','Could not open the MIDI input. Check the connection and try again.','No se pudo abrir la entrada MIDI. Comprueba la conexión e inténtalo de nuevo.','Der MIDI-Eingang konnte nicht geöffnet werden. Prüfe die Verbindung und versuche es erneut.')
   case 'lost':return t('Связь с клавиатурой потеряна.','Keyboard disconnected.','Teclado desconectado.','Verbindung zur Tastatur getrennt.')
   case 'empty':return t('MIDI-входов пока нет. Подключите клавиатуру к устройству.','No MIDI inputs yet. Connect a keyboard to your device.','Aún no hay entradas MIDI. Conecta un teclado al dispositivo.','Noch keine MIDI-Eingänge. Schließe eine Tastatur an dein Gerät an.')
   case 'choose':return t('Выберите MIDI-вход','Choose a MIDI input','Elige la entrada MIDI','MIDI-Eingang wählen')
   case 'connected':return t('Подключено','Connected','Conectado','Verbunden')
   case 'unsupported':{
    const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    return ios?t('Для Bluetooth MIDI откройте сайт в браузере с поддержкой Web Bluetooth, например Bluefy. В Safari эта функция недоступна.','For Bluetooth MIDI, open the site in a browser with Web Bluetooth such as Bluefy. Safari does not support it.','Para usar Bluetooth MIDI, abre el sitio en un navegador con Web Bluetooth como Bluefy. Safari no lo admite.','Öffne die Seite für Bluetooth MIDI in einem Browser mit Web Bluetooth wie Bluefy. Safari unterstützt dies nicht.'):
     t('Здесь нет доступа к MIDI. Откройте сайт в Chrome на компьютере или Android.','MIDI is unavailable here. Open the site in Chrome on a computer or Android.','MIDI no está disponible aquí. Abre el sitio en Chrome para ordenador o Android.','Hier ist MIDI nicht verfügbar. Öffne die Seite in Chrome auf einem Computer oder unter Android.')
   }
  }
 }
 function update(){
  if(!view)return;
  const list=ports(),port=active?.type==='system'?active.device:null;
  const supported=system||bluetooth;
  const {status,disconnect,usb,ble,field,select,name,device,actions}=view;
  device.hidden=!active;
  name.textContent=active?choice.name:'';
  const state=!supported?'unsupported':busy?'busy':notice||(needsAudio||waitingForGesture?'resume':
   active?'connected':access&&!list.length?'empty':access?'choose':choice?'lost':'intro');
  status.textContent=message(state);
  status.classList.toggle('midi-connected',state==='connected');
  actions.hidden=!supported||(!bluetooth&&port&&list.length===1);
  disconnect.hidden=!(busy||access||choice);
  disconnect.textContent=busy?t('Отмена','Cancel','Cancelar','Abbrechen'):t('Отключить','Disconnect','Desconectar','Trennen');
  ble.hidden=!bluetooth;ble.disabled=busy;
  const pick=list.length>0&&(!port||list.length>1);
  usb.hidden=!system||pick||!!port;usb.disabled=busy;
  field.hidden=!pick;select.disabled=busy;
  if(pick){
   const initial=new Option(message('choose'),'');initial.disabled=true;initial.hidden=true;
   select.replaceChildren(initial,...list.map((p,i)=>new Option(p.name||'MIDI '+(i+1),p.id)));
   select.value=port?.id??''
  }
 }
 function mount(node){
  const title=t('MIDI-клавиатура','MIDI keyboard','Teclado MIDI','MIDI-Keyboard');
  const label=t('MIDI-входы','MIDI inputs','Entradas MIDI','MIDI-Eingänge');
  node.innerHTML=`<h2 class="theme-label" id="midi-title">${title}</h2>
  <div class="card" id="midi-controls">
   <div class="spread midi-top">
    <div role="status"><div id="midi-device" class="row" hidden>${icon('piano')}<strong></strong></div><p id="midi-status"></p></div>
    <button class="chip" type="button" id="midi-off" hidden></button>
   </div>
   <div class="midi-actions" hidden>
    <button class="chip" type="button" id="midi-ble">${icon('bluetooth')}Bluetooth MIDI</button>
    <button class="chip" type="button" id="midi-system">${icon('piano')}${label}</button>
    <label class="picker" hidden><span>${label}</span><select id="midi-port" aria-label="${label}"></select>${icon('chevron')}</label>
   </div>
  </div>`;
  const get=s=>node.querySelector(s);
  view={status:get('#midi-status'),disconnect:get('#midi-off'),usb:get('#midi-system'),ble:get('#midi-ble'),field:get('.picker'),select:get('select'),name:get('strong'),device:get('#midi-device'),actions:get('.midi-actions')};
  view.disconnect.onclick=off;
  view.usb.onclick=()=>connect('system');
  view.ble.onclick=()=>connect('ble');
  view.select.onchange=e=>{
   const port=ports().find(p=>p.id===e.target.value);
   if(port)connect('system',port)
  };
  update();
  return ()=>{view=null}
 }
 return {mount,watchKeys,resetKeys,pause(){paused=true;silence()},resume(){paused=false;if(!active)retryBle()}}
}
