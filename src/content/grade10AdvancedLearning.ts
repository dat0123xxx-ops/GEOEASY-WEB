import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_10_ADVANCED_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    "lessonId": "geo10-b24",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Diện tích giảm, sản lượng có nhất thiết giảm?",
    "lead": "Tính riêng năng suất, diện tích và sản lượng trước khi nhận xét.",
    "sectionIds": [
      "geo10-b24-sgk-1",
      "geo10-b24-sgk-2"
    ],
    "syntheticLabel": "Hai vụ A/B giả định cùng cây, cùng cách tính diện tích thu hoạch; năng suất tấn/ha. Chưa có giá bán, chi phí, nước tưới hoặc chất lượng để đánh giá lợi nhuận/bền vững.",
    "exercise": {
      "table": {
        "title": "Diện tích giảm, sản lượng có nhất thiết giảm? · dữ kiện học tập",
        "columns": [
          "Vụ",
          "Diện tích thu hoạch (ha)",
          "Năng suất (tấn/ha)"
        ],
        "rows": [
          [
            "A",
            "200",
            "5"
          ],
          [
            "B",
            "180",
            "6"
          ]
        ]
      },
      "question": "Nhận xét nào giữ đúng các đại lượng?",
      "options": [
        "A đạt 1000 tấn, B 1080 tấn; sản lượng tăng 8% dù diện tích giảm 10%, chưa biết lợi nhuận.",
        "B chỉ đạt 186 tấn vì phải cộng diện tích với năng suất.",
        "Diện tích giảm nên sản lượng chắc chắn giảm 10%.",
        "B có năng suất cao hơn nên chắc chắn ít dùng nước và có lợi nhuận hơn."
      ],
      "answer": 0,
      "explanation": "A=200×5=1000 tấn; B=180×6=1080 tấn. Sản lượng tăng 80/1000×100=8%; diện tích giảm20/200×100=10%. Năng suất tăng bù phần diện tích, nhưng chưa có dữ kiện giá, chi phí, đầu vào hoặc tác động để kết luận kinh tế/môi trường."
    }
  },
  {
    "lessonId": "geo10-b25",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Tổng thuỷ sản và hai cách tạo sản phẩm",
    "lead": "Tính cơ cấu, rồi phân biệt số lượng với tình trạng nguồn lợi.",
    "sectionIds": [
      "geo10-b25-sgk-1",
      "geo10-b25-sgk-2"
    ],
    "syntheticLabel": "Lãnh thổ X, năm N giả định; bảng chỉ gồm cùng nhóm sản phẩm thuỷ sản, đơn vị tấn. Không có dữ liệu đàn tự nhiên, thức ăn, chất thải hoặc chi phí.",
    "exercise": {
      "table": {
        "title": "Tổng thuỷ sản và hai cách tạo sản phẩm · dữ kiện học tập",
        "columns": [
          "Hoạt động",
          "Sản lượng (tấn)",
          "Cách tạo sản phẩm"
        ],
        "rows": [
          [
            "Khai thác",
            "60",
            "Thu bắt từ nguồn lợi tự nhiên"
          ],
          [
            "Nuôi trồng",
            "40",
            "Có tổ chức thả giống/chăm sóc/quản lí"
          ]
        ]
      },
      "question": "Kết luận nào phù hợp với bảng?",
      "options": [
        "Nuôi trồng chiếm60% vì lấy sản lượng khai thác làm tử số.",
        "Tổng100 tấn, nuôi trồng40%; bảng chưa đủ kết luận nguồn lợi tự nhiên hoặc mọi tác động môi trường.",
        "Có nuôi trồng nghĩa là không cần nguồn nước và không có dịch bệnh.",
        "Tổng100 tấn chứng minh không hề khai thác quá mức."
      ],
      "answer": 1,
      "explanation": "Tổng60+40=100 tấn; nuôi trồng40/100×100=40%. Hai hoạt động khác cách tạo/thu sản phẩm, không chỉ khác ở biển hay ao. Sản lượng không cho biết đầy đủ trạng thái nguồn lợi, sức chịu tải hoặc chất lượng nước nên cần thêm dữ kiện khi đánh giá bền vững."
    }
  },
  {
    "lessonId": "geo10-b26",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Nhận hình thức bằng liên kết, không chỉ diện tích",
    "lead": "Đọc cấu trúc tổ chức của ba mô tả giả định.",
    "sectionIds": [
      "geo10-b26-sgk-1",
      "geo10-b26-sgk-2"
    ],
    "syntheticLabel": "A/B/C là mô tả học tập giản lược, không phải hồ sơ pháp lí một cơ sở thực. Các hình thức trong bài được nhận qua mục đích, liên kết và phạm vi, chưa đủ xếp hạng hiệu quả.",
    "exercise": {
      "table": {
        "title": "Nhận hình thức bằng liên kết, không chỉ diện tích · dữ kiện học tập",
        "columns": [
          "Mô tả",
          "Dấu hiệu"
        ],
        "rows": [
          [
            "A",
            "Đơn vị sản xuất hàng hoá có quản lí, kĩ thuật và lao động gia đình/thuê"
          ],
          [
            "B",
            "Hộ, trang trại, hợp tác xã và nhà máy nối vùng nguyên liệu–chế biến"
          ],
          [
            "C",
            "Lãnh thổ rộng có điều kiện tương đồng tương đối và sản phẩm chuyên môn hoá"
          ]
        ]
      },
      "question": "Cách ghép nào phù hợp?",
      "options": [
        "A là vùng, B là điểm công nghiệp, C là một hộ.",
        "Cả ba đều là trang trại, chỉ khác diện tích.",
        "A: trang trại; B: thể tổng hợp nông nghiệp; C: vùng nông nghiệp.",
        "Có nhà máy ở B nên mọi hoạt động không còn liên hệ nông nghiệp."
      ],
      "answer": 2,
      "explanation": "A có cấu trúc đơn vị hàng hoá; B nhấn liên kết giữa nhiều chủ thể và chế biến; C nhấn không gian chuyên môn hoá cấp rộng. Phải đọc chức năng và quan hệ, không lấy một ngưỡng diện tích chung hoặc tên công nghệ để phân loại.",
      "notebook": {
        "title": "Phiếu tìm hiểu mô hình nông nghiệp hiện đại",
        "fields": [
          {
            "label": "Mô hình, phạm vi và nguồn",
            "hint": "Ghi tên/nơi, năm, sản phẩm và nguồn; tách kế hoạch với kết quả đã đo."
          },
          {
            "label": "Cách tổ chức và công nghệ",
            "hint": "Nêu chủ thể, khâu liên kết và công nghệ thực sự dùng; không chỉ chép tên gọi."
          },
          {
            "label": "Hiệu quả có bằng chứng",
            "hint": "Tách năng suất/sản lượng, nước/đầu vào, thu nhập và tác động môi trường; ghi cách tính."
          },
          {
            "label": "Điều kiện và giới hạn",
            "hint": "Xét vốn, kĩ năng, đất/nước, thị trường và lợi ích người tham gia; ghi điều cần kiểm tra thêm."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo10-b28",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Cùng ngành, nhân tố trong hay ngoài theo phạm vi?",
    "lead": "Xác định lãnh thổ và nhu cầu của sản phẩm trước khi phân loại.",
    "sectionIds": [
      "geo10-b28-sgk-1",
      "geo10-b28-sgk-2"
    ],
    "syntheticLabel": "Hai dự án A/B giả định thuộc nước X; trong/ngoài xét theo toàn nước X. Không có dữ liệu để xếp dự án nào lợi nhuận hoặc bền vững hơn.",
    "exercise": {
      "table": {
        "title": "Cùng ngành, nhân tố trong hay ngoài theo phạm vi? · dữ kiện học tập",
        "columns": [
          "Dự án",
          "Dấu hiệu được cho"
        ],
        "rows": [
          [
            "A: khai thác quặng",
            "Có thân quặng trong nước, cần đường và phương án phục hồi"
          ],
          [
            "B: lắp ráp thiết bị",
            "Cần lao động/kĩ thuật trong nước, một phần linh kiện và vốn ngoài nước"
          ]
        ]
      },
      "question": "Nhận xét nào phù hợp?",
      "options": [
        "Mọi ngành đều phải đặt sát mỏ dù không dùng quặng trực tiếp.",
        "Vốn ngoài nước thuộc nhân tố tự nhiên vì dùng xây nhà máy.",
        "A có mỏ nên chắc chắn không cần thị trường và quản lí môi trường.",
        "A ràng buộc mỏ; B cần chuỗi cung ứng/kĩ năng; vốn ngoài là nhân tố bên ngoài nước X."
      ],
      "answer": 3,
      "explanation": "Yêu cầu địa điểm khác theo ngành: mỏ là ràng buộc trực tiếp của A, còn B cần phối hợp lao động, công nghệ, linh kiện và thị trường. Trong/ngoài phụ thuộc nước X đã chọn; có tài nguyên hoặc vốn không tự bảo đảm hiệu quả hay loại bỏ tác động."
    }
  },
  {
    "lessonId": "geo10-b29",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Công suất khác điện năng",
    "lead": "Dùng thời gian vận hành để đọc sản lượng, không chỉ nhìn MW.",
    "sectionIds": [
      "geo10-b29-sgk-1",
      "geo10-b29-sgk-2",
      "geo10-b29-sgk-3",
      "geo10-b29-sgk-4",
      "geo10-b29-sgk-5"
    ],
    "syntheticLabel": "Hai nguồn giả định phát ổn định đúng công suất trong số giờ đã cho, bỏ qua tổn thất. Không phải dự báo nguồn thực, không có dữ kiện chi phí hoặc phát thải.",
    "exercise": {
      "table": {
        "title": "Công suất khác điện năng · dữ kiện học tập",
        "columns": [
          "Nguồn",
          "Công suất phát (MW)",
          "Thời gian (giờ)"
        ],
        "rows": [
          [
            "A",
            "5",
            "4"
          ],
          [
            "B",
            "8",
            "2"
          ]
        ]
      },
      "question": "So điện năng nào đúng trong mô hình?",
      "options": [
        "A20 MWh, B16 MWh; A nhiều điện năng hơn dù công suất thấp hơn, chưa xếp hạng chi phí/phát thải.",
        "B luôn tạo nhiều điện năng hơn vì8>5.",
        "A20 MW, B16 MW vì nhân giờ không đổi đơn vị.",
        "A20 MWh chứng minh mọi ngày nguồnA cũng tạo đúng mức đó."
      ],
      "answer": 0,
      "explanation": "Điện năng=công suất×thời gian: A5×4=20 MWh, B8×2=16 MWh. MW là mức công suất, MWh là lượng năng lượng; phải có thời gian và điều kiện vận hành. Kết quả mô hình không cho chi phí hoặc tác động môi trường, và không áp tự động cho nguồn biến động."
    }
  },
  {
    "lessonId": "geo10-b30",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Ba không gian công nghiệp, ba dấu hiệu",
    "lead": "Nhận điểm, khu và trung tâm từ quan hệ tổ chức.",
    "sectionIds": [
      "geo10-b30-sgk-1",
      "geo10-b30-sgk-2"
    ],
    "syntheticLabel": "Các mô tả A/B/C giả định, không thay quy hoạch hoặc hồ sơ pháp lí. Không có số liệu để khẳng định hiệu quả môi trường đã đạt.",
    "exercise": {
      "table": {
        "title": "Ba không gian công nghiệp, ba dấu hiệu · dữ kiện học tập",
        "columns": [
          "Mô tả",
          "Dấu hiệu"
        ],
        "rows": [
          [
            "A",
            "Vài cơ sở gần nguyên liệu, liên hệ sản xuất ít"
          ],
          [
            "B",
            "Khu có ranh giới, nhiều doanh nghiệp dùng chung hạ tầng và quản lí"
          ],
          [
            "C",
            "Đô thị gắn nhiều khu/cơ sở, có hạt nhân và doanh nghiệp bổ trợ"
          ]
        ]
      },
      "question": "Cách ghép phù hợp là gì?",
      "options": [
        "A là trung tâm, B là một điểm, C không liên quan công nghiệp.",
        "A: điểm; B: khu; C: trung tâm. B vẫn cần vận hành xử lí và giám sát môi trường.",
        "B có hạ tầng chung nên mọi chất thải tự biến mất.",
        "C chỉ có thể là một khu riêng vì gắn đô thị."
      ],
      "answer": 1,
      "explanation": "A ít liên kết và đơn giản; B có ranh giới/hạ tầng/quản lí chung; C nhấn đô thị cùng hệ liên kết rộng và hạt nhân–bổ trợ. Hạ tầng chung hỗ trợ hiệu quả nhưng xử lí chất thải cần thiết kế, vận hành và kiểm tra thực sự."
    }
  },
  {
    "lessonId": "geo10-b31",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Giảm trên sản phẩm, tổng điện đã giảm chưa?",
    "lead": "Tính tổng trước khi kết luận áp lực tài nguyên.",
    "sectionIds": [
      "geo10-b31-sgk-1",
      "geo10-b31-sgk-2",
      "geo10-b31-sgk-3"
    ],
    "syntheticLabel": "Cùng loại sản phẩm ở hai kỳ giả định, điện trên sản phẩm tính kWh; chỉ xét điện, chưa có dữ liệu chi phí hoặc các loại chất thải. Nếu so phát thải điện, hệ số phải được cho rõ.",
    "exercise": {
      "table": {
        "title": "Giảm trên sản phẩm, tổng điện đã giảm chưa? · dữ kiện học tập",
        "columns": [
          "Kỳ",
          "Sản lượng (sản phẩm)",
          "Điện trên sản phẩm (kWh)"
        ],
        "rows": [
          [
            "A",
            "200",
            "5"
          ],
          [
            "B",
            "300",
            "4"
          ]
        ]
      },
      "question": "Nhận xét nào đúng với bảng?",
      "options": [
        "Điện trên sản phẩm giảm20% nên tổng điện cũng phải giảm20%.",
        "Tổng kỳB là304kWh vì cộng hai cột.",
        "Điện trên sản phẩm giảm20%, nhưng tổng tăng từ1000 lên1200kWh, tức20%; chưa đánh giá đầy đủ bền vững.",
        "Tổng điện tăng chứng minh không có cải tiến nào về cường độ."
      ],
      "answer": 2,
      "explanation": "Cường độ giảm(5−4)/5×100=20%. TổngA200×5=1000kWh, tổngB300×4=1200kWh, tăng200/1000×100=20%. Hai nhận xét có thể cùng đúng khi quy mô tăng. Cần thêm giá, đầu vào, chất thải, nguồn điện và điều kiện vận hành để đánh giá nhiều mặt."
    }
  },
  {
    "lessonId": "geo10-b32",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Công bố một phía và bằng chứng kiểm chứng",
    "lead": "Chọn cách viết phản ánh đúng phạm vi nguồn.",
    "sectionIds": [
      "geo10-b32-sgk-1",
      "geo10-b32-sgk-2"
    ],
    "syntheticLabel": "Tình huống giả định: doanh nghiệpX công bố giảm30% nước trên sản phẩm, nhưng tài liệu chưa nêu năm gốc, sản lượng hoặc số đo độc lập. Đây không phải cáo buộc hay số liệu doanh nghiệp thực.",
    "exercise": {
      "table": {
        "title": "Công bố một phía và bằng chứng kiểm chứng · dữ kiện học tập",
        "columns": [
          "Nguồn",
          "Thông tin đang có"
        ],
        "rows": [
          [
            "Bản giới thiệu doanh nghiệpX",
            "Khẳng định giảm30% nước trên sản phẩm"
          ],
          [
            "Hồ sơ hiện tìm được",
            "Chưa rõ năm gốc/phương pháp, thiếu sản lượng và kiểm chứng độc lập"
          ]
        ]
      },
      "question": "Cách xử lí phù hợp trong báo cáo là gì?",
      "options": [
        "Viết chắc chắn tổng nước đã giảm30% và không cần kiểm thêm.",
        "Tự đặt số liệu còn thiếu rồi ghi là thống kê chính thức.",
        "Bỏ mọi nguồn vì chưa thể biết tất cả thông tin.",
        "Ghi rõ đây là công bố củaX, tìm kỳ/mẫu số/sản lượng và nguồn đối chiếu; chưa kết luận tổng nước giảm30%."
      ],
      "answer": 3,
      "explanation": "Công bố cho biết bên đó nói gì, chưa là kết quả xác minh độc lập. Cần năm gốc, định nghĩa nước dùng, cách đo và sản lượng để tách cường độ với tổng; nguồn đối chiếu phù hợp giúp tăng độ tin cậy. Nếu chưa tìm được, giữ giới hạn trong báo cáo thay vì tạo số hoặc khẳng định quá mức.",
      "notebook": {
        "title": "Phiếu báo cáo một vấn đề công nghiệp",
        "fields": [
          {
            "label": "Đề tài và câu hỏi",
            "hint": "Chọn ngành/khu/trung tâm/tác động; ghi nơi, năm và điều muốn giải thích."
          },
          {
            "label": "Phiếu nguồn và phép xử lí",
            "hint": "Ghi đơn vị, tên tài liệu, năm số liệu, định nghĩa, phạm vi, đơn vị/URL và ngày đọc; đối chiếu nguồn."
          },
          {
            "label": "Hiện trạng, nguyên nhân và minh hoạ",
            "hint": "Nêu nhận xét có dữ kiện, tách tương quan/nhân quả; chuẩn bị bảng/sơ đồ/biểu đồ vào vở có chú thích."
          },
          {
            "label": "Giải pháp, kết luận và giới hạn",
            "hint": "Giải pháp cần điều kiện thực hiện; trả lời câu hỏi và ghi phần chưa đủ bằng chứng."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo10-b33",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Dịch vụ tăng tỉ trọng bao nhiêu?",
    "lead": "Đọc cùng phạm vi thống kê rồi phân biệt điểm phần trăm với giá trị tuyệt đối.",
    "sectionIds": [
      "geo10-b33-sgk-1",
      "geo10-b33-sgk-2",
      "geo10-b33-sgk-3",
      "geo10-b33-sgk-4"
    ],
    "syntheticLabel": "Dữ kiện lịch sử bảng 33 SGK tr.92, cơ cấu GDP thế giới 2000/2019; không tính thuế sản phẩm trừ trợ cấp sản phẩm. Không phải cơ cấu hiện tại hoặc giá trị GDP tuyệt đối.",
    "exercise": {
      "table": {
        "title": "Dịch vụ tăng tỉ trọng bao nhiêu? · dữ kiện thực hành",
        "columns": [
          "Ngành",
          "2000 (%)",
          "2019 (%)"
        ],
        "rows": [
          [
            "Nông nghiệp, lâm nghiệp, thuỷ sản",
            "5,2",
            "4,2"
          ],
          [
            "Công nghiệp và xây dựng",
            "30,7",
            "27,9"
          ],
          [
            "Dịch vụ",
            "64,1",
            "67,9"
          ]
        ]
      },
      "question": "Kết luận nào đúng theo bảng?",
      "options": [
        "Dịch vụ tăng 3,8 điểm phần trăm; chưa biết giá trị tuyệt đối tăng bao nhiêu khi thiếu tổng GDP tương ứng.",
        "Dịch vụ tăng đúng 3,8 tỉ USD.",
        "Dịch vụ tăng 3,8% vì 67,9−64,1=3,8.",
        "Mọi quốc gia đều có dịch vụ 67,9% năm 2019."
      ],
      "answer": 0,
      "explanation": "67,9−64,1=3,8 điểm phần trăm. Tổng mỗi năm bằng 100%, trong phạm vi không tính thuế sản phẩm trừ trợ cấp. Muốn tính giá trị dịch vụ cần tổng tương ứng, cùng cơ sở giá; bình quân thế giới không đại diện từng nước."
    }
  },
  {
    "lessonId": "geo10-b34",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Hai chuyến, một cự li bình quân",
    "lead": "Cộng luân chuyển từng chuyến trước khi tính trung bình.",
    "sectionIds": [
      "geo10-b34-sgk-1",
      "geo10-b34-sgk-2",
      "geo10-b34-sgk-3"
    ],
    "syntheticLabel": "Hai chuyến hàng giả định trong cùng kỳ, cùng một chỉ tiêu tấn hàng; bỏ qua chặng không chở hàng. Cự li đã cho là quãng đường vận chuyển, không đo trên màn hình. Chưa có dữ kiện đánh giá an toàn hoặc phát thải.",
    "exercise": {
      "table": {
        "title": "Hai chuyến, một cự li bình quân · dữ kiện thực hành",
        "columns": [
          "Chuyến",
          "Khối lượng (tấn)",
          "Cự li (km)"
        ],
        "rows": [
          [
            "A",
            "30",
            "120"
          ],
          [
            "B",
            "20",
            "200"
          ]
        ]
      },
      "question": "Tổng khối lượng, luân chuyển và cự li bình quân là bao nhiêu?",
      "options": [
        "50 tấn; 320 tấn.km; 160 km.",
        "50 tấn; 7600 tấn.km; 152 km.",
        "7600 tấn; 50 tấn.km; 152 km.",
        "50 tấn; 7600 tấn.km; 320 km."
      ],
      "answer": 1,
      "explanation": "Khối lượng=30+20=50 tấn; luân chuyển=30 × 120+20 × 200=7600 tấn.km; cự li bình quân=7600/50=152 km. Trung bình đơn giản(120+200)/2=160 km không đúng vì khối lượng hai chuyến khác nhau."
    }
  },
  {
    "lessonId": "geo10-b35",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Phủ sóng và sử dụng là hai chỉ tiêu",
    "lead": "Đối chiếu mẫu số hộ và điều kiện tiếp cận.",
    "sectionIds": [
      "geo10-b35-sgk-1",
      "geo10-b35-sgk-2",
      "geo10-b35-sgk-3"
    ],
    "syntheticLabel": "Một khu vực 100 hộ giả định; 80 hộ trong vùng có sóng,40 hộ sử dụng dịch vụ thường xuyên. Đây là cùng nhóm 100 hộ, chưa cung cấp dữ liệu đầy đủ về giá, thiết bị, kĩ năng hoặc chất lượng. Không phải thống kê một địa phương thực.",
    "exercise": {
      "table": {
        "title": "Phủ sóng và sử dụng là hai chỉ tiêu · dữ kiện thực hành",
        "columns": [
          "Chỉ tiêu",
          "Số hộ"
        ],
        "rows": [
          [
            "Tổng hộ",
            "100"
          ],
          [
            "Trong vùng phủ sóng",
            "80"
          ],
          [
            "Sử dụng thường xuyên",
            "40"
          ]
        ]
      },
      "question": "Nhận xét nào giữ đúng chỉ tiêu?",
      "options": [
        "80 thuêbao nghĩa là 80 người duy nhất.",
        "Có sóng nên cả 100 hộ đã dùng hiệu quả.",
        "Phủ sóng 80%, sử dụng thường xuyên 40%; cần tìm thêm điều kiện tiếp cận để giải thích chênh lệch.",
        "Có 40 hộ sử dụng nên không có hộ nào nằm ngoài vùng phủ sóng."
      ],
      "answer": 2,
      "explanation": "80/100=80%; 40/100=40%. Chênh lệch hai tỉ lệ là 40 điểm phần trăm nhưng không tự xác định nguyên nhân. Cần thêm giá, thiết bị, kĩ năng, chất lượng; không dùng số hộ như số thuê bao hoặc số người."
    }
  },
  {
    "lessonId": "geo10-b36",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Giảm nước mỗi lượt, tổng nước có giảm?",
    "lead": "Tính chỉ tiêu tổng và bình quân trên cùng kỳ.",
    "sectionIds": [
      "geo10-b36-sgk-1",
      "geo10-b36-sgk-2",
      "geo10-b36-sgk-3"
    ],
    "syntheticLabel": "Cơ sở lưu trú giả định, hai kỳ cùng độ dài/cùng cách thống kê lượt khách và nước. Một người có thể có nhiều lượt; không có dữ liệu lợi nhuận, chất thải khác hoặc toàn điểm đến.",
    "exercise": {
      "table": {
        "title": "Giảm nước mỗi lượt, tổng nước có giảm? · dữ kiện thực hành",
        "columns": [
          "Kỳ",
          "Lượt khách",
          "Nước sử dụng (m³)"
        ],
        "rows": [
          [
            "1",
            "12000",
            "600"
          ],
          [
            "2",
            "18000",
            "810"
          ]
        ]
      },
      "question": "Nhận xét nào đúng?",
      "options": [
        "Tổng nước giảm vì mỗi lượt dùng ít nước hơn.",
        "Tổng nước giảm 35%; nước mỗi lượt tăng 10%.",
        "18000 lượt chắc chắn là 18000 người khác nhau.",
        "Nước mỗi lượt giảm từ 0,050 xuống 0,045 m³, tức 10%; tổng nước vẫn tăng 35%."
      ],
      "answer": 3,
      "explanation": "Kỳ 1:600/12000=0,050 m³/lượt; kỳ 2:810/18000=0,045 m³/lượt, giảm(0,050−0,045)/0,050 × 100=10%. Tổng tăng(810−600)/600 × 100=35%. Chỉ tiêu tiết kiệm bình quân chưa chứng minh giảm tổng tác động hoặc đủ mọi tiêu chí bền vững."
    }
  },
  {
    "lessonId": "geo10-b37",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Tổng, cán cân và tỉ lệ xuất nhập",
    "lead": "Chọn phép tính theo đúng câu hỏi.",
    "sectionIds": [
      "geo10-b37-sgk-1",
      "geo10-b37-sgk-2"
    ],
    "syntheticLabel": "Một nền kinh tế giả định trong nămN, cùng phạm vi hàng hoá, cùng đơn vị triệu USD. Bảng không cho lợi nhuận, sản lượng thực hoặc mọi giao dịch đối ngoại.",
    "exercise": {
      "table": {
        "title": "Tổng, cán cân và tỉ lệ xuất nhập · dữ kiện thực hành",
        "columns": [
          "Chỉ tiêu",
          "Triệu USD"
        ],
        "rows": [
          [
            "Xuất khẩu",
            "180"
          ],
          [
            "Nhập khẩu",
            "140"
          ]
        ]
      },
      "question": "Bộ kết quả nào đúng?",
      "options": [
        "Tổng 320; cán cân+40 triệu USD, xuất siêu; tỉ lệ xuất/nhập khoảng 128,6%.",
        "Tổng 40; cán cân 320 triệu USD.",
        "Cán cân−40 triệu USD, nhập siêu.",
        "Xuất siêu 40 triệu USD chứng minh mọi doanh nghiệp đều lãi 40 triệu USD."
      ],
      "answer": 0,
      "explanation": "Tổng=180+140=320; cán cân=180−140=+40 triệu USD; xuất/nhập× 100=180/140 × 100≈128,6%. Tỉ lệ là%, cán cân là tiền; không từ cán cân suy mọi lợi nhuận hay toàn bộ sức mạnh kinh tế."
    }
  },
  {
    "lessonId": "geo10-b38",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Nguồn nào đủ để so sánh?",
    "lead": "Giữ cùng chỉ tiêu, kỳ, đơn vị và phạm vi trước viết kết luận.",
    "sectionIds": [
      "geo10-b38-sgk-1",
      "geo10-b38-sgk-2"
    ],
    "syntheticLabel": "Ba phiếu nguồn giả định để luyện kiểm chứng, không phải tài liệu hoặc số liệu của cơ quan thực. Bảng chỉ mô tả metadata, không có chuỗi số để tự tính tăng trưởng.",
    "exercise": {
      "table": {
        "title": "Nguồn nào đủ để so sánh? · dữ kiện thực hành",
        "columns": [
          "Phiếu",
          "Thông tin"
        ],
        "rows": [
          [
            "A",
            "Lượt khách địa bànX năm 2019, nguồn rõ; địa giới 2019"
          ],
          [
            "B",
            "Doanh thu toàn vùngY năm 2025, không nêu cơ sở giá"
          ],
          [
            "C",
            "Lượt khách địa bànX năm 2020, cùng định nghĩa/địa giới vớiA, nguồn rõ"
          ]
        ]
      },
      "question": "Lựa chọn nào phù hợp để bắt đầu so lượt khách qua thời gian?",
      "options": [
        "NốiA vàB rồi gọi chênh lệch là tăng số người.",
        "DùngA vàC cùng chỉ tiêu/phạm vi; vẫn kiểm phương pháp và điều kiện trước giải thích biến động.",
        "Chỉ cần tên nguồn, không cần năm hoặc đơn vị.",
        "B có năm mới hơn nên thay mọi dữ liệuA/C."
      ],
      "answer": 1,
      "explanation": "A/C cùng lượt khách, địa bàn và định nghĩa là cặp phù hợp hơn để bắt đầu so; cần đọc phương pháp, thời điểm và bối cảnh trước kết luận nguyên nhân. B khác chỉ tiêu/phạm vi/cơ sở giá. Không biến lượt thành số người duy nhất hoặc trộn doanh thu vào chuỗi lượt.",
      "notebook": {
        "title": "Phiếu xây báo cáo một ngành dịch vụ",
        "fields": [
          {
            "label": "Đề tài và câu hỏi",
            "hint": "Ghi ngành, lãnh thổ, thời kỳ và điều cần trả lời; chọn phạm vi có nguồn."
          },
          {
            "label": "Phiếu tư liệu",
            "hint": "Ghi đơn vị, tên, URL, năm/đơn vị/phạm vi và ngày đọc; kiểm cùng định nghĩa trước so."
          },
          {
            "label": "Dữ kiện và nhận xét",
            "hint": "Chọn bảng/hình tự làm có nguồn; tách dữ kiện, nhận xét và giả thuyết nguyên nhân."
          },
          {
            "label": "Kết luận và giải pháp",
            "hint": "Trả lời câu hỏi, gắn giải pháp với bằng chứng; ghi giới hạn và điều cần tìm thêm."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo10-b39",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Tái tạo không có nghĩa không cạn",
    "lead": "So tốc độ bổ sung với khai thác trong thời gian được cho.",
    "sectionIds": [
      "geo10-b39-sgk-1",
      "geo10-b39-sgk-2"
    ],
    "syntheticLabel": "Kho sinh khối giả định đầu năm 1000 đơn vị, nămN bổ sung 40 và khai thác 60, cùng đơn vị; bỏ qua các tăng/giảm khác. Đây là phép cân bằng mô hình, không phải mức khai thác khuyến nghị hoặc dữ liệu rừng thực.",
    "exercise": {
      "table": {
        "title": "Tái tạo không có nghĩa không cạn · dữ kiện thực hành",
        "columns": [
          "Thành phần",
          "Đơn vị sinh khối"
        ],
        "rows": [
          [
            "Đầu năm",
            "1000"
          ],
          [
            "Bổ sung trong năm",
            "40"
          ],
          [
            "Khai thác trong năm",
            "60"
          ]
        ]
      },
      "question": "Kết luận nào đúng theo mô hình?",
      "options": [
        "Là tài nguyên tái tạo nên cuối năm luôn tăng.",
        "Khai thác 60 nhỏ hơn 1000 nên không cần xét bổ sung.",
        "Cuối năm 980 đơn vị; tái tạo vẫn suy giảm khi khai thác vượt bổ sung theo điều kiện bài.",
        "Cuối năm 1100 đơn vị vì cộng cả lượng khai thác."
      ],
      "answer": 2,
      "explanation": "Kho cuối=1000+40−60=980, giảm 20 đơn vị trong năm mô hình. Khả năng bổ sung không bảo đảm giữ kho nếu khai thác nhanh hơn; tự nhiên còn có biến động và nhu cầu sinh thái cần xét. Không suy mức khai thác an toàn ngoài mô hình từ ba số này."
    }
  },
  {
    "lessonId": "geo10-b40",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Giảm cường độ và giảm tổng là hai phép kiểm",
    "lead": "Tính tổng điện trước khi nhận xét và giữ giới hạn tiêu chí.",
    "sectionIds": [
      "geo10-b40-sgk-1",
      "geo10-b40-sgk-2"
    ],
    "syntheticLabel": "Cơ sở giả định sản xuất cùng sản phẩm ởhai kỳ, cùng cách đo điện. Chỉ xét điện; nếu quy đổi phát thải trong bài thì giữ hệ số phát thải không đổi. Không có thông tin chi phí, nguyên liệu, việc làm hoặc chất thải khác.",
    "exercise": {
      "table": {
        "title": "Giảm cường độ và giảm tổng là hai phép kiểm · dữ kiện thực hành",
        "columns": [
          "Kỳ",
          "Sản lượng (sản phẩm)",
          "Điện trên sản phẩm (kWh)"
        ],
        "rows": [
          [
            "1",
            "200",
            "8"
          ],
          [
            "2",
            "240",
            "6"
          ]
        ]
      },
      "question": "Nhận xét nào đúng và không mở rộng quá dữ kiện?",
      "options": [
        "Giảm cường độ 25% nghĩa là tổng điện chắc chắn giảm 25%.",
        "Sản lượng tăng 20% nên tổng điện bắt buộc tăng 20%.",
        "Tiết kiệm điện đủ chứng nhận mọi tiêu chí phát triển bền vững.",
        "Cường độ giảm 25%; tổng điện 1600→1440 kWh, giảm 10%; chưa đủ kết luận mọi mặt bền vững."
      ],
      "answer": 3,
      "explanation": "Cường độ:(8−6)/8 × 100=25%. Tổng kỳ 1=200 × 8=1600 kWh; kỳ 2=240 × 6=1440 kWh; giảm 160/1600 × 100=10%. Cả tổng và bình quân giảm trong bộ số này; phát thải từ điện chỉ giảm cùng 10% nếu hệ số không đổi. Cần thêm các chỉ tiêu kinh tế, xã hội, môi trường khác."
    }
  }
];
