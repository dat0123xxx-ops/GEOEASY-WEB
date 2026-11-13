# GEOEASY U05 — Rà soát lớp 6, Bài 7–10

Ngày: 13/11/2026, Asia/Bangkok. Nhánh: `codex/u05-grade6-review-01`, tiếp nối U04 ở Site v13 và commit hồ sơ `17fc19a`. Đã phát hành U05 thành Site phiên bản 14, nguồn `5dac0da73c29294eaa35fc4e511fac5765757a23`.

## Kết quả phát hành

Sites trả `succeeded`, deployment `appgdep_6af6d7b7a1748191b0f41c06dfb69272`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_106cb4d1729c81918717c7576e956bb8`. Đã đọc lại saved version: số 14 và SHA nguồn khớp chính xác. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Giữ quyền riêng cho chủ sở hữu; có thể cần Continue with ChatGPT.

Archive cục bộ từ cùng mã ứng dụng đã build có SHA-256 `5c89cac5e098a3254834a7bc59cdb90f3b346882a33d0ce2e30007646e46db16`. Hash lưu trữ do Sites trả là `sha256:00b26702811c847f6e65ce8efd44e0ff71d93000f3766fea37431cffff324f41`. Đã kiểm tra mốc main v13 là tổ tiên, Git sạch và remote HEAD khớp SHA nguồn sau khi đẩy. Thông tin xác thực mới chỉ truyền stdin ẩn/bộ nhớ tiến trình, không ghi vào mã nguồn hoặc tài liệu.

Commit cập nhật hồ sơ sau phát hành chỉ chứa tài liệu, không dùng thay SHA nguồn ở trên. Thành công triển khai chưa xác nhận nghiệm thu trình duyệt hoặc duyệt học thuật.

## Phạm vi và thay đổi

| Bài | Nội dung đã rà soát |
| --- | --- |
| 7 — Tự quay và hệ quả | Nêu mốc so sánh của góc 66°33′ và 23°27′, ngày 24 giờ dùng trong bài học; phân biệt giờ theo Mặt Trời với giờ khu vực; phép đổi giờ kèm ngày trước/sau; phải/trái theo hướng chuyển động; giới hạn luân phiên ngày đêm ở vùng cực |
| 8 — Chuyển động quanh Mặt Trời | Hướng trục gần như giữ nguyên, vai trò của góc chiếu và thời gian sáng; không dùng gần/xa Mặt Trời làm nguyên nhân chính; bốn mùa gắn với đới ôn hoà; ngày đêm ở Xích đạo và vùng cực; mốc lịch gần đúng |
| 9 — Phương hướng thực tế | Phân biệt kim và vòng chia; Bắc từ có thể lệch Bắc địa lí; trình tự đọc la bàn có mặt chia xoay được; hướng mốc phụ thuộc nơi đứng; Mặt Trời mọc/lặn giúp ước lượng |
| 10 — Cấu tạo và mảng kiến tạo | Ba lớp với độ dày, trạng thái và nhiệt độ gần đúng của sơ đồ SGK; man-ti chủ yếu rắn và biến dạng chậm; nhân ngoài lỏng/nhân trong rắn; thạch quyển khác riêng lớp vỏ; đọc chú giải, ranh giới và mũi tên mảng |

Hai chế độ chi tiết/nhanh đều được sửa; giữ các điều kiện và giới hạn cần thiết ở bản nhanh. Giữ tên, thứ tự đề mục, nhánh SGK, ID kiến thức/vận dụng và đường liên kết minh họa/3D.

Đã rà soát 7 câu `g6-mcq-013`–`019`: làm rõ dữ kiện ở câu giờ và phạm vi đới ôn hoà ở câu mùa, bổ sung lời giải và sửa nguồn đối chiếu. Cụm `g6-case-02` thêm điều kiện hai điểm ở đới ôn hoà, giải thích phép đổi giờ và nguyên nhân mùa. Đây là cụm dùng chung với Bài 6; không sửa nội dung Bài 6. Giữ nguyên ID, phương án và chữ đáp án đúng của mọi câu, cùng giá trị đúng–sai cũ. Không thêm câu hoặc đổi phạm vi đề.

## Minh họa và thực hành

- Bài 7: tách tên điểm A của mô hình giờ Mặt Trời khỏi đồng hồ P trong bảng UTC độc lập; đổi tên cột thành Giờ khu vực. Nêu rõ 6 giờ/18 giờ là mốc Mặt Trời lí tưởng hoá tại Xích đạo, không phải giờ mọc/lặn của mọi địa phương. Bài tính vẫn ra 03:00 thứ Ba.
- Bài 8: nêu quỹ đạo được vẽ giãn, kích thước/khoảng cách không theo tỉ lệ, tên mùa áp dụng cho đới ôn hoà. Đổi nhãn tháng 3/9 thành Mùa xuân/thu để không ép một quy ước thời điểm bắt đầu mùa vào mọi cách chia lịch.
- Bài 9: ghi rõ mô hình bỏ qua độ từ thiên và chỉ mô phỏng loại mặt chia xoay được; màu đỏ là đầu Bắc trong mô hình này.
- Bài 10: bảng nhắc man-ti chủ yếu rắn, số liệu gần đúng theo SGK và mặt cắt không thể hiện đúng tỉ lệ độ dày. Không sửa chuyển động hoặc cấu hình 3D.

## Nguồn đã đọc

Đã đọc văn bản các trang 118–126 và 129–130 của [SGK điện tử h26 trong thư viện trường/OLM](https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334). Đọc trực tiếp ảnh trang 118, 123, 125, 126, 129, 130 để đối chiếu góc nghiêng, phạm vi mùa, thao tác la bàn, cấu tạo và lược đồ mảng. Chỉ giữ metadata ấn bản từ bàn giao; không xác minh lại trang xuất bản trong U05. Tiếp tục cần đối chiếu bản in của lớp khi duyệt.

Nguồn kiểm chứng bổ sung: [NASA Facts About Earth](https://science.nasa.gov/earth/facts/) cho chu kì gần đúng; [NOAA Changing of the Seasons](https://www.nesdis.noaa.gov/our-environment/solar-phenomena/changing-of-the-seasons), [NASA Space Place](https://spaceplace.nasa.gov/seasons/en/) cho nguyên nhân mùa; [NOAA Coriolis](https://oceanservice.noaa.gov/education/tutorial_currents/04currents1.html) cho lệch hướng; [NOAA Magnetic Declination](https://www.ngdc.noaa.gov/geomag/declination.shtml) cho Bắc từ; [NPS Inner Earth Model](https://www.nps.gov/subjects/geology/plate-tectonics-inner-earth-model.htm) cho trạng thái vật chất và thạch quyển. Thêm 4 định danh nguồn vào bank, gắn đúng phần đã viết.

Các trang USGS Inside the Earth, Plate Floating on Magma và Finding Your Way trả HTTP 403 trong lần đọc toàn văn. Không coi đoạn kết quả tìm kiếm là đã đọc toàn bộ tài liệu; dùng nguồn NPS đã mở được để kiểm chứng phần trạng thái và mảng. Góc so với mặt phẳng/pháp tuyến đối chiếu theo SGK để tránh lẫn mốc; các số độ dày/nhiệt độ của Bài 10 ghi rõ là gần đúng theo sơ đồ SGK. Không diễn giải man-ti quánh dẻo thành toàn bộ mac-ma lỏng.

Bản viết là diễn giải GEOEASY, không sao chép dài từ nguồn. Ảnh SGK tải để đọc nằm trong `work`, không đưa vào repo hoặc bản phát hành. Bằng chứng URL, trang đã đọc và hash ảnh ở `evidence/u05-source-review.json`.

## Mã nguồn và số lượng

Sửa `src/content/grades/grade6.json`, `grade6VisualLearning.ts` và hai nhãn mùa trong `EarthStudyVisuals.tsx`; thêm `grade6Review.test.ts`. Không sửa bài khác, baseline duyệt, mã danh mục, các schema/khóa lưu, lựa chọn đáp án, phạm vi đề, giao diện U02–U04, Atlat, mô-đun 3D, Earth Viewer, tài nguyên, cấu hình Site hoặc phụ thuộc.

Giữ 196 mục, 340 câu và 56 cụm đúng–sai; 40 bài có minh họa; 177 tạm duyệt và 19 chờ duyệt. Bốn bài của U05 vốn đã `in_review` và tiếp tục giữ trạng thái này. Câu hỏi/minh họa vẫn chờ giáo viên duyệt; không nâng trạng thái sau lần rà soát của Codex.

## Kết quả kiểm tra

| Kiểm tra | Kết quả |
| --- | --- |
| `npm run typecheck` | Đạt |
| `npm test` | 130 đạt, 0 lỗi, 0 bỏ qua |
| `npm run build` | Đạt; giữ cảnh báo chunk lớn đã biết |
| `git diff --check` | Đạt |
| 4 kiểm thử mới | ID/nhánh và trạng thái 4 bài; tính giờ/ngày từ dữ kiện câu hỏi, bảng và cụm đúng–sai; các điều kiện khoa học ở bản nhanh; giới hạn mô hình và giờ khu vực |
| Render React/HTML tĩnh | 8 trạng thái: 4 bài × 2 chế độ. Đủ đoạn/ý mới, câu hỏi, ghi chú mô hình, nguồn chính; ID không trùng và hai mục lục trỏ đúng đích; giữ nhãn chờ duyệt |
| Đối chiếu phạm vi dữ liệu | Chỉ 4 bài, 7 câu và 1 cụm thay đổi; thêm 4 nguồn; phương án/đáp án và phạm vi đề không đổi; baseline, bài khác và đường dẫn cần giữ không đổi |
| Bản dựng | 4 tham chiếu tài nguyên cục bộ tại trang vào đều tồn tại |

Log và bằng chứng ở `evidence/u05-*`. Render tĩnh dùng callback feedback giả lập, không chạy effect trình duyệt; không xác minh khôi phục bộ nhớ, bấm, kéo thanh, cuộn hoặc animation. Các thuật toán lưu dữ liệu và 3D không đổi và tiếp tục qua bộ kiểm thử sẵn có.

## Giới hạn và bước tiếp

Môi trường không có `cua_repl.js`. [Sites SKILL.md](skill://plugin_connector_1p_689987207de08191979cf68eca2941c6/sites/SKILL.md) yêu cầu: “If `cua_repl.js` is unavailable, skip browser QA: do not start a preview server, install a browser, or improvise another browser-control path.” Vì vậy chưa nghiệm thu trực tiếp trên điện thoại/máy tính, sáng/tối, bàn phím hoặc tương tác. Khi có công cụ, thử bốn bài với hai chế độ, đổi mốc mô phỏng, chọn/kiểm tra/làm lại và đường quay lại từ 3D.

Phát hành đúng Site hiện có, giữ quyền riêng cho chủ sở hữu. Không tải mã/tài liệu lên GitHub. U06 tiếp theo: rà soát lớp 6 nhóm 2, Bài 12, 16, 17, 18; animation mở rộng tiếp tục ở U07, camera/trục/zoom Earth Viewer ở đợt tinh chỉnh cuối.
