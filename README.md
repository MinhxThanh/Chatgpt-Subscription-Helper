


# ChatGPT Plus Subscription Helper

Tiện ích mở rộng dành cho Google Chrome, giúp hiển thị một bảng công cụ nổi trên `chatgpt.com` và `chat.openai.com` để tạo link thanh toán ChatGPT Plus theo quốc gia, tiền tệ và mã khuyến mãi.

<div align="center">
  <a href="https://www.facebook.com/share/r/1CiVXyMKW8/" target="_blank">
    <img src="https://img.shields.io/badge/Facebook-Xem%20bài%20viết-1877F2?style=for-the-badge&logo=facebook&logoColor=white" alt="Xem bài viết Facebook" />
  </a>
</div>

## Demo Và Ủng Hộ

| Ủng hộ tác giả | Video demo |
| --- | --- |
| <img src="public/TCB-QR.jpg" alt="TCB QR Donate" width="220" /><br><br><div align="center"><a href="https://www.buymeacoffee.com/mr.thanh" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;" ></a></div> | <video src="https://github.com/user-attachments/assets/8a05cc3e-892f-4705-8840-651f7d167339" controls width="420"></video> |


## Yêu Cầu

- Google Chrome
- Node.js và npm
- Tài khoản ChatGPT đã đăng nhập

## Cài Đặt Từ Mã Nguồn

1. Cài đặt các thư viện cần thiết:

   ```bash
   npm install
   ```

2. Build tiện ích:

   ```bash
   npm run build
   ```

3. Mở trang quản lý tiện ích của Chrome:

   ```text
   chrome://extensions
   ```

4. Bật **Developer mode** ở góc trên bên phải.

5. Nhấn **Load unpacked**.

6. Chọn thư mục `dist` vừa được tạo trong project này.

Sau khi hoàn tất, tiện ích sẽ được cài đặt vào Chrome.

## Cách Sử Dụng

1. Mở [https://chatgpt.com](https://chatgpt.com) bằng Google Chrome và đăng nhập tài khoản ChatGPT.

2. Nhấn nút màu xanh ở góc dưới bên phải màn hình.

3. Chọn **Quốc gia / Khu vực** và **Tiền tệ**.

4. Giữ bật **Dùng Campaign 1 Tháng Miễn Phí**, hoặc tắt tùy chọn này để nhập mã khuyến mãi khác.

5. Nhấn **Tạo Link Thanh Toán Plus**.

6. Nếu tạo thành công, tiện ích sẽ mở trang thanh toán trong tab mới và hiển thị link trong bảng công cụ.

## Phát Triển

Chạy môi trường phát triển:

```bash
npm run dev
```

Build bản dùng cho Chrome:

```bash
npm run build
```

Các file extension để nạp vào Chrome sẽ nằm trong thư mục `dist`.

## Cấu Trúc Project

- `public/manifest.json`: Manifest của Chrome extension
- `public/background.js`: Mở ChatGPT khi nhấn icon extension
- `src/content.jsx`: Chèn giao diện React vào trang ChatGPT
- `src/App.jsx`: Nút nổi và trạng thái mở/đóng bảng công cụ
- `src/Panel.jsx`: Form chọn quốc gia, tiền tệ và logic tạo checkout
- `src/data.js`: Danh sách quốc gia và tiền tệ
- `src/styles.css`: Giao diện của tiện ích

## Lưu Ý

- Tiện ích chỉ chạy trên Google Chrome.
- Tiện ích chỉ hoạt động trên `https://chatgpt.com/*` và `https://chat.openai.com/*`.
- Tiện ích sử dụng phiên đăng nhập ChatGPT hiện tại trong trình duyệt để tạo link thanh toán.
- Nếu ChatGPT thay đổi API thanh toán nội bộ, tiện ích có thể cần được cập nhật.
