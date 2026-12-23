# Phát hành GEOEASY từ một nguồn GitHub

Nguồn duy nhất: https://github.com/dat0123xxx-ops/GEOEASY-WEB, branch main.
Worker Cloudflare giữ tên geoeasy-v01. Bản sao GitHub geoeasy-v01 không tiếp tục cập nhật. Site riêng hiện có giữ nguyên project ID và quyền truy cập để xem bản thử.

## Trước phát hành

1. Làm trên nhánh riêng và chạy `pnpm run typecheck`, `pnpm test`.
2. Tích hợp commit đã kiểm tra vào main. Bản phát hành phải được dựng sau khi commit, từ cây mã sạch.
3. Chạy `pnpm run build`, rồi `pnpm run release:check`. Lệnh kiểm từ chối dirty build, file bị thay đổi/mất/thừa, hash sai hoặc đường dẫn không hợp lệ.
4. dist/release.json chứa full commit, thời gian UTC và hash từng tài nguyên. Chỉ dùng `--allow-dirty` khi rà bản cục bộ; không dùng để chốt phát hành.

Workflow `GEOEASY quality and build` chạy khi push/pull request vào main: pnpm11.25/Node24, frozen install, typecheck, tests, build và kiểm manifest. Artifact dist+hosting manifest giữ7ngày. Workflow không có token Cloudflare và không tự đổi kết nối Git hay audience.

## Cloudflare — kết nối tài khoản còn chờ xác minh

Trong Worker hiện có: Workers & Pages → geoeasy-v01 → Settings → Builds. Chọn repository GEOEASY-WEB, production branch main; nếu danh sách thiếu kho thì cấp kho gốc trong quyền GitHub App Cloudflare. Giữ Worker và domain hiện có.

- Root: gốc repository.
- Build command: `pnpm run typecheck && pnpm test && pnpm run build && pnpm run release:check`
- Deploy command: `npx --yes wrangler@4.170.0 deploy --config wrangler.jsonc`

Các cấu hình wrangler assets-only/SPA và allowBuilds workerd đã có. Chỉ ghi nối xong khi nhật ký build trỏ tới đúng GEOEASY-WEB/main/commit và website phục vụ chính commit đó. Kiểm tra Actions không thay thế bước này.

## Sau phát hành

Dùng origin công khai của Cloudflare, có dấu / cuối, không dùng URL bài học:

```sh
GEOEASY_EXPECT_COMMIT=<full-commit> node scripts/release.mjs live https://<domain>/
```

Hoặc chạy Actions → Check published GEOEASY → Run workflow, điền site_url và full commit. Công cụ kiểm release.json,5đường dẫn SPA và hash các tài nguyên đầu trang. Nó bắt cả trường hợp thiếu asset nhưng SPA trả HTML200. Tính năng giọng nói đã được gỡ theo yêu cầu ngày19/12/2026, không còn yêu cầu các tệp giọng đọc trong bản phát hành. Endpoint riêng tư/đăng nhập không được xem là đã đạt nếu lệnh trả401/HTML.

Tiếp tục thử trên browser thật: bài học không còn bảng Nghe bài, mở khóa kiến thức, Atlat,3D,menu và ô nhập. Ghi kết quả/thiết bị/commit vào phiếu; không biến kiểmCPU thành bằng chứng thiết bị.

## Quay lại bản ổn định

Trước hết ghi commit/URL/lỗi hiện tại và bản đã nghiệm thu gần nhất. Trên nhánh sửa riêng, dùng git revert cho commit lỗi, xử lý xung đột, kiểm tra rồi tích hợp main như một cập nhật mới. Không force-push hoặc reset lịch sử main. Khi Cloudflare nối Git, bản sửa sẽ qua cùng pipeline; kiểm lại release.json và các đường dẫn.

Nếu cần khôi phục nhanh bản Worker đã phát hành, dùng phiên bản đã xác minh trong lịch sử Cloudflare, rồi đồng bộ sửa nguồn main ngay sau đó. Bản Sites dùng đúng saved version trong lịch sử Site, giữ project ID/audience. Thao tác rollback production chỉ thực hiện khi có lỗi cụ thể và phạm vi đã được giao; hồ sơ này không thực thi rollback.
