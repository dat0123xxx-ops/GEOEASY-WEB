import type {LessonSection} from '../types/lessonEngine';

/** SGK Địa lí 11 Kết nối tri thức, Bài 25, trang 129: the inset is a report template. */
export const JAPAN_REPORT_OUTLINE: NonNullable<LessonSection['reportOutline']>={
  title:'Hoạt động kinh tế đối ngoại của Nhật Bản',
  sourceIds:['g11-sgk-u52'],pages:'129',
  items:[
    {title:'1. Khái quát về hoạt động kinh tế đối ngoại'},
    {title:'2. Một số hoạt động kinh tế đối ngoại của Nhật Bản',children:[
      {title:'a) Xuất, nhập khẩu'},
      {title:'b) Đầu tư trực tiếp nước ngoài (FDI) và Hỗ trợ phát triển chính thức (ODA)'},
      {title:'c) Chuyển giao công nghệ'},
    ]},
  ],
};
