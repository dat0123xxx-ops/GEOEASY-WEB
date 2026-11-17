# U57 — Bản thảo nghiên cứu lớp 12 Bài 6–10

Ngày đối chiếu: 17/11/2026. Chỉ soạn bản thảo trong `/workspace/work/u56-u58`; không sửa checkout, không Git/publish. Đây là rà soát nội bộ, chưa phải nghiệm thu giáo viên, QA trình duyệt hoặc quyết định xuất bản.

Đầu ra chính: `U57-draft.json`. Script `U57-compose.py` đọc ngân hàng hiện tại, giữ ID và nguồn đã có để tái tạo bản thảo. Script `U57-fetch.py` tải HTML, trích ảnh `cdn3.olm.vn` theo thuộc tính `data-page`, tải các trang cần đối chiếu và ghi SHA256. Việc tải không đồng nghĩa đã xem; hồ sơ dưới đây ghi lần xem trực tiếp bằng `view_image` trong tác vụ này.

## SGK đã xem

[SGK học sinh Địa lí 12 bản điện tử cập nhật 2026](https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859) đã mở bằng native `search_service_web_run`; HTML tải bằng urllib. Đã mở thật 16 ảnh: **tr.3,4,33–46**. Tr.3 là mục lục, tr.4 hướng dẫn; Bài 6 tr.33, Bài 7 tr.34–38, Bài 8 tr.39–42, Bài 9 tr.43–45, Bài 10 tr.46. Mọi URL ảnh cụ thể được lưu trong `evidence.urls`, ảnh nghiên cứu trong `u57-pages/`. Không xác nhận đã xem các trang khác.

Ảnh tr.33 khẳng định Bài 6 có I. Nội dung / II. Nguồn tư liệu / III. Gợi ý thực hiện. Menu và lớp văn bản của nền tảng bỏ sót bài này, nên không dùng menu thay ảnh. Bài 6 yêu cầu chọn tuyên truyền sử dụng hợp lí tài nguyên hoặc bảo vệ môi trường; hai hướng cần đề cương khác nhau.

## Cấu trúc và nội dung

Giữ 5 lessonId, 14 topicID, tên/nhãn/thứ tự đề mục chính. Bổ sung đúng nhánh còn thiếu dựa ảnh:

- B7 II: 1. Thế mạnh; 2. Hạn chế. III: 1. Mục tiêu của chiến lược; 2. Giải pháp phát triển dân số. I giữ ba nhánh; cơ cấu giới tính, tuổi, dân tộc, học vấn trình bày thành các đoạn trong I.2 vì schema chỉ một cấp subtopics.
- B8 I hoàn chỉnh ba tên nhánh thành Số lượng lao động / Chất lượng lao động / Phân bố lao động. II thêm Theo ngành kinh tế / Theo thành phần kinh tế; III thêm Vấn đề việc làm / Hướng giải quyết việc làm, đúng đánh số SGK.
- B9 I thêm ba nhánh tương ứng ba gạch đầu dòng thực của SGK; **không tự đánh số**: gắn với công nghiệp hoá, hiện đại hoá; mở rộng không gian và chức năng; khác nhau giữa các vùng, tỉnh, thành phố. II giữ hai nhánh tác động.
- B6 giữ ba mục và trình bày hai nội dung/hai khung đề cương trong body. B10 giữ ba mục và ba hướng chủ đề trong body.

Tổng nhánh từ 8 lên 19. Mọi topic và subtopic có body, summary và sourceIds; đủ overview, objectives, takeaways, application. Viết lại để tự học, giải thích khái niệm, điều kiện, cách đọc dữ kiện và giới hạn, không sao chép dài SGK.

Thêm 5 đặc tả `kind:evidence`, mỗi bài một hoạt động, `grade:12`, sectionIds dùng topicID thật. Mỗi exercise có bốn phương án, answer 0–3, lời giải và bảng/bằng chứng. B6 và B10 có hai notebook, mỗi phiếu bốn trường. Hai hoạt động thực hành ghi rõ tình huống giả định; B7–B9 ghi đúng bảng, năm, đơn vị và giới hạn số liệu SGK.

## Primary đã thực đọc và giới hạn số liệu

