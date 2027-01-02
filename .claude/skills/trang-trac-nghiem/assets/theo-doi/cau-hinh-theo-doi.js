// Cấu hình Firebase của trang theo dõi (xem HUONG-DAN-THEO-DOI.md). Các giá trị này được phép công khai,
// dữ liệu được bảo vệ bằng luật đã dán trên Firebase (mẫu ở luat-firebase.json) chứ không phải bằng việc giấu cấu hình.
// Để null thì trang chạy thử: dữ liệu chỉ nằm trong trình duyệt của máy này.
window.TD_FIREBASE = null;
/* Ví dụ:
window.TD_FIREBASE = {
  apiKey: "...",
  authDomain: "ten-du-an.firebaseapp.com",
  databaseURL: "https://ten-du-an-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ten-du-an",
  appId: "..."
};
*/
// Trang theo dõi mở thẳng, không cần đăng nhập: ai có link cũng xem được. Đổi thành false (và dùng luật có email) thì phải đăng nhập Google.
window.TD_CONG_KHAI = true;
