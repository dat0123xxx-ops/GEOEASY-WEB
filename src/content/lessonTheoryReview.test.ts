import test from 'node:test';
import assert from 'node:assert/strict';
import {GRADE_LEARNING_CONTENT} from './learningContent';
import hierarchy from './textbookHierarchy.json';
import review from '../utils/fixtures/lessonTheoryReview20261209.json';
import {beforeContentRefinementV101} from '../utils/fixtures/contentRefinementV101';
import {beforeTheoryReview} from '../utils/fixtures/lessonTheoryReview20261209';
import type {GradeLearningContent} from '../types/learning';

const expectedAppendix = [
  {
    grade:10,
    source:{id:'g10-theory-fed-supply-20261209',title:'Supply: định nghĩa cung',publisher:'Federal Reserve Education',url:'https://www.federalreserveeducation.org/teaching-resources/economics/markets/supply-video',kind:'official_standard',note:'Đối chiếu transcript ngày 09/12/2026: lượng hàng người sản xuất sẵn sàng và có khả năng bán ở các mức giá trong một thời kì. Không dùng số liệu hoặc ví dụ làm dữ liệu thực tế.'},
    targets:[{lessonId:'geo10-b37',topicIndex:0,subtopicIndex:null}],
  },
  {
    grade:10,
    source:{id:'g10-theory-fed-demand-20261209',title:'Demand: định nghĩa cầu',publisher:'Federal Reserve Education',url:'https://www.federalreserveeducation.org/teaching-resources/economics/markets/demand-video',kind:'official_standard',note:'Đối chiếu transcript ngày 09/12/2026: sẵn sàng và có khả năng mua, các mức giá và thời kì; không đồng nhất cầu với mọi mong muốn.'},
    targets:[{lessonId:'geo10-b37',topicIndex:0,subtopicIndex:null}],
  },
  {
    grade:10,
    source:{id:'g10-theory-jorc-reserves-20261209',title:'JORC Code 2012, điều 29: Ore Reserves',publisher:'Joint Ore Reserves Committee',url:'https://www.jorc.org/docs/JORC_code_2012.pdf',kind:'official_standard',note:'Đã đọc điều 29 ngày 09/12/2026: phần tài nguyên khoáng sản rắn có thể khai thác kinh tế theo đánh giá tại thời điểm báo cáo. Có than; không áp hệ phân loại JORC cho dầu khí.'},
    targets:[{lessonId:'geo10-b29',topicIndex:0,subtopicIndex:null}],
  },
  {
    grade:10,
    source:{id:'g10-theory-eia-reserves-20261209',title:'About reserves: trữ lượng dầu thô và khí tự nhiên',publisher:'U.S. Energy Information Administration',url:'https://www.eia.gov/naturalgas/crudeoilreserves/',kind:'official_standard',note:'Đã đọc About reserves ngày 09/12/2026: khả năng thu hồi theo các điều kiện kinh tế và vận hành hiện có. Chỉ dùng khái niệm dầu khí, không cập nhật các trị số lịch sử trong SGK.'},
    targets:[{lessonId:'geo10-b29',topicIndex:0,subtopicIndex:null}],
  },
];

const expectedNoteCorrection = {
  grade:11,
  sourceId:'g11-oecd-fdi-u52',
  before:'Đã đọc Definition ngày 17/11/2026: FDI là lợi ích lâu dài và ảnh hưởng đáng kể ở doanh nghiệp cư trú tại nền kinh tế khác; flows là giao dịch trong một khoảng thời gian, khác stock. Dùng phân biệt khái niệm, không tự gán thước đo còn thiếu cho bảng 25.1 SGK.',
  after:'Đã đọc Definition ngày 17/11/2026: FDI là đầu tư nhằm thiết lập quan hệ lâu dài và có ảnh hưởng đáng kể tới doanh nghiệp cư trú tại nền kinh tế khác; flows là giao dịch trong một khoảng thời gian, khác stock. Dùng phân biệt khái niệm, không tự gán thước đo còn thiếu cho bảng 25.1 SGK.',
};

