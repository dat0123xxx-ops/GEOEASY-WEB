from pathlib import Path
from html import escape as esc
from html.parser import HTMLParser
import json,csv,hashlib,subprocess
root=Path(__file__).resolve().parents[3];ev=Path(__file__).parent
s=json.loads((ev/'pilot-audit.json').read_text());assert (s['lessonCount'],s['topicCount'],s['branchCount'],s['selfChecks'],s['SSRStates'])==(21,51,79,42,42)
# This generator prepares empty review forms; never regenerate over human observations.
review_path=root/'handoff/U110_TEACHER_REVIEW_2026-11-26.csv'
trial_path=root/'handoff/U110_BEFORE_AFTER_TEMPLATE_2026-11-26.csv'
if review_path.exists():
 existing=list(csv.DictReader(review_path.open(encoding='utf-8-sig')))
 assert len(existing)==21 and all(r['decision']=='Chờ duyệt' and not any(r[k].strip() for k in ['reviewer_name','reviewer_role','reviewed_at_Asia_Saigon','evidence','notes']) for r in existing),'Human review data exists; preserve it and create a separate versioned kit.'
if trial_path.exists():
 assert not list(csv.DictReader(trial_path.open(encoding='utf-8-sig'))),'Observed before/after data exists; do not overwrite.'
base='https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site'
def e(v):return esc(str(v),quote=True)
def link(url,label):
 assert url.startswith(('https://','http://'))
 return f'<a href="{e(url)}" target="_blank" rel="noreferrer">{e(label)}</a>'
