// Builds public/: index.html (men), women.html (women, same page with the women's data) and the assets.
// index.html is the one design. women.html is generated here and is never edited or committed.
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),out=path.join(root,'public');
module.exports=function build(){
  fs.rmSync(out,{recursive:true,force:true}); fs.mkdirSync(out);
  const swap=(s,a,b)=>{if(!s.includes(a))throw new Error('build: cannot find '+a);return s.split(a).join(b)};
  const men=fs.readFileSync(path.join(root,'index.html'),'utf8');
  let w=men.replace(/<!--head-->[\s\S]*?<!--\/head-->/,`<title>LSU Women's Hoops Gameday Program</title>
<meta name="description" content="The 2026-27 LSU women's basketball gameday program: record, next game, roster and the week's storylines. New edition every Monday.">
<meta property="og:title" content="LSU Women's Hoops Gameday Program">
<meta property="og:description" content="Kim Mulkey's Tigers: record, next game, roster and the week's storylines. New edition every Monday.">
<meta property="og:image" content="https://lsu-hoops-program.vercel.app/icon-512.png">`);
  if(w===men) throw new Error('build: head markers missing');
  w=swap(w,'src="data.js"','src="data-women.js"'); w=swap(w,'src="page-men.js"','src="page-women.js"');
  w=swap(w,'href="site.webmanifest"','href="site-women.webmanifest"'); w=swap(w,'family=Graduate','family=Limelight&family=Graduate'); w=swap(w,'content="Tiger Hoops"','content="Tiger Hoops W"');
  fs.writeFileSync(path.join(out,'index.html'),men); fs.writeFileSync(path.join(out,'women.html'),w);
  for(const f of fs.readdirSync(root)) if(/^(data|page)[\w-]*\.js$|\.(png|svg|webmanifest)$/.test(f)) fs.copyFileSync(path.join(root,f),path.join(out,f));
  return out;
};
if(require.main===module) console.log('built',module.exports());