1. [NSO — Điều tra dân số và nhà ở giữa kỳ 2024](https://www.nso.gov.vn/du-lieu-va-so-lieu-thong-ke/2025/01/thong-cao-bao-chi-ket-qua-dieu-tra-dan-so-va-nha-o-giua-ky-nam-2024/): mở native web và đọc quy mô/cơ cấu, mức sinh, mức chết, di cư, chú thích học vấn. Xác nhận 101.112.656 người tại 0 giờ 01/04/2024, dân thành thị 38,2%; giữ nguồn cũ `g12-pop24`. Không lấy mật độ 305 hay phạm vi vùng cũ trong thông cáo thay số và hệ vùng SGK bản 2026.
2. [NSO — kinh tế xã hội quý IV và năm 2024](https://www.nso.gov.vn/du-lieu-va-so-lieu-thong-ke/2025/01/thong-cao-bao-chi-tinh-hinh-kinh-te-xa-hoi-quy-iv-va-nam-2024/): mở native và đọc mục II; dùng xác định 101,3 triệu là dân số trung bình năm, thành thị 39,0 triệu/38,5%. Không thay 52,9 triệu/28,4% trong SGK bằng 53,0 triệu/28,3% lao động sơ bộ ở thông cáo này. Thêm ID `g12-nso-annual24-u57`.
3. [NSO — Báo cáo Điều tra lao động việc làm 2024](https://www.nso.gov.vn/wp-content/uploads/2026/05/02-Sach-Bao-cao-lao-dong-viec-lam-2024.pdf.pdf): native web timeout. urllib tải PDF thành công **4.589.111 byte**, lưu `U57-nso-labor2024.pdf`, `pdftotext -layout` ra bản text. Đã đọc **tr.19** về lực lượng lao động (có việc + thất nghiệp từ 15 tuổi trở lên trong tuần nghiên cứu) và **tr.41** về thất nghiệp, thiếu việc làm, độ tuổi của kỳ 2024. Thiếu việc làm cần đồng thời có việc, làm thực tế dưới 35 giờ/tuần, muốn và sẵn sàng làm thêm. Không coi mọi người làm ít giờ là thiếu việc. Thêm ID `g12-nso-labor24-u57`; không lấy bảng vùng theo phạm vi cũ của PDF thay SGK.
4. [NSO — dân số lao động việc làm quý IV và năm 2025](https://www.nso.gov.vn/du-lieu-va-so-lieu-thong-ke/2026/01/thong-cao-bao-chi-ve-tinh-hinh-dan-so-lao-dong-viec-lam-quy-iv-va-nam-2025/): mở native, đọc mục 2,4,6 và chú thích. 29,2% đào tạo có bằng/chứng chỉ **cả năm 2025**, khác 29,5% riêng quý IV. Chỉ dùng cho MCQ gốc mang dữ kiện 2025; không đưa số 2025 vào bài SGK 2024. Giữ nguồn cũ `g12-lab25`.

Nguồn SGK mới ID `g12-sgk-u57`. Không xoá hoặc thay source cũ trong ngân hàng. Các nguồn MOC/cổng văn bản chỉ được giới thiệu đúng như SGK gợi ý, **chưa mở đọc** nên không thêm như primary đã nghiên cứu. Không dựa hộp thông tin Luật Dân số 2025 trong sách để diễn giải pháp luật hiện hành; giới thiệu đúng chiến lược đến 2030 ban hành 2019 mà bài yêu cầu.

## Câu hỏi, case và số học

Rà 8 MCQ B6–B10: chỉ đề xuất explanation/sourceIds, giữ mọi câu dẫn, phương án, đáp án và dữ kiện. Nguồn cũ của mỗi câu vẫn có trong patch. Hai case `g12-mid1-case1` và `g12-final1-case1` đã kiểm: chỉ đề xuất thêm nguồn SGK U57, giữ nội dung và lời giải gốc; case mid1 có thể trùng U56 nên root hợp nhất thêm nguồn, không ghi đè sửa trước.

Kiểm số đạt: các cơ cấu tuổi, ngành lao động và thành phần tổng 100% (sai số floating point biểu diễn được hiểu khi dùng số thực); nhóm 65+ tăng 3,5 điểm phần trăm 1999–2024; tỉ trọng nông–lâm–thuỷ sản giảm 23,1 điểm phần trăm 2010–2024. Đô thị 2010–2024 tăng 12,5 triệu người và 8,1 điểm phần trăm. Case Hòa Mây giả định: mật độ T1 600 người/km²; dân thành thị 30→35%, 65+ 15→20%. Case sườn đồi giả định: dòng chảy 80/200=40%; lượng đất giảm (8−3)/8=62,5%.

Giới hạn: dân số vàng không tự bảo đảm năng suất cao; cơ cấu tuổi không phải lực lượng lao động; tỉ trọng giảm không tự cho số người giảm; tỉ lệ dân thành thị không tách được di cư/tăng tự nhiên/thay đổi phân loại khi thiếu số liệu; không cộng các mật độ khi gộp địa bàn. Dữ kiện giả định được ghi rõ, không gán thành địa phương thật.

## Tái tạo và kiểm tra

Chạy từ thư mục bất kỳ:

```sh
python /workspace/work/u56-u58/U57-fetch.py
python /workspace/work/u56-u58/U57-compose.py
```

Đã chạy compose: 5 bài, 14 đề mục, 19 nhánh, 8 MCQ patch, 2 case note, 5 hoạt động/2 phiếu; assert giữ topicID, đủ body/summary, sourceIds hợp lệ, đúng sectionIds, bốn phương án và đáp án 0–3, phiếu bốn trường. Không chạy test hoặc build của checkout vì tác vụ chỉ tạo bản thảo. `git status --short` checkout tại lúc rà là sạch. Bản thảo cần root tích hợp và chạy kiểm tra dự án theo phạm vi được giao.
