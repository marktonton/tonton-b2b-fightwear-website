// Generate static catalog derivatives only. Never overwrite product or R2 originals.
const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto');
const cache=path.resolve('.next/cache/catalog-v1'), out='public/catalog-white';
const covers={};
async function download(url){
 const r=await fetch(url,{signal:AbortSignal.timeout(18000)});
 if(!r.ok)throw Error(String(r.status));
 return Buffer.from(await r.arrayBuffer());
}
async function build(){
 fs.mkdirSync(cache,{recursive:true});fs.mkdirSync(out,{recursive:true});
 const model=cache+'/u2netp.onnx';
 if(!fs.existsSync(model)){
 const bytes=await download('https://github.com/danielgatis/rembg/releases/download/v0.0.0/u2netp.onnx');
 if(crypto.createHash('md5').update(bytes).digest('hex')!=='8e83ca70e441ab06c318d82300c84806')throw Error('Unexpected U2NetP model');
 fs.writeFileSync(model,bytes);
 }
 const dir=fs.mkdtempSync(require('node:os').tmpdir()+'/catalog-');
 try{
 require('node:child_process').execFileSync('npm',['install','--prefix',dir,'--ignore-scripts','--no-audit','--no-fund','--fetch-retries=1','sharp@0.33.5','onnxruntime-web@1.20.1'],{timeout:90000});
 const sharp=require(dir+'/node_modules/sharp'),ort=require(require.resolve('onnxruntime-web',{paths:[dir]}));
 ort.env.wasm.numThreads=1;
 const net=await ort.InferenceSession.create(new Uint8Array(fs.readFileSync(model)),{executionProviders:['wasm']});
 const items=[{id:'custom-black-camo-wrestling-singlet',image:'/ws001/front.webp'},...require('../data/products.json').products];
 async function render({id,image}){
 const source=image.replace(/^https:\/\/assets\.tontongear\.com\//,'').replace(/^\//,'');
 const local='public/'+source;
 const input=!image.startsWith('https:')&&fs.existsSync(local)?fs.readFileSync(local):await download('https://assets.tontongear.com/'+source);
 const name=id+'-'+crypto.createHash('sha256').update(input).update(id.startsWith('ice-mesh')?'edge3':'edge2').digest('hex').slice(0,12)+'.webp';
 if(!fs.existsSync(cache+'/'+name)){
 let raw=await sharp(input).rotate().flatten({background:'#fff'}).toColourspace('srgb').resize(1100,1350,{fit:'inside',withoutEnlargement:true}).png().toBuffer();
 const meta=await sharp(raw).metadata();
 const box={'fuji-art-rash-guard':[0,0,.52,1],'black-gold-rash-guard':[.28,0,.72,1],'black-white-mma-kit':[0,.28,1,.72]}[id];
 if(box){const [x,y,w,h]=box;raw=await sharp(raw).extract({left:Math.floor(meta.width*x),top:Math.floor(meta.height*y),width:Math.floor(meta.width*w),height:Math.floor(meta.height*h)}).png().toBuffer()}
 const {width,height}=await sharp(raw).metadata();
 const rgb=await sharp(raw).resize(320,320,{fit:'fill'}).removeAlpha().raw().toBuffer(),n=320*320;
 const arr=new Float32Array(n*3);
 for(let c=0;c<3;c++)for(let i=0;i<n;i++)arr[c*n+i]=(rgb[3*i+c]/255-[.485,.456,.406][c])/[.229,.224,.225][c];
 const result=await net.run({[net.inputNames[0]]:new ort.Tensor('float32',arr,[1,3,320,320])});
 const m=result[net.outputNames[0]].data,mask=Buffer.alloc(n);
 let count=0;
 for(let i=0;i<n;i++){mask[i]=Math.round(255*Math.max(0,Math.min(1,(m[i]-.28)/.42)));if(mask[i]>128)count++}
 if(count<n*.035||count>n*.97)throw Error('Check mask');
 const alpha=await sharp(mask,{raw:{width:320,height:320,channels:1}}).resize(width,height,{fit:'fill'}).greyscale().raw().toBuffer();
 // Preserve low-contrast sleeve panels and skin tones lost by the general mask.
 const pixels=await sharp(raw).removeAlpha().raw().toBuffer();
 if(id==='ice-mesh-silicone-grip-rash-guard'||id==='tactical-digital-camo-rash-guard'||id==='two-tone-long-sleeve-rash-guard'||id==='snake-scale-mma-fight-shorts'){
 for(let i=0;i<alpha.length;i++){
 const r=pixels[i*3],g=pixels[i*3+1],b=pixels[i*3+2],y=i/alpha.length;
 if(id.startsWith('ice-mesh')&&y<.45&&b-r>15&&b-g>6)alpha[i]=255;
 if(id.startsWith('tactical-')&&y>.32&&r-b>19&&r>g+6)alpha[i]=255;
 if(id.startsWith('two-tone'))alpha[i]=Math.max(alpha[i],Math.min(255,Math.max(0,(248-Math.min(r,g,b))*18)));
 if(id.startsWith('snake-scale')&&r-b>22&&r>g+10)alpha[i]=0;
 }
 }
 const cut=await sharp(raw).joinChannel(alpha,{raw:{width,height,channels:1}}).png().toBuffer();
 let trimmed=await sharp(cut).trim({threshold:8}).png().toBuffer();
 if(id==='ice-mesh-silicone-grip-rash-guard'){
 const m=await sharp(trimmed).metadata();
 const outline=Buffer.from(`<svg width="${m.width}" height="${m.height}" viewBox="0 0 245 237" preserveAspectRatio="none"><path fill="white" d="M5 40L38 34L67 25L87 16L99 4L106 0L156 0L163 11L186 17L213 25L230 27L245 21L245 237L0 237L0 96L48 96L53 65L15 70Z"/></svg>`);
 trimmed=await sharp(trimmed).composite([{input:outline,blend:'dest-in'}]).png().toBuffer();
 }
 if(id==='white-short-sleeve-compression-rash-guard'){
 const m=await sharp(trimmed).metadata();
 trimmed=await sharp(trimmed).extract({left:0,top:0,width:m.width,height:Math.floor(.79*m.height)}).png().toBuffer();
 }
 if(id==='cosmic-blast-short-sleeve-rash-guard'){
 const m=await sharp(trimmed).metadata();
 const stencil=Buffer.from(`<svg width="${m.width}" height="${m.height}" viewBox="0 0 225 308" preserveAspectRatio="none"><path fill="white" d="M0 0H225V162L213 168L221 187L225 191V308H0V195L25 184L30 167L43 145L49 133L0 132Z M62 149L74 149L82 163L80 230L62 213L54 209Z M162 145L179 168L188 201L166 211Z"/></svg>`);
 trimmed=await sharp(trimmed).composite([{input:stencil,blend:'dest-in'}]).png().toBuffer();
 }
 await sharp(trimmed).resize(588,740,{fit:'contain',background:'#fff'}).flatten({background:'#fff'}).extend({left:26,right:26,top:30,bottom:30,background:'#fff'}).webp({quality:91}).toFile(cache+'/'+name);
 }
 fs.copyFileSync(cache+'/'+name,out+'/'+name);covers[id]='/catalog-white/'+name;
 }
 async function worker(){while(items.length){const item=items.shift();try{await render(item)}catch(e){console.warn('Catalog fallback',item.id,e.message)}}}
 await Promise.all([worker(),worker(),worker()]);
 }finally{fs.rmSync(dir,{recursive:true,force:true})}
}
build().catch(e=>console.warn('Catalog fallback',e.message)).finally(()=>{
 fs.writeFileSync('data/catalog-white.json',JSON.stringify(covers));console.log('White covers:',Object.keys(covers).length);
});
