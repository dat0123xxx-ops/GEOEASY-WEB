Tài liệu lịch sử ngày 07/11/2026. Trạng thái hiện hành được ghi ở `../CURRENT_STATE.md` và `../../AGENTS.md`.

# GEOEASY — HỒ SƠ ĐỒNG BỘ DỰ ÁN

**Mốc cập nhật:** 07/11/2026  
**Dự án đích:** WEBSITE GEOEASY (ChatGPT Project)  
**Mục đích:** Bàn giao ngữ cảnh, dữ liệu, quyết định và trạng thái thực tế để các cuộc trao đổi tiếp theo không phải bắt đầu lại.  
**Phạm vi:** Tổng hợp nội dung cuộc trò chuyện và đối chiếu file mã nguồn ZIP, tài liệu hiện có. Đây **không phải bản chép nguyên văn toàn bộ chat**; muốn giữ nguyên từng tin nhắn, hãy di chuyển cuộc trò chuyện vào Project bằng giao diện ChatGPT nếu khả dụng.

## A. QUY TẮC VỀ NGUỒN SỰ THẬT

Thứ tự ưu tiên khi có mâu thuẫn:

1. **Trạng thái mã nguồn thực tế trong ZIP và kết quả kiểm thử mới nhất**.
2. **Kết quả nghiệm thu do người dùng trực tiếp xác nhận**.
3. Nguồn SGK, tài liệu học thuật, dữ liệu bản đồ có xuất xứ và phiên bản rõ ràng.
4. Hồ sơ tiến độ/bản quy hoạch đã viết trong cuộc trò chuyện.
5. Các prompt Google AI Studio: chỉ là yêu cầu thiết kế, **không chứng minh chức năng đã được triển khai**.

Mỗi lần sửa cần sao lưu, làm một phạm vi nhỏ, build/kiểm thử, so sánh trước–sau; không tự khẳng định "đã chạy/verified" nếu chưa có kết quả. Ưu tiên không phụ thuộc lại vào số lượt Google AI Studio khi ChatGPT có thể trực tiếp sửa ZIP nguồn.

## B. TẦM NHÌN SẢN PHẨM (ĐÃ THỐNG NHẤT)

- **Tên:** GEOEASY — nền tảng học Địa lí trực quan.
- **Đối tượng:** học sinh lớp 6–12; các lớp 6–9 chỉ lấy phần Địa lí của môn Lịch sử và Địa lí.
- **Bộ sách:** *Kết nối tri thức với cuộc sống*.
- **Quy mô khởi đầu mong muốn:** 100–500 học sinh; ưu tiên miễn phí hoặc chi phí thấp.
- **Học sinh:** không bắt buộc đăng nhập; lưu tiến độ cục bộ (localStorage) khi được triển khai.
- **Giáo viên/quản trị:** nội dung cần duyệt mới được công bố; chỉ tài khoản có thẩm quyền mới phê duyệt (hệ thống xác thực/quản trị cần kiểm tra trước khi coi là hoàn thiện).
- **Nội dung:** khoa học, dễ hiểu, rút gọn nhưng không mất kiến thức trọng tâm; không tự tạo thông tin SGK/số liệu không có nguồn.
- **Giao diện:** responsive, Light/Dark, logo GEOEASY chính thức do người dùng cung cấp; phong cách biên tập hiện đại, không giống template AI.

## C. DANH MỤC HỌC TẬP / KIỂM DUYỆT

