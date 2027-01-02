// giao-vien.html, sau khi gieo dữ liệu bằng gieo-6-em.js: chấm đỏ và nhiều khung chat
(async()=>{const ngu=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],L=[],OK=(t,b)=>L.push((b?'ok ':'SAI ')+t);addEventListener('error',e=>L.push('LỖI '+e.message));
const THU='trac-nghiem-thu',T0=Date.now(),doc=()=>JSON.parse(localStorage.getItem(THU)||'{"hs":{},"bai":{},"chat":{}}'),gui=async(id,nd,x)=>{const d=doc();(d.chat[id]=d.chat[id]||{})['m'+Date.now()+Math.random().toString(36).slice(2,5)]={tu:'hs',nd,t:Date.now(),...x};localStorage.setItem(THU,JSON.stringify(d));new BroadcastChannel(THU).postMessage(1);await ngu(300)};
const so=()=>{const b=$('.kcNut b');return b.hidden?0:+b.textContent},ngoai=id=>{const e=$(`#emD [data-id="${id}"] em.n`);return e?+e.textContent.replace(/\D/g,''):0},trongDs=id=>{const e=$(`.kcH[data-em="${id}"] em`);return e?+e.textContent:0},cua=()=>$$('.kc.cua'),cuaCua=t=>cua().find(c=>c.querySelector('header b').textContent==t),dau=c=>{const e=c.querySelector('header em');return e.hidden?0:+e.textContent};
const hep=innerWidth<700;
await ngu(500);for(const i of[1,2,3,4,5,6])await gui('e'+i,'tin của em '+i);await gui('e1','thêm tin');
OK('7 tin chưa đọc',so()==7&&ngoai('e1')==2&&ngoai('e6')==1);
$('#emD [data-id=e1]').click();await ngu(400);location.hash='hs';await ngu(400);OK('chọn em ở danh sách ngoài: chấm đỏ còn nguyên',so()==7&&ngoai('e1')==2);
$('.kcNut').click();await ngu(300);OK('mở danh sách chat: chưa em nào bị tính đã đọc',trongDs('e1')==2&&$$('.kcH em').length==6&&!cua().length);
$('#emD [data-id=e2]').click();await ngu(400);location.hash='hs';await ngu(400);OK('danh sách chat đang mở, chọn em ở ngoài: vẫn còn',trongDs('e2')==1&&ngoai('e2')==1&&!cua().length);
$('.kcH[data-em=e1]').click();await ngu(400);OK('mở khung em 1: chỉ em 1 hết chấm',cua().length==1&&!trongDs('e1')&&trongDs('e2')==1&&ngoai('e1')==0);
await gui('e1','tin tới lúc khung đang mở');OK('tin mới vào khung đang mở: còn chấm đỏ',dau(cuaCua('Em 1'))==1&&trongDs('e1')==1);
cuaCua('Em 1').querySelector('.kcD').click();await ngu(300);OK('bấm vào khung: hết chấm',!dau(cuaCua('Em 1'))&&!trongDs('e1'));
const ta=cuaCua('Em 1').querySelector('textarea');ta.value='gõ dở';
if(!hep){const max=Math.floor((innerWidth-328)/330);$('.kcH[data-em=e2]').click();await ngu(200);$('.kcH[data-em=e3]').click();await ngu(300);OK('mở 3 khung cùng lúc',cua().length==Math.min(3,max));
 const r=cua().map(c=>c.getBoundingClientRect()).concat($('.kc.em').getBoundingClientRect()).sort((a,b)=>a.left-b.left);OK('các khung không đè nhau, không tràn',r[0].left>=0&&r.every((x,i)=>!i||x.left>=r[i-1].right));
 const c2=cuaCua('Em 2'),f=c2.querySelector('textarea');f.value='trả lời em 2';c2.querySelector('form button[type=submit]').click();await ngu(400);const d=doc();OK('gửi đúng người',Object.values(d.chat.e2).some(m=>m.tu=='gv'&&m.nd=='trả lời em 2')&&!Object.values(d.chat.e3).some(m=>m.tu=='gv'));
 OK('tin đang gõ ở khung khác còn nguyên',cuaCua('Em 1').querySelector('textarea').value=='gõ dở')}
$('.kcH[data-em=e4]').click();await ngu(200);$('.kcH[data-em=e5]').click();await ngu(300);L.push('đang mở '+cua().length+' khung');OK('hết chỗ thì đóng bớt, không tràn',cua().every(c=>c.getBoundingClientRect().left>=0));
if(cuaCua('Em 1'))cuaCua('Em 1').querySelector('.kcX').click();await ngu(200);$('.kcH[data-em=e1]').click();await ngu(300);OK('mở lại còn tin gõ dở',cuaCua('Em 1').querySelector('textarea').value=='gõ dở');
OK('em 6 chưa xem vẫn còn chấm',trongDs('e6')==1&&ngoai('e6')==1);
window.KQX=L})().catch(e=>window.KQX=['NÉM '+e.message+e.stack]);1
