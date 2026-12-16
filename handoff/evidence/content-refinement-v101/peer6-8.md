# Peer review lớp 6–8 — v101

**Không phát hiện lỗi factual, phạm vi hoặc logic cụ thể trong các thay đổi đã đọc.** Đã rà 42 bài có đổi: 34 mảng trọng tâm và 29 ví dụ, đối chiếu toàn bộ lý thuyết của từng bài và baseline v100 `4778528ce71b8057368ebef41844fdbb80bebf97`.

Đã chụp hash ngay sau freeze và hai chỉnh cuối ví dụ B14/B17 lớp7. Khi lưu báo cáo, root đã cập nhật `updatedAt`; đảo riêng các ngày mới về ngày cũ tái tạo chính xác ba hash trước ngày đã chụp. Không mở lại nguồn ngoài, không đưa tiêu chí văn phong thành lỗi.

## Bản chụp kiểm tra

| Lớp | Bài đổi | Mảng trọng tâm | Ví dụ | SHA256 nội dung freeze trước cập nhật ngày |
| --- | ---: | ---: | ---: | --- |
| 6 | 12 | 4 | 8 | `e3d2dcef315745a10eca7d4083d625b2f7c53edf22411153286f39ab5834319e` |
| 7 | 19 | 19 | 16 | `f2d2a1e362b1f31397b8d5dc1fa45f10429e0a99703d3a41b8b708f8e47161b2` |
| 8 | 11 | 11 | 5 | `d0499e4a091d267651c4d0dab9c72c42fdaa9c36cfa846e9186a1efbbb10d5d1` |

UTC chụp: 2026-12-16T02:32:15.444848+00:00.

Hash sau cập nhật ngày và danh sách delta ngày nằm trong JSON. Đảo các mảng trọng tâm/ví dụ và ngày đã đổi về baseline thì cả ba JSON khớp hoàn toàn. Lý thuyết, danh mục nguồn, câu hỏi, lựa chọn, đáp án, lời giải và trường khác giữ nguyên.

## Phạm vi đọc

