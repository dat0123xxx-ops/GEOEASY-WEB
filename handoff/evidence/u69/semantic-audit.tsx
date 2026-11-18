import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MemoryRouter,Routes,Route} from 'react-router-dom';
import {writeFileSync} from 'node:fs';
import {Layout} from '/workspace/sites/geoeasy/src/components/layout/Layout';
import {ThemeProvider} from '/workspace/sites/geoeasy/src/components/layout/ThemeProvider';
import {InteractionFeedback} from '/workspace/sites/geoeasy/src/components/ui/InteractionFeedback';
import {HomePage} from '/workspace/sites/geoeasy/src/features/home/HomePage';
import {LevelPage} from '/workspace/sites/geoeasy/src/features/curriculum/LevelPage';
import {GradePage} from '/workspace/sites/geoeasy/src/features/lessons/GradePage';
import {LessonEngine} from '/workspace/sites/geoeasy/src/features/lessons/engine/LessonEngine';
import {getLessonDetailContent} from '/workspace/sites/geoeasy/src/content/lessonData';
import {ReviewPage} from '/workspace/sites/geoeasy/src/features/review/ReviewPage';
import {G01MapPage} from '/workspace/sites/geoeasy/src/features/atlas/maps/G01/G01MapPage';
import {EarthExplorePage} from '/workspace/sites/geoeasy/src/features/earth3d/EarthExplorePage';
import {EarthSystemsPage} from '/workspace/sites/geoeasy/src/features/earthSystems3d/EarthSystemsPage';
import {ThreeDLibraryPage} from '/workspace/sites/geoeasy/src/features/simulations/ThreeDLibraryPage';
import {NotFoundPage} from '/workspace/sites/geoeasy/src/features/home/NotFoundPage';
import {RouteRecovery} from '/workspace/sites/geoeasy/src/components/layout/RouteErrorBoundary';
import {CalibrationPanel} from '/workspace/sites/geoeasy/src/features/earth3d/CalibrationPanel';
import {DEFAULT_CALIBRATION_CONFIG} from '/workspace/sites/geoeasy/src/features/earth3d/geoCoordinates';
import {ModalDialog} from '/workspace/sites/geoeasy/src/components/ui/ModalDialog';

const pages=[
 {url:'/',node:<HomePage/>},
 ...(['thcs','thpt'] as const).map(level=>({url:`/cap-hoc/${level}`,node:<LevelPage levelProp={level}/>})),
 ...[6,7,8,9,10,11,12].map(grade=>({url:`/lop/${grade}`,node:<GradePage/>})),
 ...['geo6-b01','geo6-b10','geo9-b13','geo12-b35'].map(id=>{const lesson=getLessonDetailContent(id)!;return {url:`/lop/${lesson.grade}/${id}`,node:<LessonEngine lesson={lesson}/>};}),
 {url:'/on-tap?lop=12',node:<ReviewPage/>},
 {url:'/atlat',node:<G01MapPage/>},
 {url:'/atlat/g01?from=geo7-b05',node:<G01MapPage/>},
 {url:'/trai-dat-3d?from=geo6-b01',node:<EarthExplorePage/>},
 {url:'/mo-hinh-3d/trai-dat?module=weather',node:<EarthSystemsPage/>},
 {url:'/thu-vien-3d',node:<ThreeDLibraryPage/>},
 {url:'/404',node:<NotFoundPage/>},
 {url:'/recovery-snapshot',node:<RouteRecovery/>},
];
let theme='light',motion=false;
globalThis.localStorage={getItem:(key:string)=>key==='geoeasy_theme'?theme:key==='geoeasy_reduce_motion'?String(motion):null,setItem:()=>{},removeItem:()=>{},clear:()=>{},key:()=>null,length:0};
const rows=[];
for(theme of ['light','dark'])for(motion of [false,true])for(const page of pages){
 const html=renderToStaticMarkup(<ThemeProvider><InteractionFeedback><MemoryRouter initialEntries={[page.url]}><Routes><Route element={<Layout/>}><Route path={page.url.split('?')[0].replace(/\/lop\/(\d+)$/,'/lop/:grade')} element={page.node}/></Route></Routes></MemoryRouter></InteractionFeedback></ThemeProvider>);
 rows.push({url:page.url,theme,motion:motion?'reduced':'full',html});
}
const calibration=renderToStaticMarkup(<ModalDialog title="Hiệu chỉnh tọa độ cá nhân" onDismiss={()=>{}}><CalibrationPanel calibration={DEFAULT_CALIBRATION_CONFIG} onChangeCalibration={()=>{}} onSavePreset={()=>{}} showPolarAxis={false} onTogglePolarAxis={()=>{}}/></ModalDialog>);
writeFileSync('/workspace/work/u69/semantic-markup.json',JSON.stringify({method:'SSR initial markup only; stored theme/manual motion stubs; no viewport/DOM/effects/focus/layout/WebGL; Leaflet import stubbed',pages:rows,dialogMarkup:calibration}));
console.log(JSON.stringify({pages:pages.length,states:rows.length,dialogSnapshots:1}));
