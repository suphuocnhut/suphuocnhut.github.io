# Thư viện bài viết

Dùng Ruby 3.3, Bundler và Jekyll 4.3. Từ thư mục gốc, chạy `bundle install` rồi `bundle exec jekyll serve` để đọc tại `http://localhost:4000/phap-hoc/`. Lệnh `bundle exec jekyll build` xuất website tĩnh vào `_site/`. Trình sinh danh mục trong `_plugins/library.rb` cần chế độ build Jekyll thông thường. Khi xuất bản lên Pages, build trước rồi triển khai thư mục kết quả bằng Actions. Chế độ Jekyll safe của Pages bỏ qua plugin này.

## Thêm bài

Tạo một tệp Markdown trong `_articles/<chuyên-mục>/<tên-đường-dẫn>.md`. Tên thư mục và tên tệp xác định URL, nên giữ ổn định khi đổi tiêu đề. Các chuyên mục hợp lệ nằm trong `_data/sections.json`. Pháp Học tổng hợp hai thư mục con. Ví dụ cấu trúc đầu tệp:

```yaml
---
title: "Tiêu đề đã duyệt"
section: phap-hoc/bai-giang-phap
year: 2025
topics: [Upakkilesa]
description: "Trích nguyên văn từ bài."
---
```

Đặt nguyên văn bên dưới. Chỉ nhập năm có căn cứ, có thể bỏ năm, chủ đề và trích đoạn. Khi thiếu trích đoạn, thư viện lấy phần mở đầu. Markdown cho phép giữ khối HTML gốc cho kệ, Lời bình và danh sách đánh số tiếp nối. Trang danh mục chứa tối đa 20 bài, xếp theo năm giảm dần rồi theo tiêu đề. Bộ lọc áp dụng cho toàn bộ chuyên mục, kể cả các trang sau.

Dữ liệu tìm kiếm toàn văn được sinh khi build, chia tối đa 64 bài mỗi tệp và chỉ tải khi dùng tìm kiếm. Trình duyệt giữ dữ liệu trong bộ nhớ trong lúc mở trang. Khi kho bài tăng lớn, dung lượng tải lần đầu phụ thuộc tổng độ dài bài. Đo lại với bản thảo thật ở giai đoạn tìm kiếm nâng cao.

## Biên tập và xem thử

`admin/config.yml` chứa cấu hình Decap cho bảy thư mục bài, nhắm tới nhánh phát triển. Giai đoạn 4 sẽ thiết lập đăng nhập GitHub/OAuth, quyền biên tập, giao diện quản trị và duyệt bài.

Sau mỗi bản build, chạy `python3 script/preview.py` để cập nhật bản xem thử tĩnh trong `_review/` trên nhánh phát triển. Các liên kết của bản này trỏ tới tệp HTML cụ thể để có thể xem qua máy chủ tệp tĩnh. Bản xem thử không tham gia bản build xuất bản.
