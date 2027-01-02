"""Dựng trang chủ cho bộ nhiều trang trắc nghiệm: python trang-chu.py bo.json <thư mục có các trang đã dựng> [--ghi-de]
bo.json: {"tieu_de","h1","nguon","theo_doi","trang":[{"file","so","ten","tim"}]}   ("tim": từ khóa tìm thêm, không bắt buộc)
Tranh, màu, khóa lưu tiến độ và số câu được đọc thẳng từ từng trang, nên trang chủ luôn khớp với trang con."""
import json,re,sys,os
sys.stdout.reconfigure(encoding='utf-8');sys.stderr.reconfigure(encoding='utf-8')
GOC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets')
def mot(p,s,ten):
    m=re.search(p,s,re.S|re.M)
    if not m:sys.exit(f'LỖI: không đọc được {ten}')
    return m[1]
def main():
    a=[x for x in sys.argv[1:] if x!='--ghi-de']
    if len(a)!=2:sys.exit(__doc__)
    bo=json.load(open(a[0],encoding='utf8'));dich=os.path.join(a[1],'index.html')
    if os.path.exists(dich) and '--ghi-de' not in sys.argv:sys.exit('LỖI: đã có index.html, xem nó là gì rồi mới thêm --ghi-de')
    mau=open(os.path.join(GOC,'mau.html'),encoding='utf8').read();ds=[];sc=[];khoa=set()
    for t in bo['trang']:
        s=open(os.path.join(a[1],t['file']),encoding='utf8').read();f=t['file']
        k=mot(r'"khoa": ?"([^"]+)"',s,f+' khóa')
        if k in khoa:sys.exit(f'LỖI: {f} trùng khóa {k} với trang khác')
        khoa.add(k)
        raw=mot(r'^(const RAW=\[.*?)^const ',s,f+' câu hỏi')
        ds.append({'f':f,'so':t['so'],'ten':t['ten'],'tim':t.get('tim',''),'k':k,'n':len(re.findall(r'^ {3}\["',raw,re.M)),'c':mot(r'\bc:"(#\w+)"',raw,f+' màu'),'d':mot(r'\bd:"(#\w+)"',raw,f+' màu đậm')})
        sc.append(mot(r'^const SC=\{\s*^\d+:(sc\(`.*?`\))(?=,?\s*^\d+:|,?\s*\})',s,f+' tranh'))
    ham='\n'.join(mot(r'^('+re.escape(x)+r'.*?;)$',mau,x) for x in('const dots=','const person=','const sc=','const HERO=')) 
    h=open(os.path.join(GOC,'trang-chu.html'),encoding='utf8').read()
    for k,v in {'@@MAYCU@@':'<script>\n'+open(os.path.join(GOC,'theo-doi','may-cu.js'),encoding='utf8').read().strip()+'\n</script>','@@TD@@':'<script src="cau-hinh-theo-doi.js"></script><script src="khung-chat.js"></script><script src="theo-doi.js"></script>\n' if bo.get('theo_doi') else '','@@TITLE@@':bo['tieu_de'],'@@H1@@':bo['h1'],'@@NGUON@@':bo.get('nguon',''),'@@HAM@@':ham,'@@DS@@':json.dumps(ds,ensure_ascii=False).replace('}, {','},\n{').replace('</','<\\/'),'@@TRANH@@':',\n'.join(sc)}.items():h=h.replace(k,v)
    open(dich,'w',encoding='utf8',newline='').write(h)
    print(f'XONG {dich}: {len(ds)} trang, {sum(x["n"] for x in ds)} câu')
main()
