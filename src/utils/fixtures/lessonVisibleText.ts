/** Read SSR text across list/inline boundaries without requiring one long paragraph. */
export function lessonVisibleText(html:string):string{
  return html.replace(/<[^>]*>/g,' ').replace(/&(?:amp|lt|gt|quot|apos|#x27|#39|#x2F);/g,entity=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&apos;':"'",'&#x27;':"'",'&#39;':"'",'&#x2F;':'/'}[entity]!)).replace(/\s+/g,' ').trim();
}

export const hasLessonText=(html:string,text:string)=>lessonVisibleText(html).includes(text.replace(/(^|\n)[-–•]\s+(?=\p{L})/gu,'$1').replace(/\s+/g,' ').trim());
