# Vận hành GEOEASY V1 — mốc kiểm 24/11/2026

Web đang dùng: https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site — **Site v66**, source `4f379521fc8ede815f63d6fd1bd170a895f76ffb` (cập nhật 25/11). Quyền xem hiện dành cho chủ sở hữu; dùng cùng tài khoản ChatGPT khi mở liên kết. Không cần cài Codex Desktop để dùng hoặc nghiệm thu website.

Mốc này là bản đang kiểm V1, chưa phải xác nhận bàn giao cuối. `LATEST_RELEASE.json` là thông tin phát hành hiện hành; `SOURCE_SNAPSHOT.json` và phần bàn giao13/11 lưu mốc lịch sử. GitHub có thể có commit tài liệu sau source web; kiểm diff ứng dụng thay vì yêu cầu hai SHA luôn bằng nhau.

## Mở nguồn và kiểm

Kho nguồn: https://github.com/dat0123xxx-ops/GEOEASY-WEB — nhánh `main`. Chọn thư mục có package.json/AGENTS.md. Dùng Node24.x và pnpm11.25.0; phụ thuộc đã có và lockfile không đổi thì không cần cài lại.

```sh
npx --yes pnpm@11.25.0 install --frozen-lockfile
npm run typecheck
npm test
npm run build
npm run audit:review -- --output /tmp/geoeasy-review-bank.json
```

Build tạo `dist`. App dùng React/TypeScript/Vite/Tailwind/Three/Leaflet. Các luồng học hiện tại chạy tĩnh, không cần Gemini API key; `.env.example` còn mẫu starter. Không đưa thông tin xác thực thật vào Git, gói web hoặc báo cáo.

Khi làm việc local có thể dùng `npm run dev`. Trong môi trường Sites managed chỉ mở preview bằng công cụ browser được hỗ trợ khi có; thiếu cua_repl thì không cài browser hoặc tự tạo đường điều khiển khác. Các log CPU/SSR không thay phép thử trực quan.

## Lưu dữ liệu và lỗi thường gặp

- Tiến độ, đáp án/lượt ôn, lịch sử và thiết lập lưu theo trình duyệt và origin. Đổi browser/origin/localhost tạo vùng lưu khác; xóa dữ liệu trang có thể làm mất dữ liệu đã lưu.
- Nếu Storage lỗi, app giữ phần mới trong RAM và báo lưu tạm. Giữ trang mở khi cần tiếp tục; không coi RAM là bản lưu bền vững. Thử lỗi lưu bằng profile riêng, tránh dữ liệu học thật.
- GLB gốc22,7MB; lượt tải lạnh có thể lâu. Runtime dùng lại tệp trong cùng phiên SPA; tải lại toàn trang có hành vi cache của browser riêng. Ghi rõ cold/warm/cache/mạng khi đo.
- Atlat cần mạng để lấy tile Esri. Màn hình map không đủ tile khi mất kết nối phải được ghi vào ca thử; không suy kết quả từ SVG/SSR hoặc metadata nguồn.
- Fullscreen có thể bị browser từ chối. Địa cầu có thông báo và vẫn dùng trong trang; kiểm trên thiết bị thật theo checklist.

## Phát hành và hoàn nguyên

`origin` là GitHub; `sites` là kho managed của Site. Hai remote không tự đồng bộ. `.openai/hosting.json` giữ project `appgprj_6aeec6a1ed588191b4da481f7385b56e`, static.directory=`dist`.

Khi có sửa ứng dụng: làm nhánh riêng, kiểm phù hợp, lấy credential Sites mới cho đúng project và đối chiếu remote_url trước Git. Credential chỉ ở bộ nhớ/stdin; không dùng token Sites với GitHub. Push đúng source, dựng/đóng gói từ source đó, gọi native save/deploy owner-private và xác nhận version/source/deployment. Giữ cùng audience. Sau đó đồng bộ GitHub và ghi receipt. Đợt chỉ sửa hồ sơ không cần tạo phiên bản web mới.

Nếu cần hoàn nguyên, chọn saved version đã kiểm qua Sites và triển khai version đó, giữ quyền riêng. Hồ sơ v60 tại `evidence/u76-atlas-2026-11-24/release.json`; v61 tại `evidence/u77-globe-2026-11-24/release.json`. Dùng nguyên versionId do server trả về. Không force-push/viết lại lịch sử Git để thay thao tác deploy. Hoàn nguyên v60 sẽ bỏ các sửa giao diện U77, nên cần thử lại phần bị tác động.

## Nguồn, quyền sử dụng và bàn giao

Giữ logo, tám artwork Mono, fonts/OFL trong `public/assets/geoeasy/mono/fonts`. Mô hình Earth — Akshat/Sketchfab dùng CC BY4.0; link nguồn và giấy phép nằm trong hộp Thông tin mô hình và được giữ khi phát hành. Giữ attribution Esri và metadata Natural Earth trong Atlat. Đợt kiểm này xác nhận các tệp/ghi công hiện có, không phải thẩm định pháp lý mới.

16skill cục bộ đã có registry/healthcheck trong `handoff/skills`; thư mục `.agents` không nằm trong gói web, có thể cần nạp lại khi chuyển môi trường. Chọn theo tác vụ; không tự cài hook/provider hoặc chạy toàn bộ workflow. Đọc AGENTS.md và `LATEST_RELEASE.json` trước phiên mới.

Để chốt V1: hoàn thành checklist33case và6case thiết bị có người thử/browser/viewport/thời điểm/bằng chứng, xử lý lỗi phát hiện và kiểm lại. Hiệu chuẩn và duyệt học thuật theo dõi riêng; không tự chuyển `unverified` hoặc0provisional/196in_review chỉ để đạt hạn03/12.

Mốc v62 và đường hoàn nguyên về v61: `evidence/u86-globe-feedback-2026-11-25/release.json`. Hoàn nguyên về v61 bỏ bản sửa biểu tượng/màu phản hồi lưu và fullscreen; thử lại các thông báo tương ứng.
