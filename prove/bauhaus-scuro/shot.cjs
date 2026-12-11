(async()=>{
const {chromium}=require('playwright');
const http=require('http'),fs=require('fs'),path=require('path');
const root=process.cwd();
const srv=http.createServer((req,res)=>{const p=path.join(root,decodeURIComponent(req.url.split('?')[0]));const ext=path.extname(p);res.setHeader('Content-Type',{'.html':'text/html','.js':'text/javascript','.ttf':'font/ttf'}[ext]||'application/octet-stream');fs.createReadStream(p).on('error',()=>{res.statusCode=404;res.end()}).pipe(res);}).listen(8765);
const b=await chromium.launch(); const jobs=JSON.parse(process.argv[2]);
for(const j of jobs){const pg=await b.newPage({viewport:{width:1080,height:j.h||1920},deviceScaleFactor:1});
 await pg.goto(`http://localhost:8765/scena.html?${j.q}`);await pg.waitForFunction(()=>window.READY);
 await pg.screenshot({path:j.out}); await pg.close();}
await b.close(); srv.close();
})();
