# U68 — baseline và nghiên cứu hiệu năng GEOEASY

Ngày 18/11/2026, UTC. Phạm vi: đọc checkout và đo bản `dist` có sẵn; không sửa ứng dụng/Git, không build, cài gói, mở browser/headless hoặc deploy. Đã đọc `AGENTS.md`, `START_HERE.md`, trạng thái, roadmap, technical và hồ sơ tích hợp skill. Đây là nghiên cứu byte/import/GLB; không chứng nhận tốc độ thiết bị yếu, FPS hoặc nghiệm thu trình duyệt.

## Những việc nên làm trước

1. **Gỡ truy cập nội dung đầy đủ chỉ để lấy tên bài ở Atlat/địa cầu.** `G01MapPage.tsx:22,45–46` và `EarthExplorePage.tsx:8,16` import tĩnh `getLessonDetailContent`; các banner chỉ dùng `grade`, `title`, `lessonId`. Thay bằng metadata `getLessonById` đã có trong entry, ánh xạ `id` sang `lessonId` khi cần. Hai route đang kéo thêm ba chunk `lessonData + learningContent + visualLearning`: **2.836.339 B raw / 717.671 B gzip9 / 536.384 B Brotli11**. Đây là số byte của các chunk ứng viên loại khỏi dependency closure, chưa phải kết quả build sau sửa. Giữ fallback `from`/`lessonId`, chữ hoa–thường, query, breadcrumb và đường quay về.
2. **Dùng index nhẹ cho badge minh họa trên trang lớp.** `GradePage.tsx:26,347` gọi `getVisualLesson(id)` chỉ để quyết định có hiện badge. Call này kéo toàn bộ `visualLearning` **381.334 B raw / 102.219 B gzip9 / 84.761 B Brotli11**. Một tập ID/metadata sinh từ 196 spec, kiểm đối chiếu tập ID, sẽ giữ badge và không tải các bài tập của mọi lớp. Không thay bằng suy luận “mọi bài đều có minh họa” vì danh mục có thể thay đổi sau này.
3. **Tách tải ngân hàng theo lớp ở bài đọc/ôn tập.** `learningContent.ts` import tĩnh bảy JSON; `getAuthoredLesson` duyệt mọi bank. Chunk 2.446.244 B raw / **611.614 B gzip9** chiếm phần lớn cold JS bài đọc/ôn tập. Một bank theo lớp có proxy minified ESM **38.377–126.300 B gzip9**, cho thấy dư địa rõ. Cần loader bất đồng bộ và cache promise; chỉ tạo tên chunk bằng `manualChunks` không loại static imports hoặc giảm closure tải.

Hai việc đầu ít chạm logic học/ôn và có giá trị đo được ngay. Việc thứ ba cần tích hợp/thử hồi quy rộng hơn, đặc biệt khôi phục lượt ôn lớp khác URL hiện tại.

## Baseline đã giữ

- `U68-baseline-dist/`: bản sao toàn bộ `dist`, **59 file, 28.331.608 B**.
- `U68-baseline-inputs/`: nguồn và đầu vào kỹ thuật đã chụp trước thay đổi, không gồm dependency hoặc Git.
- `U68-baseline.json`: số byte từng file, hash, import graph tĩnh/động, closure từng route, ngân hàng và GLB.
- `U68-measure.mjs`: script tái lập chỉ đọc đầu vào và ghi JSON ra đường dẫn chỉ định.
- Tree SHA256 baseline: **`de56a9960b130c35508cfdd9457312601d4f5a18f1d11d61d1a689d109e5f7eb`**. Cách mã hóa: nối các dòng đường dẫn tương đối đã sắp xếp + NUL + số byte thập phân + NUL + SHA256 file + LF, rồi SHA256 toàn chuỗi.

