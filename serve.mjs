import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {dirname,resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {networkInterfaces} from 'node:os';
const base=resolve(dirname(fileURLToPath(import.meta.url)),'game');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.json':'application/json; charset=utf-8','.mp4':'video/mp4'};
const port=Number(process.env.PORT||8080);
createServer(async(req,res)=>{
  try{
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    let file=resolve(base,'.'+pathname);
    if(file!==base&&!file.startsWith(base+sep)){res.writeHead(403).end();return;}
    if((await stat(file)).isDirectory())file=resolve(file,'index.html');
    const body=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Cache-Control':'no-cache'}).end(body);
  }catch{res.writeHead(404).end('Not found');}
}).listen(port,'0.0.0.0',()=>{
  console.log(`像素定格：http://localhost:${port}`);
  for(const values of Object.values(networkInterfaces()))for(const address of values||[])if(address.family==='IPv4'&&!address.internal)console.log(`同一局域网手机：http://${address.address}:${port}`);
}).on('error',error=>{console.error('无法启动服务器：',error.message);process.exitCode=1;});
