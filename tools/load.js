// Load one team's data constants without running the page. Usage: require('./load.js')('men' or 'women')
const fs=require('fs'),dir=require('path').join(__dirname,'..');
module.exports=function load(team){
  const sfx=team==='women'?'-women':'';
  const s=fs.readFileSync(`${dir}/index.html`,'utf8');
  const data=fs.readFileSync(`${dir}/data${sfx}.js`,'utf8'),page=fs.readFileSync(`${dir}/page-${team}.js`,'utf8');
  const js=data+'\n'+page+'\n'+s.match(/<script>([\s\S]*?)<\/script>/g).pop().replace(/<\/?script>/g,'');
  const all=new Function(data+'\n'+page+'\nreturn n=>{try{return eval(n)}catch(e){if(e instanceof ReferenceError)return undefined;throw e}}')();
  return {grab:all,js,s,file:`${dir}/data${sfx}.js`};
};
