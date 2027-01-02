// Thử cả bộ trang trên nhân Safari 15: node chay-het.js <thư mục các trang đã dựng>   (cần biến WEBKIT, xem thu-safari.js). Khoảng 1 phút.
// Tự mở máy chủ tạm, LUÔN thay cau-hinh-theo-doi.js bằng cấu hình trống nên không bao giờ đụng dữ liệu thật trên Firebase.
// Thêm --giu thì chỉ mở máy chủ để thử bằng tay, in địa chỉ và không thoát.
const http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const goc=path.resolve(process.argv[2]||'.'),giu=process.argv.includes('--giu'),KB=path.join(__dirname,'kich-ban');
if(!fs.existsSync(path.join(goc,'index.html')))return console.log('Không thấy index.html trong '+goc);
const LOAI={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json'};
const sv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split(/[?#]/)[0]).replace(/\/$/,'/index.html');
  if(u=='/cau-hinh-theo-doi.js'){r.setHeader('content-type',LOAI['.js']);return r.end('window.TD_FIREBASE=null;window.TD_CONG_KHAI=true;')}
  const p=u=='/_thu/kiem-tra.js'?path.join(__dirname,'kiem-tra.js'):u.startsWith('/_thu/')?path.join(KB,path.basename(u)):path.join(goc,path.normalize(u));
  if(!p.startsWith(goc)&&!p.startsWith(__dirname)){r.statusCode=403;return r.end()}
  fs.readFile(p,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',LOAI[path.extname(p)]||'application/octet-stream');r.end(d)})});
sv.listen(giu?8811:0,'127.0.0.1',async()=>{const B='http://127.0.0.1:'+sv.address().port;if(giu)return console.log(B+'/  (Ctrl+C để tắt)');
  const kb=f=>'@'+path.join(KB,f),co=f=>fs.existsSync(path.join(goc,f)),TEN=`${B}/_thu/het-cau.js;;localStorage.setItem('trac-nghiem-ten','May chay');localStorage.setItem('trac-nghiem-da-xem-huong-dan','1')`;
  const chay=(ten,ds,env={})=>new Promise(x=>{let o='';const p=spawn(process.execPath,[path.join(__dirname,'thu-safari.js'),...ds],{env:{...process.env,GIO:process.env.GIO||'110',...env}});p.stdout.on('data',d=>o+=d);p.stderr.on('data',d=>o+=d);p.on('close',ma=>x({ten,ma,o}))});
  const viec=[0,1,2].map(i=>chay('hết câu '+(i+1)+'/3',[`${B}/_thu/chay-het-cau.html?p=${i};;${kb('het-cau.js')}`]));
  if(co('cau-tao-tu.html')&&co('mao-tu.html'))viec.push(chay('câu thầy nhận xét',[TEN,`${B}/cau-tao-tu.html;;${kb('cau-nhan-xet.js')}`,`;;${kb('cau-nhan-xet-2.js')}`],{CHO:'4000'}),chay('làm lại từ 0',[TEN,`${B}/cau-tao-tu.html;;${kb('lam-lai.js')}`]),chay('giả lập học sinh',[`${B}/index.html?gia-lap;;sessionStorage.setItem('trac-nghiem-da-xem-huong-dan','1')`,`${B}/cau-tao-tu.html;;${kb('gia-lap.js')}`]));
  if(co('giao-vien.html'))viec.push(chay('xem bài mẫu',[`${B}/giao-vien.html;;${kb('giao-vien-mau.js')}`]),...[['máy tính','1366','768'],['điện thoại','375','553']].flatMap(([t,RONG,CAO])=>[['chat giáo viên, ','chat-giao-vien.js'],['nút Đã giải quyết, ','giai-quyet.js']].map(([v,f])=>chay(v+t,[`${B}/_thu/het-cau.js;;${fs.readFileSync(path.join(KB,'gieo-6-em.js'),'utf8').trim()}`,`${B}/giao-vien.html;;${kb(f)}`],{RONG,CAO}))));
  const kq=await Promise.all(viec);sv.close();let hong=0,cau=0;
  for(const{ten,ma,o}of kq){const k=o.split('\n').filter(l=>l.startsWith('KQX ')).map(l=>JSON.parse(l.slice(4))),xau=[];let n=0;
    if(ma||!k.length)xau.push(o.trim().slice(-400)||'không có kết quả');
    for(const x of k)if(ten.startsWith('hết câu')){if(!Array.isArray(x))xau.push(x);else{cau+=x[1];n=x[1];xau.push(...x[2].map(y=>JSON.stringify(y)))}}else for(const y of [].concat(x)){const s=String(y);if(/^(SAI|LỖI|NÉM)/.test(s))xau.push(s);else if(s.startsWith('ok'))n++}
    if(!n&&!xau.length)xau.push('không thử được mục nào');
    if(xau.length)hong++;console.log((xau.length?'HỎNG ':'đạt  ')+ten+': '+n+(ten.startsWith('hết câu')?' câu':' mục')+xau.map(x=>'\n       '+x).join(''))}
  console.log(`${hong?'CÓ '+hong+' MỤC HỎNG':'ĐẠT HẾT'}, đã làm ${cau} câu`);process.exit(hong?1:0)});