function authorized(bank:GradeLearningContent,path:(string|number)[]):boolean {
  if(path.length===1&&path[0]==='sources')return bank.grade===10;
  if(path.length===3&&path[0]==='sources'&&typeof path[1]==='number'&&path[2]==='note'){
    return bank.grade===expectedNoteCorrection.grade&&bank.sources[path[1]]?.id===expectedNoteCorrection.sourceId;
  }
  if(path[0]!=='lessons'||typeof path[1]!=='number')return false;
  const p=path.slice(2);
  if(p[0]==='takeaways')return p.length===1||p.length===2&&typeof p[1]==='number';
  if(p.length===2&&p[0]==='inquiryPath'&&p[1]==='updatedAt')return true;
  if(p[0]==='inquiryPath'&&p[1]==='sections'&&typeof p[2]==='number'){
    return p.length===4&&p[3]==='example'||p[3]==='keyIdeas'&&(p.length===4||p.length===5&&typeof p[4]==='number');
  }
  if(p[0]!=='topics'||typeof p[1]!=='number')return false;
  if(p.length===3&&p[1]===0&&p[2]==='sourceIds'){
    return bank.grade===10&&['geo10-b29','geo10-b37'].includes(bank.lessons[path[1]]?.lessonId);
  }
  let node=p.slice(2);
  if(node[0]==='subtopics'&&typeof node[1]==='number')node=node.slice(2);
  return node.length===1&&['body','summary','readingGroups'].includes(String(node[0]))
    ||node[0]==='readingGroups'&&typeof node[1]==='number'&&(node.length===3&&['title','points'].includes(String(node[2]))||node.length===4&&node[2]==='points'&&typeof node[3]==='number');
}

function appendedIds(grade:number,lessonId:string,topicIndex:number,subtopicIndex:number|null):string[] {
  return expectedAppendix.filter(addition=>addition.grade===grade&&addition.targets.some(target=>target.lessonId===lessonId&&target.topicIndex===topicIndex&&target.subtopicIndex===subtopicIndex)).map(addition=>addition.source.id);
}

/** Keep overview, objectives, all questions, SGK anchors, sources and exam data. */
function protectedProjection(bank:GradeLearningContent,stripAppendix=false):GradeLearningContent {
  const snapshot=structuredClone(bank);
  if(stripAppendix&&bank.grade===10)snapshot.sources=snapshot.sources.slice(0,-expectedAppendix.length);
  if(stripAppendix&&bank.grade===expectedNoteCorrection.grade){
    snapshot.sources.find(source=>source.id===expectedNoteCorrection.sourceId)!.note=expectedNoteCorrection.before;
  }
  for(const lesson of snapshot.lessons){
    Reflect.deleteProperty(lesson,'takeaways');
    for(const [topicIndex,topic]of lesson.topics.entries()){
      for(const [partIndex,node]of [topic,...topic.subtopics??[]].entries()){
        if(stripAppendix){
          const ids=appendedIds(bank.grade,lesson.lessonId,topicIndex,partIndex===0?null:partIndex-1);
          node.sourceIds=node.sourceIds.filter(id=>!ids.includes(id));
        }
        for(const key of ['body','summary','readingGroups'])Reflect.deleteProperty(node,key);
      }
    }
    for(const section of lesson.inquiryPath?.sections??[]){
      Reflect.deleteProperty(section,'keyIdeas');Reflect.deleteProperty(section,'example');
    }
    if(lesson.inquiryPath)Reflect.deleteProperty(lesson.inquiryPath,'updatedAt');
  }
  return snapshot;
}

const paragraphs=(body:string)=>body.split(/\n\s*\n/).map(point=>point.trim()).filter(Boolean);
const digits=(value:string|string[]|undefined)=>(Array.isArray(value)?value.join('\n'):value??'').match(/\d+(?:[.,]\d+)*/g)??[];

