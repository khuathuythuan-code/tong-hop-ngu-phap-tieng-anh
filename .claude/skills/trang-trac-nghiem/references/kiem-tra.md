# Kiểm tra trước khi giao

## Cả bộ trang, trên nhân Safari 15 (nên dùng)

`node "<skill>/scripts/chay-het.js" "<thư mục các trang đã dựng>"`, khoảng 1 phút, chỉ chạy trên Windows.

- Làm hết mọi câu của mọi trang ở khung 360x640, rồi thử: bấm câu thầy nhận xét, làm lại từ 0, giả lập học sinh, xem bài mẫu, chat giáo viên và nút Đã giải quyết ở cỡ máy tính và điện thoại. Cần dòng cuối `ĐẠT HẾT` và số câu đúng bằng tổng của bộ.
- Máy chủ tạm của script luôn thay cấu hình Firebase bằng bản trống, nên không đụng dữ liệu thật của lớp.
- Cần WebKit 15.4 và biến `WEBKIT`, cách lấy ghi ở đầu `scripts/thu-safari.js` (59 MB, **hỏi người dùng trước khi tải**).
- Các kịch bản chat và nhận xét dùng trang `cau-tao-tu` và `mao-tu` của bộ 25 chuyên đề; bộ khác không có hai trang này thì chúng tự bỏ qua, sửa kịch bản trong `scripts/kich-ban/` cho hợp.
- Thử một trang bằng tay: `node "<skill>/scripts/chay-het.js" "<thư mục>" --giu` rồi mở địa chỉ nó in ra. Chụp ảnh: `thu-safari.js "địa chỉ;;;;anh.png"`.
- Cú pháp cho iOS 12: `node --expose-internals "<skill>/scripts/cu-phap.js" *.html *.js`, mọi dòng phải là `OK`.

**WebKit trên máy tính không bắt được lỗi vẽ của iPhone thật** (ví dụ thanh dính che câu hỏi). Sửa phần cuộn, thanh dính, hộp thoại thì nhờ người dùng mở trên iPhone và nói rõ là chưa thử trên máy thật.

## Một trang, trong trình duyệt

1. Chạy máy chủ tạm: `python -m http.server <cổng> --bind 127.0.0.1 -d "<thư mục dự án>"` (chạy nền), mở trong trình duyệt ở khung 360x640. Xong thì tắt.
2. Đặt `localStorage.setItem(CFG.khoa,'{"snd":false,"guided":1}')`, tải lại trang, rồi chạy nội dung `scripts/kiem-tra.js`. Cần `loi` rỗng, `cao` rỗng, `da_lam` bằng `tong`. Câu nằm trong `cao` nghĩa là phải cuộn màn hình: rút ngắn câu đó.
3. Chụp và xem: trang chủ, trang unit, danh sách, một câu trả lời sai, trang kết quả.
4. Xóa `localStorage`, tải lại và bấm qua hướng dẫn lần đầu; thử "Bỏ qua hướng dẫn" phải hiện lời nhắc chỉ vào nút dấu hỏi. Tải lại lần nữa và mở trang khác cùng địa chỉ: hướng dẫn **không được** tự hiện lại.
5. Nói rõ là chưa thử trên điện thoại thật nếu chưa thử.

## Trang thật sau khi đẩy lên

- GitHub Pages cập nhật sau khoảng nửa phút đến vài phút. So nội dung tải về với `git show HEAD:<file>` trước khi báo xong.
- Trang thật nối Firebase của lớp. Chỉ vào trang bài học qua `index.html?gia-lap`, chỉ xem `giao-vien.html`, **không gửi tin, không làm bài dưới tên học sinh**.