- Đã có **194 mục chương trình thuộc 7 khối lớp** trong dữ liệu dự án, giai đoạn 4B từng được người dùng nghiệm thu **6/6 tiêu chí**.
- Nguồn lập danh mục: năm tài liệu kế hoạch giáo dục Địa lí lớp 6, 7, 8, 9, 10 (năm học 2026–2027), bổ sung nháp lớp 11–12.
- **Lớp 11 và 12:** tiếp tục hiện cảnh báo "nội dung đang tinh chỉnh"; danh mục cần đối chiếu SGK/cập nhật chương trình trước khi khẳng định chính thức.
- Danh mục **không tương đương** với toàn văn kiến thức SGK. Không đưa các đoạn AI tự soạn thành nội dung đã duyệt.
- **Lesson Engine:** có mã nguồn, trang chi tiết, trạng thái `draft` / `needs_source` / `in_review` / `published` và mẫu nội dung Bài 1 Địa lí 6; tình trạng xuất bản thực tế cần kiểm tra.
- **Hai chế độ:** `Học chi tiết` và `Ghi nhớ nhanh`, cùng bám vào một bộ kiến thức đã duyệt, không tự phát sinh dữ liệu khi đổi tab.
- **Bài đầu tiên:** lớp 6, Chương 1, Bài 1 *Hệ thống kinh, vĩ tuyến. Tọa độ địa lí*; triển khai sau đó các bài 2–5, rồi cả lớp 6.
- **Luyện tập:** ưu tiên câu hỏi có đáp án/giải thích, kiểm duyệt trước khi hiển thị chính thức. Mức ban đầu đề xuất 5–8 câu/bài, chưa được chốt thành bắt buộc.

## D. BẢN ĐỒ VÀ MÔ HÌNH 3D — KHO HỌC LIỆU DÙNG CHUNG

- Đã lập ma trận quy hoạch **23 nhóm bản đồ, 12 loại mô hình 3D**, gắn với 194 mục; **không phải đã sản xuất đủ 35 học liệu**.
- Ma trận phân loại 3D: 25 mục ưu tiên 3D trọng tâm, 75 mục 3D bổ trợ, 94 mục không cần 3D (con số là phương án quy hoạch).
- G01 = **bản đồ tự nhiên thế giới**, hai chế độ **Atlat** và **Địa hình hiện đại**; có zoom/pan, bật/tắt lớp địa hình, sông, núi, quốc gia; tìm địa danh và mở bài liên quan.
- **Kết quả G01 mới nhất do người dùng nghiệm thu:** **4/6 tiêu chí đạt**: bản đồ có nguồn, hai chế độ hoạt động, bốn lớp bật/tắt độc lập, không làm hỏng Atlat/Earth Viewer/website; **2/6 chưa đạt**: tìm kiếm và di chuyển đến địa danh chưa chính xác, ba bài lớp 7 (Bài 1 châu Âu, Bài 5 châu Á, Bài 9 châu Phi) chưa mở đúng vùng.
- Từng có hai prompt riêng G01 5A.4A (tìm kiếm) và G01 5A.4B (liên kết bài); **chưa có nghiệm thu xác nhận hai lỗi đã hết**. Mã nguồn trong ZIP có file tìm kiếm và liên kết, nhưng cần chạy thử thực tế.
- **Bản đồ chất lượng cao:** ưu tiên vector/GeoJSON/tile hợp pháp, tên địa lí chính xác, chú giải tiếng Việt, nguồn dữ liệu, năm thống kê, tỷ lệ/độ phân giải, hình ảnh không mờ/vỡ khi zoom. Dữ liệu hành chính Việt Nam, các vùng, biển đảo phải dựa nguồn thẩm định phù hợp; không tự bịa ranh giới.
- Nguồn được thảo luận: Natural Earth, Copernicus DEM, GEBCO, ESA WorldCover, dữ liệu thống kê có xuất xứ. Kiểm tra lại phiên bản/giấy phép trước khi dùng.

## E. EARTH VIEWER — LỖI ĐÃ HOÃN ĐẾN TINH CHỈNH CUỐI

