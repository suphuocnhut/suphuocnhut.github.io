# Phòng biên tập thư viện

Trang quản trị nằm tại `/admin/` trên bản dựng của nhánh `phase-2-phap-hoc`. Mở `/admin/?thu` để tập nhập bài trong bộ nhớ của trình duyệt. Tải lại trang sẽ kết thúc phiên thực hành.

## Công việc của biên tập viên

1. Đăng nhập bằng tài khoản GitHub cá nhân. Chọn một trong bảy mục nhập bài. Hai mục đầu nằm trong chuyên mục Pháp Học trên website.
2. Chọn tạo bài, nhập tiêu đề và nguyên văn đã được phép dùng. Chỉ ghi năm có căn cứ. Có thể thêm chủ đề, trích đoạn và ảnh bìa. Ô mô tả ảnh giúp người dùng trình đọc màn hình hiểu ảnh.
3. Lưu bản nháp. Mở quy trình biên tập, chuyển bài sang trạng thái chờ duyệt. Người duyệt đối chiếu bản gốc, dấu Pāḷi, số thứ tự, bài kệ, Lời bình và liên kết.
4. Khi bài đạt yêu cầu, người duyệt đánh dấu sẵn sàng rồi chọn xuất bản trong CMS. Thao tác này hợp nhất bài vào nhánh phát triển. GitHub Actions dựng và kiểm tra thư viện. Chủ website duyệt bản dựng trước khi đưa lên website chính thức.
5. Với bài cũ có định dạng đặc biệt, dùng chế độ văn bản gốc khi sửa. Chỉ thay đổi những đoạn đã được duyệt. Biểu mẫu dùng chung không có thao tác xóa bài.

## Kích hoạt tài khoản thật

Dùng site Netlify của chủ website để phục vụ trang quản trị từ nhánh phát triển. Có thể đặt thư mục xuất bản Netlify là `admin` rồi mở trang gốc của site đó. Trong trường hợp này, thư mục `admin` chứa sẵn các tệp tĩnh và không cần lệnh build. Site chính tiếp tục phục vụ bởi GitHub Pages.

1. Chủ tài khoản đăng ký GitHub OAuth App với trang chủ là URL site Netlify quản trị và callback `https://api.netlify.com/auth/done`. Trong cài đặt OAuth providers của đúng site Netlify, chọn GitHub và lưu Client ID và Client Secret. Giữ secret trong bảng quản trị nhà cung cấp.
2. Chủ kho mời 2–5 tài khoản GitHub cụ thể với quyền ghi. Mỗi người chấp nhận lời mời bằng tài khoản riêng. Với kho công khai, cấu hình CMS yêu cầu phạm vi `public_repo`.
3. Nếu yêu cầu bắt buộc người thứ hai xét duyệt, chủ kho cấu hình quy tắc nhánh phát triển để yêu cầu pull request, một phê duyệt và kiểm tra build. Quy trình trạng thái trong CMS tự nó không phân quyền người duyệt. Người duyệt có thể gửi review trên pull request ở GitHub trước khi hoàn tất trong CMS. Quyền ghi kho cũng áp dụng ngoài giao diện CMS, vì vậy cần quản lý quyền cập nhật nhánh chính riêng.
4. Kiểm tra bằng hai tài khoản: người thứ nhất tạo bản nháp, người thứ hai mở pull request và đối chiếu thay đổi. Có thể đóng bản nháp thử trước khi xuất bản.

[Tài liệu GitHub backend của Decap](https://decapcms.org/docs/github-backend/) · [Quy trình biên tập](https://decapcms.org/docs/editorial-workflows/)
