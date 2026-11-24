import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, matchRoutes, resolvePath } from 'react-router-dom';
import { writeFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { getAllLessons, getLessonById } from '/workspace/sites/geoeasy/src/utils/curriculum';
import { getLessonDetailContent } from '/workspace/sites/geoeasy/src/content/lessonData';
import { VISUAL_LESSONS, getVisualLesson } from '/workspace/sites/geoeasy/src/content/visualLearning';
import { EARTH_LESSON_MODULES, EARTH_MODULES, earthModuleUrl } from '/workspace/sites/geoeasy/src/content/earthSystems';
import { THREE_D_LIBRARY, THREE_D_LESSON_COUNT } from '/workspace/sites/geoeasy/src/content/threeDLibrary';
import { GRADE_LEARNING_CONTENT } from '/workspace/sites/geoeasy/src/content/learningContent';
import { getScopedQuestions } from '/workspace/sites/geoeasy/src/utils/review';
import { earthLessonHref, getEarthLessonContext, getInlineEarthModule } from '/workspace/sites/geoeasy/src/utils/earthLearningFlow';
import { getLessonOutline } from '/workspace/sites/geoeasy/src/utils/lessonOutline';
import { earthViewerAliasTarget, canonicalLessonTarget } from '/workspace/sites/geoeasy/src/utils/studyNavigation';
import { G01_LESSON_LINKS, getLessonLink } from '/workspace/sites/geoeasy/src/features/atlas/maps/G01/g01.lessonLink';
import { G01_PRESETS, resolveG01Preset } from '/workspace/sites/geoeasy/src/features/atlas/maps/G01/g01.presets';
import { G01MapPage } from '/workspace/sites/geoeasy/src/features/atlas/maps/G01/G01MapPage';
import { LessonEngine } from '/workspace/sites/geoeasy/src/features/lessons/engine/LessonEngine';
import { EarthSystemsPage } from '/workspace/sites/geoeasy/src/features/earthSystems3d/EarthSystemsPage';
import { EarthLessonFollowup } from '/workspace/sites/geoeasy/src/features/earthSystems3d/EarthLessonFollowup';
import { EarthExplorePage } from '/workspace/sites/geoeasy/src/features/earth3d/EarthExplorePage';
import { ThreeDLibraryPage } from '/workspace/sites/geoeasy/src/features/simulations/ThreeDLibraryPage';
import { ReviewSession } from '/workspace/sites/geoeasy/src/features/review/ReviewSession';
import { settingsFromParams, reviewGrade } from '/workspace/sites/geoeasy/src/features/review/reviewData';
import { useLocation } from 'react-router-dom';
function ReviewPage(){const params=new URLSearchParams(useLocation().search);return <ReviewSession initial={{banks:GRADE_LEARNING_CONTENT,settings:settingsFromParams(params,GRADE_LEARNING_CONTENT[reviewGrade(params)]),attempt:null,query:params.toString()}}/>;}
import { SolarLearningPage } from '/workspace/sites/geoeasy/src/features/solarLearning/SolarLearningPage';
import { SOLAR_LESSONS, solarModelHref, solarLessonHref } from '/workspace/sites/geoeasy/src/features/solarLearning/solarGeometry';
import { InteractionFeedback } from '/workspace/sites/geoeasy/src/components/ui/InteractionFeedback';
import { ThemeProvider } from '/workspace/sites/geoeasy/src/components/layout/ThemeProvider';

const root='/workspace/sites/geoeasy', out='/workspace/work/u88-u91-solar-2026-11-25';
const decode=(s:string)=>s.replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#x27;',"'");
const ids=(html:string)=>[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>decode(m[1]));
const hrefs=(html:string)=>[...html.matchAll(/\shref="([^"]+)"/g)].map(m=>decode(m[1]));
let mode='detailed';
// SSR only. Effects and actual browser state are deliberately not simulated.
globalThis.localStorage={getItem:(key:string)=>key==='geoeasy_learning_mode_pref'?mode:null,setItem:()=>{},removeItem:()=>{},clear:()=>{},key:()=>null,length:0};
const render=(element:React.ReactNode,url:string)=>renderToStaticMarkup(<ThemeProvider><InteractionFeedback><MemoryRouter initialEntries={[url]}>{element}</MemoryRouter></InteractionFeedback></ThemeProvider>);
const routes=[{path:'/',children:['','cap-hoc/thcs','cap-hoc/thpt','cap-hoc/:level','lop/:grade','lop/:grade/:lessonId','bai-hoc/:lessonId','trai-dat-3d','kham-pha-3d','thu-vien-3d','mo-hinh-3d/trai-dat','mo-hinh-3d/trai-dat-mat-troi','atlat','atlat/g01','atlat/lo-trinh','on-tap','404'].map(path=>({path}))}];
const failures:any[]=[];
const assert=(condition:unknown,label:string,detail?:unknown)=>{if(!condition)failures.push({label,detail});};
const lessons=getAllLessons();
const linkedByLesson=(id:string)=>EARTH_LESSON_MODULES.filter(link=>link.lessonId===id);
const lessonRows:any[]=[];
const allGenerated=new Set<string>();
let lessonStateCount=0, outlineTargets=0, reviewStates=0;
for(const lesson of lessons){
  const detail=getLessonDetailContent(lesson.id)!;
  const visual=getVisualLesson(lesson.id)!;
  const sections=new Set(detail.sections.map(section=>section.id));
  assert(!!visual,'missing visual',lesson.id);
  assert(detail.grade===lesson.grade,'grade mismatch',lesson.id);
  const visualRefs=visual.sectionIds.map(id=>({id,exists:sections.has(id)}));
  for(const ref of visualRefs)assert(ref.exists,'visual section missing',{lessonId:lesson.id,...ref});
  const lessonUrl=`/lop/${lesson.grade}/${lesson.id}`;
  let lastHTML='';
  for(const readingMode of ['detailed','summary']){
    mode=readingMode;
    const html=render(<LessonEngine lesson={detail}/>,lessonUrl), targetIds=ids(html);
    lessonStateCount++;
    assert(targetIds.length===new Set(targetIds).size,'duplicate SSR id',{lesson:lesson.id,readingMode,duplicates:targetIds.filter((id,i)=>targetIds.indexOf(id)!==i)});
    for(const entry of getLessonOutline(detail,linkedByLesson(lesson.id).length>0)){
      for(const id of [entry.id,...entry.subsectionIds??[]]){outlineTargets++;assert(targetIds.includes(id),'outline target absent',{lesson:lesson.id,readingMode,id});}
    }
    for(const href of hrefs(html).filter(href=>href.startsWith('/')))allGenerated.add(href);
    lastHTML=html;
  }
  const reviewUrl=`/on-tap?lop=${lesson.grade}&bai=${lesson.id}`;
  const reviewHtml=render(<ReviewPage/>,reviewUrl);
  const inputs=[...reviewHtml.matchAll(/<input\b[^>]*type="checkbox"[^>]*>/g)].map(m=>m[0]);
  const checked=inputs.filter(input=>input.includes('checked=""')).length;
  assert(checked===1,'review route selects unexpected scope',{lesson:lesson.id,checked});
  const scoped=getScopedQuestions(GRADE_LEARNING_CONTENT[lesson.grade],[lesson.id]);
  assert(scoped.mcq.length>0,'review single lesson has no MCQ',lesson.id);
  assert(lastHTML.includes(`href="${reviewUrl.replaceAll('&','&amp;')}"`),'lesson review URL missing',lesson.id);
  reviewStates++;
  lessonRows.push({id:lesson.id,grade:lesson.grade,url:lessonUrl,visual:{kind:visual.kind,sectionRefs:visualRefs},sections:[...sections],review:{url:reviewUrl,selectedCheckboxes:checked,mcq:scoped.mcq.length,cases:scoped.cases.length},earthModules:linkedByLesson(lesson.id).map(link=>link.module),simulationId:lesson.simulationId??null});
  if(lesson.id==='geo6-b01')writeFileSync(`${out}/regression-geo6-b01-ssr.html`,lastHTML);
}
const earthRows=EARTH_LESSON_MODULES.map(link=>{
  const detail=getLessonDetailContent(link.lessonId)!;
  const external=earthModuleUrl(link.module,link.lessonId);
  const returnUrl=earthLessonHref(link.lessonId,link.module)!;
  const followup=render(<EarthLessonFollowup lessonId={link.lessonId} module={link.module} detail={detail}/>,external);
  const followupLinks=hrefs(followup).filter(href=>href.startsWith('/'));
  const externalHtml=render(<EarthSystemsPage/>,external);
  assert(hrefs(externalHtml).includes(returnUrl),'external model return link missing',link);
  for(const href of followupLinks){
    const url=new URL(href,'https://geoeasy.test');
    const inline=getInlineEarthModule(link.lessonId,url.searchParams.get('mo-hinh'));
    assert(inline===link.module,'inline model mismatch',{link,href});
    const target=decodeURIComponent(url.hash.slice(1));
    const html=render(<LessonEngine lesson={detail}/>,url.pathname+url.search+url.hash);
    assert(ids(html).includes(target),'earth return hash absent',{link,href,target});
    allGenerated.add(href);
  }
  allGenerated.add(external);
  return {...link,external,returnUrl,followupLinks,contextValid:getEarthLessonContext(link.lessonId)?.id===link.lessonId,sectionRefs:link.sectionIds.map(id=>({id,exists:detail.sections.some(section=>section.id===id)}))};
});
const libraryHtml=render(<ThreeDLibraryPage/>,'/thu-vien-3d');
const libraryRows=THREE_D_LIBRARY.map(item=>({id:item.id,href:item.href,lessons:item.lessons}));
for(const href of hrefs(libraryHtml).filter(href=>href.startsWith('/')))allGenerated.add(href);
const atlasRows=Object.values(G01_LESSON_LINKS).map(link=>{
  const generated=`/atlat?lessonId=${link.lessonId}&from=${link.lessonId}`;
  const preset=resolveG01Preset(null,link.lessonId,link.lessonId);
  const detail=getLessonDetailContent(link.lessonId)!;
  assert(preset.id===link.presetId,'G01 preset mismatch',link.lessonId);
  assert(getLessonLink(link.lessonId)?.regionId===link.regionId,'G01 lesson region mismatch',link.lessonId);
  return {lessonId:link.lessonId,url:generated,preset:preset.id,region:link.regionId,returnUrl:`/lop/${detail.grade}/${detail.lessonId}`,bounds:link.bounds};
});
const atlasMalformed=[null,'unknown','__proto__','constructor'].map(value=>({value,link:getLessonLink(value)?.lessonId??null,preset:resolveG01Preset(value,value,value).id}));
for(const row of atlasMalformed){assert(row.link===null,'G01 unsupported context accepted',row);assert(row.preset==='global-overview','G01 malformed preset fallback mismatch',row);}
const atlasQueryInputs=[...atlasRows.map(row=>row.url),'/atlat?lessonId=geo6-b01&from=geo6-b01','/atlat/g01?from=geo7-b05','/atlat?lessonId=geo7-b05','/atlat?from=geo7-b01&preset=asia-physical','/atlat?from=missing&lessonId=geo7-b09','/atlat?from=https%3A%2F%2Fexample.test','/atlat?from=geo12-b35','/atlat?from=missing&preset=missing','/atlat'];
const atlasQueryCases=atlasQueryInputs.map(href=>{
  const url=new URL(href,'https://geoeasy.test'),html=render(<G01MapPage/>,href),returns=hrefs(html).filter(href=>/^\/lop\//.test(href));
  const from=url.searchParams.get('from'),lessonId=url.searchParams.get('lessonId');
  const expected=(from&&getLessonDetailContent(from))||(lessonId&&getLessonDetailContent(lessonId));
  const target=expected?`/lop/${expected.grade}/${expected.lessonId}`:null;
  assert(target?returns.includes(target):returns.length===0,'G01 SSR return context mismatch',{href,returns,target});
  for(const generated of hrefs(html).filter(href=>href.startsWith('/')))allGenerated.add(generated);
  return {href,returnHref:returns[0]??null,preset:resolveG01Preset(url.searchParams.get('preset'),lessonId,from).id,stub:'Leaflet import is empty; effects/tiles/DOM do not execute'};
});
const fromValues=['geo6-b01','geo6-b10','geo7-b01','geo12-b35','missing','https://example.test',null];
const fromValidation=fromValues.map(from=>{
  const href=from?`/trai-dat-3d?from=${encodeURIComponent(from)}`:'/trai-dat-3d';
  const html=render(<EarthExplorePage/>,href);
  return {from,earthModuleContext:getEarthLessonContext(from)?.id??null,globeReturnHref:hrefs(html).find(href=>/^\/lop\//.test(href))??null};
});
for(const row of fromValidation){const lesson=getLessonById(row.from);assert(row.globeReturnHref===(lesson?`/lop/${lesson.grade}/${lesson.id}`:null),'globe lightweight return metadata mismatch',row);}
const unsupportedCombinations=lessons.filter(lesson=>linkedByLesson(lesson.id).length).flatMap(lesson=>EARTH_MODULES.filter(module=>!linkedByLesson(lesson.id).some(link=>link.module===module.id)).map(module=>({lessonId:lesson.id,exploredModule:module.id,inline:getInlineEarthModule(lesson.id,module.id),returnHref:earthLessonHref(lesson.id,module.id)})));
for(const row of unsupportedCombinations){assert(row.inline===null,'unrelated inline model accepted',row);assert(!!row.returnHref,'fallback return lost original lesson',row);}
const solarRows=SOLAR_LESSONS.flatMap(id=>['tu-quay','mua'].map(mode=>{
 const href=solarModelHref(id).replace(/che-do=[^&]+/,`che-do=${mode}`),html=render(<SolarLearningPage/>,href);
 const returnHref=solarLessonHref(id)!;
 assert(hrefs(html).includes(returnHref),'solar return context missing',{id,mode});
 assert(ids(html).length===new Set(ids(html)).size,'solar duplicate ids',{id,mode});
 assert(html.includes('solar-prediction')&&!html.includes('id="solar-observation"'),'prediction must precede investigation',{id,mode});
 assert(!html.includes('Chưa mở được khung 3D'),'SSR must not claim renderer failure',{id,mode});
 for(const generated of hrefs(html).filter(x=>x.startsWith('/')))allGenerated.add(generated);
 allGenerated.add(href);
 return {id,mode,href,returnHref,SSR:'3D lazy fallback; no renderer or GPU executed'};
}));
const routesChecked=[...allGenerated].map(href=>{
  const url=new URL(href,'https://geoeasy.test'),matches=matchRoutes(routes,url.pathname);
  assert(!!matches,'generated URL has no route',href);
  const lessonMatch=/^\/lop\/(\d+)\/([^/]+)$/.exec(url.pathname);
  if(lessonMatch)assert(getLessonById(lessonMatch[2])?.grade===Number(lessonMatch[1]),'generated URL lesson/grade mismatch',href);
  return {href,routeExists:!!matches};
});
const aliasInput=new URL('https://geoeasy.test/kham-pha-3d?from=geo6-b01&view=coordinates#existing-bookmark');
const aliasTarget=earthViewerAliasTarget(aliasInput);
assert(aliasTarget.pathname==='/trai-dat-3d'&&aliasTarget.search===aliasInput.search&&aliasTarget.hash===aliasInput.hash,'fixed Earth alias drops URL context',aliasTarget);
const canonicalInput=new URL('https://geoeasy.test/lop/7/geo6-b10?mo-hinh=structure&doc=summary#section-earth-model');
const canonicalTarget=canonicalLessonTarget('geo6-b10',canonicalInput)!;
assert(canonicalTarget.pathname==='/lop/6/geo6-b10'&&canonicalTarget.search===canonicalInput.search&&canonicalTarget.hash===canonicalInput.hash,'fixed canonical lesson redirect drops URL context',canonicalTarget);
assert(ids(render(<LessonEngine lesson={getLessonDetailContent('geo6-b10')!}/>,canonicalTarget.pathname+canonicalTarget.search+canonicalTarget.hash)).includes('section-earth-model'),'fixed canonical target model wrapper missing');
for(const lesson of lessons){
  const input=new URL(`https://geoeasy.test/lop/99/${lesson.id}?doc=summary#section-visual-learning`),target=canonicalLessonTarget(lesson.id.toUpperCase(),input);
  assert(target?.pathname===`/lop/${lesson.grade}/${lesson.id}`&&target.search===input.search&&target.hash===input.hash,'canonical correction mismatch for a catalog lesson',lesson.id);
}
assert(!readFileSync(`${out}/regression-geo6-b01-ssr.html`,'utf8').includes('Mô hình GLB Supabase chuẩn'),'obsolete Supabase claim still rendered');
const sources=['src/App.tsx','src/features/lessons/LessonDetailPage.tsx','src/features/lessons/engine/LessonEngine.tsx','src/features/lessons/engine/LessonSimulationCard.tsx','src/content/earthSystems.ts','src/content/threeDLibrary.ts','src/content/visualLearning.ts','src/utils/earthLearningFlow.ts','src/utils/studyNavigation.ts','src/features/earthSystems3d/LessonEarthModules.tsx','src/features/earthSystems3d/EarthSystemsPage.tsx','src/features/earthSystems3d/EarthLessonFollowup.tsx','src/features/atlas/maps/G01/G01MapPage.tsx','src/features/atlas/maps/G01/g01.lessonLink.ts','src/features/atlas/maps/G01/g01.presets.ts','src/features/earth3d/EarthExplorePage.tsx','src/features/earth3d/earthModelConfig.ts','src/features/review/ReviewPage.tsx','src/content/lessonApprovalBaseline.json',...[6,7,8,9,10,11,12].map(grade=>`src/content/grades/grade${grade}.json`)];
const sourceHashes=Object.fromEntries(sources.map(path=>[path,createHash('sha256').update(readFileSync(`${root}/${path}`)).digest('hex')]));
const lineMatches=(file:string,regex:RegExp)=>readFileSync(`${root}/${file}`,'utf8').split('\n').flatMap((text,i)=>regex.test(text)?[{line:i+1,text}]:[]);
const observations={legacyGlobeRedirect:{input:aliasInput.pathname+aliasInput.search+aliasInput.hash,originalBugResolvedTo:resolvePath('/trai-dat-3d','/kham-pha-3d'),fixedTarget:aliasTarget,currentSource:lineMatches('src/App.tsx',/kham-pha-3d|LegacyGlobe|preserve|LegacyEarth|earthViewerAliasTarget/)},canonicalLessonRedirect:{input:canonicalInput.pathname+canonicalInput.search+canonicalInput.hash,originalBugResolvedTo:resolvePath('/lop/6/geo6-b10','/lop/7/geo6-b10'),fixedTarget:canonicalTarget,currentSource:lineMatches('src/features/lessons/LessonDetailPage.tsx',/Navigate|location|search|hash/)},reachableSupabaseClaim:readFileSync(`${out}/regression-geo6-b01-ssr.html`,'utf8').includes('Mô hình GLB Supabase chuẩn')};
const result={audit:'U88–U91 read-only SSR regression; retained lesson/review/old-model checks and added six solar contexts',createdAt:new Date().toISOString(),limitations:['No real DOM events, browser history, keyboard focus or layout tested','No computed CSS, Leaflet tiles or WebGL renderer tested','G01 SSR replaces Leaflet import with an empty stub; only generated markup/context is checked','SSR includes lazy inline model fallback; anchor wrapper is mounted outside Suspense'],counts:{lessons:lessons.length,visuals:VISUAL_LESSONS.length,earthAssociations:EARTH_LESSON_MODULES.length,earthModuleLessons:new Set(EARTH_LESSON_MODULES.map(link=>link.lessonId)).size,libraryLessons:THREE_D_LESSON_COUNT,libraryModels:THREE_D_LIBRARY.length,lessonStates:lessonStateCount,outlineTargets,reviewStates,atlasQueryStates:atlasQueryCases.length,generatedUrls:routesChecked.length,solarContexts:solarRows.length},failures,observations,sourceHashes,solar:solarRows,lessons:lessonRows,earth:earthRows,library:libraryRows,atlas:atlasRows,atlasMalformed,atlasQueryCases,fromValidation,unsupportedCombinations,routesChecked};
writeFileSync(`${out}/regression-links.json`,JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({counts:result.counts,failures,observations,fromValidation},null,2));
if(failures.length)process.exitCode=1;
