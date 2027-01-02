# Theo dõi học sinh và chat (`"theo_doi": true`)

Bật ở `noi-dung.json` của mọi trang và ở `bo.json`. Trang hỏi tên học sinh khi vào, gửi từng thao tác lên Firebase Realtime Database, giáo viên xem ở `giao-vien.html` (panel từng em, popup khi nộp bài hoặc hoàn thành, thời gian từng câu, câu hay sai, sắp xếp tăng/giảm).
- File dùng chung nằm ở `assets/theo-doi/`, `dung.py` tự chép vào thư mục đích, giữ nguyên `cau-hinh-theo-doi.js`, `luat-firebase.json`, `HUONG-DAN-THEO-DOI.md` đã có (sửa tay khi luật đổi).
- Cấu hình để `null` thì chạy thử: dữ liệu chỉ nằm trong trình duyệt đó, `giao-vien.html` mở cùng trình duyệt vẫn cập nhật trực tiếp, và có nút "Xem dữ liệu mẫu".
- **Mặc định theo dự án chuẩn:** `window.TD_CONG_KHAI = true`, trang theo dõi mở thẳng, không đăng nhập, không mã giáo viên. Ai có link cũng đọc được tên, bài, tin nhắn của học sinh và nhắn được dưới tên thầy. Người dùng đã chấp nhận điều này cho trang ngữ pháp; **dự án khác thì nói rõ rủi ro và hỏi lại** trước khi dùng.
- Muốn khóa bằng tài khoản Google: đặt `TD_CONG_KHAI = false`, bật đăng nhập Google trong Firebase, dán `assets/luat-firebase-dang-nhap.json` (thay `EMAIL_CUA_BAN` ngay trên Firebase, không ghi vào repo).
- Người dùng tự tạo project Firebase và đăng nhập theo `HUONG-DAN-THEO-DOI.md`. Không ghi email của họ vào file trong repo.
- **Hỏi thầy và chat:** mỗi câu có nút Hỏi thầy, góc màn hình có bong bóng chat (`khung-chat.js`, dùng cho cả hai phía). Câu hỏi, nhận xét và chat nằm chung một luồng `chat/{mã học sinh}`. Luật Firebase chưa có `chat` thì cả hai tự ẩn.
- **Giáo viên xem đúng giao diện học sinh:** `giao-vien.html` nhúng chính trang bài học với `#xem` (hàm `xVe` trong `mau.html`), đề và 4 đáp án theo đúng thứ tự em đó thấy, số liệu nằm bên cạnh và ẩn được. Không hiện đáp án đúng. Sửa giao diện câu hỏi trong `mau.html` thì xem lại cả chế độ này.
- Luyện tập trộn câu nên số câu thầy thấy khác số em thấy: phía học sinh không ghi số câu trong thông báo.
- **Giả lập học sinh:** nút trong `giao-vien.html` mở `index.html?gia-lap`. `theo-doi.js` bật cờ trong sessionStorage, đặt `TD.giaLap` và `window.TD_KHO=sessionStorage`, bỏ hỏi tên, không nối Firebase. Mã mới cần lưu gì ở phía học sinh thì dùng `LS()` trong `mau.html` (hoặc `window.TD_KHO||localStorage`), đừng gọi thẳng `localStorage`, nếu không giả lập sẽ để lại dấu.
- Mọi thứ học sinh gửi lên đều phải qua `esc()` trước khi vẽ ở `giao-vien.html`.

## Dữ liệu trên Realtime Database

- `hs/{mã}`: `{ten, tao, cuoi, noi:{phiên}, dang}`. Mã là uid của đăng nhập ẩn danh, mỗi trình duyệt một mã.
- `bai/{mã}/{lúc bắt đầu}`: một bài. `k` là `kt` (kiểm tra) hoặc `lt` (luyện tập); `ch` là các lần chọn của từng câu; `o` là thứ tự đáp án em thấy; `nk` là nhật ký thao tác; `sk` là mốc để báo cho thầy. Cấu trúc đầy đủ ghi ở đầu mục "gửi cho trang theo dõi" trong `mau.html`.
- `chat/{mã}/{mã tin}`: `{tu:'hs'|'gv', nd, t, loai:'hoi'?, tr, b, c, s, bai, de}`. `tr` là trang, `b` là bài, `c` là mã câu. Luật chỉ cho thêm tin, không sửa, không xóa.
- Mã câu là `số unit|thứ tự câu trong unit`. **Đổi thứ tự hoặc số câu làm bài cũ và nhận xét cũ trỏ sai câu**, nên sửa câu thì sửa tại chỗ, thêm câu thì thêm ở cuối phần cuối; soạn lại nhiều thì đổi `khoa` và báo trước là các bài cũ ở trang giáo viên của chuyên đề đó sẽ hiện sai câu.

## Khung chat (đã chốt)

- Học sinh: bấm câu thầy nhận xét ("Xem câu này") thì tới đúng câu. Câu ngoài phần đang làm thì hỏi trước khi rời; bài đang làm được lưu và có nút quay lại. Câu thuộc bài kiểm tra chưa xong thì không hiện đáp án. Mã: `toiCau`, `thayCau`, `hienCau` trong `mau.html`.
- Giáo viên: chấm đỏ chỉ mất khi bấm mở khung chat của đúng em đó, hoặc bấm, gõ trong khung đang mở. Chọn em ở danh sách ngoài, hay tin tới lúc khung đang mở, đều chưa tính là đã đọc. Mã: `danhDau`, `moCua`, `xepCua` trong `giao-vien.html`.
- Mỗi em một khung, mở nhiều khung cùng lúc; hết chỗ thì khung lâu chưa đụng tới tự đóng, tin gõ dở được giữ. Điện thoại chỉ một khung.
- **Câu em hỏi:** mở câu từ "Chờ thầy trả lời" thì ngay ở câu có nút "Đã giải quyết": bấm là bỏ câu khỏi danh sách chờ và về danh sách. Màn rộng thì nút nằm cạnh câu, điện thoại hoặc khi ẩn số liệu thì ghim ở đáy. Thầy nhắn trả lời rồi nút vẫn còn để bấm về. Mã: `daGiai`, `veXg` trong `giao-vien.html`, `xXg` trong `mau.html`.
- Trạng thái đã đọc lưu theo từng trình duyệt của giáo viên (`gv-doc` trong localStorage).
