// Soru bankası kontrolü: node kontrol.js
const fs=require('fs'),h=fs.readFileSync(__dirname+'/index.html','utf8'),a=h.indexOf('const norm='),b=h.indexOf('/* ---------- KADEMELER');
const {Q,match}=new Function(fs.readFileSync(__dirname+'/sorular.js','utf8')+h.slice(a,b)+'return{Q,match,norm}')();
let bad=0,n=0;const err=(...m)=>{bad++;console.log('HATA',...m)},seen=new Set();
for(const x of Q){if(seen.has(x.q))err('aynı soru',x.q);seen.add(x.q);if(!'nz'.includes(x.m)||!x.s)err('eksik alan',x.q);
  const own={};for(const o of x.A){n++;if(!(o.p>=1&&o.p<=100))err('puan',x.q,o.n);if(match(x,o.n)!==o)err('kendini bulmuyor',x.q,o.n);
    for(const k of o.k){if(own[k])err('çakışan ad',x.q,k);own[k]=1;if(match(x,k)!==o)err('takma ad başka yere gidiyor',x.q,k)}}}
console.log(Q.length+' soru ('+Q.filter(x=>x.m==='n').length+' normal, '+Q.filter(x=>x.m==='z').length+' zor), '+n+' cevap, '+bad+' hata');process.exit(bad?1:0);
