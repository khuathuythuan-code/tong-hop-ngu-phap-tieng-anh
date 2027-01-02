// Dán vào công cụ chạy JavaScript của trình duyệt khi trang đang mở ở khung 360x640. XOÁ tiến độ học của trang ở địa chỉ đó.
// Tự làm hết mọi câu của mọi phần, khoảng 50 ms mỗi câu. Đạt khi: loi rỗng, cao rỗng, da_lam == tong.
localStorage.setItem(CFG.khoa,'{"snd":false,"guided":1}');
const ST=window.setTimeout.bind(window),cho=ms=>new Promise(r=>ST(r,ms)),q1=s=>document.querySelector(s),cu=window.setTimeout;
tour.open&&document.querySelector('#tourSkip')?.click();
window.setTimeout=(f,ms,...a)=>ST(f,(ms||0)/60,...a);
const kieu=document.createElement('style');kieu.textContent='*{animation:none!important;transition:none!important}';document.head.append(kieu);
const kq={da_lam:0,tong:RAW.reduce((a,u)=>a+u.parts.reduce((b,p)=>b+p.cau.length,0),0),loi:[],cao:[]};
for(const u of RAW)for(let p=0;p<u.parts.length;p++){
  location.hash='unit-'+u.n;await cho(40);document.querySelectorAll('.node')[p].click();await cho(10);
  const tv=u.parts[p].cau.filter(c=>c.length<8).length,L=q1('#lstW');
  if(L.querySelectorAll('.w').length!=tv)kq.loi.push(`${u.n}/${p+1}: danh sách từ vựng thiếu dòng, hoặc câu hỏi bị lộ đáp án`);
  if(!tv&&!(u.lt||u.parts[p].lt))kq.loi.push(`${u.n}/${p+1}: chưa có lí thuyết`);
  if([L,...L.querySelectorAll('.lt *')].some(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+1))kq.loi.push(`${u.n}/${p+1}: lí thuyết tràn ngang`);
  lstGo.click();await cho(40);let g=0;
  while(q1('.quiz')&&g++<200){
    const gon=s=>s.replace(/______|→|\s/g,''),h=gon(q1('.card h1').textContent),c=q1('.count').textContent,bs=[...document.querySelectorAll('.ans')],t=bs.map(b=>b.querySelector('span').textContent);
    const cs=u.parts[p].cau.filter(x=>gon(x[1])===h),x=cs.find(x=>x.length>8?x.slice(5,9).every(o=>t.includes(o)):t.includes(x[5]));
    if(!x){kq.loi.push(`${u.n}: không thấy đáp án của "${h}"`);break}
    if(new Set(t).size!=4)kq.loi.push(`${u.n}: đáp án trùng hoặc thiếu ở "${h}"`);
    if(document.documentElement.scrollWidth>innerWidth)kq.loi.push(`tràn ngang: "${h}"`);
    if(document.documentElement.scrollHeight>innerHeight)kq.cao.push(`${document.documentElement.scrollHeight}px: "${h}"`);
    kq.da_lam++;bs[t.indexOf(x[5])].click();const m=Date.now();
    while(Date.now()-m<2500&&q1('.quiz')&&q1('.count').textContent==c)await cho(4)}
  if(!q1('.result'))kq.loi.push(`${u.n}/${p+1}: không tới trang kết quả`)}
window.setTimeout=cu;kieu.remove();localStorage.removeItem(CFG.khoa);kq
