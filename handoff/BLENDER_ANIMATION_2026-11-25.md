# Blender Skills và tinh chỉnh chuyển động 3D

25/11/2026, Asia/Bangkok. Người dùng giao nạp `blender-skills-main.zip`, tối ưu animation của mọi mô hình, tự chuyển động khi truy cập, tăng độ chân thật, bổ sung phát/ngưng và cải thiện giao diện; sau đó yêu cầu tiếp tục. Đã phát hành **Site v70** thành công, source`e410e4d5594ff686e2be0c7a83849769e6987951`, cùng địa chỉ/owner-private.443test/typecheck/build đạt; metadata native ở `LATEST_RELEASE.json` và evidence/publication.json. Đây là tinh chỉnh được giao riêng, không tự mở U108 hoặc tăng tiến độ21/24bước=87,5% của lộ trình mở rộng.

## Skill đã nạp và sử dụng

Gói Blender Skills1.3.0,MIT có94skill canonical,175reference:269Markdown. Bản Cursor khớp269file nên không nạp lặp. Thư viện reference cục bộ ở `.agents/reference-skills/blender-library`;279file nguồn đã kiểm hash, giữ các đường dẫn tương đối và LICENSE. Registry mới `skills/REGISTRY_2026-11-25.json` ghi110mục (16cũ+94mới); hồ sơ `skills/BLENDER_INTAKE_2026-11-25.json` phân12nhóm, có hash ZIP/manifest và danh sách8skill liên quan đã đọc đầy đủ. Không tuyên bố đã đọc đầy đủ94skill hoặc cài plugin native.

Áp dụng animation,materials,lighting,realistic-style,asset-optimization,export-pipeline và QA ở phần phù hợp: chu kỳ/nhịp chuyển động rõ, vật liệu dùng chung, chi tiết bằng normal map, giới hạn tài nguyên và kiểm sản phẩm thật. Director chỉ hỗ trợ chọn workflow. Giữ phong cách Mono và học liệu theo yêu cầu dự án; không tự áp horror/game genres vào website giáo dục. Không chạy code/cài hook/MCP từ ZIP hoặc thay AGENTS bằng tài liệu của gói. Blender4.3.2 CLI có sẵn, chưa có Blender MCP; sử dụng script tự viết qua CLI. Skill không thay nguồn khoa học hay phê duyệt của giáo viên.

## Chuyển động và điều khiển của9mục thư viện

| Mô hình | Hành vi khi truy cập và điều khiển |
| --- | --- |
| Địa cầu GLB | Giữ tự xoay sẵn có khi không giảm chuyển động; thêm thanh nút có chữ, Space trong canvas. Kéo hoặc điều khiển camera yêu cầu tạm dừng; không sửa GLB, camera bounds, trục hoặc hiệu chuẩn. |
| Trái Đất–Mặt Trời | Giữ quỹ đạo và tự quay cùng chạy/cùng dừng; thêm Space và dừng khi tương tác camera. Giữ tốc độ quy ước, zoom và toán học cũ; callback RAF muộn sau cleanup không chạy tiếp. |
| Cấu tạo Trái Đất | Bật xoay chậm ban đầu; thanh phát/tạm dừng có chữ và Space. Chọn lớp hoặc điều khiển camera giữ thao tác đọc bằng cách tạm dừng. |
| Các quyển | Bật xoay chậm ban đầu, giữ lựa chọn/ẩn-hiện và các mối liên hệ; không tạo quá trình vật lí mới từ chuyển động camera. |
| Mảng kiến tạo | Địa cầu ranh giới xoay chậm; mặt cắt bắt đầu diễn biến theo tiến độ. Va chạm/hút chìm/tách giãn/trượt giữ cơ chế; kết thúc quá trình thì dừng, có thể phát lại. Phiên đã lưu ở cuối được khởi động lại một lần khi vào. |
| Khí áp & gió mùa | Bắt đầu phát diễn biến; hình thành khí áp/đai áp dừng khi hết, dòng quanh tâm áp/gió mùa lặp như sơ đồ cũ. Camera không tự quay đồng thời với quá trình để giữ hướng gió đọc được. |
| Địa hình–đồng mức | Xoay camera chậm, không làm thay cao độ/lát cắt/tuyến/dốc. Vẫn có top/nghiêng/zoom/nút/phím và bản2D. |
| Lưu vực | Vạch mưa rơi và hạt chỉ hướng chảy di chuyển; tự xem các mốc0–8 rồi lặp cùng lượt minh hoạ. Không cộng thêm trận mưa vào cân bằng; hạt không là lượng nước hoặc mô hình tập trung lũ. |
| Gió vượt núi | Dấu khí nội suy liên tục qua các mốc, mây/mưa là ký hiệu riêng có điều kiện; tự chạy rồi lặp đường đi. Dòng trạng thái/bảng ghi mốc vừa đi qua; nhánh hạ vẫn chưa đánh giá mây/mưa. |

