import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {renderToStaticMarkup} from 'react-dom/server';
import {LessonVideos} from '../features/lessons/engine/LessonVideos';
import type {LessonVideo} from '../types/lessonVideo';

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const video:LessonVideo={id:'test-reference',youtubeId:'SN5-DnOHQmE',title:'What Is the Greenhouse Effect?',channelTitle:'NASA Space Place',channelUrl:'https://www.youtube.com/@NASASpacePlace',language:'en',minGrade:6,reviewedAt:'2026-12-07',reviewStatus:'in_review',reviewScope:'Đối chiếu transcript chính thức.',summary:['Khí nhà kính hấp thụ và phát lại bức xạ nhiệt.'],observationQuestions:['Khí nhà kính có vai trò gì?'],contextNote:'So sánh nhà kính chỉ là một hình dung ban đầu.',evidence:[{title:'NASA Science',url:'https://science.nasa.gov/kids/'}],startSeconds:10,endSeconds:65};

test('video guides retain source, English language and Vietnamese prompts without loading third-party media by default',()=>{
  const html=renderToStaticMarkup(React.createElement(LessonVideos,{videos:[video],contextId:'geo6'}));
  assert.doesNotMatch(html,/<iframe\b|<img\b|<video\b|<audio\b|<h[1-6]\b/);
  for(const text of [video.title,video.channelTitle,...video.summary,...video.observationQuestions,video.contextNote,'Tiếng Anh','00:10–01:05'])assert(html.includes(text),text);
  assert.match(html,/aria-expanded="false"/);assert.match(html,/target="_blank" rel="noopener noreferrer"/);
  assert.match(html,/youtube\.com\/watch\?v=SN5-DnOHQmE&amp;t=10s/);
  assert.match(html,/không phải phụ đề hay bản dịch chính thức/);
  assert.equal(renderToStaticMarkup(React.createElement(LessonVideos)), '');
});

// React state/markup checks, not live video playback, advertisements or caption verification.
test('explicit opening creates a no-autoplay privacy player; closing or changing lesson removes it',async()=>{
  let tree:any,focused=0;
  try{
    await act(async()=>{tree=create(React.createElement(LessonVideos,{videos:[video],contextId:'first-lesson'}),{createNodeMock:(element:any)=>element.type==='iframe'?{focus(){focused++;}}:null});});
    assert.equal(tree.root.findAllByType('iframe').length,0);
    await act(async()=>tree.root.findByType('button').props.onClick());
    assert.equal(focused,1);
    const frame=tree.root.findByType('iframe'),url=new URL(frame.props.src);
    assert.equal(url.origin,'https://www.youtube-nocookie.com');assert.equal(url.pathname,'/embed/SN5-DnOHQmE');
    assert.equal(url.searchParams.get('autoplay'),'0');assert.equal(url.searchParams.get('start'),'10');assert.equal(url.searchParams.get('end'),'65');
    assert(!frame.props.allow.includes('autoplay'));assert.equal(frame.props.referrerPolicy,'strict-origin-when-cross-origin');
    await act(async()=>tree.root.findByType('button').props.onClick());assert.equal(tree.root.findAllByType('iframe').length,0);
    await act(async()=>tree.root.findByType('button').props.onClick());assert.equal(tree.root.findAllByType('iframe').length,1);
    await act(async()=>tree.update(React.createElement(LessonVideos,{videos:[video],contextId:'another-lesson'})));
    assert.equal(tree.root.findAllByType('iframe').length,0);
    await act(async()=>tree.update(React.createElement(LessonVideos,{videos:[{...video,youtubeId:'invalid?id'}],contextId:'invalid'})));
    assert.equal(tree.root.findByType('button').props.disabled,true);assert.equal(tree.root.findAllByType('iframe').length,0);
  }finally{if(tree)await act(async()=>tree.unmount());}
});
