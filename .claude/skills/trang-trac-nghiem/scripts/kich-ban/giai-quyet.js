// giao-vien.html, sau khi gieo dữ liệu bằng gieo-6-em.js: nút Đã giải quyết ngay ở câu học sinh hỏi
(async()=>{const ngu=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),L=[],OK=(t,b)=>L.push((b?'ok ':'SAI ')+t);addEventListener('error',e=>L.push('LỖI '+e.message));
const THU='trac-nghiem-thu',doc=()=>JSON.parse(localStorage.getItem(THU)),hoi=async(id,i)=>{const d=doc(),b=+Object.keys(d.bai[id])[0];(d.chat[id]=d.chat[id]||{})['m'+Date.now()+i]={tu:'hs',loai:'hoi',nd:'Em hỏi câu này',t:Date.now(),tr:'mao-tu.html',b,c:'1|'+i,s:i+1,bai:'Mạo từ',de:'đề câu '+i};localStorage.setItem(THU,JSON.stringify(d));new BroadcastChannel(THU).postMessage(1);await ngu(250)};
const ghim=()=>{const e=$('#xg');return e.hidden?null:e.firstChild},ro=b=>{const w=b.ownerDocument.defaultView,r=b.getBoundingClientRect();return hien(b)&&r.top>=0&&r.bottom<=w.innerHeight&&b.contains(b.ownerDocument.elementFromPoint(r.left+r.width/2,r.top+r.height/2))&&b.contains(b.ownerDocument.elementFromPoint(r.right-4,r.top+r.height/2))},mot=i=>[ghim(),...nut()].filter(b=>b&&hien(b)&&b.dataset.i==i);
const cho=()=>[...document.querySelectorAll('.viec.hoi')],trong=()=>$('#khung iframe').contentDocument,nut=()=>[...trong().querySelectorAll('.xg')],hien=b=>{const r=b&&b.getBoundingClientRect();return!!r&&r.width>100&&r.height>=44},vao=async de=>{cho().find(v=>v.textContent.includes(de)).querySelector('[data-h]').click();for(let i=0;i<40&&!($('#khung iframe')&&trong().querySelector('.xso'));i++)await ngu(150);await ngu(700)};
await ngu(500);await hoi('e1',0);await hoi('e1',20);await hoi('e2',5);await hoi('e1',20);document.querySelectorAll('#toast .tb').forEach(b=>b.remove());await ngu(200);
OK('4 lần hỏi trong danh sách chờ',cho().length==4);
await vao('đề câu 20');OK('nút chỉ có ở câu em đang hỏi',nut().map(b=>b.dataset.i).join()=='1|20');
OK('thấy đúng một nút, không phải cuộn, không bị che',mot('1|20').length==1&&ro(mot('1|20')[0]));
$('[data-a=anSo]').click();await ngu(500);OK('ẩn số liệu vẫn còn nút',mot('1|20').length==1&&ro(mot('1|20')[0]));$('[data-a=anSo]').click();await ngu(500);$('[data-a=che][data-k=ca]').click();await ngu(600);OK('xem cả bài vẫn còn nút',mot('1|20').length==1&&ro(mot('1|20')[0]));
trong().querySelector('.chips [data-i="1|3"]').click();await ngu(500);OK('sang câu em không hỏi thì nút ghim ẩn đi',!ghim());trong().querySelector('.chips [data-i="1|20"]').click();await ngu(600);$('[data-a=che][data-k=tung]').click();await ngu(500);
if(window.DUNG)return window.KQX=L;
mot('1|20')[0].click();await ngu(600);OK('bấm xong về danh sách, hết cả hai lần hỏi câu đó',location.hash=='#hs'&&cho().length==2&&!cho().some(v=>v.textContent.includes('đề câu 20')));
const h2=$('#nd h2').getBoundingClientRect();OK('đang đứng ở đầu danh sách chờ',!$('#nd').hidden&&h2.top>=0&&h2.bottom<innerHeight);
await vao('đề câu 0');const d=doc(),b0=+Object.keys(d.bai.e1)[0];d.chat.e1['m'+Date.now()+'z']={tu:'gv',nd:'thầy trả lời',t:Date.now(),tr:'mao-tu.html',b:b0,c:'1|0',s:1};localStorage.setItem(THU,JSON.stringify(d));new BroadcastChannel(THU).postMessage(1);await ngu(600);
OK('thầy nhắn trả lời rồi nút vẫn còn để bấm về',mot('1|0').length==1);mot('1|0')[0].click();await ngu(600);
OK('về danh sách, còn câu của em 2',location.hash=='#hs'&&cho().length==1&&cho()[0].textContent.includes('Em 2'));
OK('đã lưu lại',Object.keys(JSON.parse(localStorage.getItem('gv-xong')||localStorage.getItem('trac-nghiem-gv-xong')||'{}')).length>=3);
cho()[0].querySelector('[data-a=xongHoi]').click();await ngu(400);OK('nút Xong ở danh sách vẫn chạy',!cho().length);
window.KQX=L})().catch(e=>window.KQX=['NÉM '+e.message+e.stack]);1
