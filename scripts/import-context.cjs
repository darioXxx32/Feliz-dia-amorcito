// Importación inicial desde el archivo personal local; no se ejecuta al publicar.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const source = process.argv[2];
if (!source) throw new Error('Indica la carpeta Micielito');
const walk = dir => fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => ['.git','__pycache__'].includes(e.name) ? [] : e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]);
const files = walk(source);
for (const dir of ['assets/photos','assets/audio','data','docs','regalos']) fs.mkdirSync(path.join(root,dir),{recursive:true});
const read = rel => fs.readFileSync(path.join(source,rel),'utf8');
const write = (rel,value) => fs.writeFileSync(path.join(root,rel),value);
const inventory = files.map(f => ({path:path.relative(source,f).replaceAll('\\','/'), bytes:fs.statSync(f).size,hash:crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')}));
write('docs/inventario-origen.json',JSON.stringify(inventory,null,2)+'\n');
const known = new Set(); const assets=[];
for (const f of files.filter(f => /\.(jpg|jpeg|png|gif|mp3)$/i.test(f))) {
 const hash = crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
 if (known.has(hash)) continue;
 known.add(hash);
 const folder = /\.mp3$/i.test(f)?'audio':'photos';
 let name=path.basename(f).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9.]+/g,'-');
 if(fs.existsSync(path.join(root,'assets',folder,name))) name=hash.slice(0,8)+'-'+name;
 const dest=`assets/${folder}/${name}`;
 fs.copyFileSync(f,path.join(root,dest));
 assets.push({source:path.relative(source,f).replaceAll('\\','/'),path:dest});
}
const photo = name => assets.find(a => a.source.toLowerCase().endsWith('/'+name.toLowerCase()))?.path;
const audio = name => assets.find(a => a.source.toLowerCase().endsWith('/'+name.toLowerCase()))?.path;
const py=read('server.py');
const reasons=JSON.parse(py.match(/NOTES = (\[[\s\S]*?\n\])/)[1]);
const sunday=JSON.parse(py.match(/SUNDAY_NOTES = (\[[\s\S]*?\n\])/)[1]);
const js=read('Micielito/SanValentin_Ash/static/js/script.js');
const letter=js.match(/const cartaReal = `([\s\S]*?)`;/)[1].trim();
const gallery=[
 ['NosotrosAbrazados.jpg','El mejor abrazo','Este abrazo es mi lugar seguro en el mundo.','Juntos'],
 ['NuestrosPersonajes Minecraft.jpg','Bloque a bloque','Construyendo nuestro futuro, bloque a bloque.','Minecraft'],
 ['NosotrosTomadosmanosky.jpg','Nunca me sueltes','Juntos de la mano, contra cualquier mob o problema.','Sky'],
 ['CuandoMatamosAlDragon.jpg','Nuestro dragón','¡El mejor dúo del servidor! GG Easy.','Minecraft'],
 ['NosotrosConCalabazas.jpg','Nosotros y las calabazas','Otro momentito que quiero guardar contigo.','Juntos'],
 ['nuestrasmanos.jpg','Cerquita de ti','Mi lugar favorito es contigo.','Juntos'],
 ['SusOjitos.jpg','Tus ojitos','Me pierdo en esos ojos cada vez que los veo.','Ashley'],
 ['EllaDePequeñita.jpg','Mini Ash','Desde pequeña ya tenías esa carita preciosa.','Ashley'],
 ['Ellafoto.jpg','Mi persona favorita','Porque simplemente eres tú, mi koalita.','Ashley'],
 ['Nosotros.png','Tú y yo','Mi Player 2 favorita, en cada mundo.','Juntos']
].map(([file,title,text,category],i)=>({id:`recuerdo-${i+1}`,image:photo(file),title,text,category}));
const songs=[['ColdplayYellow1.mp3','Yellow','Coldplay'],['SiMeEsperas2.mp3','Si me esperas','Nuestra canción'],['SayYesToHeaven3.mp3','Say Yes to Heaven','Lana Del Rey'],['dime4.mp3','Dime','Para ti'],['tequierotanto5.mp3','Te quiero tanto','Ash y Darío'],['Yiruma.mp3','Un ratito de calma','Yiruma']].map(([file,title,artist])=>({title,artist,src:audio(file)}));
const data={version:1,profile:{name:'Ashley',author:'Darío',nickname:'mi koalita',since:'2025-10-21',hero:photo('NosotrosAbrazados.jpg')},entries:[{id:'nuestro-rinconcito',date:'2026-12-04',title:'Un lugar al que siempre puedas volver',text:'Feliz día, amorcito. Quería que todos nuestros pequeños regalos tuvieran una casita. Un lugar para dejarte palabras, guardar nuestras fotos y recordarte que, aunque estemos lejos, sigo siendo tu equipo.\n\nEste es solo el comienzo de nuestro rinconcito. Lo iremos llenando de días, canciones y cosas bonitas. Te amo, mi Player 2 favorita.',mood:'Con todo mi amor',image:photo('NosotrosAbrazados.jpg')}],gallery,letters:[{id:'san-valentin',title:'Un abrazo hecho de palabras',subtitle:'Nuestra carta de San Valentín',text:letter},{id:'orgulloso',title:'Estoy orgulloso de ti',subtitle:'Para cuando necesites un poquito de ánimo',text:'Mi vida,\n\nSé que hoy fuiste a buscar trabajo y quería que cuando te conectes, en ese preciso instante, te llegue algo que te recuerde lo grande que eres y cuánto te aprecio.\n\nEstoy orgulloso de tu valor, de tus ganas y de cómo enfrentas cada día. Mientras tanteas caminos y muestras tu talento al mundo, aquí tienes mi paciencia, mi apoyo y mi amor.\n\nVuelve con calma, que te espero con un abrazo — literal y virtual.\n\nDarío'}],reasons,sunday,songs};
write('data/content.json',JSON.stringify(data,null,2)+'\n');
write('docs/recursos-importados.json',JSON.stringify(assets,null,2)+'\n');
if(!fs.existsSync(path.join(root,'regalos/flores.html'))) write('regalos/flores.html',fs.readFileSync(path.join(root,'index.html'),'utf8').replaceAll('DATOS/','../DATOS/'));
console.log(`Revisados ${files.length} archivos. Importados ${assets.length} recursos únicos, ${gallery.length} recuerdos, ${reasons.length} razones, ${songs.length} canciones y 2 cartas.`);