- Trái Đất 3D dùng GLB đã lưu trên Supabase Storage công khai: `https://uwofgpdgtneeqbdfyelt.supabase.co/storage/v1/object/public/geoeasy-assets/earth.glb`.
- Chức năng được người dùng xác nhận từng đạt: tải mô hình; lưới kinh/vĩ tuyến; pin đúng khu vực sau các lượt hiệu chuẩn; zoom/reset; dừng/tiếp tục quay; nhấp đúp thành phố; animation điều hướng mượt; ngừng auto-rotate sau điều hướng; hướng dẫn tự ẩn sau 5 giây, nhấn nút giúp mở lại.
- **LỖI CÒN:** camera đến khu vực sai sau khi chọn thành phố; có thể làm địa cầu lật/nghiêng, phóng quá lớn và cắt khỏi khung.
- **QUYẾT ĐỊNH RÕ RÀNG:** KHÔNG SỬA TRONG CÁC ĐỢT PHÁT TRIỂN UI, BÀI HỌC VÀ ATLAT; đưa vào **bước tinh chỉnh cuối**.
- Không tự đổi GLB, sửa lại hệ tọa độ pin đã đúng hay tuyên bố georeference verified nếu không thử trên texture.

## F. THIẾT KẾ GIAO DIỆN — GEOEASY FROSTED GLASS

- Người dùng muốn website **bớt cảm giác do AI tạo**, có bố cục mang bản sắc và **liquid/frosted glass hơi nhám nhẹ**.
- Phong cách: nền trắng ngà/xám xanh dịu, điểm nhấn xanh trầm/xanh ngọc, logo đỏ–vàng giữ nguyên; khoảng trắng có chủ đích, typography cân đối; card/panel kính mờ viền mảnh bóng mềm, không phủ kính lên toàn bộ nội dung/bản đồ/canvas 3D.
- **Soft Motion:** fade/translate nhẹ khi mở trang, card hover nâng 2–4px, chuyển động ngắn; ưu tiên CSS transform/opacity; tôn trọng `prefers-reduced-motion`; không dùng vòng lặp animation nặng.
- **Kết quả giao diện gần nhất do người dùng xác nhận:** 7/8 tiêu chí đạt: logo, Light/Dark, điều hướng, mobile, Earth Viewer, Atlat, build/TS; **chưa đạt:** thiết kế/bố cục trang chủ chưa đạt mong muốn.
- Đã chuẩn bị prompt *Frosted Glass 1.1 + Soft Motion*. Sau đó người dùng chuyển mã nguồn ZIP sang ChatGPT để sửa trực tiếp.
- **ChatGPT đã tạo một ZIP thử nghiệm Frosted Glass 1.1** từ ZIP gốc, chỉ thay `src/features/home/HomePage.tsx` và `src/index.css`; chưa có nghiệm thu bản thử, và ở lượt tạo trước chưa xác nhận build hoàn chỉnh trong môi trường thực tế. Không ghi đè bản gốc cho đến khi người dùng kiểm tra.

## G. MÃ NGUỒN THỰC TẾ — ĐÃ ĐỐI CHIẾU TRONG BUỔI ĐỒNG BỘ NÀY

**Hai phiên bản ZIP hiện có:**

| Vai trò | Tên file | SHA-256 | Trạng thái |
|---|---|---|---|
| Gốc (mốc quay lại) | `geoeasy---nền-tảng-học-địa-lí-trực-quan (2).zip` | `b3d0349a1b143e9f038c58f0a2136ee4800456f77b2fd050e7085a35eac41956` | Lưu nguyên trạng |
| Thử nghiệm UI | `GEOEASY_FrostedGlass_1_1_Thu_nghiem.zip` | `05e2d67de58a97be6504e5fb21d322ea7960b9580d0f3b11f8b7200788524631` | Chưa nghiệm thu |

Đối chiếu 153 file thực (bỏ qua mục thư mục) trong mỗi ZIP: **chỉ có hai file thay đổi**: `src/features/home/HomePage.tsx`, `src/index.css`. Cấu trúc file còn lại được giữ nguyên trong gói thử nghiệm.

**Stack xác nhận từ `package.json`:** React 19, TypeScript, Vite 8, Tailwind 4, React Router 7, Three.js, Leaflet 1.9, Lucide; có thư viện `motion` nhưng hiệu ứng trang chủ thử nghiệm dùng CSS. Đừng nhầm **Atlat G01 dùng Leaflet** với MapLibre: file `G01MapPage.tsx` import Leaflet trực tiếp. Không thay bản đồ bằng MapLibre chỉ vì một prompt cũ lấy ví dụ MapLibre.

