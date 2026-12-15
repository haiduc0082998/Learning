# Phân quyền tài liệu chuyên sâu

## Quy ước

- Tài liệu thông thường luôn mở miễn phí.
- Chỉ nội dung được gắn `data-access-level="advanced"` mới yêu cầu quyền `chuyensau`.
- Với trang riêng, đặt thuộc tính trên phần tử gốc `.view`.
- Không gắn nhãn cho toàn bộ một môn học nếu trong đó còn có kiến thức cơ bản; hãy chia nội dung thành từng trang/chuyên đề riêng.

Ví dụ:

```html
<div class="view" data-access-level="advanced">...</div>
```

## Phạm vi đã đánh dấu

- C++ → Sổ tay Lập trình thi đấu → **Phần III · Chủ đề nâng cao**, chương 21–30. Mục lục hiển thị 🔒 Chuyên sâu.

Các phần C++ cơ bản và Phần I–II vẫn mở bình thường.

## Luồng xin quyền

Thành viên đăng nhập mở tài liệu chuyên sâu sẽ thấy nút yêu cầu quyền. Admin duyệt tại Tài khoản → Quản trị → Xin quyền chờ duyệt, hoặc cấp/bỏ quyền trực tiếp ở danh sách thành viên.

## Lưu ý bảo mật

GitHub Pages là website tĩnh và mã nguồn/nội dung JS công khai. Cơ chế hiện tại khóa giao diện và luồng sử dụng, **không thể giữ bí mật nội dung khỏi người tải mã nguồn**. Không lưu tài liệu mật trong JS công khai. Muốn bảo vệ thực sự, cần chuyển nội dung sang Firestore/Storage hoặc API riêng và kiểm tra quyền ở máy chủ.
