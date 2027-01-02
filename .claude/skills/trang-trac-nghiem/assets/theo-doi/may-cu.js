// Bù cho trình duyệt cũ, như iPhone 6 (iOS 11 và 12): hàm thiếu, hộp thoại <dialog>, khoảng cách gap trong flex.
// File này phải viết bằng cú pháp cũ. Trình duyệt mới thì mọi nhánh bên dưới đều bỏ qua.
(function(){
  var d=document,h=d.documentElement;
  function them(o,k,f){if(!o[k])Object.defineProperty(o,k,{value:f,writable:true,configurable:true})}

  // trang không vẽ được thì nói rõ lí do, đừng để màn hình trắng
  var loi='';
  function baoLoi(){var a=d.getElementById('app');if(!loi||!a||a.children.length||d.getElementById('mcLoi'))return;
    var v=/OS (\d+)_(\d+)/.exec(navigator.userAgent),e=d.createElement('div');e.id='mcLoi';e.style.cssText='position:fixed;left:16px;right:16px;top:16px;padding:20px;border-radius:20px;background:#fff;color:#12303d;font:500 16px/1.5 sans-serif;z-index:9';
    e.innerHTML='<b style="font-size:20px">Trang chưa chạy được trên máy này</b><p style="margin:8px 0">Bạn chụp màn hình này gửi thầy cô nhé. Nếu được, hãy cập nhật iOS hoặc mở bằng máy khác.</p><p style="margin:0;font-size:14px;word-wrap:break-word"></p>';
    e.lastChild.textContent=(v?'iOS '+v[1]+'.'+v[2]+'. ':'')+loi;d.body.appendChild(e)}
  addEventListener('error',function(e){if(!e.message||loi)return;loi=e.message+' ('+String(e.filename||'').split('/').pop()+':'+e.lineno+')';setTimeout(baoLoi,0)});
  addEventListener('load',baoLoi);

  them(Array.prototype,'flat',function(n){n=n===undefined?1:n;return n<1?[].slice.call(this):this.reduce(function(r,x){return r.concat(Array.isArray(x)?x.flat(n-1):[x])},[])});
  them(Array.prototype,'flatMap',function(f,t){return this.map(f,t).flat()});
  them(Array.prototype,'at',function(i){return this[i<0?i+this.length:i]});
  them(String.prototype,'replaceAll',function(a,b){return a instanceof RegExp?this.replace(a,b):this.split(a).join(b)});
  them(Object,'fromEntries',function(a){var o={};a.forEach(function(x){o[x[0]]=x[1]});return o});

  // gap trong flex (có từ iOS 14.5): đổi thành margin. Đặt trước style của trang để margin trang tự ghi vẫn thắng
  function buGap(css){
    var r='',m,re=/([^{}]+)\{([^{}]*)\}/g;css=css.replace(/\/\*[\s\S]*?\*\//g,'');
    while(m=re.exec(css)){var g=/(?:^|;)\s*gap:\s*([^;]+)/.exec(m[2]);if(!g||!/display:\s*(inline-)?flex/.test(m[2]))continue;
      var v=g[1].trim().split(/\s+/),y=v[0],x=v[1]||y,w=/flex-wrap:\s*wrap/.test(m[2]),c=/flex-direction:\s*column/.test(m[2]);
      m[1].trim().split(',').forEach(function(s){r+=w?s+'>*{margin:0 '+x+' '+y+' 0}':s+'>*+*{margin-'+(c?'top:'+y:'left:'+x)+'}'})}
    return r}
  var t=d.createElement('div');t.style.cssText='display:flex;flex-direction:column;row-gap:1px;position:absolute';
  t.appendChild(d.createElement('div'));t.appendChild(d.createElement('div'));h.appendChild(t);var co=t.scrollHeight==1;h.removeChild(t);
  // gap trong lưới: iOS 11 chỉ hiểu tên cũ grid-gap
  var luoi=window.CSS&&CSS.supports&&!CSS.supports('gap','1px'),cu=function(c){return luoi?c.replace(/([{;]\s*)gap:/g,'$1grid-gap:'):c};
  window.themCss=function(css){var s=d.createElement('style');s.textContent=(co?'':buGap(css))+cu(css);d.head.appendChild(s)};
  if(!co){var s0=d.querySelector('style'),s=d.createElement('style');s.textContent=buGap([].map.call(d.querySelectorAll('style'),function(x){return x.textContent}).join('\n'))+'.node.r>*+*{margin-left:0;margin-right:14px}.btn>svg,.klt>svg,.redo>svg,.ve>svg,.hoi>svg{margin-right:7px}';d.head.insertBefore(s,s0);
    if(luoi)[].forEach.call(d.querySelectorAll('style'),function(x){x.textContent=cu(x.textContent)})}

  // <dialog> (có từ iOS 15.4)
  var mau=d.createElement('dialog'),P=Object.getPrototypeOf(mau);
  if(!mau.showModal){
    if(P===HTMLElement.prototype||window.HTMLUnknownElement&&P===HTMLUnknownElement.prototype)Object.defineProperty(P,'open',{configurable:true,get:function(){return this.hasAttribute('open')},set:function(v){v?this.setAttribute('open',''):this.removeAttribute('open')}});
    var z=1000,nut=null,c=d.createElement('style');
    c.textContent='dialog{display:none;position:fixed;left:0;right:0;top:0;bottom:0;margin:auto;background:#fff}dialog[open]{display:block}.dnen{position:fixed;left:0;right:0;top:0;bottom:0;background:#062f47b0}.dnen.tr{background:none}';
    d.head.insertBefore(c,d.head.firstChild);
    P.showModal=function(){
      var e=this;if(e.open)return;e.setAttribute('open','');var n=e._nen=d.createElement('div');n.className='dnen'+(e.id=='tour'?' tr':'');n.style.zIndex=++z;e.style.zIndex=++z;
      n.onclick=function(){e.click()};e.parentNode.insertBefore(n,e);
      e.style.top='0';e.style.bottom='auto';var H=e.offsetHeight;if(H<innerHeight*.86)e.style.top=Math.max(12,(innerHeight-H)/2)+'px';else e.style.top=e.style.bottom='';
      var f=e.querySelector('button:not([disabled])');if(f&&e.id!='tour')try{f.focus({preventScroll:true})}catch(x){}};
    P.close=function(v){var e=this;if(!e.open)return;e.removeAttribute('open');e.style.top=e.style.bottom='';if(e._nen){e._nen.parentNode.removeChild(e._nen);e._nen=null}if(v!==undefined)e.returnValue=v;
      setTimeout(function(){e.dispatchEvent(new Event('close'))},0)};
    d.addEventListener('click',function(e){nut=e.target.closest?e.target.closest('button'):null},true);
    d.addEventListener('submit',function(e){var f=e.target;if(f.getAttribute('method')!='dialog')return;e.preventDefault();f.closest('dialog').close(nut&&f.contains(nut)?nut.value:'')})}
})();