def paras(text):return ''.join(f'<p>{e(t)}</p>' for t in text.split('\n\n') if t.strip())
def ul(items):return '<ul>'+''.join('<li>'+e(i)+'</li>' for i in items)+'</ul>'
css='''body{margin:0;background:#e8e8e3;color:#20201e;font:16px/1.65 system-ui,Arial,sans-serif}main{max-width:1060px;margin:auto;padding:36px 20px}h1{font-size:clamp(30px,5vw,52px);line-height:1.15}h2{font-size:27px}h3{font-size:20px}a{color:inherit;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}section,header{background:#fafaf5;border:1px solid #b7b9b1;padding:24px;margin:24px 0;min-width:0}p{overflow-wrap:anywhere}summary{cursor:pointer;min-height:44px;display:list-item;padding:8px 0;font-weight:650}details{border-top:1px solid #d1d1c9;padding:8px 0}.tag{display:inline-block;background:#d5e2d4;padding:3px 10px;margin:4px 6px 4px 0;font-size:14px}.pending{background:#eee3c6}code{overflow-wrap:anywhere;font-size:13px}.table-scroll{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:14px}th,td{padding:10px;border:1px solid #c5c5bc;text-align:left;vertical-align:top}nav ul{columns:2;column-width:280px}.note{font-size:14px;color:#4f514b}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:16px}.source-list{font-size:14px}h2[id],section[id]{scroll-margin-top:20px}@media print{body{background:white;font-size:11pt}main{max-width:none;padding:0}section,header{break-before:auto;background:white;border:1px solid #bbb;margin:10mm 0;padding:6mm}section.lesson{break-before:page}a{text-decoration:none}details{break-inside:auto}.tag{border:1px solid #888}nav{display:none}h1{font-size:26pt}h2,h3{break-after:avoid}}'''
parts=['<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GEOEASY · Bộ duyệt pilot U110</title><style>'+css+'</style></head><body><main>']
parts.append(f'<header><span class="tag">GEOEASY · U110</span><span class="tag pending">Chờ nghiệm thu thực tế</span><h1>Bộ duyệt 21 bài pilot</h1><p>Ngày 26/11/2026 · Bản web v{s["siteVersion"]} · mã nguồn <code>{e(s["publishedSource"])}</code>.</p><p>Đủ 21 bài, 51 đề mục, 79 nhánh, 42 câu tự kiểm và bốn mô hình ưu tiên. Tài liệu này chứa bản biên soạn hiện hành, nguồn và giới hạn để chủ dự án/giáo viên đối chiếu. Chưa có xác nhận duyệt chuyên môn hoặc số đo thiết bị mới.</p><p>Phần hiển thị chi tiết có thể mở bằng từng mục. Phiếu ghi quyết định nằm trong U110_TEACHER_REVIEW_2026-11-26.csv; giữ mã bài, revision và hash khi ghi nhận xét. Không thay quyết định giáo viên bằng kết quả phần mềm.</p><p class="note">Đây là tài liệu tự chứa để duyệt/đối chiếu, không tự gửi hoặc lưu quyết định. Ảnh hưởng học tập trên trẻ chưa được đo.</p></header>')
parts.append('<nav aria-label="Danh sách bài pilot"><h2>Đến bài cần duyệt</h2>'+ul([]).replace('<ul></ul>','<ul>'+''.join(f'<li><a href="#{e(r["id"])}">Lớp {r["grade"]} · {e(r["title"])}</a></li>' for r in s['lessons'])+'</ul>')+'</nav>')
for row in s['lessons']:
 a=row['authored'];parts.append(f'<section class="lesson" id="{e(row["id"])}"><span class="tag">Lớp {row["grade"]} · {e(row["id"])}</span><span class="tag pending">Chưa có người duyệt</span><h2>{e(row["title"])}</h2><p>{link(base+row["href"],"Mở bài hiện hành trên GEOEASY")}</p><p class="note">Đợt {e(row["deliveryUpdate"])} · outline: {e(row["outlineStatus"])} · nội dung: {e(row["reviewStatus"])}<br>Revision: <code>{e(row["revision"])}</code><br>SHA-256: <code>{e(row["sha256"])}</code></p><h3>Phạm vi và điều cần giữ</h3><p>{e(row["focus"])}</p>'+ul(row['mustRetain'])+'<h3>Khái quát</h3>'+paras(a['overview'])+'<h3>Ghi nhớ cốt lõi</h3>'+ul(a['takeaways']))
 for topic in a['topics']:
  parts.append(f'<h3>{e(topic.get("headingLabel",topic["title"]))}</h3><p>{e(topic["summary"])}</p><details><summary>Nội dung chi tiết của đề mục</summary>'+paras(topic['body'])+'</details>')
  for sub in topic.get('subtopics',[]):parts.append(f'<h4>{e(sub["title"])}</h4><p>{e(sub["summary"])}</p><details><summary>Nội dung chi tiết của nhánh</summary>'+paras(sub['body'])+'</details>')
 parts.append('<h3>Điểm dễ nhầm và tự kiểm</h3><p>'+e(a['studyGuide']['misconception'])+'</p>')
 for q in a['studyGuide']['selfChecks']:parts.append(f'<details><summary>{e(q["prompt"])}</summary><p>{e(q["answer"])}</p><p class="note">Mã: {e(q["id"])} · nguồn: {e(", ".join(q["sourceIds"]))}</p></details>')
 parts.append('<h3>Công cụ và bài vận dụng</h3>')
 for m in row['modelLinks']:parts.append('<p>'+link(base+m['href'],m['tagLabel'])+'</p>')
 if row['reasoningHref']:parts.append('<p>'+link(base+row['reasoningHref'],'Hoạt động lập luận theo bài')+'</p>')
 parts.append(f'<p><strong>{e(a["application"]["title"])}</strong></p>'+paras(a['application']['text'])+'<h3>Nguồn và ghi chú đối chiếu</h3><div class="source-list">')
 for source in row['sources']:
  title=link(source['url'],source['title']) if source.get('url') else e(source['title']);parts.append(f'<p><strong>{e(source["id"])}</strong> · {title}<br>{e(source.get("publisher",""))}<br>{e(source.get("note",""))}</p>')
 parts.append('</div><details><summary>Hồ sơ đối chiếu đề mục SGK đã có</summary>'+paras(a.get('textbookAlignment',{}).get('note',''))+'</details><p class="note">Cần người duyệt đánh giá: kiến thức, điều kiện/đơn vị/năm/phạm vi, tóm tắt không bỏ ý trọng tâm, câu tự kiểm–đáp án, nguồn và giới hạn khi dùng mô hình. Trạng thái đề mục không tự là duyệt toàn bộ nội dung.</p></section>')
parts.append('<section id="models"><h2>Bốn mô hình và giới hạn</h2>')
for model in s['modelBlueprints']:
 parts.append(f'<h3>{e(model["id"])}</h3><p>{e(model["question"])}</p>'+ul(model['assumptions'])+'<p><strong>Giữ biến:</strong> '+e(model['heldVariables'])+'</p><p><strong>Bản thay thế:</strong> '+e(model['fallback2D'])+'</p>')
