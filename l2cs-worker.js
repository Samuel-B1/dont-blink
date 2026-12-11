// Background worker for DON'T BLINK: runs the L2CS-Net gaze model on the CPU so it never stalls the game's frames.
// Messages in:  {type:'init', litert, model}  then  {type:'run', id, inp: Float32Array(3*448*448)}
// Messages out: {type:'ready'} | {type:'out', id, y, p} (yaw/pitch softmax, 90 bins each) | {type:'error', id, msg}
let L,model;
const run=async inp=>{const t=new L.Tensor(inp,[1,3,448,448]),r=await model.run(t),a=Array.isArray(r)?r:Object.values(r);
  const out=await Promise.all(a.map(x=>x.data()));t.delete();a.forEach(x=>x.delete());return out};
// Inside a worker the runtime looks for its .wasm file next to this script; send those requests to the CDN instead.
let WASM_BASE=null;const _fetch=self.fetch.bind(self);
self.fetch=(url,opts)=>{const u=String(url&&url.url||url);
  if(WASM_BASE&&/\.wasm(\?|$)/.test(u)&&!u.startsWith(WASM_BASE))url=WASM_BASE+u.split('/').pop();return _fetch(url,opts)};
onmessage=async e=>{const m=e.data;
  try{
    if(m.type==='init'){WASM_BASE=m.litert+'/wasm/';L=await import(m.litert+'/+esm');await L.loadLiteRt(m.litert+'/wasm/');
      model=await L.loadAndCompile(m.model,{accelerator:'wasm'});await run(new Float32Array(3*448*448));postMessage({type:'ready'})}
    else if(m.type==='run'){const[y,p]=await run(m.inp);postMessage({type:'out',id:m.id,y,p})}
  }catch(err){postMessage({type:'error',id:m.id,msg:String(err)})}};
