# Nạp thư viện Blender Skills và cách dùng cho GEOEASY

25/11/2026, Asia/Bangkok. Người dùng gửi `blender-skills-main.zip` và yêu cầu nạp skill, tối ưu animation của các mô hình3D, tự chuyển động khi truy cập, có phát/tạm dừng và tối ưu giao diện. Hồ sơ này ghi việc tiếp nhận thư viện; phần triển khai ứng dụng, kiểm tra và phát hành do đợt tinh chỉnh riêng ghi lại. Không tự tính việc nạp skill là hoàn thành U108–U110 hoặc nghiệm thu V1.

## Kết quả nạp thực tế

- Gói khai báo **Blender Skills1.3.0**, ngày10/07/2026, giấy phép **MIT**; giữ nguyên LICENSE/ghi công `Copyright (c) 2026 blender-skills contributors`.
- Có **94 skill chuẩn**, **175 tài liệu tham khảo**, tổng269file Markdown trong `.claude/skills`. Bản `.cursor/skills` khớp từng byte của cả269file nên chỉ nạp một bộ.
- Đã chép279file/762.111byte vào `.agents/reference-skills/blender-library`, giữ cây `.claude/skills` để các đường dẫn tương đối của skill vẫn trỏ vào bộ gốc. Tạo thêm `CATALOGUE.json` cục bộ;279 là số file chép từ ZIP, không gồm catalogue được sinh.
- Các file thêm ngoài cây skill là README/LICENSE/version/SKILLS_GUIDE/QUICKSTART/CHANGELOG/CONTRIBUTING,2tài liệu trong`docs` và ảnh banner tài liệu. Không đưa website mẫu của gói vào GEOEASY.
- ZIP có974entry, tổng giải nén1.628.113byte; kiểm CRC đạt, không đường dẫn lặp/traversal/symlink. Không chạy mã hoặc lệnh cài đặt từ ZIP. Không nhập `.mcp.json`, `.cursor/mcp.json`, `.claude-plugin`, root`CLAUDE.md` hoặc thay AGENTS của dự án.
- Đây là **thư viện tham khảo cục bộ dùng theo tác vụ**, không phải94plugin native đã được kết nối hoặc94workflow chạy đồng thời. Giữ16skill/mẫu cũ; tổng danh mục cục bộ là110mục,94mục mới dùng namespace tham chiếu`blender:*` để phân biệt tên chung.

Kiểm kê đầy đủ, từng SHA-256 và đường dẫn nằm trong `skills/BLENDER_INTAKE_2026-11-25.json`. SHA-256 của ZIP: `6684f7555b3876b73dca8787ac8984f6c10860d01d19f91a043398241a9c4d7c`. Mã nguồn khai báo bởi gói: <https://github.com/arjun988/blender-skills>; phiên này dùng ZIP người dùng cung cấp, chưa clone hoặc xác nhận trạng thái repository ở URL đó.

Thư mục `.agents` đang nằm ngoài Git theo `.git/info/exclude` hiện có và không được đưa vào gói web. Hai hồ sơ intake trong `handoff` giúp tìm/kiểm lại thư viện khi đổi môi trường; nếu thư viện cục bộ bị mất thì nạp lại từ ZIP có đúng hash, không suy rằng nó đã được cài toàn cục.

## Phân loại94skill

