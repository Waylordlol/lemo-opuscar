// uso: node render.cjs <v> <out.mp4|dir-per-png> [t1,t2,...]   (servire da prove/bauhaus-scuro)
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');const {spawn}=require('child_process');
const root=path.resolve(__dirname,'..');
const [v,out,ts]=process.argv.slice(2);
const srv=http.createServer((req,res)=>{const p=path.join(root,decodeURIComponent(req.url.split('?')[0]));res.setHeader('Content-Type',{'.html':'text/html','.js':'text/javascript','.json':'application/json','.woff2':'font/woff2'}[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).on('error',()=>{res.statusCode=404;res.end()}).pipe(res);}).listen(0);
(async()=>{const port=srv.address().port;const b=await chromium.launch();
const cover=v.endsWith('c'); const vv=v.replace('c','');
const pg=await b.newPage({viewport:{width:1080,height:cover?1440:1920},deviceScaleFactor:1});
pg.on('pageerror',e=>console.error('ERR',e.message));
await pg.goto(`http://localhost:${port}/video/film.html?v=${vv}${cover?'&mode=cover':''}`);await pg.waitForFunction(()=>window.READY);
if(cover){await pg.screenshot({path:out});}
else if(ts){fs.mkdirSync(out,{recursive:true});for(const t of ts.split(',')){await pg.evaluate(t=>window.draw(t),parseFloat(t));await pg.screenshot({path:`${out}/v${vv}_${t}.png`});}}
else{const D=await pg.evaluate(()=>window.DURATA);const N=Math.round(D*30);
 const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','medium','-crf','20','-tune','animation','-pix_fmt','yuv420p','-r','30',out],{stdio:['pipe','inherit','inherit']});
 for(let i=0;i<N;i++){await pg.evaluate(t=>window.draw(t),i/30);const buf=await pg.screenshot({type:'png'});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('frames',N);}
await b.close();srv.close();})();
