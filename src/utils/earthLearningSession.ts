import {BOUNDARY_TYPES,EARTH_LAYERS,NATURAL_SPHERES,PLATE_LABELS,SPHERE_INTERACTIONS} from '../content/earthSystems';
import {EarthModuleId,EarthSceneState,SphereId} from '../types/earthSystems';

const VERSION=1;
type SessionStore=Pick<Storage,'getItem'|'setItem'|'removeItem'>;
const key=(module:EarthModuleId,lessonId?:string)=>`geoeasy_earth_observation_v1:${lessonId??'library'}:${module}`;
const validSelection=(module:EarthModuleId,id:unknown)=>typeof id==='string'&&(module==='structure'?EARTH_LAYERS:module==='spheres'?NATURAL_SPHERES:PLATE_LABELS).some(part=>part.id===id);
export function createEarthState(module:EarthModuleId,focus?:string):EarthSceneState{
  return {module,selected:validSelection(module,focus)?focus!:module==='structure'?'crust':module==='spheres'?'atmosphere':'',cutaway:true,peel:0,spheres:NATURAL_SPHERES.map(item=>item.id),interaction:'',plateView:'globe',boundary:'all',progress:.45};
}
export function sanitizeEarthState(module:EarthModuleId,input:unknown,focus?:string):EarthSceneState{
  const initial=createEarthState(module,focus);
  if(!input||typeof input!=='object'||Array.isArray(input)||(input as EarthSceneState).module!==module)return initial;
  const raw=input as Partial<EarthSceneState>;
  const state:EarthSceneState={...initial,
    selected:validSelection(module,raw.selected)?raw.selected!:module==='plates'&&raw.selected===''?'':initial.selected,
    cutaway:typeof raw.cutaway==='boolean'?raw.cutaway:initial.cutaway,
    peel:Number.isInteger(raw.peel)&&raw.peel!>=0&&raw.peel!<EARTH_LAYERS.length?raw.peel!:0,
    spheres:Array.isArray(raw.spheres)?Array.from(new Set(raw.spheres.filter(id=>NATURAL_SPHERES.some(part=>part.id===id)))):initial.spheres,
    interaction:SPHERE_INTERACTIONS.some(item=>item.id===raw.interaction)?raw.interaction!:'',
    plateView:raw.plateView==='contact'?'contact':'globe',
    boundary:raw.boundary==='all'||BOUNDARY_TYPES.some(item=>item.id===raw.boundary)?raw.boundary!:'all',
    progress:typeof raw.progress==='number'&&Number.isFinite(raw.progress)?Math.min(1,Math.max(0,raw.progress)):initial.progress,
  };
  if(module==='structure'&&EARTH_LAYERS.findIndex(part=>part.id===state.selected)<state.peel)state.selected=EARTH_LAYERS[state.peel].id;
  if(state.plateView==='contact'&&(state.boundary==='all'||state.boundary==='other'))state.boundary='convergent';
  const interaction=SPHERE_INTERACTIONS.find(item=>item.id===state.interaction);
  if(interaction&&(!state.spheres.includes(interaction.from)||!state.spheres.includes(interaction.to)))state.interaction='';
  return state;
}
export function readEarthSession(store:SessionStore|undefined,module:EarthModuleId,lessonId?:string,focus?:string):EarthSceneState{
  try{const raw=store?.getItem(key(module,lessonId));if(raw){const saved=JSON.parse(raw);if(saved.version===VERSION)return sanitizeEarthState(module,saved.state,focus);}}catch{/* Remembering choices is optional. */}
  return createEarthState(module,focus);
}
export function saveEarthSession(store:SessionStore|undefined,state:EarthSceneState,lessonId?:string):boolean{
  try{if(!store)return false;store.setItem(key(state.module,lessonId),JSON.stringify({version:VERSION,state:sanitizeEarthState(state.module,state)}));return true;}catch{return false;}
}
export function clearEarthSession(store:SessionStore|undefined,module:EarthModuleId,lessonId?:string){try{store?.removeItem(key(module,lessonId));}catch{/* The live model still resets if storage is blocked. */}}
