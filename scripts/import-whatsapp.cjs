// Importa únicamente una selección revisada; no clasifica por nombres de archivo.
const fs=require('node:fs');const path=require('node:path');const crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');const selectionPath=process.argv[2];
if(!selectionPath)throw Error('Indica el JSON de la selección revisada.');
const selected=JSON.parse(fs.readFileSync(selectionPath,'utf8').replace(/^\uFEFF/,''));
const contentFile=path.join(root,'data/content.json');const data=JSON.parse(fs.readFileSync(contentFile,'utf8'));
const inventoryFile=path.join(root,'docs/seleccion-whatsapp.json');const inventory=fs.existsSync(inventoryFile)?JSON.parse(fs.readFileSync(inventoryFile,'utf8')):[];
const assetDir=path.join(root,'assets/photos');fs.mkdirSync(assetDir,{recursive:true});
const hashes=new Map(fs.readdirSync(assetDir).map(name=>[crypto.createHash('sha256').update(fs.readFileSync(path.join(assetDir,name))).digest('hex'),'assets/photos/'+name]));
let added=0,reused=0;
for(const s of selected){
 if(!fs.existsSync(s.source))throw Error('No existe la imagen seleccionada: '+s.source);
 const name=path.basename(s.source).toLowerCase().replace(/[^a-z0-9.]+/g,'-');const id='wa-'+name.replace(/\.[^.]+$/,'');
 if(data.gallery.some(p=>p.id===id))continue;
 const bytes=fs.readFileSync(s.source);const hash=crypto.createHash('sha256').update(bytes).digest('hex');let image=hashes.get(hash);
 if((data.excludedPhotos||[]).some(p=>p.id===id||p.sha256===hash)){console.log('Se omite una foto retirada expresamente: '+name);continue;}
 if(image){reused++;}else{image='assets/photos/wa-'+name;fs.copyFileSync(s.source,path.join(root,image));hashes.set(hash,image);}
 if(data.gallery.some(p=>p.image===image))continue;
 const record={id,image,title:s.title,text:s.text,alt:s.alt,category:s.category};if(s.petId)record.petId=s.petId;
 data.gallery.push(record);added++;
 inventory.push({reviewId:s.id,source:path.basename(s.source),image,category:s.category,title:s.title,description:s.alt,sha256:hash});
}
const photoId=id=>{const record=inventory.find(p=>p.reviewId===id);return record&&data.gallery.find(p=>p.image===record.image)?.id;};
data.highlights=[473,483,493,621,700,846].map(photoId).filter(Boolean);
data.pets=data.pets||[];
if(!data.pets.some(p=>p.id==='pancha'))data.pets.push({id:'pancha',name:'Pancha',owner:'Darío',description:'Gatita blanca y negra. Nombre y dueño confirmados por Darío; asignación de fotografías pendiente.',confirmedPhotoIds:[]});
const pinned=new Set(data.highlights);data.gallery=[...data.highlights.map(id=>data.gallery.find(p=>p.id===id)),...data.gallery.filter(p=>!pinned.has(p.id))];
fs.writeFileSync(contentFile,JSON.stringify(data,null,2)+'\n');fs.writeFileSync(inventoryFile,JSON.stringify(inventory,null,2)+'\n');
console.log(`Añadidos ${added} recuerdos. Reutilizados ${reused} archivos existentes. Total del álbum: ${data.gallery.length}.`);
