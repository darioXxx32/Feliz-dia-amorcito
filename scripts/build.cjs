const fs=require('node:fs');const path=require('node:path');
const root=path.resolve(__dirname,'..');const out=path.join(root,'dist');
// Cambia la URL de cada recurso cuando cambia su contenido. Evita mezclar HTML
// nuevo con estilos o scripts que GitHub Pages todavía conserva en caché.
const crypto=require('node:crypto');
for(const page of ['index.html','editor.html','regalos/carta.html']){const file=path.join(root,page);const html=fs.readFileSync(file,'utf8');const versioned=html.replace(/(src|href)="((?:\.\.\/)?assets\/(?:carta\/pergamino\.(?:css|js)|style\.css|app\.js|music\.js|anniversary\.js|playful\.js|playful\.css|dates\.js|dates\.css|memories\.js|memories\.css|arcade\.js|arcade\.css|editor\.js))(?:\?v=[^"]*)?"/g,(_,attr,asset)=>{const hash=crypto.createHash('sha256').update(fs.readFileSync(path.resolve(path.dirname(file),asset))).digest('hex').slice(0,12);return `${attr}="${asset}?v=${hash}"`;});if(versioned!==html)fs.writeFileSync(file,versioned);}
if(fs.existsSync(out)){const actualRoot=fs.realpathSync(root),actualOut=fs.realpathSync(out);if(path.relative(actualRoot,actualOut)!=='dist')throw Error('El destino dist no está dentro del proyecto.');fs.rmSync(out,{recursive:true,force:true});}
fs.mkdirSync(out,{recursive:true});
for(const name of ['index.html','editor.html','.nojekyll','assets','data','DATOS','regalos','compartir.mp3'])fs.cpSync(path.join(root,name),path.join(out,name),{recursive:true});
console.log('Sitio preparado en dist/ para GitHub Pages.');
