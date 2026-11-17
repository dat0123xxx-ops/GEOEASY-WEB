# Mono Portfolio — audit nguồn cho GEOEASY

Ngày: 17/11/2026. Đã đọc đầy đủ `style-guide.md`, `visual-contract.md`, `motion-system.md` và các đoạn CSS thực của `template.html`. Chỉ nghiên cứu/tải font vào scratch; không sửa ứng dụng, Git hoặc phát hành.

## Dấu hiệu thị giác phải nhận ra được

- Nền giấy **#e6e6e3**, mực **#1c1c1b**, panel #eeeeeb / #f7f7f5. Chrome giao diện thang xám; màu nằm trong tranh/poster. Với GEOEASY, giữ màu có ý nghĩa của bản đồ/biểu đồ và thông báo đúng/sai.
- Lưới giấy từ chính SVG mẫu: tile700px, viewBox37×37, ô khoảng115px, góc atan(1/6)≈9,46°, nét trắng opacity .66. Tệp đã trích nguyên: `mono-grid.svg`; lưới cuộn cùng trang. Grain fractal là chi tiết phụ có thể bỏ để giảm chi phí vẽ.
- Hero desktop giữ **ảnh300px bên trái + copy bên phải, gap54px**, padding40px trên/56px dưới, copy cách chân ảnh34px. Không min-height. Dùng quả địa cầu nguyên gốc thay chân dung là phép chuyển đổi nội dung phù hợp, giữ tỷ lệ2:3 và fade phía dưới.
- Từ đơn lớn: `clamp(68px,10vw,142px)`, weight800, tracking-.05em, leading.9, nowrap. “GEOEASY” là từ Latin phù hợp. Bên dưới: tên/phần giới thiệu26–46px, dòng vai trò18–26px, chip34px, nút46px. Không chèn card nổi/stat strip vào hero.
- Ở390px, vẫn giữ ảnh120px bên trái và chữ39px bên phải; grid hero `clamp(120px,26vw,190px) minmax(0,1fr)`, gap18px. Giảm nội dung phụ, giữ nút chính.
- Heading section là **chip đen/chữ trắng**, radius2px; không tiếp tục dùng dải nhãn xanh. Poster2:3, góc vuông, bóng giấy3lớp, nhấc6px khi hover/focus. Grid4cột desktop, **2cột dưới1024px kể cả điện thoại**, gapdọc40–56px/ngang18–34px. Tên/meta là HTML thật, không ghi chữ trong tranh.
- Container1320px, gutter clamp20px/4vw/48px; section88–152px. Headersticky72px,64px dưới1024; hairline/backdropgiấy sau8pxscroll. Controlradius3px; chỉ tooltile64px được radius14px.

## Chuyển đổi đề xuất cho GEOEASY

1. Hero: địa cầu xám phía trái, GEOEASY phía phải, tiêu đề con tiếng Việt, chip “Địa lí6–12”/“Kết nối tri thức”, nút chọn lớp và ôn tập. Nội dung học khác portfolio nên không tạo tên nhà thiết kế, khách hàng, giá, formbrief hoặc testimonial.
2. Tám poster: bảy lớp6–12 + ôn tập; mỗi poster có hình học địa lí riêng, tiêu đềHTML và sốmục thật. Tranh mang màu; caption/index thangxám. Giữ liên kết lớp/ôn tập thật.
3. Bộ công cụ thành toolkit biểu tượng: Atlat, biểu đồ, địa cầu, cấu tạo, các quyển, kiến tạo, khí áp/gió mùa theo các route hiện có; giữ trạng thái/lối quay về bài.
4. Trang trong: chip đầu trang + heading38–68px, lead ngắn; panelgócvuông, hairline và khoảngtrắng. Bài dài giữ bodydễđọc, hai chế độ, bảng có header/caption/cuộn và focus U55. Không biến toàn bộ tiêu đề kiến thức thành chữ quá lớn.
5. Giữ React Router, component/control và dữ liệu trình duyệt theo quyết định root/repo. Không mang hashrouter, ReUI migration hoặc formportfolio sang ứng dụng học. Đây là chuyển ngữ hệ thị giác và pattern, không chạy nguyên máy portfolio.
6. Sáng/tối: dùng paper tương ứng; giảm mạnh nét grid trong dark. Không phủ một full-bleed whiteband làm mất lưới. Giữ semantic đúng/sai/cảnhbáo theo ngữ cảnh.

## Font đã tải cục bộ

**Tổng10WOFF2=193.904byte**, tất cả trả đúng signature wOF2; package Fontsource được resolve tại **5.3.0**. Không cài dependency.

- Schibsted Grotesk Latin variable400–900:1file46.752byte, chỉ dùng từ LatinGEOEASY. Metadata và Unicode ranges cho thấy không có subsetVietnamese; không dùng làm toàn bộ chữ tiếngViệt.
- Geist Mono variable100–900: Latin23.128, Latin-ext14.696, Vietnamese7.696byte; dùng số/index/meta. Phải khai báo unicode-range tương ứng để không tải dư hoặc chọn subset sai.
- Be Vietnam Pro400/600/800: Latin3file +Vietnamese3file, tổng101.632byte. Giữ cho toàn bộ nội dung và headingtiếngViệt để dấu/nhịp chữ nhất quán. Gói hiện không dùng biến thểfontvariable.

Tệp tại `/workspace/work/mono-ui/fonts/`; chỉ cần copy10WOFF2 và baOFLlicense vào public. `font-downloads.json` ghi URL nguồn, phiên bảnresolve, sốbyte vàSHA256. CSS nguồn thực để lấy unicode-range: `geist-fontsource-wght.css`, `schibsted-fontsource-wght.css`, `be-vietnam-pro-400.css` (đổi weight400 thành600/800 cho hai weightcòn lại). Không copy `google-fonts.css` hay tải TTF; đó chỉ là bước khảo sát ban đầu.

Cả ba họfont có **SIL OFL1.1**, đã tải tệp nguyên gốc từ google/fonts: `schibsted-OFL.txt`, `geist-OFL.txt`, `be-vietnam-pro-OFL.txt`. Giữ thông báo bản quyền khi phát hành. Không đổi tên hay sửafont.

## Motion và kiểm tra

Mẫu dùng ease `cubic-bezier(.22,1,.36,1)`, fast160ms,medium280ms,slow700ms; letterrise560ms/stagger28ms, posterlift6px, tooltilt-5°. Giảm motion phải hiện ngay trạng tháicuối, bỏ transform/loop. Giữ fallback để nội dung không mắc ởopacity0 nếu observer/JSmotion không chạy. Không blur chữ, không auto-carousel, không chờ scroll để thấy hero.

Cần kiểm viewport1440/1024/768/390 và375px theo dự án: hero không tràn/chữ giữmột dòng, poster vẫn2:3/hai cột điệnthoại, focuskhông bịheaderche, bảng cuộn cục bộ, darkcontrast vàreducedmotion. Chưa có công cụbrowser trong nghiên cứu này, không tuyên bố nghiệm thu. WOFF2glyphdecoder không chạy do thiếu BrotliPythonextension; kết luận coverage dựa metadata/CSS, không giả nhận glyphrendercheck.

`design-contract.json` lưu toàn bộ token, tỷ lệ, breakpoint, fontURLs/SHA và các giới hạn dưới dạng máy đọc.
