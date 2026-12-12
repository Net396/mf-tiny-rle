const fs=require('fs'),f=fs.readdirSync('/input')[0],s=fs.readFileSync('/input/'+f,'utf8').trim().split('\n').slice(1);
fs.mkdirSync('/output',{recursive:true});
fs.writeFileSync('/output/'+f.replace('.in','.out'),s.map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'));
