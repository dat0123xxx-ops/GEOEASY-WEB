# U66 — Kiểm toán liên kết bài học, Atlat, minh hoạ và mô hình

Chạy cuối: **18/11/2026, 01:49 UTC**, với nguồn cục bộ sau ba sửa chữa do root thực hiện. Agent kiểm toán chỉ đọc `/workspace/sites/geoeasy`; chỉ tạo tệp `U66-*` trong `/workspace/work/u65-u66`. Không sửa ứng dụng, Git hoặc triển khai. Đã đọc `AGENTS.md`, `START_HERE.md`, `handoff/CURRENT_STATE.md`, `ROADMAP.md`, `TECHNICAL.md` và phạm vi U66/U67 trong `UPDATE_SEQUENCE_2026-11-13.json`.

**Kết quả cuối: không còn lỗi đích liên kết được sinh trong phạm vi kiểm tra.** Hai lỗi mất ngữ cảnh ở chuyển hướng và một nhãn mô hình sai đã được root sửa, kiểm lại bằng hàm thuần/SSR. Chưa nghiệm thu trình duyệt, tile bản đồ hoặc WebGL.

## Phát hiện và trạng thái

| ID | Mức độ/phạm vi | Bằng chứng trước sửa | Tái hiện và ảnh hưởng | Kiểm lại sau sửa |
| --- | --- | --- | --- | --- |
| U66-L01 | Nhỏ, tương thích URL cũ | `src/App.tsx:58` trước sửa: alias `kham-pha-3d` dùng `<Navigate to="/trai-dat-3d" replace />`. Chuỗi `to` không mang search/hash. | Mở `/kham-pha-3d?from=geo6-b01` chuyển sang `/trai-dat-3d`, mất `from`, nên trang địa cầu không có đường quay lại bài. Không có liên kết hiện hành được sinh tới alias này. | Đã sửa ở `App.tsx:28–30,64` và `utils/studyNavigation.ts:39–40`: `earthViewerAliasTarget` giữ search/hash; component chuyển tiếp `location.state`. Hàm thuần giữ đúng query và hash mẫu. Đây không phải thử history thật trong browser. |
| U66-L02 | Nhỏ, nội dung nhãn tính năng | `src/features/lessons/engine/LessonSimulationCard.tsx:35`: “Mô hình GLB Supabase chuẩn”; các nhãn “chính thức”, “Chuẩn hóa hệ quy chiếu”. Trong khi `earthModelConfig.ts:7` dùng `/assets/geoeasy/earth.glb`, `:37` vẫn `unverified`. | `/lop/6/geo6-b01` thực sự hiển thị card: `LessonDetailPage → LessonEngine:174 → LessonSimulationCard`. Danh mục chỉ bài này có `simulationId='trai-dat-3d'`. Vì vậy đây là nội dung đang chạy, không phải phát hiện từ dead code. | Root đã đổi nhãn thành “Địa cầu giản lược · chờ hiệu chuẩn” và lời mô tả học tập; SSR của bài không còn claim “Mô hình GLB Supabase chuẩn”. Không đụng camera/trục/zoom/GLB hoặc hiệu chuẩn thuộc U67. |
| U66-L03 | Nhỏ, URL có lớp sai nhưng mã bài hợp lệ | `src/features/lessons/LessonDetailPage.tsx:23` trước sửa dùng `<Navigate to={\`/lop/${grade}/${lessonId}\`} replace />`, bỏ search/hash. | `/lop/7/geo6-b10?mo-hinh=structure#section-earth-model` sửa lớp thành 6 nhưng mất yêu cầu mở mô hình và đích đọc. Không có liên kết được sinh sai lớp trong danh mục. | Đã sửa ở `LessonDetailPage.tsx:25` và `utils/studyNavigation.ts:42–44`: `canonicalLessonTarget` giữ query/hash, component chuyển tiếp state. Hàm kiểm đủ 196 mã, kể cả chữ hoa; mẫu trên mở đúng wrapper `section-earth-model` qua SSR. |

Các số dòng trước sửa được lấy khi đọc nguồn ban đầu; số dòng sau sửa được lấy trong lần kiểm cuối. `U66-links.json.sourceHashes` ghi SHA-256 của nguồn sau sửa, bảy bank và baseline.

## Phạm vi được kiểm

