# Bàn giao: trang Ngữ pháp tiếng Anh 25 chuyên đề

Ngày viết: 01/01/2027. Bản đang chạy: commit `ff318c4` trên nhánh `main`.

Tài liệu này dành cho người tiếp quản trang, hoặc cho một phiên Claude Code mới. Đọc xong bạn biết trang có gì, sửa ở đâu, đẩy lên thế nào và cần tránh gì.

## 1. Tóm tắt

Trang web tĩnh cho học sinh ôn ngữ pháp thi vào 10 trên điện thoại, 25 chuyên đề, 1355 câu trắc nghiệm. Học sinh ghi tên rồi làm bài; giáo viên xem trực tiếp từng em, trả lời câu hỏi và nhắn tin.

| | |
|---|---|
| Trang học sinh | https://khuathuythuan-code.github.io/tong-hop-ngu-phap-tieng-anh/ |
| Trang giáo viên | https://khuathuythuan-code.github.io/tong-hop-ngu-phap-tieng-anh/giao-vien.html |
| Mã nguồn | https://github.com/khuathuythuan-code/tong-hop-ngu-phap-tieng-anh |
| Nơi chạy | GitHub Pages, tự cập nhật khi đẩy lên `main` |
| Dữ liệu học sinh | Firebase Realtime Database, project `ta-grade-9`, gói miễn phí |
| Công cụ dựng trang và nguồn câu hỏi | skill `trang-trac-nghiem`, nằm trong repo ở `.claude/skills/trang-trac-nghiem/` |

**Tình trạng:** mọi việc đã yêu cầu đều xong và đang chạy trên trang thật.

**Còn một sửa nhỏ chưa đẩy lên:** lúc quay từ màn "Câu thầy nhận xét" về bài kiểm tra, thỉnh thoảng trang báo lỗi ngầm trong một nhịp giây. Học sinh không mất bài. Mẫu trong skill đã có bản sửa, còn 25 file HTML trên `main` thì chưa. Dựng lại cả bộ (mục 4) rồi đẩy lên là xong.

**Người tiếp quản cần có:**
- quyền ghi vào repo GitHub ở trên;
- quyền vào project Firebase `ta-grade-9`, do chủ trang cấp;
- bản clone của repo, trong đó đã có sẵn skill `trang-trac-nghiem`;
- Python 3 và Node.js.

## 2. Trang có gì

**Học sinh**
- Ghi tên một lần khi vào. Mỗi chuyên đề có 1 đến 5 phần, thêm "Cả bài" nếu có từ 2 phần.
- Mỗi phần có lí thuyết dạng công thức, **Luyện tập** (từng câu, báo đúng sai ngay) và **Kiểm tra** (cuộn cả bài, nộp mới chấm, làm lại câu sai đến khi đúng hết mới hiện đáp án).
- Nút **Hỏi thầy** ở từng câu và khung chat. Bấm vào câu thầy nhận xét thì tới đúng câu đó.
- Làm lại thì số câu sai và đã thuộc tính từ 0. Thoát giữa chừng thì vào làm tiếp được.

**Giáo viên**
- Danh sách học sinh, ai đang làm câu nào, thời gian, số lần rời bài, câu hay sai.
- Xem bài của từng em bằng đúng giao diện em đó thấy, có chế độ trình chiếu và ẩn số liệu.
- Nhận xét từng câu, chat với nhiều em cùng lúc. Chấm đỏ chỉ mất khi mở đúng khung chat của em đó.
- **Giả lập học sinh:** dùng trang như học sinh mà không gửi gì lên dữ liệu lớp.
- Xuất bảng bài làm ra CSV.

## 3. Các file trong repo

