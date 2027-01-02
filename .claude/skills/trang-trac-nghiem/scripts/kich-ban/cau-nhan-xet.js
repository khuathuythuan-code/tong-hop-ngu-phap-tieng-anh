// Trang cau-tao-tu: thầy nhận xét một câu, học sinh bấm vào thì tới đúng câu, ngoài phần đang làm thì hỏi trước
var ngu=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),L=[],OK=(t,b)=>L.push((b?'ok ':'SAI ')+t);addEventListener('error',e=>L.push('LỖI '+e.message));
var THU='trac-nghiem-thu',nhan=async m=>{const d=JSON.parse(localStorage.getItem(THU)),id=JSON.parse(localStorage.getItem(THU+'-ma'));d.chat=d.chat||{};(d.chat[id]=d.chat[id]||{})['m'+Date.now()]={tu:'gv',nd:'xem lại câu này',t:Date.now(),s:1,bai:'Chuyên đề thử',de:'đề',...m};localStorage.setItem(THU,JSON.stringify(d));new BroadcastChannel(THU).postMessage(1);await ngu(300)};
var bamCuoi=async()=>{if($('.kc').hidden)$('.kcNut').click();await ngu(300);const q=document.querySelectorAll('button.kcQ');q[q.length-1].click();await ngu(1800)};
var KEY=Object.keys(localStorage).find(k=>{try{return 'stars' in JSON.parse(localStorage[k])}catch(e){return 0}}),D=()=>JSON.parse(localStorage.getItem(KEY)||'{}'),T=()=>KEY=KEY||Object.keys(localStorage).find(k=>{try{return 'stars' in JSON.parse(localStorage[k])}catch(e){return 0}});
var vaoKt=async p=>{document.querySelectorAll('.node')[p].click();await ngu(400);$('#lstKt').click();await ngu(400);$('#ktD button[value=ok]').click();await ngu(700);T()};
var thay=id=>{const e=document.querySelector(`.kq[data-w="${id}"]`);if(!e)return 0;const r=e.getBoundingClientRect();return r.top>=100&&r.top<300&&e.classList.contains('nhay')};
(async()=>{
await vaoKt(0);const b=D().kt.t,tr=location.pathname.split('/').pop(),ids=[...document.querySelectorAll('.kq')].map(e=>e.dataset.w);
document.querySelectorAll('.kq')[2].querySelectorAll('[data-a=ktChon]')[1].click();
await nhan({tr,b,c:ids[11]});await bamCuoi();OK('kiểm tra: trượt tới câu 12',thay(ids[11])&&$('.kc').hidden&&!dlg.open);
const id2='1|35';await nhan({tr,b:b-999,c:id2});await bamCuoi();OK('ngoài phần: hỏi trước',dlg.open&&location.hash=='#kiem-tra');L.push(dlg.innerText.replace(/\n+/g,' | '));
dlgN.click();await ngu(300);OK('ở lại',location.hash=='#kiem-tra'&&!dlg.open);
await bamCuoi();dlgY.click();await ngu(800);OK('mở câu ngoài phần',/^#thay/.test(location.hash)&&!!document.querySelector(`.kq[data-w="${id2}"]`)&&!!$('#app .kdap'));L.push($('#app').innerText.replace(/\n+/g,' | ').slice(0,260));
$('[data-a=ktTiep]').click();await ngu(600);OK('quay lại làm tiếp, còn câu đã chọn',location.hash=='#kiem-tra'&&document.querySelectorAll('.kda [aria-pressed=true]').length==1&&D().kt.t==b);
$('[data-a=ktQuit]').click();await ngu(500);OK('thoát ra có nút Kiểm tra tiếp',/Kiểm tra tiếp/.test($('#app').innerText));
// bấm từ màn chọn phần: về thẳng bài kiểm tra dở, đúng câu
await nhan({tr,b,c:ids[20]});await bamCuoi();OK('từ màn chọn phần vào bài dở đúng câu',location.hash=='#kiem-tra'&&thay(ids[20]));
// chuyên đề khác khi đang làm
await nhan({tr:'mao-tu.html',b:5,c:'1|3',bai:'Mạo từ'});await bamCuoi();OK('chuyên đề khác: hỏi trước',dlg.open);L.push(dlg.innerText.replace(/\n+/g,' | '));setTimeout(()=>dlgY.click(),1500);window.KQX=L})().catch(e=>window.KQX=['NÉM '+e.message+e.stack,...L]);1
