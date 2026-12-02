# Sửa triển khai Cloudflare Workers — 03/12/2026

**Quy tắc hiện hành sau bản sửa:** người dùng đã chốt [GEOEASY-WEB/main làm nguồn GitHub duy nhất](../SOURCE_OF_TRUTH.md). Phần mô tả áp dụng ở hai kho bên dưới ghi việc đã làm trước quyết định đó; từ đây chỉ đưa cập nhật mới vào kho gốc. Chuyển Git connection của Worker Cloudflare sang kho gốc còn chờ thao tác trong tài khoản.

Theo yêu cầu thực hiện bản sửa từ nhật ký: Vite đã build thành công; `wrangler deploy` tự thiết lập Cloudflare Vite plugin rồi dừng ở `ERR_PNPM_IGNORED_BUILDS` do script `workerd` chưa được cho phép.

Bản sửa áp dụng ở cả `GEOEASY-WEB` và kho Cloudflare đã sao chép `geoeasy-v01`:

- Thêm `workerd: true` vào `allowBuilds`, giữ ba quyền hiện có.
- Thêm `wrangler.jsonc`: Worker `geoeasy-v01`, compatibility date `2026-12-02`, assets `./dist`, fallback `single-page-application` cho React Router. Đây là Worker phục vụ tài nguyên tĩnh, không thêm server entry hoặc Cloudflare Vite plugin.
- Bỏ qua `.wrangler/` trong Git để trạng thái CLI cục bộ không đi vào mã nguồn.

Không sửa ứng dụng/học liệu, `package.json`, `pnpm-lock.yaml`, Vite config hoặc `.openai/hosting.json`. Kho bản sao giữ tên package riêng `geoeasy-v01`; tên package là khác biệt được giữ lại khi so với kho gốc.

Kiểm chứng đã chạy:

- Cài mới bằng `pnpm install --frozen-lockfile`, pnpm `11.25.0`, thành công trong bản sao.
- Build thành công ở cả hai kho; 102 file trong `dist` có hash giống nhau.
- Wrangler `4.170.0` chạy `deploy --dry-run --config wrangler.jsonc` thành công ở cả hai kho, không chạy autoconfiguration hoặc cài adapter. Dry-run không phải xác nhận đã xuất bản trên Cloudflare.
- Không chạy lại bộ kiểm thử học liệu vì không sửa ứng dụng. Kết quả 492 kiểm thử của v85 vẫn là mốc trước đó, không được ghi thành lượt kiểm mới.

Cấu hình Cloudflare phù hợp:

| Mục | Giá trị |
| --- | --- |
| Worker name | `geoeasy-v01` |
| Root directory | Gốc repository chứa `package.json` và `wrangler.jsonc` |
| Build command | `pnpm run build` |
| Deploy command | `npx --yes wrangler@4.170.0 deploy --config wrangler.jsonc` |

Lệnh deploy cũ `npx wrangler deploy` cũng nhận cấu hình mới nếu chạy ở đúng root. Commit mới vào nhánh Cloudflare theo dõi có thể kích hoạt Git build. Nếu giao diện chưa tự chạy, dùng Retry deployment cho commit mới. Phiên sửa có quyền GitHub nhưng chưa có kết nối quản trị Cloudflare; trạng thái xuất bản thực tế cần ghi từ check/deployment hoặc dashboard, không suy từ dry-run.

Hai repository là hai lịch sử Git riêng, không tự đồng bộ do được sao chép. Bản sửa được áp dụng riêng và giữ lịch sử ở từng kho; không force push hoặc gộp đè mã. Native Sites vẫn là v85, không phát hành lại giao diện chỉ để thay cấu hình Cloudflare. Các trạng thái nghiệm thu/học thuật và dữ liệu học sinh giữ nguyên.

Bản sửa đã được đẩy vào `geoeasy-v01/main` tại commit `2d69baf02697618c282d77b723204c7d80363fc6`. Khi ghi hồ sơ, GitHub chưa trả check/status Cloudflare cho commit này; chưa có xác nhận production.
