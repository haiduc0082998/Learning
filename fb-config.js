/* Cấu hình Firebase (công khai theo thiết kế của Firebase – apiKey KHÔNG phải khóa bí mật; dữ liệu được bảo vệ bằng Firestore Security Rules trong firestore.rules).
   Dự án: checkpoint-3082a, web app “learning”. Để trống projectId = tắt tài khoản (trang vẫn chạy, đồng bộ bằng mã/tệp). */
window.L2_FB={
  apiKey:'AIzaSyBeF8pKilvOpuFYGSkFriAuBc9m7z4fyPw',
  authDomain:'checkpoint-3082a.firebaseapp.com',
  projectId:'checkpoint-3082a',
  storageBucket:'checkpoint-3082a.firebasestorage.app',
  messagingSenderId:'630085177317',
  appId:'1:630085177317:web:d1db40c448b4c0ada3a90c',
  sdk:'13.5.0'
};
/* Gói miễn phí (tài khoản thường chưa được cấp quyền mở rộng). Admin cấp quyền: de (đề không giới hạn), thithu (thi thử không giới hạn), sau (xem sâu). */
window.L2_GOI={deMienPhi:3,thiThuMoiNgay:1,khoaLoiGiai:true};
