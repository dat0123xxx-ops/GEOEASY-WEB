# Hình và video minh họa trong bài học — 07/12/2026

Theo yêu cầu bổ sung hình cho bài còn thiếu và tuyển video phù hợp THCS/THPT từ nhiều kênh giáo dục, đợt này hoàn thiện phần minh họa trong học chính và thêm video tham khảo có hướng dẫn tiếng Việt. Không sửa kiến thức, câu hỏi, đáp án, đề mục SGK hoặc dữ liệu học đã lưu.

## Hình minh họa

Trước đợt này 82/196 bài có hình trong phần học chính. Đã bổ sung đúng 114 vị trí cho 114 bài còn thiếu, nên cả 196 bài đều có ít nhất một hình. Thêm 52 SVG gốc và tái sử dụng hình/bản đồ hiện có khi đúng nội dung, địa điểm; registry hiện có 96 hình tại 227 vị trí.

Sơ đồ mới minh họa kinh/vĩ tuyến, tỉ lệ, ngày–đêm, trục nghiêng, cấu tạo Trái Đất, khí hậu, dân số, kinh tế và phương pháp thực hành. Không dùng một poster chung để thay hình của mọi bài. Ví dụ số liệu giả định có nhãn; biểu đồ thực hành dùng số liệu SGK giữ chỉ tiêu, đơn vị, mốc năm. Hai biểu đồ nông nghiệp 2010/2024 dùng diện tích hình tròn theo quy mô; không nhầm giá trị sản xuất với GDP.

Tổng SVG mới 52.560 byte gzip9. Đã kiểm XML, an toàn, kích thước, font ≥20px, khung chữ và các phép tính/đơn vị trọng yếu; render bằng librsvg/cairo, xem contact sheet và hình gốc. Sửa hai chỗ nhãn chồng chữ hoặc cắt qua đường biên. Đây là kiểm hình tĩnh, không phải ảnh kiểm trình duyệt/điện thoại thật.

Giữ nguyên 44 hình và 113 vị trí cũ; không đổi ảnh gốc, giấy phép, bản đồ địa giới hoặc tên hành chính đã đối chiếu ngày06/12. Mỗi hình mới có alt, chú thích, câu quan sát, nguồn kiến thức và giới hạn. Ghi công ảnh/bản đồ được tái dùng giữ đúng tác giả/giấy phép; không gán ảnh Việt Nam làm cảnh quan của một quốc gia khác.

## Video được tuyển

| Nguồn | Video | Phạm vi dùng |
| --- | ---: | --- |
| National Geographic | 5 | Hệ Mặt Trời, Trái Đất, núi lửa, hoang mạc, rạn san hô |
| CrashCourse | 6 | Khí áp/gió, dòng biển, thời tiết–khí hậu, lưu vực, đất, đô thị bền vững |
| NASA Space Place | 1 | Hiệu ứng nhà kính |
| NOAA SciJinks | 1 | Thủy triều |

13 video được gắn ở 19 vị trí trong 16 bài. Mỗi video có hai ý hướng dẫn tiếng Việt, hai câu quan sát, nguồn đối chiếu, ngôn ngữ, mức lớp và giới hạn. CrashCourse dùng các đoạn gợi xem khi nội dung phù hợp một phần bài; mốc đoạn dựa transcript/chapter cộng đồng, không được gọi là kiểm hình–tiếng chính xác từng khung hình. Video phân biệt thời tiết–khí hậu có đoạn dùng từ lớp6; các đoạn nâng cao khác từ lớp10.

Các video đều bằng tiếng Anh. Hướng dẫn tiếng Việt là phần biên soạn của GEOEASY, không phải phụ đề hoặc bản dịch chính thức của kênh. Không hứa có phụ đề Việt. Tư liệu được đối chiếu với trang tập chính thức, transcript khi có, SGK và nguồn chuyên môn như NASA/NOAA. Tất cả giữ `in_review`; việc tuyển và phân mức nội bộ không thay nghiệm thu của giáo viên hoặc chứng nhận của nhà xuất bản.

### Các ứng viên chưa đưa vào bài

Không tuyển theo tên kênh đơn thuần. Hoãn/loại Rainforests101 và Glaciers101 của National Geographic do phát biểu cần kiểm chứng/cách giản lược dễ gây ngộ nhận; không dùng EarthMove#5 và PlateTectonics#19 của CrashCourse cho nội dung có nguy cơ nhầm nguyên nhân mùa hoặc cơ chế tạo magma. Các lý do, URL và phạm vi kiểm có trong hồ sơ từng nguồn.

