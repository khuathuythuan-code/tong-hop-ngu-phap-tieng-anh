"""Dựng cả bộ nhiều trang: python dung-bo.py <thư mục nguồn> <thư mục đích> [tên trang ...] [--ghi-de]
Thư mục nguồn có bo.json và <tên trang>/noi-dung.json, xem examples/ngu-phap-25. Ghi tên trang thì chỉ dựng những trang đó.
Ra <tên trang>.html, index.html và các file dùng chung. Không đụng cau-hinh-theo-doi.js, luat-firebase.json, HUONG-DAN-THEO-DOI.md, CREDITS.md đã có."""
import json,os,shutil,subprocess,sys,tempfile
from concurrent.futures import ThreadPoolExecutor
sys.stdout.reconfigure(encoding='utf-8');sys.stderr.reconfigure(encoding='utf-8')
G=os.path.dirname(os.path.abspath(__file__));TD=os.path.join(G,'..','assets','theo-doi')
GIU=('cau-hinh-theo-doi.js','luat-firebase.json','HUONG-DAN-THEO-DOI.md')
def chay(*a):return subprocess.run([sys.executable,*a],capture_output=True,text=True,encoding='utf8',env={**os.environ,'PYTHONUTF8':'1'})
def main():
    a=[x for x in sys.argv[1:] if x!='--ghi-de']
    if len(a)<2:sys.exit(__doc__)
    nguon,dich,chon=a[0],a[1],a[2:];bo=json.load(open(os.path.join(nguon,'bo.json'),encoding='utf8'))
    ds=[t['file'][:-5] for t in bo['trang']];la=[x for x in chon if x not in ds]
    if la:sys.exit('LỖI: không có trong bo.json: '+', '.join(la))
    ds=chon or ds;co=[f for f in [*(x+'.html' for x in ds),'index.html'] if os.path.exists(os.path.join(dich,f))]
    if co and '--ghi-de' not in sys.argv:sys.exit(f'LỖI: thư mục đích đã có {len(co)} trang ({co[0]}, ...). Xem chúng là gì rồi mới thêm --ghi-de')
    with tempfile.TemporaryDirectory() as tam:
        def mot(f):
            r=chay(os.path.join(G,'dung.py'),os.path.join(nguon,f,'noi-dung.json'),os.path.join(tam,f));return f,r.returncode,(r.stdout+r.stderr).strip()
        with ThreadPoolExecutor(5) as p:kq=list(p.map(mot,ds))
        for f,ma,t in kq:
            d=[l for l in t.splitlines() if 'CREDITS' not in l];print(('LỖI ' if ma else '')+f+'\n  '+'\n  '.join(d[1:] if not ma else d) if ma or len(d)>1 else f)
        if any(ma for _,ma,_ in kq):sys.exit('Có trang lỗi, chưa ghi gì vào thư mục đích.')
        os.makedirs(dich,exist_ok=True)
        for f in ds:shutil.copyfile(os.path.join(tam,f,'index.html'),os.path.join(dich,f+'.html'))
    if bo.get('theo_doi'):
        for f in os.listdir(TD):
            if not(f in GIU and os.path.exists(os.path.join(dich,f))):shutil.copyfile(os.path.join(TD,f),os.path.join(dich,f))
    if not os.path.exists(os.path.join(dich,'CREDITS.md')):shutil.copyfile(os.path.join(G,'..','assets','CREDITS.md'),os.path.join(dich,'CREDITS.md'))
    r=chay(os.path.join(G,'trang-chu.py'),os.path.join(nguon,'bo.json'),dich,'--ghi-de');print((r.stdout+r.stderr).strip());sys.exit(r.returncode)
main()
