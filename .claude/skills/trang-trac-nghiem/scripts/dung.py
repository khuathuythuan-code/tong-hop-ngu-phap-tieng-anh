"""Dựng trang trắc nghiệm: python dung.py noi-dung.json <thư mục đích> [--ghi-de]
Kiểm tra nội dung trước, có lỗi thì dừng và không ghi gì."""
import json,re,sys,os,shutil,subprocess,tempfile
sys.stdout.reconfigure(encoding='utf-8');sys.stderr.reconfigure(encoding='utf-8')
GOC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets')
MAU={'xanh-duong':('#0b78c9','#064a80','#e0f2ff'),'do':('#d8402f','#8a1f14','#ffe9e4'),'tim':('#6a3fc0','#3b1f7a','#eee7ff'),'xanh-la':('#0b8a5f','#075239','#dcf5ea'),'ngoc':('#0a7f8c','#054c55','#dcf4f6'),'cam':('#bb5200','#703000','#fff0dd'),'hong':('#c2216b','#7a0f40','#ffe6f1'),'cham':('#3a3db0','#1f2070','#e7e8ff')}
DANG={'nb':'Chọn đáp án đúng vào chỗ trống','sx':'Sắp xếp thành câu đúng','vi':'Chọn nghĩa tiếng Việt','hoi':'Chọn đáp án đúng','khi':'Việc này xảy ra khi nào?','dau':'Từ nào cho biết thời gian hoặc tần suất?','hieu':'Câu này dùng để làm gì?','dung':'Câu tiếng Anh nào viết đúng?','loi':'Tìm từ sai trong câu','dap':'Chọn câu đáp lại phù hợp','noi':'Em nên nói thế nào?'}
def doc_tranh(p):
    s=open(p,encoding='utf8').read();return {m[1]:m[2].strip() for m in re.finditer(r'^// ([a-z0-9-]+)\n(sc\(`.*?`\))$',s,re.M|re.S)}
def tu(s):return sorted(x for x in re.split(r'[\s/]+',re.sub(r'[.?!,]',' ',s.lower())) if x)
KHUNG={'=':'=>-','*':'*','!':'!','|':'|'} # khung mở bằng ký hiệu nào thì nhận tiếp những dòng nào
def lt_html(lt):
    """lí thuyết dạng danh sách dòng, mỗi ý một dòng. Ký hiệu đầu dòng:
    '# ' tên mục (tô vàng), '~ ' mục nhỏ, '= ' công thức, '> ' giải thích (⇒), '- ' ví dụ | nghĩa (→),
    '* ' gạch đầu dòng, '! ' lưu ý, '| ' bảng (hàng đầu là tiêu đề). **chữ** là in đậm. '= KĐ: ...' tự tách nhãn KĐ, PĐ, NV"""
    if isinstance(lt,str):return re.sub(r'\s*\n\s*','',lt)
    e=lambda x:re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',x.strip().replace('&','&amp;').replace('<','&lt;'))
    out=[];cu=''
    for l in lt:
        k=l[0] if len(l)>1 and l[0] in '#~=>-*!|' and l[1]==' ' else '';x=l[2:] if k else l
        dau=False
        if not(cu and k and k in KHUNG[cu]):
            if cu:out.append('</table>' if cu=='|' else '</div>')
            cu=k if k in KHUNG and k else '';dau=k=='|'
            if cu:out.append({'=':'<div class="formula">','*':'<div class="gd">','!':'<div class="note-box">','|':'<table>'}[cu])
        if k=='#':out.append(f'<div class="theory-subtitle"><mark>{e(x)}</mark></div>')
        elif k=='~':out.append(f'<div class="nho">{e(x)}</div>')
        elif k=='=':
            m=re.match(r'(KĐ|PĐ|NV): *(.*)',x)
            out.append(f'<p class="kpn"><b>{m[1]}:</b><span>{e(m[2])}</span></p>' if m else f'<p>{e(x)}</p>')
        elif k=='>':out.append(f'<p class="gt">{e(x)}</p>')
        elif k=='-':
            a,_,b=x.partition(' | ');z,_,t=a.partition(' → ')
            if t and len(a)>24:out.append(f'<div class="vd bd"><i>{e(z)}</i><i>{e(t)}</i>{e(b)}</div>') # ví dụ biến đổi: câu gốc một dòng, câu mới một dòng
            else:out.append(f'<div class="vd"><i>{e(a)}</i>{"<br>"+e(b) if b else ""}</div>')
        elif k=='|':t='th' if dau else 'td';out.append('<tr>'+''.join(f'<{t}'+(' class="lien"' if z.strip('* ')[:1]=='/' and len(z)<12 else '')+f'>{e(z)}</{t}>' for z in x.split(' | '))+'</tr>')
        elif k=='!':a,_,b=x.partition(' | ');out.append(f'<p>{e(a)}{"<i>"+e(b)+"</i>" if b else ""}</p>')
        else:out.append(f'<p>{e(x)}</p>')
    if cu:out.append('</table>' if cu=='|' else '</div>')
    return ''.join(out)
