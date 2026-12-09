import {moreStories} from './more-stories.js';

const passages=rows=>rows.map(([text,anchor,cue,label])=>({text,anchor,cue,label}));

export const philosophyStories=[
 {
  id:'fable-clay-bell',category:'勇气冒险',age:5,minutes:3,scene:'forest',animal:'bear',color:'#deb281',
  cover:'/covers/theme-adventure-3.webp',musicId:'journey',voicePack:'story',
  title:'裂纹里的钟声',subtitle:'承认一件事，演出才有了新的开始。',
  tags:['哲理故事','诚实','承担'],description:'演出前，小熊发现陶铃摔出了一道裂纹。大家正等着它敲开场的第一声。',
  question:'小熊告诉伙伴陶铃裂了以后，他们做了什么？',
  answers:['一起用木块和鼓排了一个新开场','把裂纹悄悄遮住','请小熊独自回家'],correct:0,
  discussion:'如果你弄坏了大家都要用的东西，你希望别人怎样听你说？说出来以后，你能帮忙做些什么？',
  paragraphs:passages([
   ['森林小乐队要演出。小熊负责敲陶铃，铃声一响，大家就一起唱。排练后，它把铃抱到窗边，想看看太阳照在铃上是什么颜色。手一滑，铃掉在厚地毯上，发出一声闷响。','一声闷响','knock','陶铃落地'],
   ['铃上多了一道裂纹。小熊把它放回架上，心想，装作没看见，也许就能等到演出结束。伙伴的脚步到了门口。小熊想起自己最怕在唱到一半时听不到下一拍，就把门打开了。','脚步','steps','伙伴走来'],
   ['“是我摔的。我怕你们生气，刚才没敢说。”小熊把裂纹指给大家看。小兔有些着急，因为她练了很久的开场。她深吸一口气，把裂铃收好，又让小熊试试敲两下木块。木头的声音稳稳的。','两下木块','knock','木块的节拍'],
   ['演出开始了。两下木块之后，小兔接上一声轻鼓，歌声从台边慢慢走到台中间。掌声响起来时，小熊还记得自己的那句“是我摔的”。那句话发出来很轻，却给大家留出了换个办法的时间。','掌声','applause','新开场的掌声']
  ]),
  en:{
   title:'The Crack in the Bell',subtitle:'Telling what happened gives the band a new beginning.',
   tags:['Philosophy stories','Honesty','Responsibility'],
   description:'Just before the show, Bear discovers a crack in the clay bell. The band is waiting for him to play the first note.',
   question:'What did the band do after Bear told them about the bell?',
   answers:['They made a new opening with wooden blocks and a drum','They hid the crack','They sent Bear home alone'],
   discussion:'If you broke something everyone needed, how would you hope your friends would listen? What could you do together after telling them?',
   paragraphs:passages([
    ['The forest band had a show that evening. Bear rang a clay bell to tell everyone when to start singing. After rehearsal, he carried it to the window to see what color it turned in the sun. It slipped and hit the thick rug with a dull thud.','a dull thud','knock','The bell falls'],
    ['There was a crack in the bell. Bear put it back on the shelf. Maybe no one would notice until the show was over. Then he heard footsteps at the door. He remembered how it felt to sing and suddenly lose the beat. He opened the door.','footsteps','steps','Footsteps at the door'],
    ['“I dropped it,” Bear said. “I was afraid you would be angry.” Rabbit looked worried. She had practiced the opening all week. She took a breath, put the cracked bell away, and asked Bear to tap two wooden blocks. The sound was clear and steady.','two wooden blocks','knock','The new beat'],
    ['At the show, Bear tapped twice. Rabbit followed with a quiet drum, and the song grew from the edge of the stage to its center. When the applause came, Bear remembered the small voice that had said, “I dropped it.” That voice had given them time to find another way.','the applause','applause','Applause for the new opening']
   ])
  }
 },
 {
  id:'fable-firefly-door',category:'自然探索',age:4,minutes:3,scene:'forest',animal:'fox',color:'#a4bd8c',
  cover:'/covers/theme-philosophy-3.webp',musicId:'forest',voicePack:'story',
  title:'给萤火虫留一扇门',subtitle:'喜欢一样东西，也可以让它自由来去。',
  tags:['哲理故事','尊重生命','放手'],description:'阿芒想把漂亮的小光带回家，一只空玻璃罐让她换了一个主意。',
  question:'阿芒最后怎样看萤火虫？',
  answers:['一直举着手电追它们','坐在草边，关掉灯安静地看','把它们装进罐子'],correct:1,
  discussion:'如果你很喜欢野外的一只动物，有哪些办法可以观察和记住它，让它继续过自己的日子？',
  paragraphs:passages([
   ['傍晚，阿芒和外婆坐在草坡边。风掠过草梢，忽然有一粒绿光亮了，又灭了。阿芒从篮子里拿出空玻璃罐：“我想把它带回家，让我的房间也有这样的小灯。”','风掠过草梢','wind','草梢的晚风'],
   ['她拧了一下罐盖，发出轻轻一声响。外婆没有拿走罐子，只问：“如果小灯想飞去另一片草地，它从哪里出去？”阿芒凑近罐口看看，把罐子放回篮子里。','轻轻一声响','knock','罐盖轻响'],
   ['阿芒关掉手电，坐着等。她听见自己的鞋碰了碰石头，就把脚往回收了收。等眼睛习惯暗处，她发现左边、右边、连贴近地面的地方，都有小光在一闪一闪。','鞋碰了碰石头','steps','安静下来的鞋声'],
   ['回家后，阿芒在纸上点了十个绿点，又在纸边画了一扇开着的门。她把画贴在床边。今晚，草坡的小光还在外面飞。她喜欢它们，也喜欢明晚还能去看看它们。','十个绿点','sparkle','点亮画上的绿光']
  ]),
  en:{
   title:'Leave a Door for the Fireflies',subtitle:'You can love something and give it room to go.',
   tags:['Philosophy stories','Nature','Respect'],
   description:'Mina wants to bring a little light home. An empty glass jar makes her think again.',
   question:'How did Mina watch the fireflies in the end?',
   answers:['She chased them with a flashlight','She sat quietly by the grass with the light off','She put them in a jar'],
   discussion:'How could you watch and remember a wild animal you love while letting it live its own life?',
   paragraphs:passages([
    ['At dusk, Mina sat beside the grassy hill with Grandma. A breeze brushed the grass. One green light blinked on, then off. Mina took an empty jar out of her basket. “I want to bring one home,” she said. “My room could have a little light like that.”','A breeze brushed the grass','wind','Evening breeze'],
    ['She turned the lid and heard a tiny click. Grandma left the jar in her hands. “If the little light wants to fly to another patch of grass, how will it get there?” Mina looked through the mouth of the jar. Then she put it back in the basket.','a tiny click','knock','The lid clicks'],
    ['Mina switched off her flashlight and waited. Her shoe scraped a rock, so she pulled her feet closer. As her eyes got used to the dark, she saw lights to the left and to the right. A few blinked very close to the ground.','Her shoe scraped a rock','steps','A quiet shuffle'],
    ['At home, Mina painted ten green dots on a piece of paper. At the edge she drew an open door. She hung the picture by her bed. The lights on the hill were still out there, flying. She liked them, and she liked that she could visit them again tomorrow.','ten green dots','sparkle','Green lights on paper']
   ])
  }
 },
 {
  id:'fable-shadow-flag',category:'科学发现',age:6,minutes:3,scene:'sky',animal:'hedgehog',color:'#c5c3e2',
  cover:'/covers/theme-nature-3.webp',musicId:'stars',voicePack:'story',
  title:'谁把影子拉长了',subtitle:'改一改自己的猜想，也是一种进步。',
  tags:['哲理故事','观察','修正猜想'],description:'两面一样高的小旗投下不同长短的影子。刺猬到底量错了什么？',
  question:'他们用什么办法知道影子会随着灯的位置改变？',
  answers:['把两面旗子换成了不同颜色','把灯关掉，不再看影子','让旗子待在原处，只移动照它的灯'],correct:2,
  discussion:'你做过什么后来发现不对的猜想？如果只能改变一件东西，你会怎样试一试？',
  contentNote:'同一个物体的影子会随光照方向改变。故事里的小实验使用台灯和纸旗。',
  paragraphs:passages([
   ['刺猬把两面纸旗插在桌边的泥团里。一阵风从窗缝吹进来，两面旗子一起抖了抖。可奇怪了，桌上左边的影子长，右边的影子短。刺猬马上说：“左边那面旗子一定更高。”','一阵风','wind','窗缝里的风'],
   ['小兔拿来尺子，脚步刚停，刺猬就把两面旗子放在一起比。它们一样高。刺猬嘴里那句“一定更高”怎么也接不下去了。小兔问：“桌上还有什么不一样？”','脚步','steps','小兔带来尺子'],
   ['它们发现，台灯原本放得很低。刺猬敲了敲桌边，先让旗子待在原处，再小心抬高灯。亮光从更高处落下来，刚才那条长影子缩短了。放低灯，影子又爬了回来。','敲了敲桌边','knock','开始小实验'],
   ['刺猬在记录本上留下了原来的猜想，旁边画了一盏灯，又添了一行：“旗子相同，灯的位置变了，影子也会变。”窗外的铃铛响了。它没有擦掉猜错的那一行，那是它开始提问的地方。','铃铛响了','chime','记录完成的小铃声']
  ]),
  en:{
   title:'Who Stretched the Shadow?',subtitle:'Changing your first guess can be a discovery.',
   tags:['Philosophy stories','Observation','Changing your mind'],
   description:'Two paper flags of the same height have shadows of different lengths. What did Hedgehog measure wrong?',
   question:'How did they find out that the shadow changes when the lamp moves?',
   answers:['They changed the colors of the flags','They turned off the lamp and stopped looking','They kept the flag still and moved the lamp'],
   discussion:'Have you ever changed your mind about a guess? If you could change just one thing in a test, what would you try?',
   contentNote:'A shadow can change when light hits the same object from a different direction. This experiment uses a lamp and a paper flag.',
   paragraphs:passages([
    ['Hedgehog stood two paper flags in lumps of clay on the table. A breeze slipped through the window and made both flags flutter. But the shadow on the left was long, and the one on the right was short. “The flag on the left must be taller,” said Hedgehog.','A breeze','wind','The window breeze'],
    ['Rabbit brought a ruler. As soon as her footsteps stopped, Hedgehog held the flags side by side. They were exactly the same height. His words “must be taller” no longer fit. “What else is different on the table?” Rabbit asked.','her footsteps','steps','A ruler arrives'],
    ['They noticed that the lamp was low. Hedgehog tapped the table, left a flag in place, and carefully raised the lamp. The light came from higher up, and the long shadow shortened. When he lowered the lamp, the shadow crept back.','tapped the table','knock','Starting the experiment'],
    ['Hedgehog left his first guess in his notebook. Beside it he drew a lamp and wrote, “Same flag. Move the light, move the shadow.” A little bell rang outside the window. He kept the line he had gotten wrong. It showed him where he had started asking questions.','A little bell rang','chime','A bell for the notebook']
   ])
  }
 },
 {
  id:'fable-hello-table',category:'世界文化',age:5,minutes:3,scene:'forest',animal:'fox',color:'#e2aa97',
  cover:'/covers/theme-culture-2.webp',musicId:'journey',voicePack:'story',
  title:'一张有两面字的桌牌',subtitle:'欢迎一个人，从问他想怎样被称呼开始。',
  tags:['哲理故事','尊重差异','倾听'],description:'学校办分享会，小敏给每个人都做了桌牌。新同学却把写着自己名字的那张翻了过去。',
  question:'小敏怎样弄清新同学想把名字写成什么样？',
  answers:['请他告诉自己该怎样写和念','让大家表决用哪个名字','把他的桌牌收起来'],correct:0,
  discussion:'有人第一次念你的名字时，你希望他怎样做？如果来了一位新朋友，你还能怎样让他更容易坐到大家身边？',
  paragraphs:passages([
   ['分享会要开始了。小敏听着大家走进教室的脚步，把一张张桌牌摆好。每个名字她都写得很大。新同学坐下后，摸了摸自己的桌牌，把有字的那一面翻到了后面。','脚步','steps','走进教室'],
   ['小敏有一点委屈。她准备了一个早上呢。她差点敲敲桌子说“名字就该朝外”。想了一想，她只用手指轻轻敲了敲自己的桌牌，低声问：“我写错了吗？”','轻轻敲了敲','knock','桌边的小声询问'],
   ['新同学说：“这个写法我在学校用。在家里，我的名字有另一种写法。我更喜欢那一种。”小敏把一支笔推过去，又请他念一遍。她先念错了一个音。他笑着又教了一遍，她这才跟上。','念一遍','chime','听清一个名字'],
   ['分享会结束，窗边的鸟儿开始叫。那张桌牌的两面都有了字。新同学把自己今天想用的那一面朝外。小敏帮大家收桌牌时，特意把他的那张留在桌上，她知道明天他还可以自己选。','鸟儿开始叫','birds','散会后的鸟鸣']
  ]),
  en:{
   title:'A Name Card with Two Sides',subtitle:'Welcoming someone can start with asking what to call them.',
   tags:['Philosophy stories','Listening','Belonging'],
   description:'Mina makes name cards for a class gathering. Then a new classmate turns his card around.',
   question:'How did Mina find out how her classmate wanted his name written?',
   answers:['She asked him how to write and say it','She asked the class to vote on it','She took his name card away'],
   discussion:'How would you like someone to learn your name? What else can you do to help a new friend feel welcome?',
   paragraphs:passages([
    ['The class gathering was about to begin. Mina heard footsteps in the hall as she set out the name cards. She had written every name in big letters. A new classmate sat down, touched the edge of his card, and turned its printed side away.','footsteps in the hall','steps','Walking into class'],
    ['Mina felt hurt. She had spent all morning on the cards. At first she wanted to knock on the table and tell him to turn it back. Instead, she tapped her own card softly and asked, “Did I write it wrong?”','tapped her own card','knock','A quiet question'],
    ['“That is how it is written at school,” he said. “My family writes it a different way, and I like that one better.” Mina slid over a pen and asked him to say his name. She got one sound wrong. He smiled, said it again, and she tried once more.','asked him to say his name','chime','Learning a name'],
    ['After the gathering, birds called by the window. There was writing on both sides of that card now. Her classmate turned his favorite side out for the day. When Mina collected the cards, she left his on the table. He could choose again tomorrow.','birds called','birds','Birds after class']
   ])
  }
 },
 {
  id:'fable-wooden-tally',category:'历史故事',age:6,minutes:3,scene:'forest',animal:'bear',color:'#c9a587',
  cover:'/covers/theme-history-2.webp',musicId:'journey',voicePack:'story',
  title:'半张木牌的约定',subtitle:'一个好规矩，要让两边的人都看得清。',
  tags:['哲理故事','公平','古老集市'],description:'古代集市上，有人说自己已经交了粮，可账上少了一笔。守仓的小禾得找到双方都能相信的办法。',
  question:'以后每交一袋粮，小禾怎样让双方都留有记录？',
  answers:['让送粮的人只看她手里的账本','做一对相合的木牌，两边各留一半','只请大家用心记住'],correct:1,
  discussion:'如果有一项班级约定，怎样让所有人都知道该怎么做，也能提出不同意见？',
  contentNote:'这是以古代集市为背景的虚构故事。木牌记数有历史原型，文中的人物和约定为原创。',
  paragraphs:passages([
   ['很久以前，城门边有一间粮仓。木门响了一下，送粮的阿叔进来找小禾：“昨天那一袋，账上写了吗？”小禾翻开账本，发现那里空着。看仓的人说：“纸上没有，大概就没送。”','木门响了一下','knock','粮仓开门'],
   ['阿叔的脚步顿住了。小禾看见他袖口还沾着些谷壳，想起昨天忽然下起急雨，大家先忙着把袋子搬进屋，没人顾上写字。她请在场的人想了想，又和大家数了一遍仓里的袋子。','脚步顿住了','steps','停住的脚步'],
   ['那一袋找到了。小禾想，以后不能全靠自己记性好。她拿来一块能分成两半的木牌，请阿叔看着她刻下一道相合的线。分开以后，两个半片一边一个。要核对，只要把它们拼起来。','刻下一道相合的线','knock','刻下相合的记号'],
   ['下一场集市，风吹起粮仓旁的小旗。一个新来送粮的人不了解规矩，小禾便把两半木牌都递给他看，也请他想想有没有更清楚的法子。后来，粮仓的约定写在门边，谁来都可以指着它问。','风吹起','wind','集市上的旗子']
  ]),
  en:{
   title:'The Two Halves of a Promise',subtitle:'A fair rule is clear to people on both sides.',
   tags:['Philosophy stories','Fairness','An old market'],
   description:'At a market long ago, a delivery is missing from the ledger. Lea must find a way both sides can trust.',
   question:'How did Lea make sure both sides could keep a record?',
   answers:['She let the merchant only see her ledger','She made matching halves of a tally and gave one to each side','She asked everyone to remember'],
   discussion:'If your class makes a new rule, how could everyone learn it and offer their ideas about it?',
   contentNote:'This is a fictional story set at an old market. Wooden tallies have historical precedents. The people and events are original.',
   paragraphs:passages([
    ['Long ago, a grain store stood near the town gate. The wooden door knocked as a merchant came in. “Is my sack from yesterday in the book?” he asked Lea. She opened the ledger to a blank line. “If it is not written down,” said the keeper, “perhaps it never came.”','The wooden door knocked','knock','Opening the grain store'],
    ['The merchant stopped in his tracks. Lea noticed grain husks on his sleeve. She remembered yesterday’s sudden rain. Everyone had rushed to get the sacks indoors, and no one had stopped to write. She asked the others what they remembered, then they counted the sacks together.','stopped in his tracks','steps','A sudden stop'],
    ['They found the sack. Lea wanted a record that did not depend on her memory alone. She took a small piece of wood that split into two halves and marked a line across both. Each side kept one piece. They could bring the pieces together whenever they needed to check.','marked a line','knock','Marking the tally'],
    ['At the next market, a breeze lifted the flag by the door. A new merchant had never seen a tally. Lea showed him both pieces and asked if he could think of a clearer way. Later, they put the rule by the door so anyone could point to it and ask a question.','a breeze lifted the flag','wind','A flag by the market']
   ])
  }
 },
 {
  id:'fable-unfinished-quilt',category:'晚安时光',age:4,minutes:3,scene:'space',animal:'rabbit',color:'#b1aacc',
  cover:'/covers/theme-bedtime-3.webp',musicId:'lullaby',voicePack:'story',
  title:'没有做完的星星被',subtitle:'留一点给明天，今晚也可以安心睡。',
  tags:['哲理故事','休息','接纳不完美'],description:'兔子想在睡前把纸被上的星星全部贴好。剩下的一角，总贴不整齐。',
  question:'最后，兔子把还没贴好的星星怎么样了？',
  answers:['熬到很晚把它们全贴好','把整张纸被揉成一团','放在纸袋里，留一个位置明天再贴'],correct:2,
  discussion:'你有没有舍不得停下来的事？可以怎样给明天的自己留一个小记号，让今晚先休息？',
  paragraphs:passages([
   ['兔子给布娃娃裁了一张蓝纸做小被子。它想贴满星星，给娃娃盖上一整片夜空。窗边的风铃响了一下，姥姥提醒它快到睡觉时间。只剩一个角还空着，兔子说：“再一会儿。”','风铃响了一下','chime','睡前的风铃'],
   ['困意来得比星星快。兔子的眼皮一点点合上，手里的星星贴歪了，撕下来时纸角起了毛。它听见走廊的脚步，赶忙按住纸角，好像只要手不松开，这件事就还能算顺利。','走廊的脚步','steps','姥姥走近'],
   ['姥姥把台灯调暗，没有替它贴完。她问：“要不要给明天留个容易找到的地方？”兔子看了看空着的纸角，吹开桌边的小纸屑，把没贴的星星收进一个纸袋，放在纸被旁边。','吹开','wind','吹走纸屑'],
   ['布娃娃盖上纸被。空着的那一角像一小块等着月亮升起的天空。兔子指给娃娃看：明天，从这里接着做。然后它关了灯。窗外还亮着几颗星，谁也没有急着把天空点满。','几颗星','sparkle','窗外的微光']
  ]),
  en:{
   title:'The Unfinished Star Quilt',subtitle:'You can leave something for tomorrow and rest tonight.',
   tags:['Philosophy stories','Rest','Good enough'],
   description:'Rabbit wants to finish a paper quilt full of stars before bed. The last corner refuses to come out right.',
   question:'What did Rabbit do with the stars that were still loose?',
   answers:['Stayed up late and stuck them all down','Crumpled up the quilt','Put them in a bag and left a place to start tomorrow'],
   discussion:'Have you ever found it hard to stop for the night? How could you leave yourself a small reminder so you can rest?',
   paragraphs:passages([
    ['Rabbit cut a piece of blue paper into a quilt for her doll. She wanted to cover it with stars and give the doll a whole sky. The wind chime rang by the window. Grandma said it was nearly bedtime. One corner was still empty. “Just a little longer,” Rabbit said.','The wind chime rang','chime','A bedtime chime'],
    ['Sleepiness came faster than the stars. Rabbit’s eyes drooped. A star went on crooked, and the paper tore a little when she peeled it off. She heard footsteps in the hall and pressed the paper flat, as if she could keep the evening from going wrong by holding it down.','footsteps in the hall','steps','Grandma comes closer'],
    ['Grandma dimmed the lamp and left the quilt in Rabbit’s hands. “Would you like to leave a place that is easy to find tomorrow?” Rabbit looked at the empty corner. She blew the scraps off the table, put the loose stars in a paper bag, and left it by the quilt.','blew the scraps','wind','Paper scraps flutter'],
    ['The doll lay under the quilt. The empty corner looked like a piece of sky waiting for the moon. Rabbit showed her doll where they would start tomorrow, then switched off the lamp. A few stars still shone outside, and the sky was in no hurry to fill itself.','A few stars','sparkle','Stars outside the window']
   ])
  }
 },
 ...moreStories
];
