/** One load/decode for concurrent viewers; a failed request can be retried. */
export function createSharedResource<T>(load:(progress:(percent:number)=>void)=>Promise<T>) {
  let ready=false,value:T,pending:Promise<T>|null=null,lastProgress:number|undefined;
  const listeners=new Set<(percent:number)=>void>();
  const report=(percent:number)=>{lastProgress=percent;for(const listener of listeners)listener(percent);};
  return (onProgress?:(percent:number)=>void):Promise<T>=>{
    if(ready){onProgress?.(100);return Promise.resolve(value);}
    if(onProgress){listeners.add(onProgress);if(pending&&lastProgress!==undefined)onProgress(lastProgress);}
    if(!pending){lastProgress=undefined;pending=Promise.resolve().then(()=>load(report)).then(result=>{ready=true;value=result;report(100);return result;}).finally(()=>{pending=null;listeners.clear();});}
    return pending.finally(()=>{if(onProgress)listeners.delete(onProgress);});
  };
}