`handoff/LATEST_RELEASE.json` và receipt chỉ Site **v49**, source `8a64f7e1f70a45da587625c71376211558bc95ef`. Archive ghi 60 file, gồm manifest và build. **15/15** hash đầu vào được bảo vệ trong hồ sơ U65–U66 khớp (bảy bank, baseline duyệt, index, visual aggregator, định nghĩa mô hình, dependency inputs và GLB). `dist` không chứa sourceCommit hoặc published manifest có hash từng file; do đó nhận diện v49 dựa trên hồ sơ local, chưa đối chiếu từng byte với live deployment/native archive. Tree hash mới cố định chính xác baseline đã đo; không thay thế archive hash trong hồ sơ phát hành.

## Phương pháp và giới hạn

Đọc `package.json`, `vite.config.ts`, `App.tsx` và built modules. Không có `es-module-lexer` cài sẵn; dùng **`rolldown/parseAst` sẵn trong dependency của Vite**, duyệt đầy đủ AST cho static import/export-from và dynamic import, gồm template literal không nội suy. Nhận diện preload index `__vite__mapDeps`; kiểm mọi target đã phát hiện tồn tại. Một dynamic import theo biểu thức `import(e.module)` nằm trong React Router không suy ra được tên file tĩnh; các route cụ thể của ứng dụng đều là string hoặc template không nội suy và được ghi đủ.

“Cold route JS” dưới đây là entry HTML + modulepreload + bao đóng static import của route `React.lazy` được chọn. Không cộng các route lazy khác. Tổng nén là **cộng kết quả nén từng file riêng**, gzip level9 và Brotli quality11 qua Node zlib, không nén chuỗi gộp. Đây là phép đo byte tái lập, không đo cấu hình `Content-Encoding`, cache/CDN hay số byte HTTP thực.

Không cộng font, logo, GLB, tile, ảnh, HTTP headers hoặc effect import sau mount vào bảng JS. CSS riêng nằm trong JSON; font và ảnh chỉ tải theo quyết định thực của trình duyệt. Không giả định browser đã fetch một dynamic import chỉ vì nó tồn tại trong graph. Ngược lại, effect có thể gọi import ngay sau mount, nên static floor cũng không phải tổng tải kết thúc trang.

## Cold route budgets

Đơn vị là byte, chưa làm tròn. Cột mục tiêu là **ngân sách đề xuất sau tối ưu**, không phải kết quả đã đạt hoặc cam kết thời gian. Đo lại cùng script trên output build mới trước công bố mức giảm.

| Route đại diện | JS raw | JS gzip9 | JS Brotli11 | Mục tiêu gzip9 |
| --- | ---: | ---: | ---: | ---: |
| `/` | 490.533 | 116.740 | 99.669 | ≤120.000 |
| `/cap-hoc/thcs` | 495.259 | 118.502 | 101.245 | ≤122.000 |
| `/lop/6` | 913.923 | 232.625 | 196.712 | ≤135.000 sau index badge |
| `/lop/6/geo6-b01` | 3.486.711 | 883.444 | 679.216 | ≤425.000 sau bank theo lớp |
| `/on-tap` | 2.984.516 | 743.503 | 561.868 | ≤280.000 khi chưa có lượt lưu |
| `/atlat/g01` | 3.542.654 | 897.656 | 691.182 | ≤200.000 sau gỡ nội dung khỏi metadata |
| `/trai-dat-3d` | 4.064.636 | 1.020.197 | 790.408 | ≤325.000 JS; GLB tính riêng |
| `/thu-vien-3d` | 527.140 | 129.156 | 110.741 | ≤135.000 |
| `/mo-hinh-3d/trai-dat` | 1.542.843 | 402.765 | 331.238 | ≤425.000 static |

Ngân sách bài đọc 425KB dùng lớp có bank lớn nhất làm dự phòng, chưa yêu cầu tách các visual renderer. Ôn tập có lượt lưu của lớp khác có thể cần **hai bank**; phải ghi ngân sách và số bank riêng cho trường hợp đó, không bỏ lượt lưu để đạt 280KB. Mục tiêu khởi điểm hợp lí khi hai bank khác lớp cần tải là ≤410KB gzip, cần kiểm lại sau build thực.

