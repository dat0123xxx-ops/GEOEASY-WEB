import authoredBreaks from '../content/studyPointBreaks.json';

const sentenceReader=new Intl.Segmenter('vi',{granularity:'sentence'});
const breaks:Readonly<Record<string,readonly string[]>>=authoredBreaks;
const normalize=(text:string)=>text.replace(/\s+/g,' ').trim();

function splitClauses(sentence:string):string[]{
  const result:string[]=[];let start=0,depth=0,quoted=false;
  for(let i=0;i<sentence.length;i++){
    const char=sentence[i];
    if(char==='('||char==='[')depth++;
    else if(char===')'||char===']')depth=Math.max(0,depth-1);
    else if(char==='“'||char==='"')quoted=!quoted;
    else if(char==='”')quoted=false;
    if(char===';'&&depth===0&&!quoted&&/^\s+\p{L}/u.test(sentence.slice(i+1))){result.push(sentence.slice(start,i+1).trim());start=i+1;}
  }
  result.push(sentence.slice(start).trim());return result;
}

/** Keep dates, numbers, formulas and scope words; only add reading boundaries. */
export function getStudyPoints(text:string):string[]{
  // A paragraph boundary is authored meaning: ICU may otherwise join a new
  // numbered example to the previous sentence (e.g. a population of 101,3…).
  if(/\n\s*\n/.test(text))return text.split(/\n\s*\n/).flatMap(getStudyPoints);
  const sentences:string[]=[];
  for(const part of sentenceReader.segment(text)){
    const value=normalize(part.segment);
    if(!value)continue;
    const previous=sentences.at(-1);
    // ICU can separate initials, place abbreviations and numbered headings.
    if(previous&&(/(?:^|\s)(?:TP|Ph|GS|TS|PGS|ThS)\.$/u.test(previous)||/^\d+[.)]$/u.test(previous)))sentences[sentences.length-1]+=' '+value;
    else sentences.push(value);
  }
  return sentences.flatMap(splitClauses).flatMap(point=>breaks[point]??[point]);
}

export const withoutListMarker=(text:string)=>text.replace(/^[-–•]\s+(?=\p{L})/u,'');
