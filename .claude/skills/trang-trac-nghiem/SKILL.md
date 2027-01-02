---
name: trang-trac-nghiem
description: Tạo và sửa trang HTML ôn tập trắc nghiệm 4 đáp án cho điện thoại, một trang hoặc cả bộ nhiều chuyên đề, theo chuẩn của bộ 25 chuyên đề ngữ pháp "tong-hop-ngu-phap-tieng-anh" (lí thuyết công thức, luyện tập, chế độ kiểm tra, làm lại câu sai, trang giáo viên theo dõi học sinh qua Firebase, hỏi thầy, chat, giả lập học sinh, chạy được trên iPhone cũ). Dùng khi người dùng đưa từ vựng, câu hỏi, bài ngữ pháp, tài liệu hoặc link trang cũ và muốn làm trang ôn tập, trang trắc nghiệm, quiz, "giống TA9", "giống trang ngữ pháp", "làm theo mẫu này"; khi muốn thêm chuyên đề, thêm unit, sửa câu hỏi hay lí thuyết; hoặc khi muốn sửa trang theo dõi, chat, chế độ kiểm tra của trang đã tạo bằng mẫu này.
---

# Trang trắc nghiệm

**Dự án chuẩn:** bộ 25 chuyên đề, 1355 câu, https://khuathuythuan-code.github.io/tong-hop-ngu-phap-tieng-anh/ .
Nguồn câu hỏi và lí thuyết của bộ này nằm trọn trong `examples/ngu-phap-25/`. Mẫu trong `assets/` dựng ra đúng trang đang chạy thật. Trang mới làm theo bộ này, từ cách viết lí thuyết, chia phần đến giao diện.

Mẫu đã được người dùng duyệt qua nhiều vòng. Việc chính là **soạn nội dung đúng** rồi để script dựng trang. Không viết lại giao diện, không tự thêm bớt tính năng khi người dùng chưa nhờ.

`<skill>` bên dưới là thư mục chứa file này.

## Đọc gì trước khi làm

| Việc | Đọc |
|---|---|
| Soạn hoặc sửa câu hỏi, lí thuyết | `references/noi-dung.md`, rồi mở một chuyên đề cùng loại trong `examples/ngu-phap-25/` |
| Làm bộ nhiều trang, sửa giao diện, chế độ kiểm tra | `references/giao-dien.md` |
| Trang giáo viên, Firebase, hỏi thầy, chat, giả lập | `references/theo-doi.md` |
| Viết bất kỳ dòng JS hay CSS nào | `references/may-cu.md` |
| Trước khi giao hoặc đẩy lên | `references/kiem-tra.md` |

## Các bước

1. **Lấy nội dung** từ tin nhắn, file hoặc link. Giữ đủ mọi mục và nghĩa người dùng viết. Đếm số mục vào và ra, hai số phải khớp; bỏ hay sửa câu nào thì báo số câu và lí do.
   Kiến thức của người dùng có chỗ sai thì báo, nêu chỗ sai và cách sửa, không lẳng lặng đổi.
2. **Chọn dạng bài** hợp với kiến thức, theo bảng trong `noi-dung.md`. Không ép mọi bài vào một khuôn. Nói cho người dùng biết đã chọn gì.
3. **Soạn `noi-dung.json`** và **soát từng câu**. Script không phát hiện được câu có hai đáp án đúng.
4. **Dựng.** Có lỗi nội dung thì script liệt kê và không ghi file. Đích đã có trang thì xem nó là gì trước rồi mới thêm `--ghi-de`.
   - Một trang: `python "<skill>/scripts/dung.py" noi-dung.json "<thư mục>"`
   - Cả bộ: `python "<skill>/scripts/dung-bo.py" "<thư mục nguồn>" "<thư mục đích>" --ghi-de`
5. **Chạy thử** theo `kiem-tra.md`, kể cả khi script báo XONG.
6. **Giao:** link xem thử (artifact) và đường dẫn file. Ghi nguồn vào `CREDITS.md` và trường `nguon`. Nói rõ phần nào chưa thử trên điện thoại thật.

## Sửa bộ 25 chuyên đề đang chạy

- Sửa ở nguồn rồi dựng lại, **không sửa tay file HTML trong repo**, vì lần dựng sau sẽ mất.
  - Câu hỏi, lí thuyết: `examples/ngu-phap-25/<trang>/noi-dung.json`, rồi `dung-bo.py` với đích là repo.
  - Giao diện trang bài: `assets/mau.html`. Trang chủ: `assets/trang-chu.html`. Giáo viên, chat, gửi bài, vá máy cũ: `assets/theo-doi/`.
- `cau-hinh-theo-doi.js`, `luat-firebase.json`, `HUONG-DAN-THEO-DOI.md` trong repo là của riêng dự án, script không ghi đè. Luật đổi thì người dùng phải tự dán lên Firebase và bấm Publish; nói rõ khi cần.
- Giữ nguyên thứ tự và số câu cũ, nếu không bài cũ và nhận xét cũ trỏ sai câu (xem `theo-doi.md`).
- Thêm chuyên đề: thêm thư mục và một dòng trong `bo.json`, `khoa` mới, tranh chưa dùng, `"theo_doi": true`.
- Bắt đầu một việc mới thì so repo với bản dựng từ skill trước. Lệch nhau nghĩa là có người sửa tay, hỏi người dùng lấy bản nào.

## Quy tắc làm việc

- **Chỉ commit hoặc đẩy lên GitHub khi người dùng nhờ.** Đẩy xong thì kiểm tra trang thật.
- Repo công khai: không ghi email, tên học sinh hay dữ liệu lớp vào file.
- Không tự đăng nhập, đổi luật hay xóa dữ liệu trên Firebase. Việc đó là của người dùng.
- Khi thử trên trang thật: vào bằng `index.html?gia-lap`, không gửi tin, không làm bài dưới tên học sinh.
- Học sinh báo không vào được: xin ảnh bảng "Trang chưa chạy được trên máy này", bảng ghi sẵn phiên bản iOS và lỗi. Đừng đoán khi chưa có ảnh đó.

## Trong thư mục này

| Đường dẫn | Là gì |
|---|---|
| `assets/mau.html` | mẫu trang bài học; `dung.py` điền nội dung vào các chỗ `@@...@@` |
| `assets/trang-chu.html`, `assets/tranh.js` | mẫu trang chủ bộ nhiều trang; thư viện tranh SVG |
| `assets/theo-doi/` | file dùng chung: `may-cu.js`, `theo-doi.js`, `khung-chat.js`, `giao-vien.html`, cấu hình, luật, hướng dẫn Firebase |
| `assets/luat-firebase-dang-nhap.json` | luật thay thế khi muốn giáo viên phải đăng nhập Google |
| `scripts/dung.py`, `dung-bo.py`, `trang-chu.py` | dựng một trang, cả bộ, riêng trang chủ |
| `scripts/chay-het.js`, `thu-safari.js`, `cu-phap.js`, `kiem-tra.js`, `kich-ban/` | thử trên nhân Safari 15, soát cú pháp cho máy cũ |
| `examples/ngu-phap-25/` | nguồn thật của 25 chuyên đề, bộ mẫu chuẩn |
| `examples/noi-dung.json` | ví dụ ngắn nhiều unit, có từ vựng, kiểu TA9 |