Entry chung chỉ có `index`, `createLucideIcon`, `curriculumData`: **116.740 B gzip9**. Three.js, Leaflet, bank và visual spec không có trong static entry. `App.tsx` **đã lazy tám nhóm route**, vì vậy không nên báo “thêm route lazy” là kết quả mới. Tổng mọi JS của toàn site là 4.887.012 B raw / 1.267.694 B gzip / 997.042 B Brotli; đây không phải homepage cold load.

CSS chung: 138.700 B raw /24.299 B gzip /20.605 B Brotli. Bài đọc có tổng 37.442 B gzip CSS, ôn tập 29.220, G01 33.054, mô-đun Earth 30.826. Giữ thứ tự cascade của bản sửa v38; không di chuyển CSS để giảm số byte nếu chưa giữ guard đó.

### Dynamic imports và tải tiếp sau mount

- Bài đọc có dynamic edge tới `EarthSystemsPanel`; khi chưa chọn `mo-hinh`, `LessonEarthModules` chưa render Panel. Không cộng Three/Panel vào bài đọc mặc định. Khi URL có `mo-hinh`, phải cộng closure Panel vì nó được mở.
- `EarthSystemsPage` import tĩnh Panel, nên `/mo-hinh-3d/trai-dat` luôn có Three/Panel trong closure. `EarthLessonFollowup` import động `lessonData` **ngay trong effect** nếu có `from` hợp lệ và không được truyền `detail`. Bản v49 có thể tải thêm ba chunk nội dung ~717.671 B gzip sau mount. Đổi import tĩnh sang động mà effect vẫn gọi ngay chỉ chuyển thời điểm, không loại số byte.
- `EarthExplorePage` gọi loader GLB sau khi chunk React tải xong. GLB22MB là request effect riêng, không xuất hiện trong static JS graph. Không được diễn giải bảng JS như tổng băng thông để mô hình sẵn sàng.
- G01 tải tile Esri theo view; số tile/byte phụ thuộc viewport, DPR, zoom, vùng và cache. Chưa có phép đo network nên không gán ngân sách tile giả.

## Gợi ý thiết kế bank/spec loader

Giữ nguyên bytes bảy JSON và dữ liệu spec; đổi đường tải/điểm lắp ghép. Bảng dưới đo `export default` từ chính JSON qua esbuild đang cài, UTF-8, minify ESM; **không phải chunk Vite sau thay đổi**.

| Lớp | Bài | MCQ | Case | Proxy raw JS | Proxy gzip9 | Proxy Brotli11 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 6 | 31 | 55 | 8 | 267.957 | 68.059 | 56.563 |
| 7 | 21 | 39 | 8 | 277.622 | 73.619 | 60.397 |
| 8 | 14 | 25 | 8 | 145.680 | 38.377 | 32.789 |
| 9 | 24 | 38 | 8 | 339.879 | 84.027 | 68.750 |
| 10 | 40 | 72 | 8 | 415.120 | 101.905 | 84.177 |
| 11 | 31 | 52 | 8 | 477.682 | 125.280 | 99.499 |
| 12 | 35 | 59 | 8 | 522.299 | 126.300 | 101.380 |

`getLessonById` tìm được lớp từ ID chuẩn trước khi mở bank. Có thể tách hàm lắp `LessonDetailContent` nhận bank/spec làm đầu vào, tách loader browser khỏi module đồng bộ dùng cho công cụ/SSR, và cache promise theo lớp. Xóa cache promise khi reject để thử lại; ngăn response lớp trước đè lớp vừa chọn. Dynamic import thường không hủy được request đã phát đi, nên vẫn cần bỏ qua kết quả stale.

