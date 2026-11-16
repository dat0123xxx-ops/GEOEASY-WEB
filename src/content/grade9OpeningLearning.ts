import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_9_OPENING_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    "lessonId": "geo9-b02",
    "grade": 9,
    "kind": "density",
    "updatedAt": "2026-11-16",
    "title": "Cùng số dân, mật độ có thể khác",
    "lead": "Thay đổi số dân hoặc diện tích A/B; sau đó đọc C/D là hai địa bàn riêng.",
    "sectionIds": [
      "geo9-b02-sgk-1",
      "geo9-b02-sgk-2"
    ],
    "syntheticLabel": "A/B trong bộ điều chỉnh và C/D trong bảng là các ví dụ giả định riêng, không đổi cùng nhau. C/D cùng thời điểm, cùng cách tính diện tích; mật độ là trung bình, không xác định số người từng ô hoặc tự phân loại nông thôn/thành thị.",
    "exercise": {
      "table": {
        "title": "C/D độc lập với bộ điều chỉnh · giả định",
        "columns": [
          "Địa bàn",
          "Số dân (người)",
          "Diện tích (km²)"
        ],
        "rows": [
          [
            "C",
            "200000",
            "100"
          ],
          [
            "D",
            "200000",
            "200"
          ]
        ]
      },
      "question": "So sánh nào đúng và giữ giới hạn dữ liệu?",
      "options": [
        "C và D cùng dân số nên luôn cùng mật độ.",
        "C có 2000 người/km², D có 1000 người/km²; chưa xác định loại quần cư chỉ từ hai mức trung bình.",
        "C có mật độ gấp đôi nên mọi ô 1 km² đều có cùng số người.",
        "D chắc chắn là nông thôn vì diện tích lớn hơn."
      ],
      "answer": 1,
      "explanation": "C:200 000/100=2 000 người/km²; D:200 000/200=1 000 người/km². C có mật độ gấp đôi do cùng dân số trên diện tích bằng một nửa. Mật độ trung bình chưa cho phân bố nội bộ; loại quần cư còn cần cấu trúc, chức năng, kinh tế và tiêu chí nguồn."
    },
    "prompt": "Mật độ dân số phụ thuộc vào số dân và diện tích như thế nào?",
    "hint": "Mật độ = số dân ÷ diện tích. Cùng số dân, diện tích nhỏ hơn thì mật độ cao hơn; chưa tự xác định loại hình quần cư."
  },
  {
    "lessonId": "geo9-b01",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Tỉ lệ tăng giảm, số dân có giảm không?",
    "lead": "Đọc cả số người và tỉ lệ tăng của ba mốc giả định.",
    "sectionIds": [
      "geo9-b01-sgk-2"
    ],
    "syntheticLabel": "Dữ liệu giả định: các mốc cách nhau một năm, cùng địa bàn và cách thống kê. Tỉ lệ là mức tăng từ mốc trước, không phải cơ cấu tuổi hoặc tỉ lệ sinh; bảng không dự báo dân số Việt Nam.",
    "exercise": {
      "table": {
        "title": "Ba mốc một địa bàn giả định",
        "columns": [
          "Mốc",
          "Số dân (người)",
          "Tăng so mốc trước (%)"
        ],
        "rows": [
          [
            "1",
            "100000",
            "Chưa có mốc trước"
          ],
          [
            "2",
            "101000",
            "1"
          ],
          [
            "3",
            "101505",
            "0,5"
          ]
        ]
      },
      "question": "Kết luận nào đúng từ mốc 2 sang mốc 3?",
      "options": [
        "Tỉ lệ tăng giảm từ 1% xuống 0,5% nhưng số dân vẫn tăng 505 người.",
        "Tỉ lệ tăng giảm nên số dân chắc chắn giảm 0,5 người.",
        "101505 là tỉ lệ phần trăm, không phải số dân.",
        "Số người và tỉ lệ tăng có cùng đơn vị nên thay thế nhau được."
      ],
      "answer": 0,
      "explanation": "101 505 − 101 000 = 505 người, bằng 0,5% của 101 000 người ở mốc 2. Tỉ lệ vẫn dương nên dân số tiếp tục tăng dù thấp hơn 1% của kì trước. Quy mô tính bằng người, khác tỉ lệ tính phần trăm; các mốc giả định chưa cho nguyên nhân sinh/tử/di cư."
    }
  },
  {
    "lessonId": "geo9-b03",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Mẫu số của tỉ lệ thất nghiệp",
    "lead": "Phân biệt lực lượng lao động với toàn bộ nhóm được khảo sát.",
    "sectionIds": [
      "geo9-b03-sgk-1",
      "geo9-b03-sgk-2"
    ],
    "syntheticLabel": "Nhóm 1 200 người từ 15 tuổi trở lên và các trạng thái là giả định trong cùng kì tham chiếu.50 người thất nghiệp đã đủ điều kiện không có việc, tìm việc và sẵn sàng;200 người ngoài lực lượng không tự gọi là thất nghiệp. Không đại diện tỉ lệ Việt Nam hoặc địa phương thực.",
    "exercise": {
      "table": {
        "title": "Ba nhóm cùng kì điều tra giả định",
        "columns": [
          "Nhóm",
          "Số người"
        ],
        "rows": [
          [
            "Có việc làm",
            "950"
          ],
          [
            "Thất nghiệp theo tiêu chí",
            "50"
          ],
          [
            "Ngoài lực lượng lao động",
            "200"
          ]
        ]
      },
      "question": "Mẫu số nào phù hợp để tính tỉ lệ thất nghiệp của nhóm này?",
      "options": [
        "950 người, chỉ những người có việc.",
        "1200 người, gồm cả 200 ngoài lực lượng.",
        "1000 người =950 cóviệc+50 thấtnghiệp, tỉ lệ 5%.",
        "50 người, chỉ số người thất nghiệp."
      ],
      "answer": 2,
      "explanation": "Lực lượng lao động gồm 950 người có việc và 50 người thất nghiệp: tổng 1000.50/1000×100%=5%.200 người ngoài lực lượng không vào mẫu số này; chưa có thông tin để gọi họ thất nghiệp hoặc thiếu việc làm."
    }
  },
  {
    "lessonId": "geo9-b04",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Từ bảng thu nhập đến nhận xét có căn cứ",
    "lead": "Tính mức chênh, số lần rồi nêu điều chưa biết.",
    "sectionIds": [
      "geo9-b04-sgk-2",
      "geo9-b04-sgk-3"
    ],
    "syntheticLabel": "C/D là hai vùng giả định cùng năm, phạm vi và phương pháp; chỉ tiêu thu nhập bình quân đầu người/tháng theo giá hiện hành, không phải lương một lao động. Không phải dữ liệu địa phương thực hoặc thông tin thu nhập của từng bạn.",
    "exercise": {
      "table": {
        "title": "Thu nhập bình quân đầu người · giả định",
        "columns": [
          "Vùng",
          "Triệu đồng/người/tháng"
        ],
        "rows": [
          [
            "C",
            "6"
          ],
          [
            "D",
            "4"
          ]
        ]
      },
      "question": "Nhận xét nào có bằng chứng trực tiếp?",
      "options": [
        "Mỗi người ở C đều nhận đúng 6 triệu đồng/tháng.",
        "Mức sống mọi mặt ở C chắc chắn gấp 1,5 lần D.",
        "C có tỉ lệ nghèo bằng 0% vì mức bình quân là 6 triệu.",
        "C cao hơn D 2 triệu đồng/người/tháng, bằng 1,5 lần; chưa biết thu nhập từng người."
      ],
      "answer": 3,
      "explanation": "6−4=2 triệu đồng/người/tháng;6/4=1,5 lần. Đây là hai phép so khác nhau của cùng chỉ tiêu. Bình quân chưa cho phân bố thu nhập, tỉ lệ nghèo hoặc mọi mặt mức sống; muốn so sức mua qua năm cần thêm thông tin về giá.",
      "notebook": {
        "title": "Phiếu nhận xét và nguồn của em",
        "fields": [
          {
            "label": "Nguồn và phạm vi",
            "hint": "Ghi tài liệu, năm, địa bàn, chỉ tiêu, đơn vị; dữ liệu giả định không là số liệu thực."
          },
          {
            "label": "Phép tính",
            "hint": "Ghi mức chênh cùng đơn vị và số lần, kiểm tra đúng mẫu số."
          },
          {
            "label": "Nhận xét có bằng chứng",
            "hint": "Nêu điều bảng trực tiếp cho thấy, kèm dữ kiện."
          },
          {
            "label": "Giới hạn và dữ kiện cần thêm",
            "hint": "Bình quân chưa biết từng người; địa giới hoặc giá khác cần đối chiếu trước khi so."
          }
        ]
      }
    }
  }
];
