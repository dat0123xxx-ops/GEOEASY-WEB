import type {Intersection,Object3D} from 'three';

export type SceneTarget={kind:'selection'|'boundary';id:string};

/** Raycaster includes hidden descendants; only objects drawn by the scene may be selected. */
export function visibleSceneTarget(hits:Intersection<Object3D>[]):SceneTarget|null{
  for(const hit of hits){
    let visible=true;
    for(let object:Object3D|null=hit.object;object;object=object.parent){
      if(!object.visible){visible=false;break;}
    }
    if(!visible)continue;
    for(let object:Object3D|null=hit.object;object;object=object.parent){
      if(object.userData.occluder)return null;
      if(object.userData.selection)return {kind:'selection',id:object.userData.selection};
      if(object.userData.boundary)return {kind:'boundary',id:object.userData.boundary};
    }
  }
  return null;
}
