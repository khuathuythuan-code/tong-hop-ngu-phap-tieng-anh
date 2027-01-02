// Khung chat dùng chung cho học sinh (ben:'hs') và giáo viên (ben:'gv'). Chỉ lo giao diện, việc gửi nhận nằm ở theo-doi.js và giao-vien.html.
// Giáo viên mở nhiều khung: một khung danh sách có nút tròn, và mỗi học sinh một khung riêng (cua:1, không có nút tròn, đóng là gỡ khỏi trang).
// o: {ben, cua, khiCham() bấm hoặc gõ trong khung, gui(chữ, câu đính kèm), khiMo(), khiDong(), lui(), chonCau(tin), chonEm(mã)}
// tin: {tu:'hs'|'gv', nd, t, loai:'hoi'?, c, s, bai, de}
window.KhungChat=function(o){
const gv=o.ben=='gv',d=document,esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const I=p=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,X=I('<path d="M6 6l12 12M18 6L6 18"/>');
if(!window.KhungChat.css)window.KhungChat.css=themCss(`.kcNut{position:fixed;right:14px;bottom:14px;z-index:40;width:54px;height:54px;border:0;border-radius:50%;background:#064a80;color:#fff;box-shadow:0 4px 0 #0003,0 0 0 3px #fff;cursor:pointer;padding:0}.kcNut svg{display:block;width:28px;height:28px;margin:auto}.kcNut:active{transform:translateY(3px)}
.kcNut b{position:absolute;top:-5px;right:-5px;min-width:24px;height:24px;border-radius:12px;background:#d42e2a;color:#fff;font:700 13px/24px "Be Vietnam Pro",sans-serif;padding:0 6px;text-align:center}
.lamcau .kcNut{right:auto;bottom:auto;left:16px;top:70px}.kc[hidden],.kc [hidden],.kcNut[hidden],.kcNut b[hidden]{display:none!important}
.kc{position:fixed;right:14px;bottom:14px;z-index:45;width:370px;height:560px;max-height:calc(100% - 28px);display:flex;flex-direction:column;background:#fff;color:#12303d;border-radius:22px;overflow:hidden;box-shadow:0 16px 50px #062f4766,0 0 0 1px #c5d6df;font:500 16px/1.45 "Be Vietnam Pro",system-ui,sans-serif}
.kc header{display:flex;align-items:center;gap:8px;background:#064a80;color:#fff;padding:8px 8px 8px 16px;flex:none}.kc header div{flex:1;min-width:0}.kc header b{display:block;font:800 20px/1.2 "Baloo 2",sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kc header small{display:block;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.kc header button{width:44px;height:44px;flex:none;border:0;border-radius:12px;background:none;color:#fff;padding:10px;cursor:pointer}.kcLui{margin-left:-10px}.kc button:focus-visible,.kcNut:focus-visible,.kc textarea:focus{outline:3px solid #ffd02e;outline-offset:1px}
.kcD{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px;background:#eaf3f8;overscroll-behavior:contain}
.kcM{max-width:84%;width:fit-content;width:-webkit-fit-content;margin:0 0 10px;background:#fff;border-radius:16px 16px 16px 5px;padding:9px 13px;white-space:pre-line;overflow-wrap:break-word;word-wrap:break-word}.kcM.toi{margin-left:auto;background:#0b78c9;color:#fff;border-radius:16px 16px 5px 16px}.kcM time{display:block;font-size:12px;opacity:.8;margin-top:2px}
.kcQ{display:block;width:100%;border:0;text-align:left;border-radius:10px;padding:7px 10px;margin:2px 0 7px;background:#e2f3ff;color:#12303d;font:500 14px/1.4 "Be Vietnam Pro",sans-serif;white-space:pre-line}button.kcQ{cursor:pointer}.kcQ b{display:block;color:#064a80}.kcQ em{display:block;margin-top:4px;font-style:normal;font-weight:700;color:#0b62a8;text-decoration:underline}.kcQ span{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.kcE{text-align:center;color:#4b6672;padding:28px 12px}.kcE b{display:block;color:#12303d;font:800 19px/1.3 "Baloo 2",sans-serif}
.kcH{display:flex;align-items:center;gap:10px;width:100%;border:0;text-align:left;background:#fff;border-radius:14px;padding:10px 13px;margin-bottom:8px;font:500 14px/1.4 "Be Vietnam Pro",sans-serif;color:#4b6672;cursor:pointer}.kcH span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kcH span b{display:block;font-size:16px;color:#12303d}.kcH em{font:700 13px/22px "Be Vietnam Pro",sans-serif;min-width:22px;text-align:center;border-radius:11px;background:#d42e2a;color:#fff;padding:0 6px}
.kc form{flex:none;padding:10px;border-top:1px solid #d3e1e9;margin:0}.kcR{display:flex;gap:8px;align-items:flex-end}.kc textarea{flex:1;min-width:0;height:46px;max-height:120px;resize:none;border:2px solid #9db6c2;border-radius:14px;padding:9px 12px;font:500 16px/1.4 "Be Vietnam Pro",sans-serif;color:#12303d;box-sizing:border-box;margin:0}
.kcR button{height:46px;border:0;border-radius:14px;background:#0b78c9;color:#fff;font:800 18px/1 "Baloo 2",sans-serif;padding:2px 16px 0;cursor:pointer}
.kcG{display:flex;align-items:center;gap:6px;background:#e2f3ff;border-radius:12px;padding:0 2px 0 12px;margin-bottom:8px;font-size:14px}.kcG span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kcG button{width:40px;height:40px;border:0;background:none;color:#064a80;padding:9px;cursor:pointer}.kcG svg{width:22px;height:22px}
.kcL{color:#a8201d;font-size:14px;margin:8px 2px 0}
.kcB{position:fixed;left:12px;right:12px;top:12px;max-width:440px;margin:auto;z-index:60;border:0;border-radius:18px;background:#fff;color:#12303d;text-align:left;padding:12px 16px;box-shadow:0 10px 34px #062f4766,0 0 0 2px #ffd02e;font:500 15px/1.4 "Be Vietnam Pro",sans-serif;cursor:pointer}.kcB b{display:block;font:800 18px/1.25 "Baloo 2",sans-serif;color:#064a80}.kcB span{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.kc header em{flex:none;font:700 13px/24px "Be Vietnam Pro",sans-serif;min-width:24px;box-sizing:border-box;text-align:center;border-radius:12px;background:#d42e2a;color:#fff;padding:0 6px}.kcH.mo{box-shadow:inset 0 0 0 2px #0b78c9}.kcH u{text-decoration:none;color:#0b62a8;font-weight:700}
.kc.em{width:300px}.kc.cua{width:320px;height:480px;z-index:46}
@media(max-width:600px){.kc.em,.kc.cua{width:auto;height:78%}.kc{left:0;right:0;bottom:0;width:auto;height:78%;max-height:none;border-radius:22px 22px 0 0}}`)||1;
const tao=(t,c,h)=>{const e=d.createElement(t);e.className=c;e.innerHTML=h;return e};
const nut=tao('button','kcNut',I('<path d="M4 5.500h16v11H11l-5 4v-4H4z" fill="currentColor" fill-opacity=".18"/><path d="M8.500 11h.01M12 11h.01M15.500 11h.01"/>')+'<b hidden></b>');nut.type='button';nut.setAttribute('aria-label',gv?'Tin nhắn với học sinh':'Nhắn tin với thầy');
const bang=tao('section','kc'+(o.cua?' cua':gv?' em':''),`<header><button type="button" class="kcLui" aria-label="Danh sách tin nhắn" hidden>${I('<path d="M15 5l-7 7 7 7"/>')}</button><div><b></b><small></small></div><em hidden></em><button type="button" class="kcX" aria-label="Đóng khung chat">${X}</button></header><div class="kcD" role="log" aria-live="polite" tabindex="0"></div><form><div class="kcG" hidden><span></span><button type="button" aria-label="Bỏ câu đính kèm">${X}</button></div><div class="kcR"><textarea maxlength="800" aria-label="Nội dung tin nhắn"></textarea><button type="submit">Gửi</button></div><p class="kcL" role="alert" hidden></p></form>`);
bang.hidden=true;bang.setAttribute('role','dialog');bang.setAttribute('aria-label',gv?'Tin nhắn với học sinh':'Nhắn tin với thầy');
const $=s=>bang.querySelector(s),D=$('.kcD'),F=$('form'),O=$('textarea'),G=$('.kcG'),Lo=$('.kcL');let cau=null,tin=[],cu='';
O.placeholder=gv?'Nhắn cho học sinh':'Ghi câu hỏi cho thầy';
const gio=t=>{const x=new Date(t),n=new Date(),g=String(x.getHours()).padStart(2,'0')+':'+String(x.getMinutes()).padStart(2,'0');return x.toDateString()==n.toDateString()?g:x.getDate()+'/'+(x.getMonth()+1)+' '+g};
const tenCau=m=>gv?`Câu ${esc(m.s)}${m.bai?', '+esc(m.bai):''}`:esc(m.bai||'Câu hỏi');
const K={nut,bang,get dangMo(){return!bang.hidden},
  get nhap(){return O.value},set nhap(v){O.value=v;O.oninput()},
  so(n){const b=o.cua?$('header em'):nut.querySelector('b');b.hidden=!n;b.textContent=n>99?'99+':n},
  ve(x){ // x: {tieu, phu, tin} hoặc {tieu, phu, ds:[{id,ten,cuoi,moi}]}
    $('header b').textContent=x.tieu;$('header small').textContent=x.phu||'';$('header small').hidden=!x.phu;$('.kcLui').hidden=!o.lui||!!x.ds;F.hidden=!!x.ds;tin=x.tin||[];
    const h=x.ds?x.ds.map(e=>`<button type="button" class="kcH${e.mo?' mo':''}" data-em="${esc(e.id)}"><span><b>${esc(e.ten)}</b>${e.xem?'<u>Đang xem bài. </u>':''}${esc(e.cuoi)}</span>${e.moi?`<em>${e.moi}</em>`:''}</button>`).join('')||'<div class="kcE"><b>Chưa có học sinh nào</b></div>'
      :tin.map((m,i)=>`<div class="kcM ${m.tu==o.ben?'toi':''}">${m.c?`<${o.chonCau?'button type="button"':'div'} class="kcQ" data-i="${i}"><b>${tenCau(m)}</b><span>${esc(m.de)}</span>${o.chonCau&&!gv?'<em>Xem câu này</em>':''}</${o.chonCau?'button':'div'}>`:''}${m.loai=='hoi'?'<b>'+(m.tu==o.ben?'Mình hỏi câu này':'Em hỏi câu này')+'</b>':esc(m.nd)}<time>${gio(m.t)}</time></div>`).join('')||`<div class="kcE"><b>Chưa có tin nhắn</b>${gv?'Tin bạn gửi sẽ hiện ngay trên máy của em.':'Hỏi bài ở đây, thầy sẽ trả lời ngay trong khung này.'}</div>`;
    if(h==cu)return;const day=!x.ds&&(D.scrollHeight-D.scrollTop-D.clientHeight<80||!cu);cu=h;D.innerHTML=h;if(day||!x.ds&&tin.length&&tin[tin.length-1].tu==o.ben)D.scrollTop=1e6},
  cuoi(){D.scrollTop=1e6},
  dinh(c){cau=c;G.hidden=!c;if(c)G.querySelector('span').innerHTML=`<b>${tenCau(c)}</b> ${esc(c.de)}`},
  mo(c){bang.hidden=false;nut.hidden=true;if(!o.cua)d.body.classList.add('chat-mo');if(c!==undefined)K.dinh(c);cu='';if(o.khiMo)o.khiMo();if(O.value)O.oninput();D.scrollTop=1e6;if(matchMedia('(min-width:601px)').matches&&!F.hidden)O.focus()},
  dong(){bang.hidden=true;nut.hidden=false;if(o.cua)bang.remove();else d.body.classList.remove('chat-mo');K.dinh(null);if(o.khiDong)o.khiDong()},
  bao(ten,nd,f){const c=d.querySelector('.kcB');if(c)c.remove();const b=tao('button','kcB',`<b>${esc(ten)}</b><span>${esc(nd)}</span>`);b.type='button';b.onclick=()=>{b.remove();f()};d.body.append(b);setTimeout(()=>b.remove(),8000)}};
nut.onclick=()=>K.mo();$('.kcX').onclick=()=>{K.dong();nut.focus()};$('.kcLui').onclick=()=>{K.dinh(null);cu='';o.lui()};G.querySelector('button').onclick=()=>K.dinh(null);
D.onclick=e=>{const t=e.target.closest('.kcM'),q=t&&t.querySelector('button.kcQ'),h=e.target.closest('[data-em]');if(q)o.chonCau(tin[+q.dataset.i]);if(h){cu='';o.chonEm(h.dataset.em)}};
if(o.khiCham){const f=e=>{if(!e.target.closest('.kcX'))o.khiCham()};bang.addEventListener('click',f);bang.addEventListener('keydown',f)}
bang.addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Escape')K.dong()}); // gõ chữ a, b, c, d ở đây không được tính là chọn đáp án
O.addEventListener('keydown',e=>{if(e.key=='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(min-width:601px)').matches){e.preventDefault();gui()}});
O.oninput=()=>{O.style.height='46px';O.style.height=Math.min(120,O.scrollHeight+4)+'px'};
function gui(){const nd=O.value.trim(),c=cau;if(!nd)return O.focus();Lo.hidden=true;O.value='';O.oninput();K.dinh(null);
  o.gui(nd,c).catch(()=>{if(!O.value){O.value=nd;O.oninput();K.dinh(c)}Lo.hidden=false;Lo.textContent='Chưa gửi được. Kiểm tra mạng rồi bấm Gửi lại.'})}
F.onsubmit=e=>{e.preventDefault();gui();O.focus()};
if(o.cua)d.body.append(bang);else d.body.append(nut,bang);return K};