**Đường dẫn code quan trọng:**

- Trang chủ: `src/features/home/HomePage.tsx`.
- CSS nền và glass: `src/index.css`; theme: `src/components/layout/ThemeProvider.tsx`.
- Điều hướng: `src/App.tsx`, `src/components/layout/*`.
- Dữ liệu chương trình: `src/content/curriculumData.ts`, `src/utils/curriculum.ts`.
- Lesson: `src/content/lessonData.ts`, `src/features/lessons/engine/LessonEngine.tsx`, `src/types/lessonEngine.ts`.
- Atlat G01: `src/features/atlas/maps/G01/G01MapPage.tsx`, `G01Search.tsx`, `g01.lessonLink.ts`, `g01.presets.ts`, `g01.sources.ts`, `g01.searchIndex.ts`.
- Earth Viewer: `src/features/earth3d/EarthViewer.tsx`, `EarthMarkers.ts`, `geoCoordinates.ts`, `EarthModel.ts`, `EarthExplorePage.tsx`.
- Kiểm thử hiện có: `g01.test.ts`, `g01.lessonLink.test.ts`, `geoCoordinates.test.ts`, `lessonData.test.ts`, `learningProgress.test.ts`.
- Lệnh dự án: `npm run lint` (`tsc --noEmit`); `npm run build` (`vite build`); `npm run dev` (Vite cổng 3000). Chưa xác nhận đã build lại trong lượt đồng bộ này.

## H. DIỄN TIẾN QUAN TRỌNG CỦA CUỘC TRÒ CHUYỆN

1. Tạo Geoeasy thay dự án 3D cũ, triển khai logo và GLB qua Supabase.
2. Sửa tọa độ và điều hướng Earth Viewer qua nhiều lượt: pin được xác nhận đúng, nhưng camera làm địa cầu lật/nghiêng nên người dùng yêu cầu **để sau**.
3. Hoàn thành danh mục 194 mục lớp 6–12; quy tắc nội dung có nguồn, chờ duyệt, cảnh báo lớp 11–12.
4. Lập kế hoạch Lesson Engine hai chế độ; chọn Bài 1 lớp 6 làm bài chuẩn.
5. Lập quy hoạch 23 nhóm bản đồ, 12 loại 3D; G01 ưu tiên hai chế độ bản đồ dùng chung.
6. Nghiệm thu G01 4/6; hoãn sửa tìm kiếm và liên kết ba bài lớp 7 cho đợt phù hợp.
7. Thử Frosted Glass nhám nhẹ, nghiệm thu 7/8; yêu cầu bổ sung animation Soft Motion.
8. Hết lượt Google AI Studio; người dùng gửi ZIP nguồn vào ChatGPT và yêu cầu ChatGPT trực tiếp sửa.
9. ChatGPT tạo ZIP UI 1.1 thử nghiệm (2 file thay đổi, chưa nghiệm thu).
10. Người dùng chuyển sang Project WEBSITE GEOEASY và yêu cầu **đồng bộ toàn bộ ngữ cảnh, dữ liệu và quy trình**. Tài liệu này đáp ứng phần bàn giao ngữ cảnh; chuyển nguyên chat/đính kèm Project Sources cần thao tác bằng giao diện nếu chưa diễn ra.

## I. BACKLOG ƯU TIÊN KHI TIẾP TỤC

**P0 — KHÔNG SỬA NGAY:** Giữ 2 ZIP, sao lưu và xác định nhánh làm việc.

**P1 — GIAO DIỆN:** Mở bản thử 1.1, so sánh với bản gốc, người dùng nghiệm thu hình ảnh thực tế. Nếu chưa đạt, sửa riêng `HomePage.tsx` và CSS liên quan; không động đến Atlat/Earth 3D/dữ liệu.

