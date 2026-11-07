# GEOEASY

Nền tảng học Địa lí trực quan dành cho học sinh lớp 6–12, triển khai từ bản GEOEASY FrostedGlass 1.1 được cung cấp.

## Chạy cục bộ

Yêu cầu Node.js tương thích với Vite 8 và pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Kiểm tra và tạo bản phát hành

```sh
pnpm typecheck
pnpm test
pnpm build
```

Ứng dụng React/Vite tĩnh, không cần API key. Kết quả build nằm trong `dist`. Sites dùng cấu hình trong `.openai/hosting.json`.

Logo và mô hình GLB được lưu trong `public/assets/geoeasy`. Bản đồ nền Atlat tiếp tục dùng nguồn Esri theo cấu hình và ghi nguồn có sẵn. Tiến độ học tập, tùy chọn bản đồ và giao diện sáng/tối được lưu trên thiết bị.

Danh mục bài học, trạng thái nội dung và các ghi chú kiểm chứng được giữ theo bản nguồn; nhiều bài đang có khung nội dung chờ biên soạn.
