# Chạy được trên iPhone cũ

Học sinh và người dùng còn dùng iPhone cũ (máy đã gặp lỗi thật chạy iOS 15.8, mở link trong Messenger). Một cú pháp lạ làm hỏng cả trang, nên trong mọi file JS và HTML:
- Không dùng `?.`, `??`, `??=`, trường trong class, `inset`, `:has()`, `clamp()`, `aspect-ratio`. Viết theo ES2019.
- **Mã của trang bọc trong `(()=>{ … })();`, không bọc trong khối `{ … }` trần.** Ở Safari 15, hàm khai báo bằng `function` trong khối đó có thể không thấy `const` của khối ("Can't find variable: XEM"), trang trắng xóa trên iPhone iOS 15.8 dù Chrome chạy tốt.
- **Chrome giả máy cũ không đủ, phải thử bằng nhân Safari thật** trước khi nói đã chạy trên iPhone: xem `kiem-tra.md`.
- **Thanh dính (`sticky`) không dùng `box-shadow` khổng lồ cắt bằng `clip-path`.** iPhone thật không cắt khi thanh đang dính nên bóng che hết câu hỏi lúc cuộn. WebKit trên máy tính không tái hiện được lỗi này, phải nhìn trên máy thật.
- iOS 11 không có `.flat()`, `.flatMap()` và `gap` trong lưới (chỉ hiểu `grid-gap`). Dùng hàm mới nào thì tra nó có từ Safari mấy.
- Trang hỏng lúc vẽ thì `may-cu.js` hiện bảng "Trang chưa chạy được trên máy này" kèm phiên bản iOS và lỗi. Xin người dùng ảnh bảng đó.
- `may-cu.js` bù `<dialog>`, `gap` của flex và lưới, `.at`, `.flat`, `.flatMap`, `replaceAll`; `dung.py` và `trang-chu.py` tự chèn vào trang. Firebase giữ ở bản 9.23.0, bản mới hơn không chạy trên iOS 12.
- Thử thêm ở khung 375x553 (vùng nhìn thấy của iPhone 6).