| File | Là gì | Sửa ở đâu |
|---|---|---|
| `.claude/skills/trang-trac-nghiem/` | skill: nguồn câu hỏi, mẫu trang, lệnh dựng và lệnh thử | sửa thẳng trong repo |
| 25 file `<chuyên đề>.html` | trang bài học, tự chứa câu hỏi, lí thuyết và mã | nguồn trong skill, không sửa tay |
| `index.html` | trang chủ | nguồn trong skill |
| `giao-vien.html` | trang giáo viên | `assets/theo-doi/` trong skill |
| `theo-doi.js` | hỏi tên, gửi bài, gửi và nhận tin phía học sinh | như trên |
| `khung-chat.js` | giao diện khung chat, dùng cho cả hai phía | như trên |
| `may-cu.js` | phần vá cho iPhone cũ và bảng báo lỗi | như trên |
| `cau-hinh-theo-doi.js` | địa chỉ Firebase | **sửa thẳng trong repo** |
| `luat-firebase.json` | bản sao luật đang dùng trên Firebase | sửa trong repo **và** dán lên Firebase |
| `HUONG-DAN-THEO-DOI.md`, `CREDITS.md` | hướng dẫn nối Firebase, ghi công | sửa thẳng trong repo |

> **Quan trọng:** sửa tay file HTML trong repo thì lần dựng sau sẽ mất. Sửa ở nguồn rồi dựng lại.

## 4. Làm các việc thường gặp

Trong các lệnh dưới đây, `REPO` là thư mục repo trên máy, `SKILL` là `REPO\.claude\skills\trang-trac-nghiem`. Cách nhanh nhất là mở Claude Code trong repo, gõ `/trang-trac-nghiem` rồi nói việc cần làm.

Máy của chủ trang còn một bản skill ở `~/.claude/skills/`. Sửa một bản thì chép sang bản kia, nếu không lần dựng sau có thể dùng nguồn cũ.

### Sửa câu hỏi hoặc lí thuyết

1. Mở `SKILL/examples/ngu-phap-25/<chuyên đề>/noi-dung.json`, sửa tại chỗ.
2. Dựng lại trang đó:

```powershell
python "SKILL\scripts\dung-bo.py" "SKILL\examples\ngu-phap-25" "REPO" mao-tu --ghi-de
```

3. Chạy bộ thử (mục 5), rồi commit và đẩy lên `main`.

**Giữ nguyên thứ tự và số câu cũ.** Bài đã làm và nhận xét của thầy gắn với số thứ tự câu. Chèn câu vào giữa sẽ làm dữ liệu cũ trỏ sai câu; cần thêm thì thêm ở cuối phần cuối.

### Thêm chuyên đề

Thêm thư mục mới có `noi-dung.json`, thêm một dòng vào `bo.json`, rồi chạy lệnh trên với tên trang mới. Cần `khoa` không trùng trang nào, một tranh chưa dùng và `"theo_doi": true`. Cách soạn câu nằm ở `SKILL/references/noi-dung.md`.

### Sửa giao diện

- Trang bài học: `SKILL/assets/mau.html`. Trang giáo viên và chat: `SKILL/assets/theo-doi/`.
- Dựng lại cả bộ bằng lệnh trên, bỏ tên trang đi.
- Đọc `SKILL/references/may-cu.md` trước khi viết mã. Một cú pháp mới là đủ làm trang trắng xóa trên iPhone cũ.

### Đổi luật Firebase

Sửa `luat-firebase.json`, rồi vào Firebase, mục Realtime Database, thẻ **Rules**, dán nội dung mới và bấm **Publish**. Chỉ đẩy file lên GitHub thì luật **chưa** có hiệu lực.

### Xóa học sinh

Trang giáo viên đang mở công khai nên không có nút xóa. Vào Firebase, mục Realtime Database, thẻ **Data**, xóa mã của em đó trong cả `hs`, `bai` và `chat`. Xóa là mất hẳn.

## 5. Thử trước khi đẩy lên

```powershell
$env:WEBKIT = "<thư mục WebKit 15.4 đã giải nén>"; node "SKILL\scripts\chay-het.js" "REPO"
```

- Chạy khoảng 1 phút trên nhân Safari 15: làm hết 1355 câu và thử các luồng nhận xét, làm lại, giả lập, chat. Cần thấy `ĐẠT HẾT`.
- Bộ thử luôn dùng cấu hình Firebase trống, không đụng dữ liệu lớp.
- Cách lấy WebKit 15.4 (59 MB, chỉ chạy trên Windows) ghi ở đầu file `scripts/thu-safari.js`.

Bộ thử **không** bắt được lỗi hiển thị chỉ có trên iPhone thật. Sửa phần cuộn hoặc thanh dính thì phải mở trên iPhone.

