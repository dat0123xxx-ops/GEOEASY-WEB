import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MemoryRouter} from 'react-router-dom';
import {registerHooks} from 'node:module';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',shortCircuit:true,source:''}:next(url,context)});
const {FeedbackContext}=await import('../../../src/components/ui/InteractionFeedback.tsx');
const cases=[['solar','solarLearning','SolarLearningPage'],['terrain','terrainLearning','TerrainLearningPage'],['water','waterLearning','WaterLearningPage'],['orographic','orographicLearning','OrographicLearningPage']];
const result=[];
try{for(const [id,folder,name] of cases){const module=await import(`../../../src/features/${folder}/${name}.tsx`);
 for(const reducedMotion of [false,true]){const html=renderToStaticMarkup(React.createElement(MemoryRouter,null,React.createElement(FeedbackContext.Provider,{value:{reducedMotion,systemReduced:reducedMotion,notify(){},toggleMotion(){}}},React.createElement(module[name]))));result.push({id,reducedMotion,html});}
}}finally{css.deregister();}
const target=process.argv[2];if(!target)throw Error('Output path required');fs.writeFileSync(target,JSON.stringify(result));console.log('Rendered8default page/motion states for semantic inspection;no DOM/effects/GPU.');