Tách chunk ưu tiên giảm cold load theo nhu cầu. Người truy cập toàn bộ bảy lớp có thể tải tổng số byte hơi lớn hơn do mất nén xuyên bank và thêm wrapper; không nên lấy tổng kích thước mọi file làm chỉ số duy nhất.

Mọi browser importer của `GRADE_LEARNING_CONTENT` phải được xét: `ReviewPage` và `ReviewSetup` cùng import aggregator. Chỉ sửa bài đọc vẫn để ôn tập tải all banks. Khôi phục lượt ôn hiện dùng `readReviewSession(allBanks)` để kiểm dữ liệu; cần xác định lớp lưu trước, tải bank đúng lớp rồi chạy đầy đủ validation cũ. Giữ schema, storage keys, bankVersion, seed/thứ tự đề, deadline và behavior bộ nhớ lỗi. Chưa có thiết kế/refactor được nghiệm thu trong nghiên cứu này.

`visualLearning.ts` gom spec của mọi lớp và dựng `VISUAL_LESSONS`/Map ngay lúc module chạy. Bước tiếp có thể tách getter theo lớp hoặc theo lesson kind, giữ index ID riêng; mọi xuất khẩu học liệu vẫn có bản đồng bộ phục vụ audit nếu cần. Giữ nguyên 196 spec, exercise, hint, source và trạng thái duyệt. Không đổi lời/đáp án để làm chunk nhỏ hơn. Đặt tên chunk không thay dependency graph thì tất cả vẫn bị fetch.

## GLB: chi phí chính nằm ở JPEG

`assets/geoeasy/earth.glb` SHA256 **`d16a9e05c6d8b8d66cf66edc560bd8f012e6480b2873a30f06086d0e13b689fa`**, giống hash U65/U66.

| Thành phần | Giá trị |
| --- | ---: |
| GLB toàn bộ | 22.669.004 B |
| JSON chunk | 2.476 B |
| BIN chunk có padding | 22.666.500 B |
| JPEG nhúng, 8192×4096 RGB | 22.492.705 B; **99,2223%** GLB |
| Các bufferView hình học | 173.792 B; **0,7667%** GLB |
| Mesh/material/texture | 1 / 1 / 1 |
| Vertex / index / tam giác | 3.223 /17.664 /5.888 |

Ảnh SHA256 **`f756869160529f667bbaf1316ce436a355d29d0b4b8a418eb141f79fe56b4f4f`**. RGBA8 ở độ phân giải gốc tính ra 134.217.728 B =128MiB; cộng chuỗi mip lý tưởng ~178.956.971 B ≈170,7MiB. Đây là **phép tính kích thước**, không phải số VRAM thực. Chưa đo decoder, bản sao trong RAM, `MAX_TEXTURE_SIZE`, resize của Three, định dạng GPU hoặc cấp phát driver.

Nén geometry tối đa chỉ tác động 0,77% file trước chi phí decoder; không giải quyết request22MB. Đổi chỉ số uint32 sang uint16 có thể giữ giá trị chính xác, tiết kiệm lý thuyết 35.328 B (~0,156% tổng GLB), nhưng chưa tạo candidate và lợi ích thấp. Không đề xuất đổi/downsample/recompress JPEG, KTX2 hoặc geometry quantization trong phạm vi giữ nguyên texture và hiệu chuẩn hiện tại. Ảnh JPEG chỉ có APP0 dài18B trước SOF; chưa có dấu hiệu metadata lớn cần loại.

`asset.extras` ghi **Akshat**, nguồn Sketchfab `earth-41fc80d85dfd480281f21b74b2de2faa`, giấy phép **CC-BY-4.0**. Material yêu cầu `KHR_materials_pbrSpecularGlossiness`; compatibility plugin hiện ánh xạ texture sang `MeshStandardMaterial`. Giữ nguồn/credit/giấy phép, texture và cách ánh xạ đó khi tối ưu tải.

## Render loop và cache đã đối chiếu