| Nhóm | Số | Ví dụ | Mức phù hợp với GEOEASY |
| --- | ---: | --- | --- |
| Điều phối |1| `blender-director` | Lập brief, chọn pipeline/budget trước tác vụ tài nguyên3D. |
| Tạo hình |9| `blender-modeler`, `environment-artist`, `vegetation-artist` | Tài nguyên địa hình, cây hoặc cảnh bài học khi thực sự cần mesh mới. |
| Hoàn thiện tài nguyên |8| `materials`, `texture-workflow`, `uv-workflow`, `lookdev` | PBR, roughness, normal map và tái sử dụng vật liệu. |
| Chuyển động/kỹ thuật hình ảnh |9| `animation`, `lighting`, `camera-cinematography`, `vfx-fx` | Đợt hiện tại: thời gian, chu kỳ, ánh sáng, góc nhìn và hiệu ứng có mục đích. |
| Pipeline/tối ưu/xuất |12| `asset-optimization`, `lod-pipeline`, `export-pipeline`, `qa-review` | Giới hạn geometry/texture/draw calls, kiểm GLB và đánh giá trước bàn giao. |
| Phong cách nền |8| `realistic-style`, `stylized-style`, `isometric-style` | Chọn phần phù hợp; không áp tất cả phong cách lên cùng website. |
| Phong cách mỹ thuật mở rộng |15| `minimalist-style`, `hand-painted-style`, `painterly-style` | Chỉ tham khảo khi có tác vụ mỹ thuật; giữ Mono đã chọn. |
| Phong cách kinh dị |8| `body-horror-style`, `folk-horror-style`, `indie-horror-aesthetics` | Lưu tham khảo; không kích hoạt cho học liệu hiện tại. |
| Bối cảnh thế giới |5| `biome-worlds`, `historical-worlds`, `fantasy-worlds` | Biome có thể hỗ trợ cảnh sinh thái sau này; cảnh giả tưởng cần yêu cầu phù hợp. |
| Sắc thái bối cảnh |5| `cozy-wholesome-mood`, `brutalist-mood`, `neon-retrofuturism` | Tham khảo theo ấn phẩm/cảnh; không đổi nhận diện website mặc định. |
| Mỹ thuật theo thể loại trò chơi |13| `genre-strategy-sim`, `genre-card-party-idle`, `genre-open-world-sandbox` | Ý tưởng tương tác giáo dục tương lai, không tự chuyển website thành game. |
| Quy ước hình ảnh theo thời kỳ |1| `visual-console-eras` | Chỉ dùng khi có yêu cầu phong cách cụ thể. |
| **Tổng** |**94**| Từng tên có trong catalogue | Chọn đúng tác vụ, không nạp94prompt vào mỗi lượt sửa. |

## Các skill đã đọc và cách dùng ngay

Đã đọc đầy đủ8file`SKILL.md`: `blender-director`, `animation`, `materials`, `lighting`, `realistic-style`, `asset-optimization`, `export-pipeline`, `qa-review`; thêm3reference chung: `asset-pipeline.md`, `mcp-integration.md`, `polycount-budgets.md`. Các skill còn lại đã được kiểm tên/index/header/hash và phân loại; chưa đọc toàn bộ175reference. Không diễn giải việc kiểm kê thành đã áp dụng mọi workflow.

| Skill chọn | Áp dụng trong đợt animation hiện tại | Giới hạn cần giữ |
| --- | --- | --- |
| `blender-director` | Chốt mục đích từng mô hình, budget, pipeline và bằng chứng trước thay đổi. | Brief phục vụ website React/Three.js hiện có; không đổi stack theo ví dụ game AAA. |
| `animation` | Kiểm thời gian/chu kỳ, đường chuyển động, điểm nối vòng lặp, phát/tạm dừng từ vị trí hiện tại. | Chuyển động vật lí như Trái Đất tự quay có thể cần tốc độ đều; không ép quy tắc diễn hoạt nhân vật lên dữ kiện khoa học. |
| `materials` | Dùng master material/chia sẻ tài nguyên, roughness và normal map thích hợp. | Màu thể hiện dữ liệu và số đo địa hình giữ đúng; chi tiết bề mặt không tự là độ cao hoặc địa chất mới. |
| `lighting` | Có nguồn sáng có lý do, key/fill giúp đọc chiều sâu và đường chuyển động. | Ưu tiên đọc học liệu/light-dark; không thêm đèn hoặc bóng đổ nặng chỉ để giống cinematic. |
| `realistic-style` | Tham khảo ánh sáng/vật liệu hợp lí, chi tiết nhỏ qua texture thay geometry lớn. | Mục tiêu là tăng chiều sâu/hợp lí trong phong cách Mono; không tuyên bố photoreal/đúng thực địa khi chưa có nguồn và kiểm hình. |
| `asset-optimization` | Đặt budget riêng cho web/mobile, đếm tài nguyên và dọn đúng ownership/lifecycle. | Budget AAA trong gói là ví dụ; không tự nâng lên mesh/texture lớn hoặc đổi GLB gốc đã có. |
| `export-pipeline` | Nếu có tài nguyên Blender mới: ghi định dạng/scale/axis, kiểm file và nhập vào Three.js. | Khung Three.js hiện có có đơn vị hiển thị riêng; không áp1unit=1m lên dữ liệu cũ hoặc thay calibration bằng suy đoán. |
| `qa-review` | Tách kiểm toán geometry/cycle/code với kiểm hình trực tiếp, ghi defect và giới hạn rõ. | Skill yêu cầu screenshot cho tuyên bố thị giác; chưa có ảnh/kiểm engine thì không ghi đã nghiệm thu hình ảnh/GPU. |

