from pathlib import Path
import csv,json
root=Path('/workspace/sites/geoeasy');models=[
 ('solar','Trái Đất–Mặt Trời','/mo-hinh-3d/trai-dat-mat-troi?from=geo6-b08&che-do=mua'),
 ('terrain','Địa hình','/mo-hinh-3d/dia-hinh?from=geo6-b14'),
 ('water','Lưu vực','/mo-hinh-3d/luu-vuc?from=geo6-b19'),
 ('orographic','Gió vượt núi','/mo-hinh-3d/gio-vuot-nui?from=geo8-b04'),
]
cases=[
 ('cold','Tải lạnh và bản thay thế','Ghi cách tắt cache hoặc cache chưa biết; mở sau đăng nhập, đo tới dữ kiện/3D dùng được; không xoá dữ liệu học.','Bảng/2D đọc được; ghi phương pháp/cache và thời gian thật, không gộp đăng nhập mà không chú thích.'),
 ('warm','Mở lại và rời giữa tải','Trong cùng SPA về bài rồi mở lại ba lần; một lượt rời khi khung còn tải.','Không chồng canvas/callback; đi về bài đúng; ghi thời gian và request thực, không suy từ unit test.'),
 ('motion','Phát/dừng, ẩn tab và giảm chuyển động','Thử phát/tạm dừng, ẩn tab/scroll khỏi khung, trở lại; bật giảm chuyển động và từng bước.','Không cộng bù thời gian ẩn; thao tác ổn định; giảm chuyển động được tôn trọng, số liệu đúng mốc.'),
 ('input','Bàn phím, chạm và tiêu điểm','Máy tính: Tab/Shift+Tab/mũi tên/+−/Home/Space trong canvas; điện thoại: kéo/chạm/nút zoom và bàn phím nhập câu trả lời.','Nhãn/tiêu điểm đọc được, nút thao tác được; khoảng trắng trong câu trả lời không bật/tắt mô hình.'),
 ('recovery','2D, lỗi và thử lại','Chuyển 2D; khi có thể, chặn scene chunk hoặc WebGL rồi thử lại sau nối mạng; giữ cấu hình/dự đoán.','Phần 3D lỗi không làm mất cả trang; 2D/bảng/cấu hình/ghi chép còn; ghi rõ retry hay reload cần thiết.'),
 ('layout','Màn hình hẹp, sáng/tối và trở về bài','Thử sáng/tối, viewport mục tiêu, cuộn bảng, mở liên kết nguồn và trở lại bài.','Không tràn toàn trang/che nút, cuộn bảng cục bộ; ghi viewport thực và trạng thái focus/navigation.'),
]
headers=['id','model','target_profile','target_viewport','scenario','url','steps','expected','actual_device_gpu','actual_browser_version','actual_viewport','actual_theme','actual_network','actual_cache_method','observed_load_seconds','observed_frame_memory_if_available','actual_result','tester','time_Asia_Bangkok','evidence','status']
p=root/'handoff/U109_DEVICE_CHECKS_2026-11-26.csv'
rows=[]
for key,name,url in models:
 for profile,target in [('desktop','>=1280px desktop; also375px responsive check'),('phone','actual phone width; aim375px,record actual')]:
  for case,title,steps,expected in cases:rows.append({'id':f'{key}-{profile}-{case}','model':name,'target_profile':profile,'target_viewport':target,'scenario':title,'url':url,'steps':steps,'expected':expected,'status':'Chưa chạy'})
with p.open('w',encoding='utf-8-sig',newline='') as f:
 writer=csv.DictWriter(f,fieldnames=headers);writer.writeheader();writer.writerows(rows)
assert len(rows)==48 and len({r['id'] for r in rows})==48
(root/'handoff/evidence/u109-model-resilience-2026-11-26/browser-capability.json').write_text(json.dumps({'date':'2026-11-26','timezone':'Asia/Bangkok','environmentId':'ccarenv_b64_Y2NhcmVudl8xMTc4YWNmMGIwNzA4MTkxYjY3YTMzYTkyNDRlY2FiNw','source':'cloud_environment.environment_status and read-only filesystem/tool inventory','environment':'running and connected','observationsCurrent':True,'remoteDesktopEnabled':True,'remoteDesktopState':'unknown','browserRuntimeAndPluginFilesExist':True,'offeredDesktopControlOrViewerTool':False,'actualBrowserActions':0,'previewServerStarted':False,'alternativeBrowserInstalledOrControlled':False,'interpretation':'Desktop capability exists but no control/viewer tool offered in this chat;not disabled or setup_failed. Project checks continue;real browser/device cases remain pending.','siteSkillRule':'If cua_repl.js is unavailable,skip browser QA'},ensure_ascii=False,indent=2)+'\n')
print('Prepared48unrun cases,4models x2device targets x6scenarios; actual measurement fields blank.')
