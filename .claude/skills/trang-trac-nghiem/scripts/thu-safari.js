// Lái WebKit 15.4 (nhân Safari 15) để thử trang. Tải (hỏi người dùng trước, 59 MB): https://cdn.playwright.dev/builds/webkit/1616/webkit-win64.zip
// Giải nén ra một thư mục riêng rồi đặt biến WEBKIT trỏ tới thư mục có Playwright.exe.
// Dùng: node thu-safari.js "địa chỉ;;mã JS;;ảnh.png" ...   Mỗi phần bỏ trống được. "@tệp.js" thì đọc mã từ tệp và chờ tới khi mã đặt window.KQX.
// Biến: GIO giới hạn giây, RONG CAO cỡ màn hình, CHO chờ thêm (ms) sau khi có KQX
const {spawn}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path'),WK=process.env.WEBKIT||path.join(__dirname,'webkit15','ra');
if(!fs.existsSync(path.join(WK,'Playwright.exe'))){console.log('Chưa có WebKit. Đặt biến WEBKIT, xem đầu file.');process.exit(2)}
const ud=fs.mkdtempSync(path.join(os.tmpdir(),'thu-safari-'));
const p=spawn(path.join(WK,'Playwright.exe'),['--inspector-pipe','--headless','--no-startup-window','--user-data-dir='+ud],{cwd:WK,stdio:['ignore','ignore','ignore','pipe','pipe']});
const het=setTimeout(()=>{console.log('HẾT GIỜ');p.kill();process.exit(1)},+(process.env.GIO||100)*1000);
let id=0,buf='';const cho={},nghe=[];
p.on('error',e=>console.log('lỗi',e));
const gui=(method,params={},pageProxyId)=>new Promise((r,j)=>{const i=++id;cho[i]=[r,j,method];p.stdio[3].write(JSON.stringify({id:i,method,params,pageProxyId})+'\0')});
p.stdio[4].on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\0'))>=0){const m=JSON.parse(buf.slice(0,k));buf=buf.slice(k+1);nhan(m)}});
function nhan(m){if(m.id&&cho[m.id]){const[r,j,t]=cho[m.id];delete cho[m.id];m.error?j(Error(t+': '+JSON.stringify(m.error))):r(m.result)}
  else if(m.method=='Target.targetCreated'){const t=m.params.targetInfo;if(t.type=='page'){tg[m.pageProxyId]=t.targetId;if(t.isPaused)gui('Target.resume',{targetId:t.targetId},m.pageProxyId).catch(()=>{})}}
  else if(m.method=='Target.didCommitProvisionalTarget')tg[m.pageProxyId]=m.params.newTargetId;
  else if(m.method=='Target.dispatchMessageFromTarget'){const x=JSON.parse(m.params.message);if(x.id)nhan(x)}}
const tg={},nghi=ms=>new Promise(r=>setTimeout(r,ms));
const trong=(px,method,params={})=>new Promise((r,j)=>{const i=++id;cho[i]=[r,j,method];gui('Target.sendMessageToTarget',{message:JSON.stringify({id:i,method,params}),targetId:tg[px]},px).catch(j)});
const tinh=async(px,e)=>{const x=await trong(px,'Runtime.evaluate',{expression:e,returnByValue:true});return x.wasThrown?'NÉM: '+JSON.stringify(x.result.description||x.result.value):x.result.value};
(async()=>{
  await gui('Playwright.enable');const{browserContextId:c}=await gui('Playwright.createContext',{});
  const{pageProxyId:px}=await gui('Playwright.createPage',{browserContextId:c});await nghi(800);
  await gui('Emulation.setDeviceMetricsOverride',{width:+(process.env.RONG||375),height:+(process.env.CAO||553),fixedLayout:true,deviceScaleFactor:1},px).catch(e=>console.log(e.message));
  for(const a of process.argv.slice(2)){const[u,js,anh]=a.split(';;');
    if(u){await gui('Playwright.navigate',{url:u,pageProxyId:px});await nghi(2500)}
    if(js){const r=await tinh(px,js.startsWith('@')?fs.readFileSync(js.slice(1),'utf8'):js);if(r!==undefined)console.log(JSON.stringify(r));
      if(/KQX/.test(js)||js.startsWith('@')){let k;while((k=await tinh(px,'window.KQX'))===undefined)await nghi(500);await nghi(+(process.env.CHO||0));console.log('KQX',JSON.stringify(k))}}
    if(anh){const s=await trong(px,'Page.snapshotRect',{x:0,y:0,width:+(process.env.RONG||375),height:+(process.env.CAO||553),coordinateSystem:'Viewport'});fs.writeFileSync(path.resolve(anh),Buffer.from(s.dataURL.split(',')[1],'base64'))}}
  clearTimeout(het);p.kill();process.exit(0)})().catch(e=>{console.log('HỎNG',e.message);p.kill();process.exit(1)});
