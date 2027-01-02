// Trang cau-tao-tu: luyện tập, làm lại từ 0, báo cáo, học lại từ đầu
var ngu=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),L=[],OK=(t,b)=>L.push((b?'ok ':'SAI ')+t);addEventListener('error',e=>L.push('LỖI '+e.message));
var THU='trac-nghiem-thu',nhan=async m=>{const d=JSON.parse(localStorage.getItem(THU)),id=JSON.parse(localStorage.getItem(THU+'-ma'));d.chat=d.chat||{};(d.chat[id]=d.chat[id]||{})['m'+Date.now()]={tu:'gv',nd:'xem lại câu này',t:Date.now(),s:1,bai:'Chuyên đề thử',de:'đề',...m};localStorage.setItem(THU,JSON.stringify(d));new BroadcastChannel(THU).postMessage(1);await ngu(300)};
var bamCuoi=async()=>{if($('.kc').hidden)$('.kcNut').click();await ngu(300);const q=document.querySelectorAll('button.kcQ');q[q.length-1].click();await ngu(1800)};
var KEY=Object.keys(localStorage).find(k=>{try{return 'stars' in JSON.parse(localStorage[k])}catch(e){return 0}}),D=()=>JSON.parse(localStorage.getItem(KEY)||'{}'),T=()=>KEY=KEY||Object.keys(localStorage).find(k=>{try{return 'stars' in JSON.parse(localStorage[k])}catch(e){return 0}});
var vaoKt=async p=>{document.querySelectorAll('.node')[p].click();await ngu(400);$('#lstKt').click();await ngu(400);$('#ktD button[value=ok]').click();await ngu(700);T()};
var thay=id=>{const e=document.querySelector(`.kq[data-w="${id}"]`);if(!e)return 0;const r=e.getBoundingClientRect();return r.top>=100&&r.top<300&&e.classList.contains('nhay')};
(async()=>{
document.querySelectorAll('.node')[0].click();await ngu(400);$('#lstGo').click();await ngu(600);T();
const sai=()=>{const q=D().cur.q[0];return q};
const dapan=id=>RAW[0].parts.flatMap(p=>p.cau)[+id.split('|')[1]][5];const lam=async dung=>{const d=dapan(D().cur.q[0]);[...document.querySelectorAll('.ans')].find(x=>(x.querySelector('span').textContent==d)==!!dung).click();await ngu(900)};
const w1=D().cur.q[0];await lam(0);document.getElementById('nextBtn').click();await ngu(300);
const b=D().cur.t,tr=location.pathname.split('/').pop(),xa=D().cur.q[9];
await nhan({tr,b,c:xa});await bamCuoi();OK('luyện: tới đúng câu chưa làm',D().cur.q[0]==xa&&!dlg.open&&location.hash=='#hoc'&&D().cur.q.length==29);
await nhan({tr,b,c:w1});await bamCuoi();OK('luyện: xem câu đã làm, không hỏi',!dlg.open&&/^#thay/.test(location.hash)&&/Bạn đã chọn/.test($('#app').innerText));
window.scrollTo(0,0);$('[data-a=resume]').click();await ngu(500);OK('luyện: quay lại đúng chỗ',location.hash=='#hoc'&&D().cur.q[0]==xa&&D().cur.q.length==29);
await nhan({tr,b:1,c:'1|40'});await bamCuoi();OK('luyện: ngoài phần thì hỏi',dlg.open);dlgN.click();
OK('có 1 câu sai',Object.keys(D().weak).length==1);
// làm lại phần
location.hash='unit-1';await ngu(500);OK('màn chọn phần có nút câu sai',/Làm lại 1 câu sai/.test($('#app').innerText));
document.querySelectorAll('.node')[0].click();await ngu(400);$('#lstGo').click();await ngu(500);OK('làm lại: câu sai về 0',Object.keys(D().weak).length==0&&Object.keys(D().known).length==0);
const bai=Object.keys(Object.values(JSON.parse(localStorage.getItem(THU)).bai)[0]||{}).length;await ngu(900);OK('thầy vẫn còn bài cũ',Object.keys(Object.values(JSON.parse(localStorage.getItem(THU)).bai)[0]).length>=2);
// kiểm tra rồi kiểm tra lại đúng hết
const nopKt=async saiN=>{const k=()=>D().kt,chon=n=>{const r=k();document.querySelectorAll('.kq').forEach((e,i)=>e.querySelector(`[data-c="${i<n?1:0}"]`).click())};chon(saiN);await ngu(200);$('[data-a=ktNop]').click();await ngu(200);dlgY.click();await ngu(500);if(saiN){$('[data-a=ktLai]').click();await ngu(400);chon(0);$('[data-a=ktNop]').click();await ngu(200);dlgY.click();await ngu(600)}};
location.hash='unit-1';await ngu(500);await vaoKt(0);await nopKt(4);OK('kiểm tra: 4 câu sai',Object.keys(D().weak).length==4);
const t=D().ls[0].t;await nhan({tr,b:t,c:'1|7'});await bamCuoi();{const e=document.querySelector('details[data-w="1|7"]');OK('báo cáo: mở đúng câu',e&&e.open&&e.getBoundingClientRect().top<400)}
location.hash='unit-1';await ngu(500);await nhan({tr,b:t,c:'1|9'});await bamCuoi();{const e=document.querySelector('details[data-w="1|9"]');OK('từ ngoài vào báo cáo đúng câu',location.hash=='#bao-cao-'+t&&e&&e.open&&e.getBoundingClientRect().top<400&&e.getBoundingClientRect().top>40)}
location.hash='unit-1';await ngu(500);await vaoKt(0);await nopKt(0);OK('kiểm tra lại đúng hết: hết câu sai',Object.keys(D().weak).length==0&&Object.keys(D().known).length==30);
location.hash='unit-1';await ngu(500);await vaoKt(0);await nopKt(2);location.hash='unit-1';await ngu(400);$('[data-a=reset]').click();await ngu(200);L.push(dlg.innerText.replace(/\n+/g,' | '));dlgY.click();await ngu(400);const d=D();OK('học lại từ đầu: về 0 hết',!Object.keys(d.weak).length&&!Object.keys(d.known).length&&!Object.keys(d.stars).length&&!/câu sai/.test($('#app').innerText));
OK('lịch sử và bài gửi thầy vẫn còn',d.ls.length==3);window.KQX=L})().catch(e=>window.KQX=['NÉM '+e.message+' '+e.stack,...L]);1
