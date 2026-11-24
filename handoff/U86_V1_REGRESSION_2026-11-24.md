# U86 — hồi quy và hồ sơ nghiệm thu V1, 24/11/2026

Đợt này đối chiếu các thay đổi U71–U77, chạy lại kiểm tự động và chuẩn bị vận hành/nghiệm thu. Website giữ **v61**: source `093a3e33ea53af38b63cd073fb3c24bf7e4119e6`, deployment `appgdep_6b05886a54a081919bb117e32760b3f5`. Đây là đợt kiểm và tài liệu; không sửa ứng dụng, không phát hành thêm một phiên bản web.

## Kết quả có bằng chứng

| Phép kiểm | Kết quả | Phạm vi thực tế |
| --- | --- | --- |
| Bộ kiểm thử | 377 đạt, 0 lỗi | Gồm loader, Storage, deadline/history, tương tác React, runtime CPU và CSS production guard |
| TypeScript | Đạt | Ứng dụng và kiểm thử hiện tại |
| Build tái lập | 65/65 hash build khớp | Worktree sạch tại đúng commit đã phát hành; dùng phụ thuộc đã cài, bỏ symlink tạm sau build |
| Gói web chuẩn bị | 66 file khớp | Hosting manifest +65file build, SHA256 gói khớp receipt v61; không tải lại archive native |
| Nguồn ứng dụng | 305file khớp commit v61 | src/public/package/lockfile/hosting; tài liệu sau phát hành có commit riêng |
| Site native | v61/source/deployment/filecount khớp | Website hoạt động, vẫn owner-private; không là phép thử browser |
| Ngân hàng ôn | 0 lỗi cấu trúc,197cảnh báo | 196mục/340MCQ/56cụm/224nhận định; cùng tổng cảnh báo U64 |
| Nội dung/duyệt | 196minh họa;196in_review | 0provisional; không tự duyệt học thuật hoặc đổi baseline |
| SSR tích hợp | Không lỗi | 392trạng thái bài,196phạm vi ôn,4.774đích mục lục,26luồng3D,12queryG01,532URL |
| Trang chủ/cấp học | Không lỗi SSR | Tám thẻ, bảy danh mục, hai cấp học; không đo bố cục |

197cảnh báo gồm196`limited_mcq_coverage` và1`custom_scope_required`. Đây là giới hạn độ dày câu hỏi/phạm vi tự chọn; không tuyên bố ngân hàng đủ để đánh giá mastery. Việc bổ sung U78–U85 vẫn nằm sau V1.

| Tuyến | JS gzip mức9 | Ngân sách | Kết quả |
| --- | ---: | ---: | --- |
| `/lop/6` | 131.743byte | 135.000byte | Đạt |
| `/atlat/g01` | 180.607byte | 200.000byte | Đạt |
| `/trai-dat-3d` | 305.352byte | 325.000byte | Đạt |

Phép đo cộng static import graph của route, không cộng các tải động sau mount, font/ảnh/tile hoặc GLB. Không dùng số byte thay LCP/FPS hay tốc độ thiết bị. Metadata baseline cũ trong script đo được loại khỏi bản tóm tắt hiện hành. GLB22.669.004byte giữ nguyên SHA256 `d16a9e05c6d8b8d66cf66edc560bd8f012e6480b2873a30f06086d0e13b689fa`.

## Review và điểm đã sửa trong hồ sơ

Giả định tải: ứng dụng tĩnh, dữ liệu học/lượt ôn theo từng trình duyệt; không có đồng bộ tài khoản hay backend nhiều người ghi chung. Đã đối chiếu diff U71–U77 với caller/kiểm liên quan: tải bank và response cũ, khôi phục RAM/Storage, cache GLB/vòng đời CPU, focus/đóng panel/timing và lỗi fullscreen. Không xác nhận lỗi runtime P0/P1 mới trong phạm vi này; đây không là kết luận toàn bộ browser không có lỗi.

1. **Thông tin khởi động cũ có thể làm đọc nhầm trạng thái dự án — P2 tài liệu, đã sửa.** README ghi37minh họa và “U56 chưa bắt đầu”; nguồn hiện có196minh họa và v61/U77. Người tiếp nhận đọc README sẽ dùng mốc cũ để đánh giá hiện trạng. Đã bổ sung phần hiện hành và trỏ tới hướng dẫn vận hành/kiểm V1; giữ phần lịch sử có nhãn. Nếu bỏ qua, phiên sau có thể lặp việc đã làm hoặc dựa vào số lượng cũ.

Bốn finding U70 vẫn ở trạng thái đã sửa và kiểm tự động lại đạt; retest browser/touch của các sửa3D vẫn riêng. Ponytail review chỉ dùng để rà và báo cáo; đợt này không refactor hoặc thay runtime.

## Còn chờ để hoàn tất V1

- 33/33ca trong `QA_CHECKLIST_V1_2026-12-03.csv` vẫn Chưa chạy; không tự điền từ kết quả unit/SSR.
- Sáu ca thiết bị U72 vẫn Chưa chạy, giữ lịch28/11. Chưa có LCP/FPS/GPU memory hoặc phép thử tile/WebGL/touch thật.
- Calibration giữ `unverified`;196bản biên soạn vẫn chờ giáo viên duyệt. U69 đã được chủ sở hữu nghiệm thu69/69=100%, không mở lại việc đó.

Môi trường hiện chưa có cua_repl được hỗ trợ. Không cài browser hoặc dùng đường điều khiển thay thế theo quy trình Sites. Bằng chứng fixture/native metadata không chứng nhận native dialog/focus loop/fullscreen/375px/sáng-tối. **Kết luận: phần kiểm mã/build và hồ sơ đã đạt; chưa chốt U86/nghiệm thu toàn bộ V1.**

Hướng dẫn dùng bản web để nghiệm thu ở `V1_ACCEPTANCE_GUIDE_2026-11-24.md`; chạy/bảo trì/hoàn nguyên ở `V1_OPERATIONS_2026-11-24.md`. Giữ đóng băng30/11, nghiệm thu01–02/12 và bàn giao03/12. Không tạo lịch tự động; công việc tiếp nối qua các phiên làm việc và kết quả thực tế được cung cấp.

Bằng chứng: `evidence/u86-v1-2026-11-24/validation.json`, `reproducibility.json`, `bundle-summary.json`, `review-bank.json`, `acceptance-pending.json` và log kiểm. Native archive không được tải lại; đối chiếu hash là với gói cục bộ đã dùng phát hành, còn native xác nhận source/deployment/filecount.