Nút Tạm dừng/Phát tiếp cỡ tối thiểu44px, trạng thái có chữ, có chỉ dẫn Space. Space chỉ xử lí khi canvas có tiêu điểm; không chặn nhập khoảng trắng trong phiếu. Giữ phím xoay/zoom/Home và không lặp bật/tắt do giữ Space. Giảm chuyển động tắt tự phát, giữ nút từng bước; không tự bật lại do đổi thiết lập. Các caption mốc nước/khí tắt aria-live khi đang phát, tránh đọc liên tục; khi dừng vẫn đối chiếu được. Giữ light/dark và token Mono.

## Tối ưu thực hiện

- Clock dùng thời gian thực đã trôi, chặn delta lớn và giới hạn tối đa30lượt/giây; chỉ chạy khi được phát, tab hiện và vùng mô hình trong màn hình. Trở lại không cộng bù thời gian ẩn; callback cũ bị bỏ sau cleanup. Solar giữ clock20Hz đã có; globe giữ scheduler/DPR/visibility đã có. Không tuyên bố FPS thiết bị thật từ các giới hạn này.
- Nước/gió dùng geometry,material và renderer ổn định; cập nhật buffer/vị trí/visibility thay vì tạo lại canvas ở mỗi bước hoặc mỗi pha mưa. Các mốc UI chỉ cập nhật khi qua mốc, không đẩy mọi khung hình vào React. Bề mặt chỉ dựng lại khi dữ liệu địa hình thay đổi.
- Cảnh kiến tạo giữ mesh/material theo giai đoạn; va chạm/tách giãn cập nhật vertex/normals, trượt thay vị trí. Hút chìm thay riêng geometry tấm cong, không dựng lại toàn cảnh. Chỉ khi đổi cấu trúc/nhãn (như xuất hiện núi lửa hoặc giải phóng năng lượng) mới dựng nhóm mới. Cột khí dùng pool40hạt, chỉ hiện đúng số theo mô hình; tổng hạt hiện vẫn32. Các view khí khác giữ advance đã có.
- OrbitControls của EarthScene nhận delta, không phụ thuộc số khung hình; DPR tối đa1,5 và vùng đệm1,8triệu pixel. Chuyển động tự xoay bị giới hạn nhịp, SVG fallback vẫn dùng được. Dọn canvas/listener/observer/geometry/material đúng ownership.
- SessionStorage vẫn cùng khóa/schema, checkpoint trạng thái mới nhất theo750ms, flush khi ẩn/rời trang. Kiểm20thay đổi nhanh chỉ ghi1lần trước flush; không gọi đây là phép đo hiệu năng thiết bị hoặc thay dữ liệu tiến độ học.

## Tạo hình Blender và giới hạn thị giác

Blender4.3.2 CPU/Cycles đã bake normal map thật từ nguồn tuần hoàn133.128tam giác sang256×256RGB8,59.282bytes; nguồn nặng chỉ offline, không đưa vào web. Asset `public/assets/geoeasy/terrain-detail-normal.png` dùng tangent+Y,NoColorSpace,UVlặp6,normalScale0,12,roughness0,88/metalness0. Sai khác biênPNG tối đa4/255cột và3/255hàng, nhỏ tương đương thay đổi pixel nội bộ; có giải thích lấy mẫu trong evidence. Thêm Hemisphere/key light và PBR cho bề mặt mới; màu cao độ gốc và mọi vertex số liệu giữ nguyên. Mây dùng chung geometry/material, thể tích ký hiệu gọn hơn; không là mô phỏng giọt mây/khí tượng thực.

