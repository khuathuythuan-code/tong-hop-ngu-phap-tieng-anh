// Phía học sinh: hỏi tên khi vào app, rồi gửi việc làm bài lên trang theo dõi (giao-vien.html).
// Có cấu hình Firebase thì gửi lên Realtime Database, chưa có thì ghi vào trình duyệt của máy này để chạy thử.
// hs/{mã}: {ten, tao, cuoi, noi:{phiên}, dang}    bai/{mã}/{lúc bắt đầu}: một bài làm, xem tdGui trong trang bài học
(()=>{
if(location.hash=='#xem')return; // giáo viên đang xem trang này trong giao-vien.html
// Giả lập học sinh: giáo viên bấm nút trong giao-vien.html, trang mở bằng index.html?gia-lap. Dùng y như học sinh nhưng không hỏi tên, không nối Firebase,
// mọi thứ ghi vào sessionStorage của thẻ này (TD_KHO) nên không đụng tên và tiến độ đã lưu trên máy. Thoát hoặc đóng thẻ là mất hết.
const GLK='trac-nghiem-gia-lap',coGL=()=>{try{return sessionStorage.getItem(GLK)=='1'}catch(e){return false}};
let GL=/[?&]gia-lap\b/.test(location.search);
if(GL)try{sessionStorage.clear();sessionStorage.setItem(GLK,'1');history.replaceState(null,'',location.pathname+location.hash)}catch(e){}
GL=GL||coGL();const KHO=GL?window.TD_KHO=sessionStorage:null;
const thoat=()=>{try{sessionStorage.clear()}catch(e){}location.href='./giao-vien.html'};
addEventListener('pageshow',e=>{if(e.persisted&&coGL()!=GL)location.reload()});
const SDK='https://www.gstatic.com/firebasejs/9.23.0/firebase-',TEN='trac-nghiem-ten',GUI='trac-nghiem-cho-gui',THU='trac-nghiem-thu',cfg=GL?null:window.TD_FIREBASE;
const doc=(k,m)=>{try{return JSON.parse((KHO||localStorage).getItem(k))||m}catch(e){return m}},ghi=(k,v)=>{try{(KHO||localStorage).setItem(k,JSON.stringify(v));return 1}catch(e){return 0}};
const phien='p'+Math.random().toString(36).slice(2,10);
let ten='';if(GL)ten='Học sinh thử';else try{ten=localStorage.getItem(TEN)||''}catch(e){}

// ---------- hai nơi lưu, cùng cách dùng: {id, sua(đường dẫn, các mục), dat(đường dẫn, giá trị)} ----------
async function khoFirebase(){
  const[a,b,c]=await Promise.all(['app','auth','database'].map(x=>import(SDK+x+'.js')));
  const app=a.initializeApp(cfg),db=c.getDatabase(app),id=(await b.signInAnonymously(b.getAuth(app))).user.uid,r=p=>c.ref(db,p),gio=c.serverTimestamp();
  c.onValue(r('.info/connected'),s=>{if(!s.val())return;
    c.onDisconnect(r(`hs/${id}/noi/${phien}`)).remove();c.onDisconnect(r(`hs/${id}/cuoi`)).set(gio);
    c.update(r('hs/'+id),{ten,cuoi:gio,['noi/'+phien]:true}).catch(()=>{})});
  return{id,gio,sua:(p,v)=>c.update(r(p),v),dat:(p,v)=>c.set(r(p),v),them:m=>c.set(c.push(r('chat/'+id)),{...m,t:gio}),
    ngheChat(nhan,san,loi){const q=c.query(r('chat/'+id),c.orderByKey(),c.limitToLast(150)),f=s=>nhan(s.key,s.val());c.onChildAdded(q,f,loi);c.onChildChanged(q,f);c.onValue(q,san,loi,{onlyOnce:true})}}}
async function khoMay(){
  let id=doc(THU+'-ma','');if(!id){id='may'+Math.random().toString(36).slice(2,10);ghi(THU+'-ma',id)}
  const bc=!GL&&'BroadcastChannel'in window?new BroadcastChannel(THU):null;
  const doi=f=>{const d=doc(THU,{hs:{},bai:{}});f(d);const b=d.bai[id]||{};for(const t of Object.keys(b).sort().slice(0,-30))delete b[t];ghi(THU,d);if(bc)bc.postMessage(1)};
  const sua=async(p,v)=>doi(d=>{const o=d.hs[id]=d.hs[id]||{};for(const k in v){const[x,y]=k.split('/');if(!y)o[x]=v[k];else{o[x]=o[x]||{};if(v[k]==null)delete o[x][y];else o[x][y]=v[k]}}});
  const nhip=()=>{if(ten)sua('',{ten,cuoi:Date.now(),['noi/'+phien]:Date.now()})};
  setInterval(nhip,8000);addEventListener('pagehide',()=>{if(ten)sua('',{cuoi:Date.now(),['noi/'+phien]:null})});nhip();
  let soi=()=>{};if(bc)bc.onmessage=()=>soi();addEventListener('storage',e=>{if(e.key==THU)soi()});
  return{id,get gio(){return Date.now()},sua,them:async m=>{doi(d=>{const c=d.chat=d.chat||{};(c[id]=c[id]||{})['m'+Date.now()+Math.random().toString(36).slice(2,6)]={...m,t:Date.now()}});soi()},
    ngheChat(nhan,san){const co={};soi=()=>{const c=(doc(THU,{}).chat||{})[id]||{};for(const k in c)if(!co[k]){co[k]=1;nhan(k,c[k])}};soi();san()},dat:async(p,v)=>doi(d=>{(d.bai[id]=d.bai[id]||{})[p.split('/')[2]]=v})}}

// ---------- hàng chờ gửi: nằm trong localStorage nên mất mạng hay đóng trang vẫn gửi được ở lần sau ----------
let kho=null,noi=null,dang=null,h1=0,h2=0;const nghe=[],moi={};
const ketNoi=()=>noi=noi||(cfg?khoFirebase():khoMay()).then(k=>{kho=k;const m=doc(GUI,{});for(const t in m)moi[t]=moi[t]||m[t];gui();guiDang();moChat()}).catch(e=>{noi=null;console.warn('Chưa nối được trang theo dõi:',e.message);setTimeout(ketNoi,30000)});
const cat=()=>{const m=doc(GUI,{});Object.assign(m,moi);const k=Object.keys(m).sort();for(const t of k.slice(0,-20))delete m[t];ghi(GUI,m)};
function gui(){
  clearTimeout(h1);h1=0;cat();if(!kho)return;
  for(const t in moi){const a=moi[t];delete moi[t];
    kho.dat(`bai/${kho.id}/${t}`,a).then(()=>{const m=doc(GUI,{});if(m[t]&&m[t].cap<=a.cap){delete m[t];ghi(GUI,m)}nghe.forEach(f=>f(t))}).catch(e=>console.warn('Chưa gửi được bài:',e.message))}}
function guiDang(){clearTimeout(h2);h2=0;if(kho&&ten)kho.sua('hs/'+kho.id,{ten,cuoi:kho.gio,dang}).catch(e=>console.warn('Chưa gửi được trạng thái:',e.message))}
addEventListener('pagehide',()=>{if(Object.keys(moi).length)gui()});

// ---------- chat với thầy. chat/{mã học sinh}/{mã tin}: {tu:'hs'|'gv', nd, t, loai:'hoi' nếu bấm nút Hỏi thầy, và câu đính kèm tr:trang, b:bài, c:câu, s:số câu, bai, de} ----------
const TIN={},ngheTin=[],DOC='trac-nghiem-chat-doc';let kc=null,chatMo=0,chatDau=1;
const dsTin=()=>Object.keys(TIN).sort().map(k=>TIN[k]),tinMoi=()=>dsTin().filter(m=>m.tu=='gv'&&m.t>doc(DOC,0));
function veChat(){if(!kc)return;if(kc.dangMo){ghi(DOC,Math.max(0,...dsTin().map(m=>m.t)));kc.ve({tieu:'Thầy',phu:GL?'Đang giả lập, tin không gửi đi':'Hỏi bài hoặc xem thầy nhắn',tin:dsTin()})}kc.so(tinMoi().length);ngheTin.forEach(f=>f())}
const guiTin=m=>kho.them(JSON.parse(JSON.stringify({tu:'hs',...m})));
function moChat(){if(chatMo||!window.KhungChat)return;chatMo=1;
  kho.ngheChat((k,m)=>{const moi=!TIN[k];if(!m||!m.tu)return;TIN[k]=m;if(kc)veChat();if(moi&&!chatDau&&m.tu=='gv'&&kc&&!kc.dangMo)kc.bao(m.c?'Thầy nhắn về một câu':'Thầy nhắn',m.nd,()=>kc.mo())},
    ()=>{chatDau=0;kc=KhungChat({ben:'hs',chonCau:m=>{if(TD.chat.toi)TD.chat.toi(m);else if(/^[\w-]+\.html$/.test(m.tr||''))location.href='./'+m.tr+'#thay-'+m.b+'-'+encodeURIComponent(m.c)},gui:(nd,c)=>guiTin({nd,...c}),khiMo:veChat});document.body.classList.add('co-chat');veChat();const n=tinMoi();if(n.length)kc.bao('Thầy có '+n.length+' tin nhắn mới',n[n.length-1].nd,()=>kc.mo())},
    e=>console.warn('Chưa bật được chat, luật Firebase chưa có phần chat:',e.message))}

// ---------- hỏi tên ----------
themCss(`#tdTen{border:0;border-radius:26px;padding:24px 20px;width:min(92vw,400px);color:#12303d;font:500 16px/1.5 "Be Vietnam Pro",system-ui,sans-serif}#tdTen::backdrop{background:#062f47d9}
#tdTen h2{font:800 28px/1.1 "Baloo 2","Be Vietnam Pro",sans-serif;margin:0}#tdTen p{margin:8px 0 16px}#tdTen input{width:100%;min-height:54px;border:2px solid #9db6c2;border-radius:14px;padding:8px 14px;font:600 18px "Be Vietnam Pro",sans-serif;color:inherit;box-sizing:border-box}
#tdTen input:focus{outline:4px solid #ffd02e;border-color:#064a80}#tdTen .l{color:#b3211d;font-weight:600;margin:6px 0 0;min-height:24px;font-size:14px}#tdTen button{width:100%;min-height:56px;margin-top:8px;border:0;border-radius:18px;background:#0b78c9;color:#fff;font:800 19px/1 "Baloo 2","Be Vietnam Pro",sans-serif;box-shadow:0 5px 0 #064a80;cursor:pointer;text-align:center}#tdTen button.b{background:#fff;color:#064a80;box-shadow:0 5px 0 #b9ccd6;margin-top:14px}#tdTen button[hidden]{display:none}`);
const choTen=[];let hop;
function hoi(){
  if(!hop){hop=document.createElement('dialog');hop.id='tdTen';hop.setAttribute('aria-labelledby','tdTenH');hop.innerHTML='<form novalidate><h2 id="tdTenH"></h2><p>'+(cfg&&window.TD_CONG_KHAI?'Ghi tên để thầy cô biết bài nào là của bạn. Người có link trang theo dõi sẽ thấy tên và bài bạn làm, nên chỉ cần ghi tên gọi, đừng ghi số điện thoại hay địa chỉ.':'Ghi họ và tên để thầy cô biết bài nào là của bạn. Thầy cô sẽ xem được bài bạn làm và câu bạn chọn.')+'</p><input id="tdTenO" maxlength="40" autocomplete="name" aria-label="Họ và tên" placeholder="Họ và tên"><p class="l" role="alert"></p><button type="submit"></button><button type="button" class="b">Để sau</button></form>';
    document.body.append(hop);const o=hop.querySelector('input'),l=hop.querySelector('.l');
    hop.querySelector('form').onsubmit=e=>{e.preventDefault();const t=o.value.replace(/\s+/g,' ').trim();if((t.match(/\p{L}/gu)||[]).length<2)return l.textContent='Bạn ghi tên có ít nhất 2 chữ cái nhé.',o.focus();
      ten=TD.ten=t;try{localStorage.setItem(TEN,t)}catch(x){}hop.close();hien();ketNoi();guiDang();choTen.splice(0).forEach(f=>f())};
    hop.querySelector('.b').onclick=()=>hop.close();
    hop.addEventListener('cancel',e=>{if(!ten)e.preventDefault()});hop.addEventListener('close',()=>{if(!ten)hoi()})}
  hop.querySelector('h2').textContent=ten?'Đổi tên':'Bạn tên là gì?';hop.querySelector('[type=submit]').textContent=ten?'Lưu tên':'Vào học';hop.querySelector('.b').hidden=!ten;hop.querySelector('.l').textContent='';
  hop.querySelector('input').value=ten;if(!hop.open)hop.showModal()}
const hien=()=>document.querySelectorAll('[data-td-ten]').forEach(e=>{e.hidden=!ten;e.innerHTML='<span></span><b>'+(GL?'Thoát':'Đổi tên')+'</b>';e.firstChild.textContent=GL?'Đang giả lập':ten;e.onclick=GL?thoat:hoi});

const TD=window.TD={ten,that:!!cfg||GL,giaLap:GL,thoat,
  khiCoTen:f=>ten?f():choTen.push(f),
  bai(a){moi[a.t]=JSON.parse(JSON.stringify(a));if(!h1)h1=setTimeout(gui,700)},
  dang(x){dang=x;if(!h2)h2=setTimeout(guiDang,500)},
  chat:{hoi:m=>{const g=guiTin({loai:'hoi',nd:'Em hỏi câu này',...m});g.then(()=>{},()=>kc.bao('Chưa gửi được câu hỏi','Kiểm tra mạng rồi bấm Hỏi thầy lại nhé.',()=>{}));kc.bao(GL?'Đang giả lập, câu hỏi không gửi đi':'Đã báo cho thầy','Bấm vào đây nếu muốn ghi thêm.',()=>kc.mo(m))},mo:m=>kc.mo(m),dong:()=>kc.dong(),bao:(t,nd)=>kc.bao(t,nd,()=>{}),
    daHoi:(tr,b,c)=>dsTin().some(m=>m.loai=='hoi'&&m.tr==tr&&m.b==b&&m.c==c),nx:(tr,c)=>dsTin().filter(m=>m.tu=='gv'&&m.tr==tr&&m.c==c),nghe:f=>ngheTin.push(f)},
  daGui:t=>!moi[t]&&!doc(GUI,{})[t],khiGui:f=>nghe.push(f)};
if(GL)themCss('body::after{content:"";position:fixed;top:0;right:0;bottom:0;left:0;border:4px solid #ff9d2e;pointer-events:none;z-index:2147483000}');
const mo=()=>{hien();if(ten)ketNoi();else hoi()};
document.readyState=='loading'?document.addEventListener('DOMContentLoaded',mo):mo();
})();
