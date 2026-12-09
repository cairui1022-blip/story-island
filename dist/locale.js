export const categoryEnglish={'全部故事':'All stories','晚安时光':'Bedtime','情绪与成长':'Feelings & growing','自然探索':'Nature','勇气冒险':'Brave adventures','历史故事':'History','科学发现':'Science','世界文化':'World cultures'};
export const cueEnglish={rain:'Rain',steps:'Footsteps',knock:'Knocking',birds:'Birdsong',chime:'Chimes',sparkle:'Starlight',wind:'Breeze',ocean:'Waves',bubbles:'Bubbles',applause:'Applause'};
export function hasEnglish(story){return !!story.en?.title&&story.en.paragraphs?.length===story.paragraphs.length&&story.en.paragraphs.every(p=>p.text?.trim());}
export function localizeStory(story,language='zh'){
 if(language!=='en'||!hasEnglish(story))return {...story,language:'zh'};
 return {...story,...story.en,minutes:Math.max(1,Math.ceil(story.en.paragraphs.reduce((n,p)=>n+p.text.split(/\s+/).length,0)/120)),id:story.id,category:story.category,paragraphs:story.paragraphs.map((p,i)=>({...p,...story.en.paragraphs[i]})),language:'en'};
}
