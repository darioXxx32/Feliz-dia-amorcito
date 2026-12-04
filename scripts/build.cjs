const fs=require('node:fs');const path=require('node:path');
const root=path.resolve(__dirname,'..');const out=path.join(root,'dist');
fs.mkdirSync(out,{recursive:true});
for(const name of ['index.html','editor.html','.nojekyll','assets','data','DATOS','regalos'])fs.cpSync(path.join(root,name),path.join(out,name),{recursive:true});
console.log('Sitio preparado en dist/ para GitHub Pages.');
