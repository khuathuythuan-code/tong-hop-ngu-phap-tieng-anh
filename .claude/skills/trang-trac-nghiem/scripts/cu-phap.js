// node --expose-internals cuphap.js <url hoặc file...>: có chạy được trên Safari 12 (ES2019) không
const ac=require('internal/deps/acorn/acorn/dist/acorn');const fs=require('fs');
(async()=>{await Promise.all(process.argv.slice(2).map(async u=>{const s=/^http/.test(u)?await(await fetch(u)).text():fs.readFileSync(u,'utf8');
 const ms=u.endsWith('.html')?[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]):[s];
 let kq='OK';for(let m of ms){m=m.replace(/\bimport\(/g,'imp(');try{ac.parse(m,{ecmaVersion:2019,sourceType:/^http/.test(u)&&!/compat|\/8\./.test(u)?'module':'script',allowImportExportEverywhere:true})}catch(e){const i=e.pos;kq='LỖI '+e.message+' … '+m.slice(Math.max(0,i-30),i+25).replace(/\n/g,' ');break}}
 if(/\(\?<[=!]/.test(s))kq+=' [lookbehind]';console.log(u.split('/').slice(-2).join('/'),s.length,kq)}))})()