parts.append('</section><section id="thinking"><h2>Bốn mẫu lập luận</h2>')
for pattern in s['activityPatterns']:parts.append(f'<h3>{e(pattern["title"])}</h3><p>{e(pattern["studentPrompt"])}</p><p class="note">Mẫu: {e(pattern["id"])}</p>')
parts.append('<h3>Rubric do người duyệt sử dụng</h3><div class="table-scroll"><table><thead><tr><th scope="col">Tiêu chí</th><th scope="col">0</th><th scope="col">1</th><th scope="col">2</th></tr></thead><tbody>')
for c in s['rubric']['criteria']:parts.append('<tr><th scope="row">'+e(c['label'])+'</th>'+''.join('<td>'+e(c['levels'][str(i)])+'</td>' for i in range(3))+'</tr>')
parts.append('</tbody></table></div><p>'+e(s['rubric']['assistanceRule'])+'</p><p>'+e(s['rubric']['evidenceRule'])+'</p><p>Không tự chấm câu mở hoặc suy năng lực dài hạn. Dữ kiện và câu trả lời minh hoạ của người soạn không phải bài làm thực tế của học sinh.</p></section><section id="transfer"><h2>Ba cặp phiếu trước–sau</h2>')
for pair in s['transferPairs']:
 parts.append(f'<h3>{e(pair["label"])}</h3><p class="note">pair_id: {e(pair["id"])} · snapshot SHA-256: <code>{e(s["transferPairHashes"][pair["id"]])}</code></p>')
 for sheet in pair['sheets']:
  parts.append(f'<h4>{e(sheet["title"])}</h4><p>{e(sheet["context"])}</p><p><strong>Nhận định cần kiểm:</strong> {e(sheet["claim"])}</p><div class="table-scroll"><table><thead><tr><th scope="col">Chỉ tiêu</th><th scope="col">Đơn vị</th><th scope="col">Mốc 1</th><th scope="col">Mốc 2</th></tr></thead><tbody>')
  for m in sheet['metrics']:parts.append(f'<tr><th scope="row">{e(m["label"])}</th><td>{e(m["unit"])}</td><td>{e(m["start"])}</td><td>{e(m["end"])}</td></tr>')
  parts.append('</tbody></table></div><details><summary>Hướng đối chiếu của người soạn</summary>'+paras(sheet['feedback'])+paras(sheet['missing'])+'</details>')
 parts.append('<p>'+link(pair['source']['url'],pair['source']['title'])+'</p><p class="note">Số liệu hai phiếu do GEOEASY đặt, không do nguồn này cung cấp. Cấu trúc hai đề tương tự chưa là độ khó đã chuẩn hoá.</p>')
parts.append('</section><section id="close"><h2>Các bằng chứng còn thiếu để chốt</h2><p>U109: 48 dòng thử thiết bị chưa có kết quả; U110: 21 bài chưa có quyết định của người duyệt và chưa có quan sát trước–sau thực tế. Chỉ ghi kết quả được quan sát, gắn phiên bản/máy/browser/mạng/cache hoặc revision nội dung.</p><p>Giữ website v73 và mốc 03/12/2026. Chưa có kết luận tăng năng lực đại trà hoặc cho phép triển khai tự động 175 bài còn lại. Quyết định cuối phải dựa trên kết quả thực tế.</p></section></main></body></html>')
book=root/'handoff/U110_PILOT_REVIEW_2026-11-26.html';book.write_text(''.join(parts),encoding='utf-8')
class Validate(HTMLParser):
 def __init__(self):super().__init__();self.ids=[];self.lessonSections=0;self.scripts=0;self.externalAssets=[];self.links=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if a.get('id'):self.ids.append(a['id'])
  if tag=='section' and a.get('class')=='lesson':self.lessonSections+=1
  if tag=='script':self.scripts+=1
  if tag in ['img','link','script'] and (a.get('src') or a.get('href')):self.externalAssets.append(a)
  if tag=='a':self.links.append(a['href'])
