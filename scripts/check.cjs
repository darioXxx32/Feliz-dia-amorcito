const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');const d=JSON.parse(fs.readFileSync(path.join(root,'data/content.json'),'utf8'));
assert.equal(d.version,1);assert.match(d.profile.since,/^\d{4}-\d{2}-\d{2}$/);
const resources=[d.profile.hero];
for(const key of ['entries','gallery','letters','reasons','songs'])assert.ok(Array.isArray(d[key])&&d[key].length,`Falta contenido: ${key}`);
for(const key of ['entries','gallery','letters']){const ids=new Set();for(const item of d[key]){assert.ok(item.id&&!ids.has(item.id),`Identificador repetido en ${key}`);ids.add(item.id);assert.ok(item.title&&item.text,`Detalle incompleto: ${item.id}`);if(key==='entries'){assert.match(item.date,/^\d{4}-\d{2}-\d{2}$/);assert.equal(new Date(item.date+'T12:00:00Z').toISOString().slice(0,10),item.date);}if(key==='gallery')assert.ok(item.image&&item.category);if(item.image)resources.push(item.image);}}
for(const song of d.songs){assert.ok(song.title&&song.src);resources.push(song.src);}
const galleryIds=new Set(d.gallery.map(p=>p.id));const petIds=new Set();
for(const pet of d.pets||[]){assert.ok(pet.id&&pet.name&&!petIds.has(pet.id),'Mascota incompleta o repetida');petIds.add(pet.id);for(const id of pet.confirmedPhotoIds||[])assert.ok(galleryIds.has(id),'Foto confirmada inexistente: '+id);}
for(const p of d.gallery)if(p.petId)assert.ok(petIds.has(p.petId),'Mascota no encontrada: '+p.petId);
const giftIds=new Set();for(const gift of d.gifts||[]){assert.ok(gift.id&&gift.name&&!giftIds.has(gift.id),'Regalo incompleto o repetido');giftIds.add(gift.id);for(const id of gift.confirmedPhotoIds||[])assert.ok(galleryIds.has(id),'Foto de regalo inexistente: '+id);}for(const p of d.gallery)if(p.giftId)assert.ok(giftIds.has(p.giftId),'Regalo no encontrado: '+p.giftId);
// El editor puede eliminar recuerdos; la portada omite destacados ya eliminados.
if(d.highlights)assert.ok(Array.isArray(d.highlights)&&d.highlights.every(id=>typeof id==='string'),'Destacados incorrectos');
for(const resource of resources){if(/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(resource))continue;assert.ok(typeof resource==='string'&&resource.startsWith('assets/'),`Ruta incompatible con Pages: ${resource}`);assert.ok(fs.existsSync(path.join(root,resource)),`Recurso no encontrado: ${resource}`);}
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const pages=['index.html','editor.html',...walk(path.join(root,'regalos')).filter(f=>f.endsWith('.html')).map(f=>path.relative(root,f)),...walk(path.join(root,'DATOS')).filter(f=>f.endsWith('.html')).map(f=>path.relative(root,f))];
for(const rel of pages){const file=path.join(root,rel);const text=fs.readFileSync(file,'utf8');for(const [,reference]of text.matchAll(/(?:src|href)=["']([^"']+)["']/g)){if(/^(https?:|data:|#)/.test(reference))continue;assert.ok(!reference.startsWith('/'),`Ruta absoluta incompatible con subcarpeta de Pages: ${reference}`);const local=reference.split(/[?#]/)[0];assert.ok(fs.existsSync(path.resolve(path.dirname(file),decodeURIComponent(local))),`Enlace roto en ${rel}: ${reference}`);}}
console.log(`Contenido válido: ${d.entries.length} mensajes, ${d.gallery.length} fotos, ${d.letters.length} cartas y ${d.songs.length} canciones. Rutas de ${pages.length} páginas verificadas.`);