Tự chạy và nút phát/tạm dừng là yêu cầu trực tiếp của người dùng. Tài liệu đính kèm hỗ trợ cách làm; các ví dụ/cấu hình trong ZIP không tự cấp quyền cài MCP, thay công cụ, gửi dữ liệu hoặc thay quy tắc của GEOEASY. Giữ giảm chuyển động, tạm ngưng khi tab/vùng quan sát bị ẩn, điều khiển bàn phím và vòng đời tài nguyên theo hợp đồng ứng dụng hiện có. Người dùng đang yêu cầu tinh chỉnh mới, không phải nghiệm thu toàn bộ thiết bị hoặc hiệu quả học tập.

## Tích hợp với các giai đoạn tiếp theo

| Giai đoạn | Nhóm skill hữu ích | Kết quả nên yêu cầu |
| --- | --- | --- |
| Đợt tinh chỉnh animation đang được giao |8skill đã chọn; UI UX Pro Max/Ponytail cũ tiếp tục hỗ trợ UI/code | Mỗi mô hình có hành vi tự chạy/phát/tạm dừng nhất quán; chuyển động có ý nghĩa; không cộng số đợt mới chỉ vì nạp skill. |
| U108 — ba bài cuối/chuyển giao | Chủ yếu quy tắc nội dung/Socratic hiện có; Blender chỉ hỗ trợ khi cần hình minh hoạ mới | Không dùng skill mỹ thuật thay nguồn SGK hoặc tự mở phần mô hình ngoài phạm vi bài. |
| U109 — thiết bị/accessibility/tải | `asset-optimization`, `lod-pipeline`, `qa-review`, `export-pipeline` | Số đo/tài nguyên/bằng chứng trên thiết bị thật; fallback và giảm chuyển động được thử riêng. |
| U110 — nghiệm thu pilot | `qa-review` hỗ trợ báo cáo, cùng giáo viên/người thử | Tách đạt kỹ thuật, đọc được hình, đúng học thuật và hiệu quả hoạt động; không suy hiệu quả tư duy từ kiểm code. |
| Sau pilot, tài nguyên/cảnh mới được giao | `environment-artist`, `geometry-nodes`, `procedural-modeling`, `vegetation-artist`, `texture-workflow` theo nhu cầu | Brief/budget/nguồn/giấy phép và kiểm nhập engine trước đưa lên web. Các style/world/genre còn lại chỉ kích hoạt theo yêu cầu phù hợp. |

## Khả năng môi trường và phần chưa được xác nhận

Đã kiểm `/usr/bin/blender`, phiên bản **4.3.2**. Danh sách tool của phiên này không cung cấp BlenderMCP. Có Blender CLI không đồng nghĩa có phiên BlenderMCP, desktop hoặc browser đã kết nối. Không cài addon/server từ ZIP; tài liệu `mcp-integration.md` có phần fallback khi MCP vắng mặt. Nếu tác vụ Blender được thực hiện qua CLI/`bpy` do dự án tự viết, phải ghi đúng cách thực hiện và giữ kết quả kiểm tra, không ghi đã gọi MCP.

Tiếp nhận thư viện không chạy animation, không kiểm GPU/browser, không duyệt nội dung học thuật, không thay `earth.glb` hoặc calibration`unverified`, không thay baseline tạm duyệt. Phần triển khai/thử nghiệm của parent cần bổ sung bằng chứng thực tế trước khi đưa ra kết luận về hình ảnh hoặc thiết bị. Không tự đánh dấu U109/U110/V1 hoàn thành từ hồ sơ này.