def main():
    a=[x for x in sys.argv[1:] if x!='--ghi-de']
    if len(a)!=2:sys.exit(__doc__)
    nd=json.load(open(a[0],encoding='utf8'));loi=[];nhac=[]
    for k in('tieu_de','h1','mo_ta','khoa','units'):
        if not nd.get(k):loi.append('thiếu "%s"'%k)
    if loi:sys.exit('LỖI:\n'+'\n'.join(loi))
    tranh=doc_tranh(os.path.join(GOC,'tranh.js'))
    rieng=os.path.join(os.path.dirname(os.path.abspath(a[0])),'tranh.js')
    if os.path.exists(rieng):tranh.update(doc_tranh(rieng))
    dang={**DANG,**nd.get('dang',{})};out=[];sc=[];tong=0;so=set();ten_mau=list(MAU)
    for iu,u in enumerate(nd['units']):
        n=u['n']
        if type(n)!=int or n in so:loi.append(f'unit {n}: "n" phải là số nguyên và không trùng')
        so.add(n)
        if u.get('tranh') not in tranh:loi.append(f'unit {n}: không có tranh "{u.get("tranh")}". Có: {", ".join(tranh)}')
        m=u.get('mau') or ten_mau[iu%8]
        if isinstance(m,str) and m not in MAU:loi.append(f'unit {n}: màu "{m}" không có. Có: {", ".join(MAU)}');m='do'
        c,d,l=MAU[m] if isinstance(m,str) else m
        phan=[];tuvung=[]
        for ip,p in enumerate(u['phan']):
            cau=[]
            for i,x in enumerate(p['cau'],1):
                noi=f'unit {n}, phần {ip+1}, câu {i}'
                if 'sai' not in x:
                    if not x.get('en') or not x.get('vi'):loi.append(noi+': từ vựng cần "en" và "vi"');continue
                    tuvung.append(x);cau.append(['vi',x['en'],x['en'],x['vi'],'',x['vi']]);continue
                k=x.get('k','hoi');q=x['q'];o=[x['dung'],*x['sai']]
                if k not in dang:loi.append(f'{noi}: dạng "{k}" chưa khai báo trong "dang"')
                if len(o)!=4 or len({z.strip().lower() if k!='sx' else z for z in o})!=4 or not all(o):loi.append(f'{noi}: cần đúng 4 đáp án khác nhau: {o}')
                if k=='nb' and q.count('______')!=1:loi.append(f'{noi}: cần đúng một chỗ trống ______ (6 dấu gạch)')
                if k in('loi','dung','dap','noi') and nd.get('tieng','en-US') and (not x.get('en') or not x.get('giai')):loi.append(f'{noi}: dạng "{k}" cần "en" (câu đúng đầy đủ) và "giai"')
                if k=='loi':
                    for z in o:
                        if z.split(' (')[0] not in re.sub(r'[.?!,]','',q).split():loi.append(f'{noi}: "{z}" không phải một từ trong câu "{q}"')
                        elif re.sub(r'[.?!,]','',q).split().count(z.split(' (')[0])>1:loi.append(f'{noi}: "{z}" có hơn một lần trong câu "{q}", in đậm sẽ không rõ chỗ nào')
                if k=='sx':
                    for z in o:
                        if tu(z)!=tu(q):loi.append(f'{noi}: "{z}" không đủ/đúng các từ của đề "{q}"')
                en=x.get('en') or (q.replace('______',x['dung']) if '______' in q else x['dung'] if k=='sx' else q)
                giai=x.get('giai') or (x['dung'] if k=='vi' else '')
                if ' → ' in q or re.search(r'”,? — “',q):nhac.append(f'{noi}: đề biến đổi hoặc hội thoại nên xuống dòng (\\n)')
                if len(q)>95 and '\n' not in q:nhac.append(f'{noi}: đề dài {len(q)} ký tự, xem lại trên màn hình nhỏ')
                if k!='vi' and nd.get('tieng','en-US') and not x.get('nghia'):loi.append(noi+': thiếu "nghia" (nghĩa tiếng Việt của câu, hiện lúc báo đáp án)')
                cau.append([k,q,en,giai,x.get('nghia',''),*o])
            if not 20<=len(cau)<=40:nhac.append(f'unit {n}, phần {ip+1}: {len(cau)} câu (nên từ 20 đến 30 câu mỗi phần)')
            if any('sai' in x for x in p['cau']) and not u.get('lt') and not p.get('lt'):nhac.append(f'unit {n}, phần {ip+1}: chưa có lí thuyết "lt"')
            tong+=len(cau);phan.append({'ten':p.get('ten',''),'cau':cau,'lt':lt_html(p.get('lt','')),'tt':1 if p.get('thu_tu') else 0})
        if tuvung and len({x['vi'] for x in tuvung})<4:loi.append(f'unit {n}: cần ít nhất 4 từ khác nghĩa để có 4 đáp án')
        seen={}
        for x in tuvung:
            if x['en'].lower() in seen:nhac.append(f'unit {n}: từ "{x["en"]}" có 2 lần')
            seen[x['en'].lower()]=1
        out.append({'n':n,'t':u['ten'],'e':u.get('phu',''),'c':c,'d':d,'l':l,'lt':lt_html(u.get('lt','')),'parts':phan});sc.append((n,u.get('tranh')))
    if loi:sys.exit('LỖI, chưa ghi file:\n- '+'\n- '.join(loi))
    J=lambda x:json.dumps(x,ensure_ascii=False).replace('</','<\\/')
    cfg={'khoa':nd['khoa'],'tieng':nd.get('tieng','en-US'),'giong':nd.get('cum_giong',[]),'dang':dang,'ve':nd.get('ve')}
    rows=',\n'.join(' {'+','.join(f'{k}:{J(v)}' for k,v in u.items() if k!='parts')+',parts:[\n'+',\n'.join('  {ten:%s,lt:%s,tt:%d,cau:[\n%s]}'%(J(p['ten']),J(p['lt']),p['tt'],',\n'.join('   '+J(q) for q in p['cau'])) for p in u['parts'])+']}' for u in out)
    data='// Mỗi câu: [dạng, câu hỏi, câu/từ đầy đủ, giải thích hoặc nghĩa của từ, nghĩa cả câu, đáp án đúng, 3 đáp án sai (từ vựng thì không có, trang tự chọn)]\nconst CFG='+J(cfg)+';\nconst RAW=[\n'+rows+'];'
    TD='<script src="cau-hinh-theo-doi.js"></script><script src="khung-chat.js"></script><script src="theo-doi.js"></script>\n'
    dv=nd.get('don_vi','câu');un=nd.get('goi_unit','Unit')
    e=lambda x:x.replace('&','&amp;').replace('<','&lt;').replace('"','&quot;')
    s=open(os.path.join(GOC,'mau.html'),encoding='utf8').read()
    for k,v in {'TITLE':e(nd['tieu_de']),'MOTA':e(nd['mo_ta']),'H1':e(nd['h1']),'NGUON':nd.get('nguon',''),'dv':dv,'Dv':dv[0].upper()+dv[1:],'Unit':un,'unit':un.lower(),'SC':'\n'+',\n'.join(f'{n}:{tranh[t]}' for n,t in sc)+'\n','DATA':data,'MAYCU':'<script>\n'+open(os.path.join(GOC,'theo-doi','may-cu.js'),encoding='utf8').read().strip()+'\n</script>','TD':TD if nd.get('theo_doi') else ''}.items():s=s.replace(f'@@{k}@@',v)
    con=re.findall(r'@@\w+@@',s)
    if con:sys.exit('LỖI mẫu, còn chỗ chưa điền: '+str(set(con)))
    node=shutil.which('node')
    if node:
        with tempfile.NamedTemporaryFile('w',suffix='.js',delete=False,encoding='utf8') as f:f.write('\n'.join(re.findall(r'<script>([\s\S]*?)</script>',s)))
        r=subprocess.run([node,'--check',f.name],capture_output=True,text=True,encoding='utf8');os.unlink(f.name)
        if r.returncode:sys.exit('LỖI cú pháp JS:\n'+r.stderr[:1500])
    else:nhac.append('không có node, chưa kiểm được cú pháp JS')
    os.makedirs(a[1],exist_ok=True);dich=os.path.join(a[1],'index.html')
    if os.path.exists(dich) and '--ghi-de' not in sys.argv:sys.exit(f'{dich} đã có. Xem kỹ file đó rồi chạy lại với --ghi-de nếu đúng là muốn thay.')
    open(dich,'w',encoding='utf8',newline='\n').write(s)
    if nd.get('theo_doi'): # các file dùng chung của phần theo dõi học sinh; cấu hình, luật và hướng dẫn đã có thì giữ, vì mỗi trang có thể đã chỉnh riêng
        giu=('cau-hinh-theo-doi.js','luat-firebase.json','HUONG-DAN-THEO-DOI.md')
        for f in os.listdir(os.path.join(GOC,'theo-doi')):
            if not(f in giu and os.path.exists(os.path.join(a[1],f))):shutil.copy(os.path.join(GOC,'theo-doi',f),a[1])
    cr=os.path.join(a[1],'CREDITS.md')
    if os.path.exists(cr):nhac.append('CREDITS.md đã có, tự bổ sung nếu thiếu')
    else:shutil.copy(os.path.join(GOC,'CREDITS.md'),cr)
    print(f'XONG {dich}: {len(out)} {un}, {tong} {dv}, {len(s)//1024} KB')
    for x in nhac:print('NHẮC:',x)
main()