**P2 — G01:** Sau khi xác nhận hiện trạng bằng chạy thử/screenshot, sửa tìm kiếm địa danh và preset mở vùng châu Âu–châu Á–châu Phi. Vì có code sẵn chưa chắc chạy đúng, phải tái hiện lỗi trước.

**P3 — NỘI DUNG:** Hoàn thiện Lesson Template, kiểm duyệt Bài 1 lớp 6; tạo câu hỏi, tiếp tục lớp 6, rồi mở rộng.

**P4 — KHO HỌC LIỆU:** Hoàn thiện nền G01 rồi ưu tiên bản đồ dùng lại được nhiều bài; không sản xuất hàng loạt bản đồ kém chất lượng.

**P5 — POLISH CUỐI:** Earth Viewer (camera, trục đứng, zoom), Atlat, mobile, hiệu suất, kiểm thử, triển khai.

## J. QUY TRÌNH CHUẨN CHO MỖI LƯỢT CẬP NHẬT

1. Đọc hồ sơ này + ZIP nguồn hiện tại, đối chiếu thay đổi mới nhất.
2. Chốt **một** phạm vi sửa có thể kiểm thử; chỉ hỏi thêm nếu thiếu dữ kiện thiết yếu.
3. Sao lưu hoặc tạo nhánh thử nghiệm; **không ghi đè ZIP gốc**.
4. Phân tích nguyên nhân khi lỗi, không sửa theo suy đoán, không đổi công nghệ chỉ vì ví dụ cũ.
5. Chỉ sửa file cần thiết; kiểm tra các file khác bằng hash/diff.
6. Chạy `npm run lint`, `npm run build` và test liên quan nếu môi trường cho phép; báo rõ cái nào chưa chạy/không thể xác minh.
7. Xuất bản ZIP thử nghiệm và bản diff nhỏ; ghi thay đổi (CHANGELOG), tiêu chí nghiệm thu và cách rollback.
8. Chỉ nâng trạng thái từ `draft` lên `published` hoặc từ `unverified` lên `verified` khi có bằng chứng hợp lệ và quy trình duyệt.
9. Ghi lại mốc công việc mới để tránh mất bối cảnh giữa các phiên.

## K. TÀI LIỆU NGUỒN NÊN GIỮ TRONG PROJECT

1. **Tài liệu này** `GEOEASY_HO_SO_DONG_BO_DU_AN_2026-11-07.md` — nguồn ngữ cảnh chính.
2. `GEOEASY_HUONG_DAN_CHO_PROJECT.md` — ngắn gọn, có thể dán vào Project Instructions.
3. `GEOEASY_MOC_TAM_DUNG_2026-11-07.md` — mốc trước khi chuyển nguồn.
4. `GEOEASY_Giai_doan_4B_Danh_muc_6-12_Co_ghi_chu_11-12.json` — danh mục chương trình có cảnh báo.
5. `GEOEASY_Ma_tran_Ban_do_3D_6-12_194_bai.xlsx` — ma trận bài học ↔ học liệu.
6. `GEOEASY_Ra_soat_Kho_Ban_do_3D_6-12_Chat_luong_cao.xlsx` — phân nhóm và chuẩn chất lượng.
7. `GEOEASY_5A_G01_BAN_THIET_KE.md` — bản thiết kế G01.
8. **ZIP gốc nguồn** và **ZIP UI thử nghiệm**; nếu bị giới hạn dung lượng Project Sources, ít nhất giữ link trong cuộc trò chuyện và lưu hai ZIP ở nơi riêng an toàn.
9. Năm kế hoạch giáo dục lớp 6–10 (là tài liệu tham chiếu, không chứa toàn bộ bài SGK).

**LƯU Ý:** Hồ sơ này được tạo trong ChatGPT. Tạo file tải về **không đồng nghĩa** tự động đưa nó vào Project Sources, chuyển nguyên lịch sử cuộc trò chuyện hay đồng bộ GitHub/Google AI Studio. Người dùng cần thêm tệp qua giao diện Project hoặc lưu phản hồi vào Project Sources nếu hệ thống không hỗ trợ ghi trực tiếp.
