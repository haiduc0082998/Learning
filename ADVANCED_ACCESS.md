# Phân quyền tài liệu chuyên sâu

Tài liệu mặc định là tài liệu thông thường và mở miễn phí. Chỉ tài liệu có thuộc tính `data-access-level="advanced"` trên phần tử gốc `.view` mới yêu cầu quyền `chuyensau`.

Ví dụ:
```html
<div class="view" data-access-level="advanced">...</div>
```

Thành viên đăng nhập có thể gửi yêu cầu tại trang tài liệu. Admin duyệt trong Tài khoản → Quản trị → Xin quyền chờ duyệt hoặc cấp/bỏ quyền trực tiếp ở danh sách thành viên.

**Giới hạn bảo mật:** GitHub Pages là website tĩnh và nội dung JS công khai. Cơ chế hiện tại khóa giao diện/luồng sử dụng, không thể giữ bí mật nội dung khỏi người tải mã nguồn. Không lưu tài liệu mật trong JS công khai. Muốn bảo vệ thực sự, cần chuyển nội dung sang Firestore/Storage hoặc API riêng và kiểm tra quyền ở máy chủ.
