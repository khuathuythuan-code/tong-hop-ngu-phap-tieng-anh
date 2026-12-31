// Cấu hình Firebase của trang theo dõi (xem HUONG-DAN-THEO-DOI.md). Các giá trị này được phép công khai,
// dữ liệu được bảo vệ bằng luật đã dán trên Firebase (mẫu ở luat-firebase.json) chứ không phải bằng việc giấu cấu hình.
// Đổi thành null thì trang chạy thử: dữ liệu chỉ nằm trong trình duyệt của máy này.
window.TD_FIREBASE = {
  apiKey: "AIzaSyALCZ7S9rTn_lSDz8tvK3nBO_DcMx9w6-8",
  authDomain: "ta-grade-9.firebaseapp.com",
  databaseURL: "https://ta-grade-9-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ta-grade-9",
  storageBucket: "ta-grade-9.firebasestorage.app",
  messagingSenderId: "990050775013",
  appId: "1:990050775013:web:92da2eb4390608facc090c"
};
// Trang theo dõi mở thẳng, không cần đăng nhập: ai có link cũng xem được. Đổi thành false (và dùng luật có email) thì phải đăng nhập Google.
window.TD_CONG_KHAI = true;
