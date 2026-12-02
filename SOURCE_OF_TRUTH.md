# Kho mã chính thức của GEOEASY

Ngày 03/12/2026, người dùng đã chọn **GEOEASY-WEB/main** làm nguồn cập nhật GitHub duy nhất.

| Mục | Giá trị đã chốt |
| --- | --- |
| Repository | https://github.com/dat0123xxx-ops/GEOEASY-WEB |
| Nhánh phát hành | `main` |
| Quyền truy cập hiện tại | Công khai, giữ nguyên theo lựa chọn của người dùng |
| Nguồn cho mọi cập nhật tiếp theo | `GEOEASY-WEB/main` |
| Worker Cloudflare | `geoeasy-v01`, giữ nguyên tên trong `wrangler.jsonc` |
| Repository Cloudflare cần kết nối | `dat0123xxx-ops/GEOEASY-WEB`, nhánh `main` |

## Kết quả đối chiếu

Snapshot kiểm tra trước khi ghi quy tắc này:

- Kho gốc ở `2d01f51a8514d830cdfd521d6080393a25274d11`, có 175 commit trong lịch sử `main`.
- Bản sao riêng tư `geoeasy-v01` ở `2d69baf02697618c282d77b723204c7d80363fc6`, có hai commit.
- Toàn bộ **412 file ứng dụng/tài nguyên trong `src` và `public` giống nhau**. Không có file riêng của bản sao cần chuyển về kho gốc.
- `wrangler.jsonc`, cấu hình pnpm, lockfile và Vite config giống nhau. Khác biệt gồm tên package của bản sao và hồ sơ dự án; kho gốc có đầy đủ lịch sử và chứng cứ hơn.

Chi tiết: [bản đối chiếu](handoff/evidence/github-canonical-2026-12-03/comparison.json).

## Quy trình cập nhật từ đây

1. Phát triển và kiểm tra trong checkout có `origin` trỏ tới `GEOEASY-WEB`.
2. Làm trên nhánh riêng, giữ thay đổi của người dùng, sau kiểm tra tích hợp về `main`.
3. Chỉ đẩy bản cập nhật GitHub chính thức lên `GEOEASY-WEB/main`.
4. Cloudflare lấy mã từ kho/nhánh này sau khi chuyển kết nối Git.

`geoeasy-v01` trên GitHub được giữ làm bản dự phòng trong thời gian chuyển kết nối; dừng cập nhật song song. Trong phiên này không xóa, lưu trữ hoặc đổi quyền repository đó. Tên Worker `geoeasy-v01` là tên dịch vụ Cloudflare, vẫn có thể dùng repository `GEOEASY-WEB` làm nguồn.

Remote kỹ thuật `sites` phục vụ bản xem trước Sites đang có; nó không phải một repository GitHub khác. Giữ định danh Site và quyền truy cập hiện hành khi dùng quy trình Sites.

## Bước chuyển kết nối Cloudflare còn lại

Hiện chưa có bằng chứng đã chuyển kết nối trong tài khoản Cloudflare. Phiên làm việc có quyền GitHub nhưng chưa có kết nối quản trị Cloudflare để thay phần này.

Trên Worker hiện có `geoeasy-v01`:

1. Vào **Workers & Pages → geoeasy-v01 → Settings → Builds**.
2. Nếu Git Repository đang là bản sao, chọn **Disconnect** để ngắt Git build cũ, rồi **Connect** để chọn repository hiện có `dat0123xxx-ops/GEOEASY-WEB`, nhánh `main`. Giữ Worker hiện tại.
3. Nếu danh sách chưa có kho gốc, dùng **Manage** ở Git Repository để cấp cho ứng dụng Cloudflare GitHub quyền truy cập `GEOEASY-WEB`.
4. Dùng cấu hình sau, lưu và kiểm tra build của commit mới trên `main`.

| Thiết lập | Giá trị |
| --- | --- |
| Root directory | Gốc repository, chứa `package.json` và `wrangler.jsonc` |
| Build command | `pnpm run build` |
| Deploy command | `npx --yes wrangler@4.170.0 deploy --config wrangler.jsonc` |

Chỉ ghi đã chuyển xong khi bản dựng thành công từ `GEOEASY-WEB/main` và website phục vụ bản đó. Kiểm tra trang chủ, mở trực tiếp một đường dẫn bài học, Atlat và trang 3D. Đây là kiểm tra chuyển hosting, không thay thế nghiệm thu học thuật/thiết bị của dự án.

Quy trình kết nối/ngắt Git của Cloudflare: [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/), [GitHub integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/).
