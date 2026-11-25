# Nghiên cứu U105–U107 · 25/11/2026 · Asia/Saigon

Chỉ nghiên cứu, không sửa `src`, Git hoặc hồ sơ chung. Bộ dữ kiện máy đọc được: `u105-u107-research.json`; hai snapshot API đã đọc là `wb-NY.GDP.PCAP.CD.json` / `wb-NY.GDP.PCAP.KD.json`.

## U105 — tiếp nối minh họa đang có

Giữ bảng gốc luôn xem được và trả lời từng nhận định bằng số liệu. Ba mẫu giả định trong JSON bám các công cụ mật độ, GNI/bình quân và tỉ trọng hiện có:

- Dân số100.000/100km²=1.000người/km²;200.000/400=500: dân số lớn hơn không đủ suy mật độ lớn hơn.
- GNI600tỉUS$/30triệu=20.000US$/người;900/90=10.000: quy mô khác bình quân. Dùng lại R/S đang có, không gán cho quốc gia thật.
- Tổng100/ngành30%→30; tổng200/ngành20%→40: tỉ trọng giảm10điểm%, giá trị số tăng10đơn vị; chưa biết hệ giá nên không gọi tăng trưởng thực.

Phần kiểm trục nên dùng **đường hai điểm**30→20%, cho chuyển miền0–100% /15–35%, nhãn đơn vị/thang/giá trị rõ. Miền hẹp không tự sai, nhưng không được giấu miền hoặc suy mức thay đổi từ độ dốc trên màn hình. Nếu dùng cột để so chiều dài thì giữ gốc0. Đừng để rubric chỉ có chọn đáp án: yêu cầu bằng chứng/phép tính và giới hạn trước gợi ý.

## U106 — hai phương án, cùng kỳ và nhu cầu

Kỳ giả định cần100linh kiện cùng chất lượng/thời hạn. NguồnM giá10, N giá12đơn vị tiền giả định/linh kiện. Tập trung100M có chi phí kế hoạch1.000; chia60M+40N cộng40phối hợp có chi phí kế hoạch1.120. Cả hai giao100khi bình thường. NếuMkhônggiao, tập trung0/chia40, vẫn thiếu100/60. Nếu chỉNkhônggiao, tập trung100/chia60: phản ví dụ cho “đa dạng luôn tốt hơn”.

Đây là **chi phí kế hoạch**, không phải chi phí thực trả trong gián đoạn; chưa cho điều khoản hoàn tiền/phạt. Không có xác suất nên không tính kỳ vọng, không có doanh thu nên không tính lợi nhuận. Không có chuyển đơn sau khi gián đoạn. Nguồn còn lại được giả định giao đúng phần đã đặt; không tự tăng công suất. Cùng cảng/vận tải hỏng có thể phá giả định độc lập.

Tái dùng `ProductionChainVisual` bốn công đoạn/gián đoạn; phần lựa chọn mới ghi rõ độc lập bảng bài luyện cũ. Giữ `GRADE_11_CHAIN_EXERCISE` và nhãn giới hạn60/40 cũ. Khuyến nghị tối thiểu2tình huống bình thường/Mgiánđoạn; mẫuNgiánđoạn có thể làm thông tin mới để học sinh sửa kết luận.

## U107 — hai thẻ thật, không trích dẫn giả

Đã mở trực tiếp hai trang chỉ tiêu [World Bank GDP/người US$ hiện hành](https://data.worldbank.org/indicator/NY.GDP.PCAP.CD), [GDP/người US$ giá cố định2015](https://data.worldbank.org/indicator/NY.GDP.PCAP.KD). Trang ghi đơn vị/hệ giá, nguồn tổng hợp từ cơ quan thống kê/tài khoản quốc gia/OECD/WB và CC BY4.0. Đây là hai chỉ tiêu của **cùng WB**, không là hai cơ quan độc lập xác nhận nhau.

Tool web không đọc được JSON API; đã đọc thật bằng `urllib.request` hai endpoint (URL đầy đủ trong JSON) cho VNM,2020:2021. API trả bản cập nhật11/11/2026, năm quan sát2020/2021; ngày đọc25/11/2026 khác cả hai. Snapshot lưu chính xác các trường JSON đã nhận, không khai là raw HTTP byte archive.

- Hiện hành:2020=3.534,03953482647;2021=3.704,1935590038US$/người; tăng khoảng4,81% trong chuỗi này.
- Cố định2015:2020=3.303,16949807493;2021=3.358,21734764714US$/người; tăng khoảng1,67% trong chuỗi này.

Hai mẫu lập luận trong JSON: (1)Không đồng nhất4,81%hiện hành với tăng thực; tính riêng trên chuỗi cùng hệ giá. (2)Bình quân của cả nền kinh tế chưa chứng minh mọi hộ tăng mức sống; cần phân phối/giá sinh hoạt/chỉ tiêu xã hội. Không lấy số ở thẻ này chia số ở thẻ kia để gọi tăng trưởng. Không gọi đây là tổng GDP hoặc thu nhập thực nhận của từng người.

Đã mở [UNDP HDI](https://hdr.undp.org/data-center/human-development-index) hỗ trợ đọc thêm: HDI xét sức khỏe/học vấn/mức sống nhưng cũng không bao phủ hết phát triển con người. Không thêm con số HDI hay năm dữ liệu chưa được đọc. U107 dùng hai thẻ WB trong hoạt động; UNDP chỉ là liên kết mở rộng để kiểm giới hạn suy luận.

Rubric chung U87 vẫn tự kiểm/giáo viên, không NLP, không gán mastery/năng lực dài hạn. Chỉ mở gợi ý sau phần học sinh tự viết. Nguồn số cần giữ snapshot/phạm vi/ngày và ghi công, không gắn dữ liệu giả định U105/U106 cho cơ quan thật.
