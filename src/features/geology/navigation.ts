export const models = ['feralit','karst'] as const;
export type Geology = typeof models[number];
export const titles = {feralit:'Quá trình feralit hóa',karst:'Sự hình thành địa hình karst'};
export const routes = {feralit:'/mo-hinh-3d/feralit-hoa',karst:'/mo-hinh-3d/dia-hinh-karst'};

// Keep grade cards light. The learning prompts and the renderer load only on their routes.
export const sections = {
  feralit: {
    'geo6-b22':'sgk-4','geo8-b09':'sgk-1','geo10-b14':'sgk-2','geo10-b16':'sgk-1','geo12-b02':'sgk2-t1',
  },
  karst: {
    'geo6-b11':'sgk-1','geo8-b02':'sgk-1','geo9-b12':'sgk-2','geo10-b07':'sgk-2','geo12-b02':'sgk2-t1',
  },
};
export function lessonUrl(kind:Geology,id:string) {
  const map:Record<string,string> = sections[kind];
  if(!Object.hasOwn(map,id))return null;
  return '/lop/'+id.slice(3).split('-')[0]+'/'+id+'#section-'+id+'-'+map[id];
}
export function geologyLinks(id:string) {
  return models.filter(k=>Object.hasOwn(sections[k],id)).map(k=>({
    id:k, title:titles[k], href:routes[k]+'?from='+id,
  }));
}