- **geo6-mo-dau**: Khớp đủ ba phần mở đầu; phân biệt quan sát/giải thích và ghi metadata của tư liệu, ứng dụng lấy từ thân bài.
- **geo6-b01**: Nửa đường tròn kinh tuyến đúng với thân bài; giữ khoảng kinh/vĩ độ và quy ước thứ tự.
- **geo6-b02**: Ví dụ bản đồ phẳng dùng tìm đường phù hợp khái niệm, không tuyên bố bản đồ không biến dạng.
- **geo6-b03**: Giữ tỉ lệ và đổi 50 000 cm = 500 m đúng; kết quả chỉ đoạn đã đo.
- **geo6-b10**: Ví dụ phân biệt man-ti chủ yếu rắn với nhân ngoài lỏng đúng thân bài.
- **geo6-b15**: Bổ sung định nghĩa khí áp có trong đề mục4; không đổi thành phần không khí/hướng gió.
- **geo6-b16**: (22+25+28)/3 = 25°C; diễn giải giới hạn bộ số đo, không suy cả năm.
- **geo6-b17**: Nguyên nhân nóng lên do con người tăng khí nhà kính đã có trong nhánh biểu hiện; giữ định nghĩa giảm nhẹ/thích ứng.
- **geo6-b21**: Sóng và thuỷ triều có thể cùng xuất hiện; ví dụ không đồng nhất hai dạng vận động.
- **geo6-b23**: Thiếu ánh sáng hạn chế quang hợp bằng ánh sáng Mặt Trời, không đồng nhất thiếu ánh sáng với thiếu sự sống.
- **geo6-b26**: Giả định về hai sân trường ghi rõ quan sát khác giải thích nguyên nhân; không tạo kết quả khảo sát thật.
- **geo6-b30**: Giả định trước/sau giữ cùng diện tích/thời lượng và không suy một nguyên nhân duy nhất khi mưa/người dùng thay đổi.
- **geo7-b01**: Bổ sung địa hình/sông/đới thiên nhiên từ đúng các nhánh; ví dụ khí hậu phía tây so nội địa đúng điều kiện trong thân bài.
- **geo7-b02**: 19,1−12,6 = 6,5 điểm phần trăm; số người vẫn cần tổng dân số từng năm. Tác động già hoá/nhập cư phù hợp thân bài.
- **geo7-b04**: Phân biệt châu Âu/EU/khu vực euro và GDP/GDP-người đúng phạm vi khái niệm trong lý thuyết.
- **geo7-b05**: Nội dung địa hình/khoáng sản/gió mùa/sông/đới thiên nhiên lấy từ các nhánh; ví dụ đảo vượt Xích đạo giữ từ chủ yếu.
- **geo7-b06**: Bổ sung tôn giáo và mật độ từ các đề mục; giữ thống nhất phạm vi/năm/cách thống kê, không ghép số dân với diện tích khác phạm vi.
- **geo7-b07**: Giữ cách phân nhóm SGK (kể cả I-ran ở Nam Á); đặc điểm sáu khu vực được khái quát có điều kiện.
- **geo7-b08**: Giữ phân biệt giá hiện hành/giá so sánh/PPP; 100→120 = 20% cả khoảng, không phải từng năm.
- **geo7-b09**: Địa hình/mạng sông/đối xứng môi trường và hoang mạc hoá khớp nhánh; Xuy-ê nối Địa Trung Hải với Biển Đỏ.
- **geo7-b10**: 32‰−10‰ = 22‰ = 2,2%, chưa tính di cư; thiếu ăn xét cả khả năng tiếp cận. Không gán vấn đề cho toàn châu Phi.
- **geo7-b11**: Biện pháp bảo vệ đất/nước/sinh cảnh tổng hợp đúng bốn môi trường và điều kiện phục hồi tài nguyên.
- **geo7-b12**: Phân biệt thành lập cộng hoà, chấm dứt A-pác-thai, bầu cử và nhậm chức; không nhập các sự kiện thành một.
- **geo7-b14**: Đã đọc bản polish sau freeze: ba miền địa hình xác định đúng tây/giữa/đông; đồng bằng mở bắc–nam phù hợp thân bài.
- **geo7-b15**: 1×80%=0,8 và 2×80%=1,6 triệu đúng; không đồng nhất tỉ lệ với quy mô. Các biện pháp bền vững có căn cứ ở nhánh.
- **geo7-b16**: Khái quát đông–tây và A-ma-dôn/A-ta-ca-ma khớp lý thuyết; không suy mưa chỉ từ vị trí ven biển.
- **geo7-b17**: Đã đọc bản polish sau freeze: ví dụ phân mảnh sinh cảnh không suy độ nối liền từ tổng diện tích; văn hoá không đồng nhất mọi cộng đồng.
- **geo7-b18**: Phân biệt diện tích lục địa với toàn châu Đại Dương; giới hạn tổng nước khi diện tích tưới tăng đúng lý thuyết.
- **geo7-b19**: Giữ nguồn/ngữ cảnh Nam Cực, quy định khoáng sản, phân biệt băng lục địa và băng biển nổi; không đổi kịch bản thành dự báo chắc chắn.
- **geo7-chude-51**: Phân biệt nguyên nhân/điều kiện và đoàn Ma-gien-lăng/người Ma-gien-lăng; giữ tác động cả giao thương lẫn tổn thất cộng đồng.
- **geo7-chude-do-thi**: Liên hệ điều kiện nước với sản xuất/tổ chức xã hội, không giải thích đô thị bằng tự nhiên đơn độc; vai trò thương nhân khớp nhánh.
- **geo8-b01**: Tách nguồn nhiệt/nguồn ẩm và bổ sung luồng sinh vật/giao lưu từ thân bài; giữ các chế độ pháp lí vùng biển.
- **geo8-b02**: Ba nhóm khu vực/bốn vùng núi không nhập thành danh sách cùng cấp; thế mạnh và bảo vệ môi trường vẫn đủ.
- **geo8-b04**: Tách số liệu khí hậu giữ mốc/đơn vị/giới hạn khái quát; ví dụ phân biệt gió mùa Đông Bắc và Tín phong theo khối khí.
- **geo8-b06**: Tách trữ lượng tại thời điểm/dòng vào theo kì; cân bằng nước giữ toàn bộ nước ra và mất đi như thân bài.
- **geo8-b07**: Giữ khí hậu khác dự báo ngày đi và sử dụng nước toàn lưu vực; không cộng trùng lượng dùng nối tiếp.
- **geo8-b08**: Trung bình giai đoạn dài ngắn cần trọng số thời gian; tưới tiết kiệm là thích ứng, tác dụng giảm nhẹ cần dữ liệu riêng.
- **geo8-b09**: Phong hoá/rửa trôi/tích luỹ tương đối sắt nhôm phù hợp nhánh hình thành feralit; không nhận loại đất chỉ qua màu.
- **geo8-b11**: Mốc tính vùng tiếp giáp là ranh giới ngoài lãnh hải; giữ 12/200 hải lí và giới hạn phân định.
- **geo8-b12**: Bảo vệ biển giữ nguồn thải/sinh cảnh/phối hợp; không suy rác phát sinh giảm từ riêng rác thu gom giảm.
- **geo8-chude-64**: Giữ mùa lũ/cạn SGK, tác dụng đê và hồ Tôn-lê Sáp có giới hạn; không gán chung cho mọi năm/vị trí.
- **geo8-chude-65**: Phân biệt đường cơ sở/đường phân định, lịch sử/pháp lí/hiện trạng; giữ ngày hiệp định và quyền, lợi ích hợp pháp.

Các phép đổi tỉ lệ bản đồ, trung bình nhiệt, điểm phần trăm, mức tăng cả khoảng, ‰→%, số dân đô thị và trọng số thời gian đều được kiểm riêng. Không thêm số liệu hoặc kết quả khảo sát thật.

Báo cáo JSON có chi tiết trường đã đổi, hash lý thuyết và ghi chú từng bài. Đây là peer review thay đổi biên tập; không thay xác minh độc lập mọi phát biểu SGK hoặc nghiệm thu giáo viên/học sinh/thiết bị. Không sửa app/bank, không commit/deploy.