p=Validate();p.feed(book.read_text());assert p.lessonSections==21 and len(p.ids)==len(set(p.ids)) and p.scripts==0 and not p.externalAssets
for href in p.links:assert href.startswith(('https://','http://','#'))
headers=['lesson_id','grade','title','review_url','authored_revision','snapshot_sha256','outline_status','reviewer_name','reviewer_role','reviewed_at_Asia_Saigon','evidence','decision','notes']
with (root/'handoff/U110_TEACHER_REVIEW_2026-11-26.csv').open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.DictWriter(f,fieldnames=headers,lineterminator="\n");w.writeheader();w.writerows({'lesson_id':r['id'],'grade':r['grade'],'title':r['title'],'review_url':base+r['href'],'authored_revision':r['revision'],'snapshot_sha256':r['sha256'],'outline_status':r['outlineStatus'],'decision':'Chờ duyệt'} for r in s['lessons'])
fields=['record_id','learner_alias_optional','pair_id_forest_trade_harvest','phase_before_after','site_version','dataset_snapshot_sha256','recorded_at_Asia_Saigon','conclusion','first_evidence','second_evidence','reasoning_and_counterargument','missing_information','support_none_hint_worked_example_unknown','claim_0_2','evidence_0_2','reasoning_0_2','revision_0_2','observer_name_role','feedback','evidence_reference']
with (root/'handoff/U110_BEFORE_AFTER_TEMPLATE_2026-11-26.csv').open('w',encoding='utf-8-sig',newline='') as f:csv.writer(f,lineterminator="\n").writerow(fields)
manual=list(csv.DictReader((root/'handoff/U109_DEVICE_CHECKS_2026-11-26.csv').open(encoding='utf-8-sig')));assert len(manual)==48 and all(r['status']=='Chưa chạy' for r in manual)
checks=[{'id':'implemented_scope','scope':'21bài/4môhình/4mẫu/3cặp chuyển giao','status':'passed_implementation','evidence':'pilot-audit.json'}, {'id':'reading_structure','scope':'51đề mục/79nhánh/42tự kiểm/42SSR','status':'passed_automated','evidence':'pilot-audit.json'}, {'id':'science_cases','scope':'12ca khoa học biết trước','status':'passed_CPU','evidence':'pilot-audit.json'}, {'id':'software_regression','scope':'450tests/typecheck/build,3artifactbudgets','status':'passed_at_published_source','evidence':'../u109-model-resilience-2026-11-26/validation.json'}, {'id':'device_acceptance','scope':'48điều kiện U109trên4môhình và2loại thiết bị','status':'pending','casesRun':0,'casesTotal':48,'evidence':'../../U109_DEVICE_CHECKS_2026-11-26.csv'}, {'id':'teacher_content_review','scope':'21bài đúng revision hiện hành','status':'pending','approved':0,'total':21,'evidence':'../../U110_TEACHER_REVIEW_2026-11-26.csv'}, {'id':'before_after_evidence','scope':'Bài làm/nhận xét có ngữ cảnh và hỗ trợ được ghi riêng','status':'pending','observedRecords':0,'evidence':'../../U110_BEFORE_AFTER_TEMPLATE_2026-11-26.csv'}]
gates={'date':'2026-11-26','timezone':'Asia/Saigon','siteVersion':s['siteVersion'],'sourceCommit':s['publishedSource'],'U109Complete':False,'U110Complete':False,'completedSteps':22,'totalSteps':24,'percentByStepCount':91.7,'decision':'hold_final_pilot_acceptance_pending_device_teacher_and_observation_evidence','currentWebsiteRemainsAvailable':True,'next175LessonsAuthorized':False,'learningEffectClaim':'not established;no classroom sample size or impact promised','checks':checks}
(ev/'acceptance-gates.json').write_text(json.dumps(gates,ensure_ascii=False,indent=2)+'\n')
validation={'date':'2026-11-26','timezone':'Asia/Saigon','scope':'U110read-only pilot audit/review kit preparation whileU109manual phase pending','siteVersion':s['siteVersion'],'publishedSource':s['publishedSource'],'lessons':21,'topics':51,'branches':79,'selfChecks':42,'SSRStates':42,'scienceCasesPassedCPU':12,'HTMLLessonSections':p.lessonSections,'HTMLDuplicateIds':0,'HTMLScriptCount':0,'HTMLExternalAssetCount':0,'teacherReviewRowsPending':21,'beforeAfterObservedRows':0,'U109DeviceRowsPending':48,'authoredSourceChanged':False,'appSourceChanged':False,'newSiteVersionCreated':False,'teacherApprovalGranted':False,'calibrationUnchanged':'unverified','U109Complete':False,'U110Complete':False,'completedStepsUnchanged':22,'reviewBookSha256':hashlib.sha256(book.read_bytes()).hexdigest(),'reviewBookBytes':book.stat().st_size}
(ev/'validation.json').write_text(json.dumps(validation,ensure_ascii=False,indent=2)+'\n');print(json.dumps(validation,ensure_ascii=False))
