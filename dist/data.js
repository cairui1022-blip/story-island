import {englishEditions} from './data-en.js';
import {extraStories} from './extra-stories.js';
import {philosophyStories} from './philosophy-stories.js';
export const categories = ['全部故事', '晚安时光', '情绪与成长', '自然探索', '勇气冒险', '历史故事', '科学发现', '世界文化'];
export const stories = [
 {id:'fox',title:'小狐狸的雨天邮局',subtitle:'有些温暖，雨也淋不湿。',category:'情绪与成长',age:3,minutes:4,color:'#e8b596',scene:'forest',animal:'fox',tags:['友谊','善意'],description:'雨下个不停，小狐狸却收到了一个没有地址的包裹。跟它一起出发，找到森林里那份特别的温暖。',question:'小狐狸为什么愿意把伞借给别人？',answers:['因为它也想帮助别人','因为它不喜欢自己的伞','因为雨已经停了'],correct:0,discussion:'你有没有收到过一份让你觉得温暖的帮助？如果朋友忘记带伞，你会怎么做？',paragraphs:[
  {text:'森林里的雨天，总有特别的味道。小狐狸推开窗，听见雨点轻轻落在树叶上。今天，它要第一次替奶奶送信。',cue:'rain',anchor:'雨点',label:'屋檐下的雨'},
  {text:'小狐狸背上邮包，撑起一把黄色的小伞。刚走过小桥，就看见小刺猬抱着一封信，缩在大树下面。小狐狸把伞往它那边挪了挪。',cue:'steps',anchor:'走过小桥',label:'轻轻的脚步'},
  {text:'到了小熊家，小狐狸敲了敲门。门开了，小熊接过信，笑得眼睛弯弯的。“这是妈妈从远方寄来的信！谢谢你们！”',cue:'knock',anchor:'敲了敲门',label:'有人敲门啦'},
  {text:'回家的路上，雨停了。树上的小鸟唱起歌，水洼里映着一片蓝天。小刺猬悄悄把一朵小花放进了小狐狸的邮包。',cue:'birds',anchor:'小鸟唱起歌',label:'雨后的鸟鸣'},
  {text:'奶奶打开邮包，发现了那朵花。小狐狸说：“今天我送出了一封信，也收到了一封信。”有些信不用写字，心里也能读懂。',cue:'chime',anchor:'心里也能读懂',label:'温暖的小铃声'}]},
 {id:'moon',title:'把月亮送回家',subtitle:'勇敢，是带着一点害怕出发。',category:'勇气冒险',age:4,minutes:4,color:'#aaaedc',scene:'space',animal:'rabbit',tags:['勇气','想象力'],description:'一颗迷路的小星星掉进了兔子的花园。原来，送它回家的路，就藏在愿意迈出的第一步里。',question:'小兔子怎样克服了害怕？',answers:['假装什么也不怕','和朋友一起，一步一步前进','一直躲在家里'],correct:1,discussion:'你第一次做什么事情时有点害怕？什么能让你更有勇气？',paragraphs:[
  {text:'夜深了，小兔子的花园里落下一道银色的光。一颗小星星躺在白菜叶上，一闪一闪地说：“我找不到回家的路了。”',cue:'sparkle',anchor:'一闪一闪',label:'星星的光'},
  {text:'小兔子望着远处的山顶，有点害怕。山路那么长，夜风呼呼地吹。可小星星的手心很凉，小兔子轻轻握住它：“我们一起试试吧。”',cue:'wind',anchor:'夜风',label:'山间的风'},
  {text:'它们走过一段又一段石阶。累了就数一数脚下的小石头，害怕了就说说花园里的故事。不知不觉，山顶已经很近了。',cue:'steps',anchor:'走过',label:'勇敢的脚步'},
  {text:'山顶上，月亮弯下腰，伸出一条亮亮的梯子。小星星跳上梯子，回到了天空。它转过身，向小兔子用力挥手。',cue:'chime',anchor:'亮亮的梯子',label:'月光的梯子'},
  {text:'回家后，小兔子发现窗前多了一束星光。它终于明白：勇敢就是带着一点点害怕，仍然愿意迈出下一步。今晚，那颗星星一直陪着它。',cue:'sparkle',anchor:'一束星光',label:'晚安，星星'}]},
 {id:'whale',title:'鲸鱼寄来的晚安',subtitle:'听，大海正在轻轻呼吸。',category:'晚安时光',age:3,minutes:3,color:'#9fc5cc',scene:'ocean',animal:'whale',tags:['放松','海洋'],description:'海边的小屋收到了一只蓝色贝壳。把耳朵轻轻靠近，就能听见鲸鱼送来的晚安。',question:'小鲸鱼希望大家怎样休息？',answers:['一直玩到天亮','听着海浪，慢慢放松','比赛谁游得更快'],correct:1,discussion:'闭上眼睛，想象海浪。吸一口气，再慢慢呼出来。今天有什么开心的事？',paragraphs:[
  {text:'海边有一间小小的屋子。太阳落下山，海浪轻轻拍着沙滩。小海獭把玩具收好，却还不想睡觉。',cue:'ocean',anchor:'海浪',label:'温柔的海浪'},
  {text:'窗台上，不知什么时候多了一只蓝色贝壳。小海獭把它放在耳边，听见一串咕噜咕噜的泡泡声。是小鲸鱼寄来的信！',cue:'bubbles',anchor:'泡泡声',label:'海底的小泡泡'},
  {text:'小鲸鱼说：“今天我游过了珊瑚花园，也看见了亮晶晶的鱼群。现在，我要让尾巴休息，让心也休息。你愿意和我一起吗？”',cue:'chime',anchor:'一起吗',label:'来自远方的问候'},
  {text:'小海獭躺了下来。它跟着海浪慢慢吸气，再慢慢呼气。肩膀松开了，小爪子也松开了。所有明天的事情，都可以等到明天。',cue:'ocean',anchor:'慢慢呼气',label:'跟着海浪呼吸'},
  {text:'月亮为小屋盖上一层银色的被子。贝壳里的声音越来越轻。小鲸鱼说：“晚安，今天已经很好了。”小海獭闭上眼睛，做了一个蓝色的梦。',cue:'sparkle',anchor:'蓝色的梦',label:'一个蓝色的梦'}]},
 {id:'hedgehog',title:'刺猬的特别拥抱',subtitle:'每一种喜欢，都有自己的样子。',category:'情绪与成长',age:3,minutes:3,color:'#c3c69b',scene:'forest',animal:'hedgehog',tags:['接纳','友谊'],description:'小刺猬很想拥抱朋友，却担心身上的刺。森林里的伙伴们想到了一个温柔的办法。',question:'朋友们怎样让小刺猬感受到爱？',answers:['让它变得和大家一样','不再和它玩','找到适合它的表达方式'],correct:2,discussion:'除了拥抱，我们还可以怎样表达喜欢和感谢？',paragraphs:[
  {text:'清晨，小鸟唱起歌。小刺猬看见小熊拥抱兔子，看见松鼠靠在妈妈怀里。它也想抱抱自己的朋友，可背上的刺让它停住了脚步。',cue:'birds',anchor:'小鸟唱起歌',label:'森林醒来了'},
  {text:'它慢慢走到溪边，捡起一块圆圆的石头。“如果我也这样光滑就好了。”小刺猬叹了一口气。水里的小鱼却摇摇尾巴：“你的刺也很漂亮呀。”',cue:'bubbles',anchor:'小鱼',label:'溪水的声音'},
  {text:'这时，朋友们的脚步声从身后传来。小兔子带来一条围巾，小熊带来一片大叶子，松鼠带来一袋松果。它们把礼物围成了一个圈。',cue:'steps',anchor:'脚步声',label:'朋友们来了'},
  {text:'小熊轻轻碰了碰小刺猬的鼻子。小兔子把围巾围在它脖子上。“这就是我们的拥抱！”大家笑了，小刺猬也笑了。',cue:'chime',anchor:'我们的拥抱',label:'特别的拥抱'},
  {text:'原来，爱有很多种样子。可以是一句问候、一件小礼物，也可以是安静的陪伴。小刺猬不用改变自己，就能被好好地喜欢。',cue:'birds',anchor:'好好地喜欢',label:'温柔的午后'}]},
 {id:'cloud',title:'晚安，云朵小船',subtitle:'把今天，轻轻放进梦里。',category:'晚安时光',age:3,minutes:3,color:'#d8bdd1',scene:'sky',animal:'bear',tags:['睡前','安全感'],description:'一朵柔软的云，载着小熊去收集世界各地的晚安。适合睡前慢慢读，轻轻听。',question:'云朵小船装着什么？',answers:['大家温柔的晚安','满满的石头','吵闹的闹钟'],correct:0,discussion:'今天，你想把哪一件开心的小事装进云朵小船里？',paragraphs:[
  {text:'一阵轻轻的风吹过窗边，小熊看见一朵云。云像一条小船，停在月亮下面。“上来吧。”云朵说，“我们去收集晚安。”',cue:'wind',anchor:'轻轻的风',label:'窗边的晚风'},
  {text:'小船飘过森林，鸟妈妈正在给孩子整理翅膀。“晚安。”鸟妈妈说。小熊把这句晚安装进了软软的口袋。',cue:'birds',anchor:'鸟妈妈',label:'树梢的晚安'},
  {text:'小船飘过海边，海浪轻轻摇着贝壳。“晚安。”大海说。小熊觉得自己的眼皮，也开始像小船一样慢慢摇晃。',cue:'ocean',anchor:'海浪',label:'海边的晚安'},
  {text:'小船来到星星旁边。星星不说话，只是亮了一下，又亮了一下。小熊知道，这也是一句温柔的晚安。',cue:'sparkle',anchor:'亮了一下',label:'星星的晚安'},
  {text:'云朵把小熊送回小床。妈妈盖好被子，轻轻摸摸它的头。口袋里所有的晚安，都变成了一个安心的梦。现在，轮到你说晚安了。',cue:'chime',anchor:'安心的梦',label:'回到温暖的家'}]},
 {id:'bear',title:'小熊的第一场演出',subtitle:'不完美，也可以闪闪发光。',category:'勇气冒险',age:4,minutes:4,color:'#e8c489',scene:'stage',animal:'bear',tags:['自信','成长'],description:'演出就要开始了，小熊却忘记了歌词。一个意外的小插曲，让它发现了舞台真正的魔法。',question:'小熊忘记歌词后做了什么？',answers:['马上跑回家','深呼吸，再试一次','责怪朋友'],correct:1,discussion:'如果你是台下的观众，会怎样鼓励小熊？',paragraphs:[
  {text:'森林音乐会的铃声响了。小熊站在幕布后面，手心里都是汗。这是它第一次独自上台唱歌，它已经练习了好多好多天。',cue:'chime',anchor:'铃声响了',label:'演出开始啦'},
  {text:'它一步一步走上舞台，脚步声在安静的大厅里轻轻响着。可是望向台下时，它突然忘记了第一句歌词。',cue:'steps',anchor:'脚步声',label:'走向舞台'},
  {text:'一只小鸟从窗外飞过，唱起熟悉的旋律。小熊想起妈妈的话：“先呼吸，再慢慢来。”它吸了一口气，重新张开嘴。',cue:'birds',anchor:'一只小鸟',label:'小鸟的鼓励'},
  {text:'这一次，歌声从心里流了出来。虽然有一个音唱歪了，可小熊唱得那么认真。台下响起热烈的掌声，朋友们都站了起来。',cue:'applause',anchor:'掌声',label:'送给勇敢的你'},
  {text:'小熊鞠了一个大大的躬。回家时，它把节目单贴在床边。那上面写着：今天，我有点紧张，也有点勇敢。我很喜欢这样的自己。',cue:'sparkle',anchor:'喜欢这样的自己',label:'闪闪发光的勇气'}]},
 {id:'seed',title:'一颗种子的旅行',subtitle:'小小的身体，也装得下大大的春天。',category:'自然探索',age:4,minutes:4,color:'#b6cbb0',scene:'garden',animal:'rabbit',tags:['自然','耐心'],description:'风把一颗种子带到了陌生的地方。在阳光、雨水和时间的帮助下，它开始了一场安静的旅行。',question:'种子长大需要什么？',answers:['只有漂亮的花盆','每天把它挖出来看看','水、阳光和耐心'],correct:2,discussion:'找一颗豆子，试着种下它。每天观察一点点变化吧。',paragraphs:[
  {text:'秋天的风吹过草地，一颗小种子离开了妈妈的怀抱。它坐着毛茸茸的降落伞，飘呀飘，落在一片松软的泥土里。',cue:'wind',anchor:'秋天的风',label:'种子的顺风车'},
  {text:'泥土里黑黑的，也静静的。小种子有点着急：“我什么时候才能看见外面？”蚯蚓说：“先休息吧，长大有自己的时间。”',cue:'bubbles',anchor:'蚯蚓',label:'泥土里的邻居'},
  {text:'春天，一场小雨落了下来。种子喝饱了水，伸伸懒腰，先长出一根小小的根，再探出一片嫩绿的芽。',cue:'rain',anchor:'小雨',label:'春天的雨'},
  {text:'小鸟落在枝头，惊喜地唱起歌。阳光暖暖地照下来，小芽一天比一天高。原来，那些安静的日子里，它一直在努力。',cue:'birds',anchor:'小鸟',label:'春天的歌'},
  {text:'终于，小种子开出了一朵花。风又来了，这次它一点也不害怕。它想告诉远方的妈妈：我在这里，找到了属于自己的春天。',cue:'chime',anchor:'自己的春天',label:'花开的声音'}]},
 {id:'pocket',title:'装着坏心情的口袋',subtitle:'每一种心情，都值得被听见。',category:'情绪与成长',age:4,minutes:3,color:'#c5bbd4',scene:'sky',animal:'fox',tags:['情绪','表达'],description:'小狐狸把不开心都塞进口袋，口袋却越来越重。奶奶教它，怎样让心里的天气慢慢放晴。',question:'不开心的时候，可以怎么做？',answers:['告诉信任的人自己的感受','永远藏起来','对所有朋友大喊'],correct:0,discussion:'如果你的心情是一种天气，现在会是什么样子？你愿意说一说吗？',paragraphs:[
  {text:'今天，小狐狸的积木倒了，饼干也碎了。窗外下起小雨，它觉得心里也有一朵灰灰的云。它把不开心全都塞进了口袋。',cue:'rain',anchor:'小雨',label:'灰灰的小雨天'},
  {text:'走着走着，口袋越来越重。小狐狸的脚步也越来越慢。奶奶走过来，没有催它，只是在旁边坐了下来。',cue:'steps',anchor:'脚步',label:'慢下来的脚步'},
  {text:'“你可以和我说说。”奶奶轻轻地说。小狐狸说起倒掉的积木，说起碎掉的饼干。每说出一件事，口袋就轻了一点。',cue:'chime',anchor:'轻了一点',label:'被听见的心情'},
  {text:'窗外，一阵风吹散了雨云。小狐狸想起，其实今天也有好事：朋友借给它一块积木，奶奶留给它一杯热牛奶。',cue:'wind',anchor:'一阵风',label:'云慢慢散开'},
  {text:'小鸟重新唱起了歌。小狐狸知道，坏心情还会来，但它可以说出来，也可以抱抱自己。每一种心情，都值得被温柔对待。',cue:'birds',anchor:'小鸟',label:'心里的小晴天'}]}
];
export const cueNames={rain:'雨声',steps:'脚步',knock:'敲门',birds:'鸟鸣',chime:'风铃',sparkle:'星光',wind:'晚风',ocean:'海浪',bubbles:'水泡',applause:'掌声'};

for(const story of stories)story.en=englishEditions[story.id];
stories.push(...extraStories,...philosophyStories);
