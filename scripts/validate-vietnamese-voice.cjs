// Reproducible CPU/WASM integration check; no browser automation.
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),{createRequire}=require('node:module');
const dir=path.resolve(__dirname,'../public/assets/geoeasy/voice/vi-v1');
const output=process.argv[2];if(output)fs.mkdirSync(output,{recursive:true});
const json={method:'Node VM with browser Worker branch and controlled local asset fetch; not native browser or subjective listening',samples:[]};let currentResolve,currentReject;
const sandbox={console,process,require:createRequire(dir+'/snt_g2p.js'),__dirname:dir,__filename:dir+'/snt_g2p.js',setTimeout,clearTimeout,performance,WebAssembly,Uint8Array,Int8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,ArrayBuffer,TextDecoder,TextEncoder,URL,Promise,Response};
sandbox.self=sandbox;sandbox.location=new URL('https://local.invalid/assets/geoeasy/voice/vi-v1/reader-worker.js');
sandbox.fetch=async url=>new Response(fs.readFileSync(path.join(dir,path.basename(new URL(url).pathname))),{status:200,headers:{'Content-Type':String(url).endsWith('.wasm')?'application/wasm':'application/octet-stream'}});
sandbox.process=undefined;sandbox.WorkerGlobalScope=function WorkerGlobalScope(){};
sandbox.postMessage=data=>data.error?currentReject(Error(data.error)):currentResolve(data);
const context=vm.createContext(sandbox);
sandbox.importScripts=(...names)=>{
 for(const name of names){
  const file=path.join(dir,name);sandbox.__filename=file;sandbox.module={exports:{}};sandbox.exports=sandbox.module.exports;
  vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
  // Leave the browser/worker glue and asset loader unchanged.
 }
};
vm.runInContext(fs.readFileSync(dir+'/reader-worker.js','utf8'),context,{filename:dir+'/reader-worker.js'});
(async()=>{
 for(const [i,text] of ['Xin chào các em. Chúng ta cùng học Địa lí Việt Nam.','Kinh tuyến và vĩ tuyến giúp xác định tọa độ địa lí trên Trái Đất.','Trái Đất tự quay quanh trục và chuyển động quanh Mặt Trời.','a '.repeat(150)].entries()){
  const start=performance.now();
  const data=await new Promise((resolve,reject)=>{currentResolve=resolve;currentReject=reject;sandbox.onmessage({data:{id:i,text,rate:1}});});
  const energy=Math.sqrt(data.pcm.reduce((sum,x)=>sum+x*x,0)/data.pcm.length);
  if(data.language!=='vi-VN'||data.sampleRate!==22050||!data.pcm.length||!data.pcm.every(Number.isFinite)||energy<=0.00001)throw Error('Invalid voice output');
  json.samples.push({text,language:data.language,sampleRate:data.sampleRate,durationSeconds:data.pcm.length/data.sampleRate,synthesisMs:performance.now()-start,rms:energy});
  if(i===0){
   const wave=Buffer.alloc(44+data.pcm.length*2);wave.write('RIFF');wave.writeUInt32LE(wave.length-8,4);wave.write('WAVEfmt ',8);wave.writeUInt32LE(16,16);wave.writeUInt16LE(1,20);wave.writeUInt16LE(1,22);wave.writeUInt32LE(22050,24);wave.writeUInt32LE(44100,28);wave.writeUInt16LE(2,32);wave.writeUInt16LE(16,34);wave.write('data',36);wave.writeUInt32LE(data.pcm.length*2,40);for(let j=0;j<data.pcm.length;j++)wave.writeInt16LE(Math.round(Math.max(-1,Math.min(1,data.pcm[j]))*32767),44+j*2);if(output)fs.writeFileSync(path.join(output,'vietnamese-sample.wav'),wave);
  }
 }
 if(output)fs.writeFileSync(path.join(output,'wasm-worker-web-branch.json'),JSON.stringify(json,null,2));console.log(JSON.stringify(json));
})().catch(e=>{console.error(e);process.exitCode=1;});
