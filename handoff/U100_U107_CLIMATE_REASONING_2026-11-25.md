# U100–U107 — Gió vượt núi và thực hành lập luận

25/11/2026, Asia/Saigon. Người dùng giao trực tiếp “Tiến hành từ U100-107”. Đã phát hành **Site v69** thành công, source`4ab3b6a382a28c5127fb83f0b296f3388079ff8c`, cùng địa chỉ/owner-private.435/435test, typecheck và build đạt;13test mới. Metadata native ở `LATEST_RELEASE.json` và evidence/publication.json. Mốc V1 03/12 và các ca nghiệm thu đang chờ không đổi. Không triển khai U108–U110 trong phiên này.

| Đợt | Kết quả ứng dụng |
| --- | --- |
| U100 | Bốn bài L7B1/L8B4/L10B9/L12B3:34summary,4takeaway lists,4guide/8selfChecks; giữ11đề mục/23nhánh và toàn bộ body/nguồn/vận dụng cũ. |
| U101 | Mặt cắt núi3D, đường khí, dấu khối khí/mây/mưa riêng; sườn đón/khuất đổi theo gió. Tái sử dụng TerrainScene/OrbitControls/cleanup, không đổi mô-đun Khí áp & gió mùa đã có. |
| U102 | Mẫu ít/nhiều ẩm, đỉnh500/1500/2500m, đổi gió, thêm/bỏ điều kiện tạo mưa;9vị trí quan sát, bảng và mặt cắt2D cùng dữ liệu. Có mở rộng THPT định tính có nguồn; không gán một suất giảm nhiệt cho mọi khối khí. |
| U103 | Hai lời giải thích “có núi luôn mưa”/“cần điều kiện”, dự đoán trước ghi A/B, chặn đổi nhiều biến, bản ghi bất biến. Phân biệt kết luận cơ chế mô hình với nguyên nhân ở địa phương thật; có hướng “chưa đủ dữ kiện”. |
| U104 | Bốn bài L9B2/L11B1/L11B2/L12B11:19summary,4takeaway lists,4guide/8selfChecks; giữ8đề mục/11nhánh, hệ giá, thuế, chỉ tiêu/năm/phạm vi trong nội dung cũ. |
| U105 | Ba bảng giả định về tỉ trọng/giá trị, dân số/mật độ, tổng GNI/bình quân; đồ thị đường đổi miền trục vẫn giữ số. Bảng gốc luôn mở; ba kiểu nhận định hỗ trợ/bác bỏ/chưa đủ, hai facts thật/khác nhau và phần tự viết trước rubric. |
| U106 | Mở rộng production_chain cũ bằng liên kết tới2phương án và3kịch bản giao hàng; so chi phí kế hoạch với lượng giao/thiếu, chọn mục tiêu và lập luận đánh đổi. Bài tập60/40 cũ giữ nguyên. Không buộc tải3D. |
| U107 | Hai thẻ World Bank thật về Việt Nam2020/2021, cùng nguồn nhưng khác hệ giá hiện hành/cố định2015. Giữ mã chỉ tiêu, ngày cập nhật/đọc, API gốc và ghi công CC BY4.0; rubric nhiều hướng, không NLP. |

## Đường vào và dữ liệu được giữ

Mô hình mới `/mo-hinh-3d/gio-vuot-nui`, whitelist4bài U100, quay về `#section-self-check`. Thư viện9mô hình/33bài liên kết;26association mô-đun cũ giữ nguyên. Guide4bài khí hậu giữ liên kết minh họa gốc/Atlat nếu có; link Khí áp & gió mùa chỉ mang `from` khi metadata bài thực sự hỗ trợ.

Phòng thực hành `/thuc-hanh/lap-luan?hoat-dong=du-lieu|chuoi-cung-ung|kiem-nguon`; whitelist L9B2/L11B1/B2/B3/L12B11. Bốn guide U104 và công cụ liên quan mở đúng hoạt động; minh họa production_chain L11B2 có CTA tới phần so phương án. L11B3 chỉ nối hoạt động/visual cũ, chưa thêm lý thuyết U108. Điều hướng metadata nhẹ, không kéo facade gom7bank vào runtime. Layout có Suspense/RouteErrorBoundary sẵn; mô hình giữ boundary riêng.

