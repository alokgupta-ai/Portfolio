// Run from a checkout with Node 22 or later.
const fs=require('node:fs'),p=require('node:path'),vm=require('node:vm');
const root=p.resolve(__dirname,'..'),errors=[],seen=new Set(),q=['index.html'];
let links=0;
while(q.length){
 const page=q.shift();
 if(seen.has(page)) continue;
 seen.add(page);
 const html=fs.readFileSync(p.join(root,page),'utf8');
 if(!/<title>[^<]+<\/title>/i.test(html))errors.push(page+' needs a title');
 for(const [,attrs,code] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)){
   if(!attrs.includes('src=')&&!attrs.includes('application/ld+json'))new vm.Script(code,{filename:page});
 }
 for(const [,ref] of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)){
   if(/^(?:[a-z]+:|\/\/)/i.test(ref)) continue;
   const [url,anchor]=ref.split('#'),dest=url?p.posix.normalize(p.posix.join(p.posix.dirname(page),decodeURIComponent(url.split('?')[0]))):page;
   const file=p.join(root,dest);links++;
   if(dest.startsWith('..')||!fs.existsSync(file)||!fs.statSync(file).isFile()){errors.push(page+' → '+ref);continue}
   if(anchor&&!fs.readFileSync(file,'utf8').includes('id="'+anchor+'"')&&!fs.readFileSync(file,'utf8').includes("id='"+anchor+"'"))errors.push(page+' missing anchor '+ref);
   if(dest.endsWith('.html'))q.push(dest);
   if(dest.endsWith('.js'))new vm.Script(fs.readFileSync(file,'utf8'),{filename:dest});
 }
}
for(const project of ['northstar-global-bank','meridian','03','04','05','06','07','08']){
 const base='case-studies/'+project+'/';
 const dirs=fs.readdirSync(p.join(root,base)).filter(x=>/^\d\d-/.test(x));
 if(!dirs.length) errors.push(base+' missing records');
 for(const d of dirs)if(!seen.has(base+d+'/index.html')||!fs.readdirSync(p.join(root,base,d)).some(x=>x.endsWith('.md')))errors.push(base+d+' missing pair or unreachable');
}
console.log(seen.size+' reachable pages, '+links+' local references');
for(const issue of errors)console.error(issue);
if(errors.length)process.exitCode=1;
