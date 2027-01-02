# Nối trang theo dõi học sinh với Firebase

Làm một lần, khoảng 10 phút. Gói miễn phí (Spark) là đủ, không cần thẻ.
Học sinh vào trang bài học như bình thường. Bạn mở `giao-vien.html` để theo dõi.

## 1. Tạo project
1. Vào https://console.firebase.google.com , đăng nhập bằng tài khoản Google của bạn, chọn tạo project. Tên tùy ý, Google Analytics không cần bật.
2. Trong project, bấm biểu tượng Web `</>` để thêm ứng dụng web, đặt tên tùy ý, không cần Hosting. Màn hình hiện đoạn `firebaseConfig`, để đó dùng ở bước 4.

## 2. Bật đăng nhập
Mở **Authentication**, bấm bắt đầu, rồi ở thẻ **Sign-in method** bật mục:
- **Anonymous**: cho học sinh, các em không phải tạo tài khoản, chỉ ghi tên.

Ở thẻ **Settings**, mục **Authorized domains**, thêm tên miền trang của bạn (dạng `ten-github.github.io`, không có `https://`).

## 3. Tạo database
1. Mở **Realtime Database** (không phải Firestore), tạo database, chọn vị trí Singapore cho nhanh, chọn chế độ khóa (locked).
2. Mở thẻ **Rules**, xóa hết rồi dán nội dung file `luat-firebase.json`.
3. Bấm **Publish**.

Luật này cho mọi người đọc, còn học sinh chỉ ghi được bài của chính mình. **Ai có link `giao-vien.html` cũng xem được tên, bài làm và tin nhắn của học sinh, và nhắn được dưới tên thầy.**

## 4. Dán cấu hình
Mở `cau-hinh-theo-doi.js`, thay `null` bằng phần trong ngoặc nhọn của `firebaseConfig`. Phải có dòng `databaseURL`; nếu thiếu thì chép địa chỉ ở đầu trang Realtime Database.
Các giá trị này được phép công khai, dữ liệu được bảo vệ bằng luật ở bước 3.

## 5. Thử
1. Đẩy lên GitHub, chờ trang cập nhật.
2. Mở `giao-vien.html`, không cần đăng nhập.
3. Dùng điện thoại mở trang bài học, ghi tên, làm vài câu. Panel phải hiện ngay.

## Hỏi thầy và chat
- Nút **Hỏi thầy** và bong bóng chat chỉ hiện khi luật trên Firebase đã có phần `chat`. Nếu bạn đã làm các bước trên từ trước: mở Realtime Database, thẻ **Rules**, xóa hết, dán lại nội dung `luat-firebase.json` rồi bấm **Publish**. Dữ liệu cũ giữ nguyên.
- Em bấm Hỏi thầy thì trang theo dõi hiện thông báo. Bấm vào thông báo để mở đúng câu đó, rồi bấm **Trình chiếu** nếu muốn chiếu lên bảng.

## Giả lập học sinh
- Bấm **Giả lập học sinh** trong trang theo dõi để tự làm bài như học sinh. Trang không hỏi tên, không gửi bài, tin nhắn hay câu hỏi nào lên trang theo dõi, và không đụng tên, tiến độ đã lưu trên máy.
- Khi đang giả lập, màn hình có viền cam. Bấm **Thoát** ở trang chủ hoặc **Thoát giả lập** ở trang bài học để về trang theo dõi. Mỗi lần vào giả lập là bắt đầu lại từ đầu.

## Cần biết
- Mỗi trình duyệt là một học sinh. Một em dùng hai máy sẽ thành hai panel; hai em dùng chung một trình duyệt sẽ chung một panel.
- Mất mạng thì bài được giữ trên máy học sinh (20 bài gần nhất) và tự gửi khi vào lại trang.
- Gói miễn phí cho khoảng 100 người mở trang cùng lúc.
- Kết quả do trình duyệt học sinh gửi lên, nên học sinh rành kỹ thuật vẫn có thể gửi kết quả giả. Phù hợp để theo dõi học tập, không phù hợp để thi lấy điểm chính thức.
- Trang lưu tên, bài làm và tin nhắn của học sinh. Nên báo cho phụ huynh, và xóa học sinh cũ trên Firebase: Realtime Database, thẻ Data, xóa mã của em đó trong cả `hs`, `bai` và `chat`.