Integrity so baseline `28770707f5e9d253673319667c79b0bf12e13c23`:8bài chỉ thay53summary/8takeaway lists/8studyGuide,19topic/34branch giữ nguyên;188bài khác nguyên vẹn.331file cũ được bảo vệ, bao gồm water/solar/terrain, GLB, logo, token Mono, Storage, bankVersion, baseline duyệt và các fingerprint cũ. Tổng196bài/340MCQ/56cụm/196minh họa không đổi;18guide/36câu tự kiểm.196in_review/0provisional; hiệu chuẩn địa cầu cũ vẫn unverified.

## Hợp đồng khoa học và dữ kiện

Đọc hai mục WMO International Cloud Atlas2017 ngày25/11: [đón gió](https://cloudatlas.wmo.int/en/orographic-influences-on-the-windward-side.html), [khuất gió](https://cloudatlas.wmo.int/en/orographic-influence-on-the-leeward-side.html). Nâng khí, đủ ẩm, ổn định và điều kiện phát triển hạt mưa có vai trò khác nhau; mây gần đứng yên không có nghĩa khí đứng yên. Không dùng ảnh từ nguồn.

Theo blueprint U87, phần mới giữ định tính. Dải núi đối xứng4.000m, đường khí cách mặt cắt100m theo quy ước; độ nâng cực đại bằng độ cao đỉnh. Các ngưỡng tự đặt800m/4.000m biểu diễn hai mẫu ẩm, không là công thức độ cao mây hoặc số đo RH. Chỉ nhánh nâng được xét ngưng tụ; mưa còn cần cờ điều kiện tạo hạt đủ lớn. Nhánh hạ chỉ có đường đi/xu hướng ấm lên, trạng thái mây/mưa là **chưa đánh giá**, không là0mưa. Mây/vạch mưa là ký hiệu được đặt quanh vị trí đang xem để dễ đọc, không là kích thước/thể tích thực. Các bước là vị trí, không là phút/giờ; không tự chạy animation. Tạo/dọn cảnh theo thay đổi, không thêm RAF nhàn rỗi. Camera3D không dùng đo độ dốc/khí tượng; mặt cắt2D có thang ngang/đứng riêng.

Không xuất nhiệt độ°C hoặc lượng mưa mm, không áp hệ số0,6°C/100m của môi trường cho mọi khối khí. Phần THPT giải thích giãn nở, nhiệt ẩn và khí hạ định tính từ nội dung bài đã có/WMO; cần mô hình nhiệt động và phê duyệt riêng trước khi thêm dự báo định lượng. Chưa tính dòng vòng núi, nghịch nhiệt, sóng khuất gió, hoàn lưu mùa hoặc điều kiện địa phương. Nguyên lí được đối chiếu trước mã hoá; không tuyên bố giáo viên đã duyệt các ngưỡng tự đặt.

Ba bộ U105 do GEOEASY tự đặt. Tỉ trọng30%×100=30,20%×200=40; giảm10điểm% nhưng giá trị tăng10. Mật độ100.000/100=1.000 và200.000/400=500người/km². GNI600tỉ/30triệu=20.000 và900tỉ/90triệu=10.000US$/người. Đồ thị đường0–100% hoặc15–35% không đổi dữ liệu/phép tính; không gọi mọi trục không bắt đầu0 là sai, không lấy độ dốc nét vẽ làm chênh lệch. Bảng vẫn mở và đơn vị/mẫu số được ghi đầy đủ. Tăng số tiền chưa là tăng thực nếu thiếu hệ giá; bình quân chưa mô tả từng người.

U106 cùng nhu cầu100linh kiện/kỳ: tập trung M đặt100giá10→chi phí kế hoạch1.000; chia M60giá10+N40giá12+40phối hợp→1.120. Bình thường cả hai giao100; M dừng thì giao0/40, thiếu100/60; N dừng thì giao100/60, thiếu0/40. Không có xác suất/hoàn tiền/tồn kho/đổi nguồn trong kỳ nên không tính chi phí kỳ vọng, thực chi hoặc lợi nhuận. Nguồn còn lại giao đủ là giả định tình huống, có thể sai khi dùng chung cảng; rubric yêu cầu nêu điều kiện đổi quyết định.

U107 đối chiếu trang [WB hiện hành](https://data.worldbank.org/indicator/NY.GDP.PCAP.CD), [WB cố định2015](https://data.worldbank.org/indicator/NY.GDP.PCAP.KD), hai phản hồi API được lưu trong evidence. Việt Nam2020/2021, cập nhật nguồn11/11/2026, đọc25/11/2026; không tráo ba mốc thời gian. Số gốc3534,03953482647→3704,1935590038US$/người hiện hành và3303,16949807493→3358,21734764714US$/người cố định2015 cho mức tăng riêng4,8147%/1,6665%. Hiển thị làm tròn2chữ số, tính từ số gốc. Hai thẻ là2chỉ tiêu cùng WB, không là2cơ quan độc lập. Không chia chéo hai hệ giá; GDP/người khác tổng GDP hoặc thu nhập thực nhận mỗi hộ. Ghi công WB/WDI, CC BY4.0 và các thay đổi lọc kỳ/làm tròn. [UNDP HDI](https://hdr.undp.org/data-center/human-development-index) chỉ đọc thêm, không tạo số HDI chưa có.

## Kiểm chứng và giới hạn nghiệm thu

Nhóm test mới kiểm đường khí khớp tam giác/cao độ, gió đổi sườn, thiếu ẩm/núi thấp không ép mây, có mây chưa ép mưa, nhánh hạ giữ unknown; snapshot bất biến/giữ biến; resource Three sở hữu và dọn một lần. UI/SSR kiểm fallback/retry, bản ghi A/B giữ khi đổi điều kiện, gợi ý theo phạm vi, facts thật/khác nhau, đổi miền trục giữ ghi chép, đổi bộ/tình huống reset phần làm và gợi ý ẩn lại khi sửa. Các phản hồi mở dùng rubric tự kiểm/giáo viên, không tự chấm NLP hoặc suy hiệu quả tư duy dài hạn.

Bộ đầu phát hiện2fixture mục lục cũ kế thừa L7B1 trước khi có studyGuide. Đã thêm self-check đúng thứ tự và bỏ guide rõ ràng trong fixture tối giản; thêm kiểm conditional guide cho cả196bài. Không sửa logic mục lục để làm mất mục mới. Log trước/sau được giữ. SSR18trạng thái bài (8guide mới+L11B3, hai chế độ),7ngữ cảnh mô hình và21ngữ cảnh phòng thực hành; IDs duy nhất, quay lại đúng bài, nguồn/đơn vị có mặt.

CSS bỏ qua/renderer-controls dùng fixture CPU, không phải browser/GPU/touch hoặc đánh giá layout. Chưa có công cụ browser control/viewer/cua_repl.js trong môi trường; không mở server preview hoặc cài browser thay thế. Checklist O01–O08/R01–R07 mới chưa chạy; S/T/W/V1/U72 cũ giữ trạng thái. Q28Đang kiểm,32caseV1khác chưa bắt đầu,6đo thiết bị chờ. Không gán phản hồi v61 hoặc nghiệm thuU69 thành kết quả bản mới.

Native đã xác nhận phát hành; tiến độ mở rộng là21/24bước=87,5% theo số bước:U87chuẩn bị và20đợt tính năng. Lý thuyết pilot18/21,4/4mô hình ưu tiên được triển khai, chưa phải duyệt học thuật/hiệu quả học tập hoặc phần trăm có trọng số toàn dự án. Chuỗi gốc69/69 đã nghiệm thu giữ nguyên. TiếpU108ba bản tóm tắt cuối và bài chuyển giao, rồiU109thiết bị/accessibility/tải mô hình,U110nghiệmthu pilot theo nguồn bằng chứng. Không tự đánh dấu các ca này hoàn tất. Giữ mốc đo28/11,đóng băng30/11,nghiệmthu01–02/12,bàn giao03/12.


Build từ commit sạch đúng source phát hành;87file archive khớp manifest/build,7tham chiếu entry không thiếu. Native xác nhận v69/source/deployment/87file; archive chuẩn hoá native chưa tải lại. Gói nén24.370.080bytes; chỉ manifest+dist,khôngcredential/source. Các cảnh báo chunk lớn cũ được giữ tronglog. Một shell wrapper từng báoexit1 cạnh435pass/0fail; đã chạy lại nguyên trạng bằng Python subprocess, exit0được lưu rõ trong test-process-result.json. Không sửa app để xử lí lần kiểm wrapper này.