Root phụ trách thay đổi kỹ thuật phần này; các điểm dưới là quan sát baseline:

- `EarthModel.ts:19,84–95`: cache chỉ chứa GLTF **đã hoàn tất**, chưa chia sẻ promise đang tải. Hai lời gọi trước khi resolve vẫn đi vào loader; Three FileLoader/browser có thể tự gộp một phần request, nhưng chưa đo nên không khẳng định đã có hai download HTTP. Chia sẻ promise tránh chạy nhiều chu trình load/parse cấp ứng dụng; giải phóng listener lỗi/retry đúng vòng đời.
- `EarthViewer.tsx:340–428`: init chờ GLB xong rồi gán refs/thêm scene và khởi động RAF; cleanup có thể chạy trong lúc đang chờ. Cần token/flag hủy stale để init cũ không ghi state/tạo loop sau unmount hoặc retry. Scene clone dùng chung geometry/material/texture; không dispose tài nguyên cache dùng chung theo từng viewer.
- RAF tự gọi liên tục kể cả tắt autoRotate, không có guard visibility/intersection trong EarthViewer; DPR cap2 và `high-performance`. Điều khiển damping cần draw thêm cho tới ổn định; guard giảm motion không được làm mất phản hồi thao tác. Resize, camera và navigation phải vẫn yêu cầu draw khi không autoRotate. Không gán mức tiết kiệm pin/FPS khi chưa đo.
- `EarthScene.tsx` của bốn mô-đun **đã có** requestDraw, IntersectionObserver, document.hidden, reducedMotion, DPR cap1,7 và software fallback. Không mô tả đây là toàn site đều thiếu visibility; ưu tiên chỗ chưa có là EarthViewer. Mỗi scene builder có cost riêng nhưng chưa đo thời gian CPU/GPU.

## Tái lập và bước tích hợp

Baseline đã chụp; chạy lại không cần build:

```sh
node /workspace/work/u67-u68/U68-measure.mjs \
  --out /workspace/work/u67-u68/U68-baseline-repeat.json
```

Sau khi root tạo build mới theo workflow của root, có thể đo output đó với cùng script; lệnh đo dưới đây **không chạy build**:

```sh
node /workspace/work/u67-u68/U68-measure.mjs \
  --dist /workspace/sites/geoeasy/dist \
  --inputs /workspace/sites/geoeasy \
  --out /workspace/work/u67-u68/U68-after.json
```

Khi dùng candidate, trường `baselineIdentity` vẫn chứa **tham chiếu release trong metadata**; không được đọc là candidate đã phát hành v49. So sánh file/closure/bank hashes và graph mới. Khi đổi cách đặt tên chunk, script chọn route theo prefix hiện tại; điều chỉnh mapping nếu đổi tên route module.

Tích hợp nên giữ hash bank/visual spec/GLB/logo/font/OFL và guard CSS, chạy typecheck/test/build theo root. Kiểm hồi quy URL `from`, `lessonId`, badge196bài, bài sai lớp/alias, ôn tập đang lưu khác lớp và loading/error/retry. Với browser được hỗ trợ sau này, cần đo cold/warm cùng viewport375px và desktop, thao tác 3D/đổi tab/đổi route khi đang tải, reduced motion, timer lưu trữ, WebGL và network thật. Hiện không có `cua_repl`; nghiên cứu này không cài browser thay thế và không tạo số thiết bị yếu giả.

Đã kiểm `node --check` và chạy đo **hai lần**; JSON giống hoàn toàn ngoài `createdAt`. Hash **59/59** file snapshot đúng, mọi static target/dynamic target xác định được/preload target tồn tại, tám route dynamic cụ thể được nhận diện. Lúc xác minh 02:14:47UTC, cả59file `dist` checkout vẫn khớp snapshot. Kết quả ở `U68-validation.json`; không chạy kiểm thử ứng dụng/build/browser hoặc thao tác Git trong nghiên cứu này.
