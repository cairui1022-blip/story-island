const themes={
 '晚安时光':['bedtime',4],
 '情绪与成长':['growth',4],
 '自然探索':['nature',4],
 '勇气冒险':['adventure',4],
 '历史故事':['history',5],
 '科学发现':['science',5],
 '世界文化':['culture',4],
 '哲理故事':['philosophy',3]
};
const extraCovers={
 '情绪与成长':'/covers/theme-philosophy-1.webp',
 '自然探索':'/covers/theme-philosophy-2.webp',
 '晚安时光':'/covers/theme-philosophy-3.webp'
};
export function themeCovers(category){
 const choice=Object.hasOwn(themes,category)?themes[category]:null;
 if(!choice)return [];
 const [theme,count]=choice;
 const covers=Array.from({length:count},(_,index)=>`/covers/theme-${theme}-${index+1}.webp`);
 if(Object.hasOwn(extraCovers,category))covers.push(extraCovers[category]);
 return covers;
}
export function themeCover(story){
 const choices=themeCovers(story.category);
 if(choices.includes(story.cover))return story.cover;
 let hash=0;
 for(const char of String(story.id||story.title))hash=(Math.imul(31,hash)+char.charCodeAt(0))>>>0;
 return choices[hash%choices.length];
}
export function nextThemeCover(story){
 const choices=themeCovers(story.category);
 return choices[(choices.indexOf(themeCover(story))+1)%choices.length];
}