test('the theory review changes only declared prose, four targeted references and one source note',()=>{
  assert.equal(review.id,'lesson-theory-review-2026-12-09');
  assert.equal(review.baseSourceCommit,'4aba02aa11f569abc92ef194ae37653d0f533b76');
  assert.deepEqual(review.sourceAppendix,expectedAppendix);
  assert.deepEqual(review.sourceNoteCorrections,[expectedNoteCorrection]);
  assert.deepEqual(digits(expectedNoteCorrection.after),digits(expectedNoteCorrection.before));
  const changed=new Set<string>();
  for(const current of Object.values(GRADE_LEARNING_CONTENT)){
    const bank=beforeContentRefinementV101(current);
    const original=beforeTheoryReview(bank),record=review.banks[String(bank.grade) as keyof typeof review.banks];
    const expectedSources=structuredClone(original.sources);
    if(bank.grade===expectedNoteCorrection.grade){
      const corrected=expectedSources.find(source=>source.id===expectedNoteCorrection.sourceId)!;
      assert.equal(corrected.note,expectedNoteCorrection.before);corrected.note=expectedNoteCorrection.after;
    }
    assert.deepEqual(bank.sources,[...expectedSources,...expectedAppendix.filter(addition=>addition.grade===bank.grade).map(addition=>addition.source)]);
    for(const edit of record.changes){
      assert(authorized(bank,edit.path),record.file+':'+edit.path.join('.'));
      if(edit.path.at(-1)==='updatedAt')assert.equal(edit.after,review.date);
    }
    for(const [lessonIndex,lesson]of bank.lessons.entries()){
      const before=original.lessons[lessonIndex];
      if(JSON.stringify(lesson)!==JSON.stringify(before)){
        changed.add(lesson.lessonId);assert.equal(lesson.inquiryPath!.updatedAt,review.date);
      }
      for(const [topicIndex,topic]of lesson.topics.entries())for(const [partIndex,node]of [topic,...topic.subtopics??[]].entries()){
        const old=partIndex===0?before.topics[topicIndex]:before.topics[topicIndex].subtopics![partIndex-1];
        assert.deepEqual(node.sourceIds,[...old.sourceIds,...appendedIds(bank.grade,lesson.lessonId,topicIndex,partIndex===0?null:partIndex-1)],lesson.lessonId+': exact reference target');
      }
    }
    assert.deepEqual(protectedProjection(bank,true),protectedProjection(original),String(bank.grade)+': protected content');
  }
  assert.deepEqual([...changed].sort(),[...review.updatedLessonIds].sort());
  assert.equal(new Set(review.updatedLessonIds).size,review.updatedLessonIds.length);
  assert(Object.keys(review.files).every(file=>/^src\/content\/(?:grades\/grade(?:6|7|8|9|10|11|12)\.json|textbookHierarchy\.json)$/.test(file)));
});