| Phần | Kết quả thực tế |
| --- | --- |
| Danh mục/bài/minh hoạ | 196 bài và 196 `VISUAL_LESSONS`; không phải 198. Tất cả 391 tham chiếu `sectionIds` của minh hoạ trỏ đúng mục hiện có của chính bài. |
| Hai chế độ bài | 392 markup SSR; 4.774 đích mục lục/nhánh hiện diện; không có ID DOM lặp trong mỗi markup. |
| Ôn theo bài | 196 URL `/on-tap?lop=…&bai=…`; SSR mỗi URL chọn đúng một checkbox; mỗi phạm vi có MCQ thực. Không kiểm lại bộ đếm giờ/khôi phục U65 trong đợt này. |
| Liên kết mô hình | Tên export thực tế là `EARTH_LESSON_MODULES`, gồm 26 cặp bài–mô hình thuộc **22 bài**; 34 tham chiếu mục SGK đều tồn tại. |
| Quy mô thư viện | 5 mô hình; 27 liên kết bài theo mô hình, **23 bài phân biệt**. Tổng 23 gồm 22 bài của bốn mô-đun và `geo6-b01` có địa cầu riêng. |
| Hành trình mô hình | Với đủ 26 cặp: kiểm URL ngoài bài, `from`, đúng module, link quay lại inline và mọi link followup tới bài/mục kiến thức/câu hỏi; hash thực sự tồn tại trong SSR đích. Wrapper inline nằm ngoài Suspense nên có thể kiểm độc lập việc WebGL chưa chạy. |
| Atlat G01 | Bài lớp 7 B1/B5/B9 lần lượt chọn `europe-physical`/`asia-physical`/`africa-physical` và giữ bài quay lại. Kiểm thêm 12 trạng thái query SSR, gồm lớp 6 B1/global, `from` độc lập, preset đổi vùng, thiếu/sai context và endpoint `/atlat/g01`. |
| Route | 532 URL nội bộ phân biệt lấy từ markup và các URL mô hình đều khớp route đã khai báo. Mọi URL bài được sinh có đúng mã bài/lớp. Danh sách route được đối chiếu `App.tsx`; không chạy BrowserRouter thật. |
| Context sai/thiếu | `unknown`, `__proto__`, `constructor` không được coi là lesson/preset G01; về global. Earth module `from` chỉ nhận bài thực sự có mô-đun; URL ngoài/ID không tồn tại không tạo link quay lại địa cầu. |

## Các hành vi đã xác nhận là chủ đích

- G01 giữ bài gốc trong `from` khi người học đổi preset. Ví dụ `from=geo7-b01&preset=asia-physical` có thể quan sát châu Á nhưng nút quay lại vẫn về Bài 1. Hai giá trị khác nhau ở đây không chứng minh query mismatch.
- `earthLessonHref` khi khám phá mô-đun bổ sung không thuộc bài sẽ quay về mô-đun hợp lệ đầu tiên của bài gốc; `getInlineEarthModule` chặn mở inline mô-đun ngoài liên kết. Đã kiểm 62 tổ hợp như vậy. `earthLearningFlow.test.ts` ghi rõ hành vi fallback này, nên không coi nó là lỗi.
- Trang địa cầu nhận `from` của mọi bài tồn tại, kể cả bài chưa có liên kết địa cầu trong danh mục. Return URL vẫn trỏ đúng bài; hiện không có liên kết được sinh để gán địa cầu mới cho các bài đó. Không tự bổ sung liên kết học liệu.
- Link bài liên quan trong trang mô hình mở đầu bài; link thư viện mở inline tương ứng. Các đích đều tồn tại. Không tìm thấy vòng lặp chuyển hướng tự động trong những chuỗi alias/canonical đã xét; các liên kết qua lại bài–mô hình là hành động người dùng.

## Tái lập

```sh
node /workspace/work/u65-u66/U66-run-audit.mjs > /workspace/work/u65-u66/U66-run.log 2>&1
```

Runner dùng esbuild đã cài sẵn của dự án, bundle `U66-audit.tsx` vào scratch, chạy Node SSR và ghi `U66-links.json`, `U66-geo6-b01-ssr.html`. Không cài phụ thuộc, không build `dist`, không viết vào nguồn ứng dụng. Mã thoát cuối `0`; `failures: []`. `U66-audit.bundle.mjs` là đầu ra tạm có thể tái tạo; chỉ cần lưu runner, TSX, report, JSON và log nếu đưa vào evidence.

SSR G01 **stub riêng import `leaflet` thành object rỗng**, CSS được bỏ khỏi bundle kiểm toán. Effects không chạy, vì vậy không khởi tạo Leaflet, tải tile, chạy WebGL hoặc kiểm sự kiện. Cách này chỉ chứng minh markup/banner/URL và lựa chọn ngữ cảnh. Nó không chứng minh map pan, preset click, browser history, điều hướng focus, thao tác 375 px/desktop, computed CSS, khả năng hiển thị tile hoặc chất lượng renderer.

Nguồn học thuật/bank, baseline, storage schema, route ID, Mono/CSS, camera/trục/zoom/GLB được giữ ngoài phạm vi sửa của agent kiểm toán. Root quản lí các sửa chữa ứng dụng, kiểm thử chung và phát hành.
