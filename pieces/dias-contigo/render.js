// node render.js fotos salida t1 t2...  |  node render.js video salida.mp4
const{chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),path=require('path');
const FPS=30,N=300,[,,modo,out,...a]=process.argv,url='file://'+path.join(__dirname,'src/index.html');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const mk=async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.error(e.stack);process.exitCode=1});p.on('console',m=>console.log(m.text()));await p.goto(url);if(process.env.EXTRA)await p.addScriptTag({path:process.env.EXTRA});await p.evaluate(()=>window.ready.then(()=>0));return p};
const foto=async(p,t)=>Buffer.from((await p.evaluate(t=>shot(t),t)).split(',')[1],'base64');
if(modo=='fotos'){const p=await mk();for(const t of a)fs.writeFileSync(`${out}_${(+t).toFixed(2)}.jpg`,await foto(p,+t))}
else{const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-crf','15','-preset','medium','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',out],{stdio:['pipe','inherit','inherit']});
 const ps=await Promise.all([0,1,2,3].map(mk));for(let i=0;i<N;i+=4){const r=await Promise.all(ps.map((p,j)=>i+j<N?foto(p,(i+j)/FPS):null));for(const x of r)if(x&&!ff.stdin.write(x))await new Promise(k=>ff.stdin.once('drain',k))}ff.stdin.end();await new Promise(k=>ff.on('close',k))}
await b.close()})();