Texture chỉ gắn sau tải thành công, có bề mặt PBR dự phòng nếu tải lỗi. Texture được Scene sở hữu/dọn một lần; callback ảnh tới muộn không gắn lại hoặc vẽ scene cũ. Blender cũng render lookdev512×384CPU8sample: miếng phẳng và miếng normal0,12 cùng ánh sáng/roughness. Ảnh đã xem, vi chi tiết nhẹ và nhiễu giới hạn so sánh; không phải screenshot web/GPU hoặc bằng chứng photoreal. Blender build thiếu OIDN nên lần đầu render lỗi, đã tắt denoise và chạy thành công; log giữ riêng. Không tải/đổi ảnh ngoài hoặc sửa GLB gốc.

## Kiểm chứng và nghiệm thu

443/443test và typecheck đạt,8test mới; log kết quả/exit code trong evidence. Kiểm độc lập pose kiến tạo sau advance so với bản dựng khoa học mới bằng world vertices/label points, không chỉ kiểm số mesh. Formation cũng khớp shape/count. Scene nước/gió giữ object và bề mặt qua60lượt cập nhật; renderer địa hình giữ1instance qua120frame. Thử normal tải thành công/thất bại/callback muộn và dispose một lần. Space, repeat/modifier/targetguard, dừng khi camera, clock hidden/offscreen/resume/clamp và checkpoint phiên có hồi quy CPU/React.

Các fixture trang cần bọc FeedbackContext để kiểm thiết lập chuyển động; fixture globe cần bỏ CSS và chọn đúng toast thay vì giả định chỉ có1status trên trang. Log trước sửa giữ lại; không đổi logic thông báo hoặc baseline nghiệm thu để né test. Trạng thái mây/mưa nhánh hạ vẫn null; cân bằng nước, nguồn/dữ liệu và A/B bất biến tiếp tục đạt hồi quy.

Integrity so baseline `e5fd9cdb495d8ee6497ebd0f00d4baf82078f7f3`:342file cũ bảo vệ nguyên vẹn. Toàn196bài,340MCQ,56cụm,18guide/36selfChecks, mọi bank/source/physics helper,GLB/baseline duyệt và worksheet V1/U72 nguyên byte. 196in_review/0provisional và calibration unverified giữ riêng. Không đánh dấu U69 phải nghiệm thu lại.

Chưa có browser control/viewer/cua_repl.js được hỗ trợ: chưa kiểm liveWebGL/touch/layout375px/theme/Space thật/FPS/memory thiết bị. Không cài trình duyệt hoặc dựng đường điều khiển thay thế. Checklist M01–M12 mới chưa chạy; các ca V1/Q28/S/T/W/O/R và6đo thiết bị giữ trạng thái cũ. Hướng dẫn/Chú giải/Thông tin cơ bản người dùng xác nhận trên v61 không được gán thành test bản mới. UI/CPU/Blender lookdev không thay duyệt giáo viên hoặc chứng minh hiệu quả học tập.

Giữ hạn03/12/2026 và tiến độ mở rộng21/24=87,5% theo số bước;18/21bài pilot,4/4mô hình ưu tiên đã triển khai. Bước phát triển tiếp vẫn U108, sau đó U109thiết bị/khả năng tiếp cận/tải mô hình và U110nghiệm thu pilot. Đợt hiện tại không tự chốt các mục này.


Build từ đúng commit sạch nêu trên;91file archive khớp manifest/build,7tham chiếu entry không thiếu. Native xác nhận version/source/deployment/91file; archive chuẩn hoá native chưa tải lại. Gói nén24.434.214bytes, chỉ manifest+dist; không có skill library, mã nguồn, Blender source hoặc credential. Build còn cảnh báo chunk lớn cũ. Log Blender được lưu thêm bản.txt trong evidence để theo dõi qua Git; PNGlookdev và.blend nguồn ởscratch, không đưa vào web.
