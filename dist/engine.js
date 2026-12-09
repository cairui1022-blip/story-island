export const normalize = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
// Compare recognized text only to nearby positions in the known story. Matching
// contiguous evidence is required; an isolated keyword cannot move the cursor.
export function findPosition(paragraphs, transcript, current=0) {
 const heard=normalize(transcript).slice(-90);
 if(heard.length<3)return null;
 let best=null;
 for(let p=Math.max(0,current-1);p<Math.min(paragraphs.length,current+3);p++){
  const text=normalize(paragraphs[p].text);
  for(let n=Math.min(heard.length,22);n>=3;n--){
   const tail=heard.slice(-n),start=text.indexOf(tail);
   if(start>=0){const score=n-(Math.abs(p-current)*0.3);if(!best||score>best.score)best={paragraph:p,position:start+n,score,matched:n};break;}
  }
 }
 return best;
}
export class FollowEngine {
 constructor(paragraphs,onCue,onPosition){this.paragraphs=paragraphs;this.onCue=onCue;this.onPosition=onPosition;this.reset();}
 reset(){this.current=0;this.position=0;this.fired=new Set();this.skipped=new Set();this.lastInput='';}
 seek(index,{replay=false}={}){this.current=index;this.position=0;this.lastInput='';for(let i=0;i<index;i++)if(!this.fired.has(i))this.skipped.add(i);if(replay){this.fired.delete(index);this.skipped.delete(index);}this.onPosition?.(index);}
 feed(transcript){
  const result=findPosition(this.paragraphs,transcript,this.current);
  if(!result)return false;
  // A weak three-character match may update within a paragraph, but cannot
  // jump across a paragraph boundary. Guard against partial-ASR revisions.
  if(result.paragraph!==this.current&&result.matched<5)return false;
  if(result.paragraph<this.current)return false;
  if(result.paragraph>this.current){for(let i=this.current;i<result.paragraph;i++)if(!this.fired.has(i))this.skipped.add(i);this.current=result.paragraph;this.position=0;this.onPosition?.(this.current);}
  this.position=Math.max(this.position,result.position);
  const para=this.paragraphs[this.current],anchorEnd=normalize(para.text).indexOf(normalize(para.anchor))+normalize(para.anchor).length;
  if(this.position>=anchorEnd)this.trigger(this.current);
  return true;
 }
 trigger(index){if(this.fired.has(index)||this.skipped.has(index))return false;this.fired.add(index);this.onCue?.(this.paragraphs[index],index);return true;}
}
