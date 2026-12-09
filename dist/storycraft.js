import {themeCover} from './theme-covers.js';
import {localEnglishEdition} from './local-english.js';
import {cueNames} from './data.js';
export const heroes={fox:{label:'小狐狸',color:'#e8b596'},rabbit:{label:'小兔子',color:'#b6cbb0'},bear:{label:'小熊',color:'#e8c489'},whale:{label:'小鲸鱼',color:'#9fc5cc'}};
export const worlds={forest:{label:'森林邮局',place:'森林里的邮局',sound:'birds',anchor:'小鸟唱起歌'},space:{label:'月光小岛',place:'月光照着的小岛',sound:'sparkle',anchor:'星光亮了起来'},ocean:{label:'贝壳海湾',place:'贝壳海湾',sound:'ocean',anchor:'海浪轻轻响起'},garden:{label:'种子花园',place:'种子花园',sound:'wind',anchor:'晚风轻轻吹过'}};
export const themes={courage:{label:'试一试的勇气',category:'勇气冒险',lesson:'勇敢可以从一件小小的事情开始',question:'遇到有点害怕的事情，主角选择了什么？',answer:'先说出感受，再试一个小步骤',discussion:'你今天有没有一件想试试、又有一点担心的事情？'},friendship:{label:'分享与友谊',category:'情绪与成长',lesson:'把自己的想法说清楚，也听听朋友的想法',question:'朋友想法不一样的时候，怎样一起找到办法？',answer:'轮流说、认真听，再商量一个办法',discussion:'如果你和朋友都想先玩一个玩具，可以怎样商量？'},feelings:{label:'认识小情绪',category:'情绪与成长',lesson:'每一种心情都可以被听见',question:'心里有点难过时，什么能让主角轻松一点？',answer:'向信任的人说出自己的感受',discussion:'如果现在的心情是一种天气，它会是什么样子？'},sleep:{label:'温柔说晚安',category:'晚安时光',lesson:'今天已经结束，明天的事情可以明天再做',question:'到了休息的时间，主角怎样照顾自己？',answer:'放慢呼吸，把身体和心一起安顿下来',discussion:'今天有什么小小的快乐，你想带进梦里？'}};
export const experiences=['第一次去幼儿园','和朋友有点小矛盾','尝试了一件新事情','今天很想念一个人','今天有一件开心的小事'];
const clean=(value,max)=>String(value??'').replace(/[\u0000-\u001f]/g,' ').trim().slice(0,max);
export function normalizeOptions(input={}){
 const hero=heroes[input.hero]?input.hero:'fox',world=worlds[input.world]?input.world:'forest',theme=themes[input.theme]?input.theme:'feelings';
 return {mode:['today','together','series'].includes(input.mode)?input.mode:'today',hero,world,theme,nickname:clean(input.nickname,12)||heroes[hero].label,age:[3,4,5,6,7,8].includes(Number(input.age))?Number(input.age):4,length:['short','medium','long'].includes(input.length)?input.length:'short',event:clean(input.event,180),ending:['home','friends','adventure'].includes(input.ending)?input.ending:'home',seed:Number.isFinite(Number(input.seed))?Number(input.seed):Math.floor(Math.random()*2147483647)};
}
function rng(seed){let a=seed>>>0;return()=>{a=(a*1664525+1013904223)>>>0;return a/4294967296;};}
function cue(text,kind,anchor){return {text,cue:kind,anchor,label:cueNames[kind]};}
function additionalScenes(name,place){return [
 cue(`${name}停在一块平平的石头旁边，把口袋里的小东西一样一样排好：一片叶子、一颗圆石头，还有一根弯弯的小树枝。它发现，慢慢看清眼前的东西，心里那些挤在一起的念头，也有了可以坐下的位置。`,'wind','慢慢看清'),
 cue(`路边传来小鸟的叫声。${name}抬起头，看见鸟妈妈把一根细细的草递给小鸟。小鸟试了好几次，才把草放到合适的位置。没有谁催它快一点，大家都在等一个属于它自己的小小进步。`,'birds','小鸟的叫声'),
 cue(`${name}和朋友约好，各自说出一个想法，再认真听完对方的话。说话的人拿着一颗小石头，另一个人就安静地听。石头传来传去，原本有些乱的事情，渐渐变成了两个人都听得懂的故事。`,'chime','认真听完'),
 cue(`它们来到一条浅浅的小溪旁。水泡一个接一个地浮上来，又轻轻消失。${name}数了三下，吸一口气，再慢慢呼出来。原来不必马上找到所有答案，也可以先让自己的身体舒服一点。`,'bubbles','水泡'),
 cue(`一阵小雨落在${place}的窗台上。${name}和朋友坐在屋檐下，交换今天看见的颜色。灰色的云旁边，有绿色的叶子，也有一小片亮亮的天空。一天可以有很多种样子，不必只被其中一件事情定义。`,'rain','一阵小雨'),
 cue(`朋友找来一张纸，和${name}一起画下一条弯弯的小路。小路上画着可以休息的地方、可以求助的朋友，也画着还没有想好要放什么的空白。它们把空白留在那里，准备以后再慢慢补上。`,'steps','弯弯的小路'),
 cue(`远处的钟轻轻响了一下。${name}把今天已经做过的努力，一件一件说给朋友听。有些事情已经完成，有些还想再试，可每一个认真尝试过的时刻，都值得被好好记住。朋友点点头，给了它一个温暖的微笑。`,'chime','钟轻轻响'),
 cue(`夜色把远处的树变成柔软的影子。${name}看见一颗星星，便想起还有许多没有去过的地方。那些地方没有催促它出发，它们会在那里，等它休息好，等一个新的早晨，也等它自己说一声“我准备好了”。`,'sparkle','一颗星星')];}