Sau khi đẩy lên, chờ GitHub Pages cập nhật rồi mở trang thật. Muốn bấm thử trên trang thật thì dùng nút **Giả lập học sinh**, đừng làm bài hay nhắn tin dưới tên học sinh.

## 6. Dữ liệu trên Firebase

| Nhánh | Chứa gì |
|---|---|
| `hs/{mã}` | tên, lần cuối mở trang, đang làm gì |
| `bai/{mã}/{lúc bắt đầu}` | một bài: các lần chọn, thời gian, thao tác, thứ tự đáp án em thấy |
| `chat/{mã}/{mã tin}` | tin nhắn, câu hỏi và nhận xét, kèm câu liên quan |

Mỗi trình duyệt là một mã học sinh. Một em dùng hai máy thành hai người; xóa dữ liệu trình duyệt thì thành học sinh mới.

## 7. Giới hạn và rủi ro đang có

1. **Dữ liệu lớp mở công khai.** Trang giáo viên không có đăng nhập: ai có link cũng xem được tên, bài làm, tin nhắn của học sinh và nhắn được dưới tên thầy. Chủ trang đã chọn cách này để dùng cho tiện. Muốn khóa lại thì dùng `SKILL/assets/luat-firebase-dang-nhap.json` và đổi `TD_CONG_KHAI` thành `false`.
2. **Đáp án nằm trong mã trang**, và kết quả do máy học sinh gửi lên. Em rành kỹ thuật có thể xem đáp án hoặc gửi kết quả giả. Trang hợp để luyện tập, không hợp để thi lấy điểm chính thức.
3. **Trạng thái "đã đọc" lưu theo trình duyệt** của giáo viên. Đọc trên máy tính thì điện thoại vẫn còn chấm đỏ.
4. **Trang giáo viên chỉ tải 100 bài và 150 tin gần nhất của mỗi em.** Dữ liệu cũ hơn vẫn còn trên Firebase.
5. **Gói miễn phí** cho khoảng 100 người mở trang cùng lúc.
6. **Điện thoại thật đã thử:** chỉ iPhone chạy iOS 15.8. iOS 11 và 12 mới chỉ thử giả lập. Chưa ghi nhận lần thử riêng nào trên Android.

## 8. Các lỗi đã gặp, đừng lặp lại

| Hiện tượng | Nguyên nhân | Cách tránh |
|---|---|---|
| Trang trắng trên iPhone iOS 15.8, báo `Can't find variable: XEM` | mã bọc trong khối `{ }` trần, Safari 15 xử lí sai; Chrome vẫn chạy tốt | bọc bằng hàm `(()=>{ … })()` |
| Cuộn bài kiểm tra thì nền xanh che hết câu | bóng rất lớn cắt bằng `clip-path` trên thanh dính, iPhone không cắt | không dùng cách đó |
| Chấm đỏ tự mất khi chưa đọc | tính là đã đọc lúc chọn em ở danh sách ngoài, hoặc lúc tin tới khi khung đang mở | chỉ tính khi bấm vào khung chat |
| Đoán sai lỗi iPhone ở lần đầu | sửa khi chưa có thông báo lỗi | xin ảnh bảng "Trang chưa chạy được trên máy này" trước |

## 9. Việc có thể làm tiếp

Chưa ai yêu cầu, chỉ là gợi ý theo thứ tự nên cân nhắc:

1. Khóa trang giáo viên bằng đăng nhập Google, vì dữ liệu học sinh đang mở công khai.
2. Đồng bộ trạng thái đã đọc giữa máy tính và điện thoại của giáo viên.
3. Thử trên một máy Android và một iPhone iOS 12 thật.

## 10. Cần biết thêm thì đọc

- `SKILL/SKILL.md`: quy trình làm việc và bản đồ thư mục của skill.
- `SKILL/references/noi-dung.md`: định dạng và cách soạn câu hỏi, lí thuyết.
- `SKILL/references/giao-dien.md`: những điều chủ trang đã chốt về giao diện.
- `SKILL/references/theo-doi.md`: trang giáo viên, chat, cấu trúc dữ liệu.
- `SKILL/references/may-cu.md`, `kiem-tra.md`: iPhone cũ và cách thử.
- `HUONG-DAN-THEO-DOI.md` trong repo: nối Firebase từ đầu.
