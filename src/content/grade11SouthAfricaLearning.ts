import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_11_SOUTH_AFRICA_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    "lessonId": "geo11-b30",
    "grade": 11,
    "kind": "evidence",
    "title": "Tỉ trọng giảm, số người có giảm không?",
    "lead": "Kết hợp tổng dân số với cơ cấu tuổi cùng năm trước khi kết luận về quy mô một nhóm.",
    "sectionIds": [
      "geo11-b30-sgk2-t3"
    ],
    "syntheticLabel": "Dữ liệu lịch sử bảng 30.2 SGK tr.156, Nam Phi năm 2000/2020; tổng dân số triệu người, nhóm dưới 15 tuổi phần trăm dân số. SGK dẫn Liên hợp quốc 2022. Kết quả tính gần đúng do số gốc làm tròn, không phải điều tra mới.",
    "updatedAt": "2026-11-17",
    "prompt": "Số người trong nhóm = tổng dân số × tỉ trọng /100.",
    "hint": "Tính riêng cho từng năm; chênh tỉ trọng dùng điểm phần trăm, chênh số người dùng triệu người.",
    "exercise": {
      "table": {
        "title": "Dân số và nhóm dưới 15 tuổi ở Nam Phi theo SGK",
        "columns": [
          "Chỉ tiêu",
          "2000",
          "2020"
        ],
        "rows": [
          [
            "Tổng dân số (triệu người)",
            "44,9",
            "59,3"
          ],
          [
            "Nhóm dưới 15 tuổi (% tổng dân số)",
            "35,2",
            "28,7"
          ]
        ]
      },
      "evidence": [
        "Mẫu số của mỗi tỉ trọng là dân số của chính năm đó; hai năm có tổng dân số khác nhau.",
        "Nhóm tuổi chưa cho tình trạng học tập, việc làm, thu nhập của từng người."
      ],
      "question": "Cách tính và kết luận nào đúng từ bảng?",
      "options": [
        "Tỉ trọng giảm 6,5 điểm phần trăm nên chắc chắn số người dưới 15 tuổi giảm 6,5 triệu.",
        "Số người dưới 15 tuổi ở hai năm bằng nhau vì cơ cấu đều tính trên 100%.",
        "Khoảng 15,8 triệu lên 17,0 triệu người dù tỉ trọng giảm 6,5 điểm phần trăm.",
        "Lấy 59,3 × 35,2% để tính số người dưới 15 tuổi năm 2000."
      ],
      "answer": 2,
      "explanation": "Năm 2000: 44,9 × 35,2/100 = 15,8048 triệu; năm 2020: 59,3 × 28,7/100 = 17,0191 triệu, xấp xỉ 15,8 và 17,0 triệu. Tỉ trọng giảm từ 35,2% xuống 28,7%, tức 6,5 điểm phần trăm, nhưng quy mô nhóm tăng khoảng 1,2 triệu vì tổng dân số tăng. Không dùng tổng của năm này với tỉ trọng năm khác; kết quả là ước tính từ số làm tròn."
    }
  },
  {
    "lessonId": "geo11-b31",
    "grade": 11,
    "kind": "evidence",
    "title": "GDP Nam Phi: giữ đúng mẫu số và hàng thuế",
    "lead": "Đọc đủ bốn thành phần trong cơ cấu GDP rồi so tỉ trọng của hai mốc.",
    "sectionIds": [
      "geo11-b31-sgk2-t1",
      "geo11-b31-sgk2-t2"
    ],
    "syntheticLabel": "Dữ liệu lịch sử bảng 31.1 SGK tr.159, Nam Phi 2000/2020; đơn vị % GDP từng năm, nguồn sách dẫn Ngân hàng Thế giới 2022. Thuế sản phẩm trừ trợ cấp sản phẩm là điều chỉnh tài khoản, không phải ngành dịch vụ.",
    "updatedAt": "2026-11-17",
    "prompt": "Cộng đúng các thành phần của GDP, không đổi mẫu số thành tổng ba nhóm ngành.",
    "hint": "Ba ngành năm 2020 có tổng 90,5%; chênh hai tỉ trọng tính bằng điểm phần trăm.",
    "exercise": {
      "table": {
        "title": "Cơ cấu GDP Nam Phi theo SGK (% GDP từng năm)",
        "columns": [
          "Thành phần",
          "2000 (%)",
          "2020 (%)"
        ],
        "rows": [
          [
            "Nông nghiệp, lâm nghiệp và thuỷ sản",
            "2,6",
            "2,5"
          ],
          [
            "Công nghiệp và xây dựng",
            "28,2",
            "23,4"
          ],
          [
            "Dịch vụ",
            "61,2",
            "64,6"
          ],
          [
            "Thuế sản phẩm trừ trợ cấp sản phẩm",
            "8,0",
            "9,5"
          ]
        ]
      },
      "evidence": [
        "Bảng GDP 2020 khác cơ cấu hàng xuất khẩu; nhiều khoáng sản xuất khẩu không quyết định nhóm lớn nhất GDP.",
        "Tỉ trọng GDP dịch vụ 64,6% và tỉ lệ lao động dịch vụ 72,4% năm 2020 theo SGK có hai mẫu số khác nhau."
      ],
      "question": "Nhận xét nào giữ đúng dữ liệu của bảng?",
      "options": [
        "Gộp 9,5% thuế ròng vào dịch vụ nên dịch vụ chiếm 74,1% GDP.",
        "Dịch vụ 64,6% là lớn nhất trong ba nhóm ngành; ba nhóm cộng 90,5%, thêm 9,5% thuế ròng mới đủ 100%.",
        "Bỏ hàng thuế rồi vẫn gọi ba nhóm ngành là 100% GDP gốc mà không đổi tỉ trọng.",
        "Dịch vụ tăng 3,4 điểm phần trăm nên mọi doanh nghiệp dịch vụ đều tăng lợi nhuận 3,4%."
      ],
      "answer": 1,
      "explanation": "Năm 2020: 2,5 + 23,4 + 64,6 = 90,5%; cộng 9,5% thuế sản phẩm trừ trợ cấp sản phẩm được 100%. Năm 2000 cũng cần đủ 2,6 + 28,2 + 61,2 + 8,0 = 100%. Dịch vụ tăng từ 61,2% lên 64,6%, tức 3,4 điểm phần trăm, là chênh cơ cấu; bảng chưa có doanh thu, chi phí từng doanh nghiệp để suy lợi nhuận. Giữ hàng thuế riêng, không gộp vào dịch vụ hoặc tự chuẩn hoá ba ngành."
    }
  }
];