const tasks=[['会发光的小种子','一颗迟迟不肯发芽的种子'],['装着回声的贝壳','一只听不见朋友回应的贝壳'],['还没画完的地图','一张留着空白的地图'],['风里的纸飞机','一架总是飞偏的纸飞机'],['树洞里的明信片','一张没有写完的明信片'],['云朵做的小帽子','一顶还没找到主人的小帽子']];
export function generateLocalStory(input={},context={}){
 const o=normalizeOptions(input),random=rng(o.seed),name=o.nickname,w=worlds[o.world],t=themes[o.theme],episode=context.episode||0;
 const task=tasks[episode?(episode-1)%tasks.length:Math.floor(random()*tasks.length)],previous=clean(context.previousSummary,180);
 let paragraphs=[cue(`${w.anchor}，${name}推开门，看见${w.place}像往常一样安静。${previous?`它还记得上一集的事：“${previous}”这些已经发生的经历，陪着它走进今天。`:'今天的口袋里，有一件想慢慢说给朋友听的小事。它没有急着往前跑，而是先看看自己心里的天气。'}` ,w.sound,w.anchor)];
 if(o.mode==='today')paragraphs.push(cue(`${name}坐到朋友身边，说：“今天，我想聊一件事：${o.event||'有一件事情让我心里装着好多想法'}。”朋友没有急着给出答案，只是把位置往旁边挪了挪，轻声问：“这件事发生的时候，你心里是什么感觉呢？”`,'chime','轻声问'));
 else paragraphs.push(cue(`今天，它们要一起照看${task[1]}。${name}走到桌边，听见轻轻的脚步声，原来朋友也带着自己的想法来了。它们约好，这一次不比赛谁做得最快，而是试着让每一个人都能参与进来。`,'steps','脚步声'));
 const problems={courage:`${name}伸出手，又有一点犹豫。“如果我做不好呢？”朋友说：“你可以先试一小步，也可以请我陪着。”这时，晚风轻轻吹过窗边。${name}决定，先把自己愿意尝试的那一步说出来。`,friendship:`${name}想先用那把小刷子，朋友也正好想用。两个人都有点着急，话也越说越快。窗外响起雨声，它们停了下来，决定先说清各自的想法，再听听对方为什么也很想试一试。`,feelings:`${name}说不清心里是什么滋味：有一点失望，又有一点担心。朋友找来几块不同颜色的小石头，说：“不用马上开心起来，你可以挑一种颜色，告诉我现在的感觉。”星光亮了起来，安静地陪它们坐着。`,sleep:`${name}还惦记着许多没做完的事情，连脚尖都像在忙碌。朋友说：“我们先听一听海浪的声音，好吗？”${name}闭上眼睛，发现自己的肩膀可以放松，小爪子也可以暂时不用抓住所有事情。`};
 const pc={courage:['wind','晚风轻轻吹过'],friendship:['rain','雨声'],feelings:['sparkle','星光亮了起来'],sleep:['ocean','海浪的声音']}[o.theme];paragraphs.push(cue(problems[o.theme],...pc));
 const extra=additionalScenes(name,w.place),count={short:1,medium:4,long:8}[o.length],offset=Math.floor(random()*extra.length);for(let i=0;i<count;i++)paragraphs.push(extra[(i+offset)%extra.length]);
 paragraphs.push(cue(`“我们可以慢一点。”${name}说。它和朋友一起试了一个小办法：先说出感受，再商量下一步。窗边的小鸟唱起歌，这次事情没有一下子变得完美，可它们已经更明白彼此，也更知道自己需要什么。`,'birds','小鸟唱起歌'));
 const endings={home:`${name}把小东西收好，回到温暖的小屋。门口的风铃响了，它把今天最想记住的一件事告诉家人。家人认真听着，说：“谢谢你愿意和我分享。无论今天过得怎样，你都可以回来歇一歇。”`,friends:`${name}邀请朋友一起坐到窗边，每个人都说了一句感谢的话。风铃响了，大家把今天的小办法记在一张卡片上。以后遇见相似的事情，就可以拿出来看看，也可以一起想一个新的办法。`,adventure:`${name}和朋友把地图折好，约定下一次再去看看远处的小路。风铃响了，它们知道，新的冒险不必今天就完成。先照顾好自己，明天再带着好奇心出发，也是一件很勇敢的事情。`};
 paragraphs.push(cue(endings[o.ending],'chime','风铃响了'));
 const summary=`${name}在${w.label}学会了${t.lesson}，${o.ending==='adventure'?'和朋友约好下一次探索':o.ending==='friends'?'把小办法留给了朋友':'带着今天的收获回家'}。`;
 paragraphs.push(cue(`夜深了，星星轻轻闪着光。${name}把今天放进记忆的小口袋，记住了一个想法：${t.lesson}。${episode?'故事还会继续，下一集也会记得今天的收获。':'明天还会有新的故事，但今晚，可以先好好地休息。'}`,'sparkle','星星轻轻闪'));
 const title=episode?`第 ${episode} 集 · ${task[0]}`:o.mode==='today'?`${name}的心情小口袋`:`${name}与${task[0]}`;
 const story={id:context.id||'local-'+crypto.randomUUID(),source:'local',originLabel:'本地情节组合',creatorMode:o.mode,title,subtitle:o.mode==='today'?'把今天的小事，温柔地说出来。':'你们选的主角、地点和结局。',category:t.category,age:o.age,minutes:Math.max(2,Math.round(paragraphs.reduce((n,p)=>n+p.text.length,0)/180)),color:heroes[o.hero].color,scene:o.world,animal:o.hero,tags:['本地创作',t.label],description:`${name}在${w.label}，通过一个小小的故事体会${t.lesson}。`,question:t.question,answers:[t.answer,'把感受一直藏起来，不告诉任何人','要求自己立刻把所有事情做好'],correct:0,discussion:t.discussion,paragraphs,summary,options:o,previousSummary:previous,seriesId:context.seriesId||null,episode:episode||null,created:Date.now()};
 story.cover=themeCover(story);
 story.en=localEnglishEdition(story);return story;
}
export function reviseLocalStory(story,title,texts,english=null){
 const name=clean(title,60);if(!name)throw new Error('请给故事写一个标题。');if(texts.length!==story.paragraphs.length)throw new Error('故事段落不完整，请重新打开编辑器。');
 const paragraphs=texts.map((value,i)=>{const text=clean(value,1600);if(text.length<15)throw new Error(`第 ${i+1} 段太短了，请至少保留 15 个字。`);const old=story.paragraphs[i],anchor=text.includes(old.anchor)?old.anchor:(text.match(/[\u3400-\u9fff]{4,8}/)?.[0]||text.slice(0,8));return {...old,text,anchor};});
 const baseEnglish=story.en||(story.options?localEnglishEdition(story):{});
 const en=english?{...baseEnglish,title:clean(english.title,120),paragraphs:paragraphs.map((p,i)=>{const text=clean(english.texts[i],2500),old=story.en?.paragraphs?.[i];const stale=p.text!==story.paragraphs[i].text&&text===old?.text;const value=stale?'':text;return {text:value,anchor:old?.anchor&&value.includes(old.anchor)?old.anchor:value.split(/[.!?]/)[0].slice(0,40),label:old?.label||'Story sound'};})}:story.en?{...story.en,paragraphs:story.en.paragraphs.map((p,i)=>paragraphs[i].text===story.paragraphs[i].text?p:{...p,text:''})}:undefined;
 return {...story,en,title:name,paragraphs,minutes:Math.max(1,Math.round(paragraphs.reduce((n,p)=>n+p.text.length,0)/180)),summary:paragraphs.at(-1).text.slice(0,180),updated:Date.now()};
}
// Upgrade untouched legacy template paragraphs without translating arbitrary edits.
export function prepareLegacyEnglish(story){
 if(story.en||story.source!=='local'||!story.options)return story;
 const rebuilt=generateLocalStory(story.options,{id:story.id,episode:story.episode,seriesId:story.seriesId,previousSummary:story.previousSummary});
 const en={...rebuilt.en,title:story.title===rebuilt.title?rebuilt.en.title:'',paragraphs:story.paragraphs.map((p,i)=>p.text===rebuilt.paragraphs[i]?.text?rebuilt.en.paragraphs[i]:{text:'',anchor:'',label:'Story sound'})};
 return {...story,en};
}
export class RitualTimer {
 constructor(now=()=>Date.now()){this.now=now;this.endsAt=null;this.remainingMs=0;}
 start(ms=this.remainingMs){this.remainingMs=Math.max(0,Number(ms)||0);this.endsAt=this.now()+this.remainingMs;}
 remaining(){return this.endsAt===null?this.remainingMs:Math.max(0,this.endsAt-this.now());}
 pause(){this.remainingMs=this.remaining();this.endsAt=null;return this.remainingMs;}
 snapshot(){return {remainingMs:this.remaining(),endsAt:this.endsAt};}
}
