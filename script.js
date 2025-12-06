// Shared client JS: serial helpers + init floating button

let __serialPort = null;
let __serialReader = null;

function initSerialFloating(){
  const container = document.getElementById('serial-floating');
  if(!container) return;
  container.innerHTML = `<div class="serial-btn" style="position:fixed;top:16px;right:16px;z-index:9999"><button id="serialBtn" class="btn">🔌 Serial</button><span id="serialState" style="margin-left:8px;color:#fff">OFF</span></div>`;
  document.getElementById('serialBtn').addEventListener('click', async ()=>{
    if(!('serial' in navigator)){ alert('Web Serial API not supported. Use Chrome/Edge on desktop.'); return; }
    if(serialIsOpen()){ if(confirm('Disconnect serial?')) await serialDisconnect(); return; }
    try{ await serialConnect(); alert('Connected to Arduino'); }catch(e){ alert('Connect failed: '+(e.message||e)); }
  });
  setInterval(()=>{ document.getElementById('serialState').innerText = serialIsOpen() ? 'ON' : 'OFF'; },500);
}

function serialIsOpen(){ return !!(__serialPort && __serialPort.readable && __serialPort.writable); }

async function serialConnect(){
  const port = await navigator.serial.requestPort();
  await port.open({ baudRate: 9600 });
  __serialPort = port;
  // start reader
  const decoder = new TextDecoderStream();
  const readableStreamClosed = port.readable.pipeTo(decoder.writable);
  __serialReader = decoder.readable.getReader();
  (async ()=>{
    while(true){
      const {value,done} = await __serialReader.read();
      if(done) break;
      if(value) console.log('[ARDUINO]', value);
    }
  })();
}

async function serialDisconnect(){
  try{
    if(__serialReader){ await __serialReader.cancel(); __serialReader.releaseLock(); __serialReader = null; }
    if(__serialPort){ await __serialPort.close(); __serialPort = null; }
  }catch(e){ console.warn('disconnect',e); }
}

async function serialWrite(txt){
  if(!serialIsOpen()) throw new Error('Not connected');
  const writer = __serialPort.writable.getWriter();
  const enc = new TextEncoder();
  await writer.write(enc.encode(String(txt)));
  writer.releaseLock();
}
window.initSerialFloating = initSerialFloating;
window.serialWrite = serialWrite;
window.serialIsOpen = serialIsOpen;
window.serialConnect = serialConnect;
window.serialDisconnect = serialDisconnect;