test('reorganized theory preserves numeric facts and hierarchy anchors while groups and key ideas follow the body',()=>{
  for(const current of Object.values(GRADE_LEARNING_CONTENT)){
    const bank=beforeContentRefinementV101(current);
    const original=beforeTheoryReview(bank);
    for(const [lessonIndex,lesson]of bank.lessons.entries()){
      const before=original.lessons[lessonIndex];
      assert.deepEqual(digits(lesson.takeaways),digits(before.takeaways),lesson.lessonId+': takeaway numbers');
      for(const [sectionIndex,section]of (lesson.inquiryPath?.sections??[]).entries()){
        const old=before.inquiryPath!.sections[sectionIndex];
        assert.deepEqual(digits(section.keyIdeas),digits(old.keyIdeas),lesson.lessonId+': all key idea numbers');
        assert.deepEqual(digits(section.example),digits(old.example),lesson.lessonId+': example numbers');
      }
      for(const [topicIndex,topic]of lesson.topics.entries()){
        const section=lesson.inquiryPath!.sections.find(section=>section.sectionId===topic.id)!;
        assert.deepEqual(section.keyIdeas,paragraphs(topic.body),lesson.lessonId+': body/key ideas');
        assert(paragraphs(topic.body).length>=1&&paragraphs(topic.body).length<=12,lesson.lessonId+': main point count');
        for(const [partIndex,node]of [topic,...topic.subtopics??[]].entries()){
          const old=partIndex===0?before.topics[topicIndex]:before.topics[topicIndex].subtopics![partIndex-1];
          const points=paragraphs(node.body),label=lesson.lessonId+':'+topicIndex+':'+partIndex;
          assert.deepEqual(digits(node.body),digits(old.body),label+': body numbers');
          if(node.summary!==old.summary&&node.summary!==node.body)assert.deepEqual(digits(node.summary),digits(old.summary),label+': summary numbers');
          assert(points.every(point=>!point.includes('\n')&&point.split(/\s+/).length<=45),label+': complete short ideas');
          if(node.readingGroups){
            assert(node.readingGroups.length>=2&&node.readingGroups.length<=6,label+': group count');
            for(const group of node.readingGroups){
              assert.deepEqual(Object.keys(group).sort(),['points','title']);
              assert(group.title.trim()&&group.points.length,label+': substantive group');
            }
            assert.deepEqual(node.readingGroups.flatMap(group=>group.points),points,label+': group flatten');
          }
          const anchor=hierarchy.find(row=>row.lessonId===lesson.lessonId&&row.topicIndex===topicIndex&&(row.subtopicIndex??null)===(partIndex===0?null:partIndex-1));
          if(anchor){
            assert.equal(points.length,paragraphs(old.body).length,label+': hierarchy point anchors');
            assert(anchor.parts.every(part=>part.pointIndices.every(index=>index>=0&&index<points.length)),label+': hierarchy indices');
          }
        }
      }
    }
  }
});

test('scientific definitions retain pressure, market, reserves and FDI conditions',()=>{
  const lesson=(grade:keyof typeof GRADE_LEARNING_CONTENT,id:string)=>GRADE_LEARNING_CONTENT[grade].lessons.find(lesson=>lesson.lessonId===id)!;
  const pressure=paragraphs(lesson(6,'geo6-b15').topics[3].body).find(point=>point.includes('1 013'))!;
  assert.match(pressure,/khí áp chuẩn.*mực nước biển/i);
  assert.doesNotMatch(pressure,/trung bình/);
  const market=paragraphs(lesson(10,'geo10-b37').topics[0].body);
  for(const [term,actor,action]of [['Cung','người bán','cung ứng'],['Cầu','người mua','mua']]){
    const definition=market.find(point=>point.startsWith(term+' là'))!;
    assert.match(definition,new RegExp(actor+'.*sẵn sàng và có khả năng '+action));
    assert.match(definition,/các mức giá.*một thời kì/);
  }
  const reserves=paragraphs(lesson(10,'geo10-b29').topics[0].body).find(point=>point.startsWith('Trữ lượng'))!;
  assert.match(reserves,/phần tài nguyên.*có thể thu hồi/);
  assert.match(reserves,/điều kiện kinh tế và kĩ thuật/);
  const fdi=paragraphs(lesson(11,'geo11-b25').topics[0].body).find(point=>point.startsWith('Đầu tư trực tiếp'))!;
  assert.match(fdi,/thiết lập quan hệ lâu dài.*ảnh hưởng đáng kể.*doanh nghiệp.*nền kinh tế khác/);
  assert.doesNotMatch(fdi,/lợi ích lâu dài|bảo đảm|đảm bảo|chắc chắn|luôn mang/);
  const fdiNote=GRADE_LEARNING_CONTENT[11].sources.find(source=>source.id===expectedNoteCorrection.sourceId)!.note;
  assert.match(fdiNote,/thiết lập quan hệ lâu dài.*ảnh hưởng đáng kể/);
  assert.doesNotMatch(fdiNote,/lợi ích lâu dài/);
});
