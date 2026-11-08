import raw from './contentIndex.json';
import { GradeNumber } from '../types';
import { TextbookAlignment } from '../types/learning';
const index = raw as {updatedAt:string;grades:Record<number,{lessons:number;mcq:number;cases:number;statements:number;verifiedOutlines?:number;partialOutlines?:number;unverifiedOutlines?:number;supplements?:number}>;lessons:Record<string,{grade:number;topics:number;mcq:number;alignment?:TextbookAlignment['status']}>};
export const CONTENT_UPDATED_AT = index.updatedAt;
export const isLessonAuthored = (id:string) => !!index.lessons[id];
export const getLessonOutlineStatus = (id:string) => index.lessons[id]?.alignment??'unverified_outline';
export const getGradeContentStats = (grade:GradeNumber) => index.grades[grade];
export const getAllContentStats = () => Object.values(index.grades).reduce((sum,row)=>({lessons:sum.lessons+row.lessons,mcq:sum.mcq+row.mcq,cases:sum.cases+row.cases,statements:sum.statements+row.statements}),{lessons:0,mcq:0,cases:0,statements:0});