Geography Now đã được tra cứu nhưng chưa có tập nào được bật cho học sinh trong bản này. Chưa đủ căn cứ chọn đoạn phù hợp từ hình/tiếng hoặc transcript đáng tin cậy; một số tập có lời đùa, bản đồ chính trị và thống kê thuộc năm cũ. Không dùng mốc thời gian do tóm tắt AI tạo làm căn cứ cắt đoạn. Giữ danh sách để giáo viên duyệt tiếp, không gán các tập này là nguồn hành chính hiện hành.

## Cách hoạt động

Hình và hướng dẫn video chỉ hiện sau khi trả lời đúng câu mở đề mục. Không tải thumbnail hoặc iframe YouTube mặc định. Sau khi bấm mở, trình phát `youtube-nocookie.com` mới được tạo, không tự phát; có nút đóng và đường dẫn tới video gốc nếu nhúng không hoạt động. Đóng trình phát, khóa lại phần hoặc đổi ngữ cảnh bài sẽ tháo iframe. Khi mở bằng bàn phím, mã đưa focus vào trình phát; mới kiểm bằng React/ref fixture, chưa nghiệm thu bàn phím thực.

Mốc đầu/cuối chỉ áp dụng cho đoạn gợi xem có nguồn; đường dẫn tại kênh gốc có thể tiếp tục phát ngoài đoạn. Không có tuyên bố phát được trên mọi mạng, không quảng cáo, không thu thập dữ liệu hoặc phụ đề luôn sẵn có. Video do nền tảng ngoài cung cấp. Không tải lại MP4, ảnh chụp khung hình hay transcript đầy đủ vào repo/gói web; chỉ lưu URL, hash bằng chứng, tóm tắt và hướng dẫn tự biên soạn.

Giọng đọc tiếp tục dùng phần đang mở; đọc hướng dẫn/câu quan sát tiếng Việt ở đúng vị trí, không đọc nội dung khóa hay URL bằng chứng. Không đổi revision câu hỏi hoặc xóa đáp án mở khóa đã lưu. Ngày nội dung chỉ tăng07/12 cho 123 model có hình/video mới; 73 model khác giữ06/12. Các fixture phiên trước được giữ riêng.

## Kiểm tra

587/587 kiểm thử và typecheck đạt; gồm phủ hình 196 bài, nguồn/vị trí/mức lớp, tải theo yêu cầu, không tự phát, đóng/đổi bài, mở khóa và narration. 522 tệp nguồn/tài nguyên ngoài phạm vi giữ nguyên; bộ156 đầu vào trọng yếu có kiểm hash riêng. Toàn bộ bảy bank, SGK hierarchy, baseline duyệt, Storage, mô hình3D, giọng Việt và tài nguyên cũ giữ nguyên.

Hồ sơ tại [evidence/lesson-media-2026-12-07](evidence/lesson-media-2026-12-07). Không đưa rawHTML hoặc transcript có bản quyền vào hồ sơ công khai. Kết quả build/đóng gói, CI và phát hành được thêm khi hoàn tất. Gói tar được chuẩn hóa header để giảm dung lượng mà giữ tên và byte của mọi tệp; không giản lược lại các bản đồ đang có chỉ để thêm hình.

Chưa nghiệm thu phát nhúng/âm thanh/phụ đề trên thiết bị thật hoặc toàn bộ hình–tiếng của từng tập. Giữ trạng thái giáo viên/HS/thiết bị, hiệu chuẩn địa cầu, U109/U110, V1/22of24 và Cloudflare như trước. GitHub chỉ cập nhật `dat0123xxx-ops/GEOEASY-WEB/main`; cùng Site và audience riêng hiện có.

## Phát hành đã xác nhận

Sites **v95**, source `5875e96002b88a7431b883517460f1effb4bc767`, deployment `appgdep_6b16dd6bfa3081919983ed72bd137271`: **succeeded**, cùng URL và quyền riêng của chủ sở hữu. GitHub CI [47865381695](https://github.com/dat0123xxx-ops/GEOEASY-WEB/actions/runs/47865381695) thành công, gồm frozen install,587tests,typecheck,build,releasecheck và kiểm giọng Việt WASM.

Build sạch218file, gói220file/33.481.186byte; tất cả byte/hash trong gói khớp bản dựng. Ba ngân sách JS gzip9 gồm module thú cưng đều đạt: lớp6 134.095/135.000; Atlat179.839/200.000; địa cầu304.598/325.000byte. Kiểm này không là số đo tải/phát trên thiết bị. Biên nhận [publication.json](evidence/lesson-media-2026-12-07/publication.json) ghi riêng gzip tải lên và tar chuẩn hóa của dịch vụ.
