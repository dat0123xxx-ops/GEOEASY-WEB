import registry from './lessonVideos.json';
import type {LessonVideo} from '../types/lessonVideo';

export interface VideoPlacement {
  lessonId: string;
  sectionId: string;
  subtopicIndex?: number;
  videoId: string;
  sourceIds: string[];
}
const videos=registry.videos as LessonVideo[];
const placements=registry.placements as VideoPlacement[];

export function getLessonVideos(lessonId:string,sectionId:string,subtopicIndex?:number):LessonVideo[]|undefined {
  const grade=Number(lessonId.match(/^geo(6|7|8|9|10|11|12)-/)?.[1]);
  const result=placements.filter(item=>item.lessonId===lessonId&&item.sectionId===sectionId&&item.subtopicIndex===subtopicIndex)
    .flatMap(item=>{const video=videos.find(video=>video.id===item.videoId);return video&&grade>=video.minGrade?[video]:[];});
  return result.length?result:undefined;
}

export function getLessonVideosUpdatedAt(lessonId:string):string|undefined {
  const dates=placements.filter(item=>item.lessonId===lessonId).flatMap(item=>videos.filter(video=>video.id===item.videoId).map(video=>video.reviewedAt));
  return dates.length?dates.sort().at(-1):undefined;
}
