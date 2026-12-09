const passages=rows=>rows.map(([text,anchor,cue,label])=>({text,anchor,cue,label}));

function book(meta,zh,en){
 return {
  ...meta,...zh,minutes:3,voicePack:'story',
  tags:['哲理故事',...zh.tags],paragraphs:passages(zh.paragraphs),
  en:{...en,tags:['Philosophy stories',...en.tags],paragraphs:passages(en.paragraphs)}
 };
}

export const moreStories=[
 book({
  id:'fable-blue-seat',category:'情绪与成长',age:4,scene:'forest',animal:'rabbit',color:'#a8c5d1',
  cover:'/covers/theme-growth-1.webp',musicId:'rain',correct:1
 },{
  title:'蓝色座位',subtitle:'留一个位置，也留给对方选择。',
  tags:['友谊','边界'],description:'小兔想邀请安静的新同学一起玩，却发现她还想一个人坐一会儿。',
  question:'新同学说想安静一会儿，小兔怎么做？',
  answers:['把她拉进游戏','留一张凳子，等她自己决定','把凳子藏起来'],
  discussion:'如果朋友说想独处，你能怎样让他知道，想一起玩时还有位置？',
  paragraphs:[
   ['午休时，松鼠们围着蓝凳子搭房子。小兔听到一串轻脚步，新同学走来，却在门边坐下。小兔抱起一堆积木，想把她立刻拉进游戏。','轻脚步','steps','门边的脚步'],
   ['新同学说：“我想先坐一会儿。”小兔把积木放下，木块轻轻碰了两下。它问：“我给你留一张凳子，好吗？”新同学点了点头，继续看窗外。','碰了两下','knock','积木轻碰'],
   ['鸟叫第三声时，新同学自己走过来，摆上两块屋顶。她没有说为什么刚才不想玩。小兔把蓝凳子往里挪了挪，房子刚好还有一扇窗没装。','鸟叫','birds','窗外的鸟叫']
  ]
 },{
  title:'The Blue Seat',subtitle:'Save a place and let your friend choose when to join.',
  tags:['Friendship','Personal space'],description:'Rabbit wants a new classmate to join the game, but she needs a quiet moment first.',
  question:'What did Rabbit do when the classmate asked for a quiet moment?',
  answers:['Pulled her into the game','Saved a seat and let her decide','Hid the seat'],
  discussion:'How can you let a friend know they are welcome while giving them time on their own?',
  paragraphs:[
   ['At lunch break, the squirrels built a house beside a blue seat. Rabbit heard soft footsteps. The new classmate came in and sat by the door. Rabbit picked up a pile of blocks, ready to call her over.','soft footsteps','steps','Steps by the door'],
   ['“I want to sit for a bit first,” she said. Rabbit set down the blocks. Two pieces tapped together. “Can I save you a seat?” Rabbit asked. The classmate nodded and looked out of the window.','tapped together','knock','The blocks tap'],
   ['After the third birdcall, the classmate came over and set two pieces on the roof. She never said why she had wanted to wait. Rabbit moved the blue seat closer. The house still needed one last window.','the third birdcall','birds','A bird by the window']
  ]
 }),
 book({
  id:'fable-repair-boat',category:'情绪与成长',age:5,scene:'forest',animal:'bear',color:'#d9b99c',
  cover:'/covers/theme-growth-2.webp',musicId:'rain',correct:2
 },{
  title:'吵架之后的纸船',subtitle:'一句对不起，是一起修补的开始。',
  tags:['道歉','修复关系'],description:'双胞胎抢着给纸船画旗，争吵中把船撕破了。',
  question:'他们道歉以后，还为彼此做了什么？',
  answers:['各自藏起一半船','继续争谁先画旗','一起修船，并给两人都留了位置'],
  discussion:'道歉后，可以做哪一件小事让对方看见，你愿意修补这段关系？',
  paragraphs:[
   ['小满和小禾要把纸船放进水盆。两个人都想先画旗，抢笔时，一角纸被扯了下来。几滴水溅到桌上。他们同时说了“对不起”，可船还是进水。','几滴水溅到桌上','bubbles','水珠溅开'],
   ['小禾听见小满慢慢走回桌边。她捡起撕下来的纸角，问：“我按着，你来贴，好吗？”小满用胶带封好裂口，还把写着自己名字的旗取了下来。','走回桌边','steps','走回桌边'],
   ['第二次下水前，他们把旗插在船的中间，两面各有一个名字。船摇了一下，水轻轻拍盆。小满松开手，小禾也松开了。两个人一起看着它向前漂。','水轻轻拍盆','ocean','小船再下水']
  ]
 },{
  title:'The Paper Boat After the Fight',subtitle:'An apology can start the repair.',
  tags:['Apologies','Making things right'],description:'The twins tear a paper boat while arguing about who gets to draw its flag.',
  question:'What did the twins do after they said sorry?',
  answers:['Hid their halves of the boat','Kept fighting over the flag','Fixed the boat together and made room for both names'],
  discussion:'After saying sorry, what small action could show someone that you want to make things right?',
  paragraphs:[
   ['Sam and Lou were going to sail a paper boat in a bowl. They both wanted to draw the flag first. When they grabbed for the pen, one corner tore away. Water splashed on the table. They both said sorry, but the boat still leaked.','Water splashed','bubbles','Water on the table'],
   ['Lou heard Sam walk back to the table. She picked up the torn corner. “Can I hold it while you tape it?” she asked. Sam taped up the leak, then pulled out the flag that had only his name on it.','walk back to the table','steps','Returning to the table'],
   ['Before the next launch, they planted one flag in the middle, with a name on each side. The boat rocked. Water lapped the rim. Sam let go, then Lou did too. Together they watched it drift.','Water lapped','ocean','The boat floats again']
  ]
 }),
 book({
  id:'fable-pine-cones',category:'自然探索',age:4,scene:'forest',animal:'hedgehog',color:'#9caa75',
  cover:'/covers/theme-philosophy-2.webp',musicId:'forest',correct:0
 },{
  title:'给松树林留一点',subtitle:'捡走喜欢的东西时，想想还有谁在用它。',
  tags:['分享资源','森林'],description:'小刺猬找到好多松果，拿着越来越满的篮子，它发现林子里还有别的“收集者”。',
  question:'小刺猬最后怎样分配找到的松果？',
  answers:['挑少量做手工，把其余留在林子里','把每一颗都搬回家','叫别的小动物也来捡光'],
  discussion:'去公园或林子观察时，怎样把喜欢的样子带回家，也把东西留在原处？',
  paragraphs:[
   ['手工课要做小松林。小刺猬沿着落叶间的脚步声找到一地松果，一颗颗装进篮子。装到篮子快拖不动，它还在想，做一大片松林才漂亮。','脚步声','steps','落叶上的脚步'],
   ['树上传来鸟叫。小刺猬抬头时，看见松鼠抱起一颗松果，慢慢拨开鳞片找种子。刚才地上的东西，在它眼里是手工材料，在松鼠眼里是午饭。','鸟叫','birds','松树上的鸟叫'],
   ['风吹来，小刺猬把大半篮松果放回树下，只挑了三颗。第二天，它用三颗松果做小树，用纸画更远的一片森林。那张画一直延伸到桌边。','风吹来','wind','林子里的风']
  ]
 },{
  title:'Leave Some for the Pine Woods',subtitle:'When you take something you like, think about who else uses it.',
  tags:['Sharing resources','Woodland'],description:'Hedgehog fills a basket with pine cones, then notices that another creature needs them too.',
  question:'What did Hedgehog do with the pine cones?',
  answers:['Kept a few for a craft and left the rest in the woods','Carried every cone home','Asked the other animals to gather them all'],
  discussion:'How can you bring home a memory from a park while leaving what you find where it belongs?',
  paragraphs:[
   ['For art class, Hedgehog wanted to make a tiny pine forest. His steps rustled through leaves until he found pine cones all over the ground. He picked up cone after cone. Soon his basket was too heavy to lift.','steps rustled','steps','Steps through leaves'],
   ['A bird called overhead. Hedgehog looked up and saw a squirrel take a cone and pry open its scales to find seeds. A moment ago, the cone was a craft supply to him. To the squirrel, it was lunch.','A bird called','birds','A bird in the pine'],
   ['The breeze came up. Hedgehog put most of the cones back and chose three. The next day, he made three little trees and drew the rest of the woods on paper. The drawing stretched right to the edge of his desk.','The breeze came up','wind','A breeze in the woods']
  ]
 }),
 book({
  id:'fable-fallen-tree',category:'自然探索',age:6,scene:'forest',animal:'bear',color:'#829673',
  cover:'/covers/theme-growth-3.webp',musicId:'forest',correct:2
 },{
  title:'倒下的树还在忙',subtitle:'一棵树换了样子，仍能给森林腾出空间。',
  tags:['生态循环','换个角度'],description:'暴风雨后，路旁老树倒下了。小熊回来告别，发现树干上开始有了新住户。',
  question:'倒下的老树给新住户提供了什么？',
  answers:['一条不会下雨的路','给所有动物准备的果子','树皮和木头间可以藏身的地方'],
  discussion:'一件东西换了样子或用途后，你有没有发现它还能做什么？',
  contentNote:'倒木可以为苔藓、菌类和小动物提供生长或藏身的空间。',
  paragraphs:[
   ['暴风雨过后，小熊踩着湿叶来看老树。树倒在林间，它想把地上的旧木头搬开，给树林收拾干净。护林员请它站远一些，先看看倒木旁有什么。','踩着湿叶','steps','湿叶沙沙响'],
   ['两个月后的一场小雨里，小熊又来。老树的一边长出一排小蘑菇。它没掀树皮，只蹲低看见，一只小虫沿着缝钻进去，那里藏着湿润的木屑。','一场小雨','rain','倒木上的雨滴'],
   ['小鸟站上倒下的树干叫了一声，太阳从空出来的地方照进来。小熊把画本上“老树走了”改成“老树换了位置”，旁边还画上小虫和一片亮起来的嫩叶。','小鸟站上','birds','倒木上的鸟鸣']
  ]
 },{
  title:'The Fallen Tree Has Work to Do',subtitle:'When a tree changes shape, it can still make room for life.',
  tags:['Forest cycles','Looking again'],description:'After a storm, Bear visits a fallen tree and discovers its new neighbors.',
  question:'What did the fallen tree offer its new neighbors?',
  answers:['A path where rain never fell','Fruit for every animal','Places to hide under its bark and inside its wood'],
  discussion:'Can you think of something that found another use after it changed?',
  contentNote:'Fallen wood can provide shelter or a place to grow for moss, fungi, and small animals.',
  paragraphs:[
   ['After the storm, Bear stepped through wet leaves to visit the old tree. It lay on the forest floor. Bear wanted to clear the wood away and tidy up. The ranger asked him to stay back and look at what was around the trunk first.','stepped through wet leaves','steps','Steps on wet leaves'],
   ['Two months later, Bear returned in a light shower. A row of mushrooms grew along the trunk. He left the bark in place and crouched low. A beetle slipped through a crack into a pocket of damp wood.','a light shower','rain','Raindrops on the trunk'],
   ['A bird called from the fallen tree. Sunlight reached the open space. In his notebook Bear changed “the tree is gone” to “the tree moved.” Next to the words, he drew the beetle and a young leaf catching the light.','A bird called','birds','A bird on the tree']
  ]
 }),
 book({
  id:'fable-floating-egg',category:'科学发现',age:5,scene:'sky',animal:'rabbit',color:'#d5b884',
  cover:'/covers/theme-culture-3.webp',musicId:'stars',correct:1
 },{
  title:'鸡蛋今天怎么浮起来了',subtitle:'做同一个试验时，一次只改一件事。',
  tags:['实验','提问'],description:'同一只鸡蛋在一杯水里沉底，在另一杯水里却浮着。小兔先猜是杯子在作怪。',
  question:'小兔用什么办法检验盐水是否影响鸡蛋？',
  answers:['把鸡蛋和杯子都换掉','用同一个杯子和同一只蛋，只给水加盐','只问谁的杯子更漂亮'],
  discussion:'你们遇到过哪种奇怪现象？要找原因，你会先试着只改变什么？',
  contentNote:'在足够浓的盐水中，水的密度较大，鸡蛋可能浮起。实验可由大人陪同完成。',
  paragraphs:[
   ['厨房里有两个透明杯子。小兔和爸爸把鸡蛋轻轻放进水里，蛋落到底，泛起几颗小气泡。放进另一杯，蛋却浮在上面。小兔说：“第二个杯子会变魔术。”','小气泡','bubbles','杯里的小气泡'],
   ['爸爸用勺子敲了敲桌面：“你想先换哪一样？”小兔留着第一只杯子，也留着同一只蛋。它把盐倒进水里搅匀，再请爸爸慢慢放回鸡蛋。','敲了敲','knock','勺子轻轻一敲'],
   ['鸡蛋离开杯底，慢慢往上浮。小兔听到爸爸轻轻拍掌。它在纸上写下：“杯子没换，鸡蛋没换，水变了。”写完，它又画了个问号：加很少的盐也行吗？','拍掌','applause','一次新的发现']
  ]
 },{
  title:'Why Did the Egg Float Today?',subtitle:'Change one thing at a time when you test an idea.',
  tags:['Experiments','Questions'],description:'The same egg sinks in one glass and floats in another. Rabbit has a guess about the glasses.',
  question:'How did Rabbit find out whether salt water made a difference?',
  answers:['Changed the egg and the glass','Kept the egg and the glass and added salt to the water','Asked which glass looked better'],
  discussion:'Think of something surprising you saw. What is the first thing you would change to find out why it happens?',
  contentNote:'An egg can float in water with enough salt dissolved in it. An adult can help with the experiment.',
  paragraphs:[
   ['Two clear glasses stood in the kitchen. Rabbit and Dad lowered an egg into the water. It sank with a few tiny bubbles. In the second glass, the same egg floated. “That glass must be magic,” Rabbit said.','tiny bubbles','bubbles','Bubbles in a glass'],
   ['Dad tapped the table with a spoon. “Which thing would you change first?” he asked. Rabbit kept the first glass and the same egg. She stirred salt into its water and asked Dad to lower the egg again.','tapped the table','knock','A tap of the spoon'],
   ['The egg rose from the bottom. Dad gave a little clap. Rabbit wrote, “Same glass. Same egg. Different water.” Then she drew a question mark. Would just a little salt make it float too?','a little clap','applause','A small discovery']
  ]
 }),
 book({
  id:'fable-paper-drum',category:'科学发现',age:6,scene:'sky',animal:'bear',color:'#b4b2ce',
  cover:'/covers/theme-bedtime-1.webp',musicId:'stars',correct:2
 },{
  title:'看得见的鼓声',subtitle:'同一件事，能从不一样的线索里发现。',
  tags:['声音与振动','感官'],description:'鼓声在隔壁教室里几乎听不到，乐乐用几颗米换了一种观察方法。',
  question:'什么变化让乐乐知道，鼓面在振动？',
  answers:['纸上的米变了颜色','老师把鼓拎了起来','轻敲鼓时，鼓面上的米粒动了'],
  discussion:'除了用耳朵听、用眼睛看，你还可以用什么方式发现身边的变化？',
  contentNote:'鼓面振动让周围空气振动。米粒的跳动可以帮助我们观察鼓面的运动。',
  paragraphs:[
   ['隔壁在练节拍。乐乐听见门关上时的一声轻响，此后只感觉到手下桌面动了一下。伙伴说：“没有声音，就是没在敲鼓。”乐乐想找另一种线索。','一声轻响','knock','轻轻关门'],
   ['老师带来一面小鼓。乐乐让米粒落在鼓面上，先看它们静静躺着，再轻轻敲了一下鼓边。米粒跳了一跳。他把耳朵捂起来试，米粒仍然会动。','敲了一下','knock','鼓面在动'],
   ['伙伴走过来，在另一边轻扶鼓框。他们轮流敲，也轮流观察；有人听到节拍，有人看见米粒跳。乐乐在同一页画了一只耳朵和一双眼睛。','走过来','steps','伙伴走近']
  ]
 },{
  title:'The Drumbeat You Can See',subtitle:'Different kinds of clues can tell us about the same thing.',
  tags:['Sound and motion','Senses'],description:'Lee uses a few grains of rice to study a sound that is hard to hear.',
  question:'What showed Lee that the drumhead moved?',
  answers:['The rice changed color','The teacher lifted the drum','The rice jumped when he tapped the drum'],
  discussion:'Apart from hearing and seeing, how else might you notice that something around you has changed?',
  contentNote:'A moving drumhead makes the air around it move. Rice can make the drumhead’s motion easier to see.',
  paragraphs:[
   ['The next room was practicing a rhythm. Lee heard the door click. After that, he only felt the table move a little under his hand. “If we cannot hear it, they must have stopped,” a friend said. Lee wanted another clue.','the door click','knock','The door closes'],
   ['Their teacher brought a small drum. Lee put a few grains of rice on its skin. First the rice lay still. Then Lee tapped the side of the drum, and the rice jumped. He covered his ears and tried again. The rice still moved.','tapped the side','knock','A tap on the drum'],
   ['His friend came over and held the frame. They took turns tapping and watching. Some children heard the beat. Others saw the rice jump. On the same page, Lee drew an ear and a pair of eyes.','came over','steps','A friend joins in']
  ]
 }),
 book({
  id:'fable-turning-bridge',category:'勇气冒险',age:5,scene:'forest',animal:'fox',color:'#aac1a1',
  cover:'/covers/theme-adventure-1.webp',musicId:'journey',correct:1
 },{
  title:'走到一半的小桥',subtitle:'有时，转身也需要勇气。',
  tags:['勇气','改变计划'],description:'小狐狸答应带朋友走近路。到桥头，它发现夜雨已经改变了那条路。',
  question:'看到桥面湿滑，小狐狸最后怎样做？',
  answers:['加快脚步冲过去','说出自己看到的问题，沿原路返回','让朋友先过去试试看'],
  discussion:'你有没有答应过一件事，后来发现需要改计划？你会怎样开口？',
  paragraphs:[
   ['小狐狸带朋友去看野花。它拍着胸口说，走木桥能省一半路。大家踩着碎叶来到桥头，才发现夜里的雨让桥面发亮，桥边还垂着一根断掉的栏杆。','踩着碎叶','steps','桥头的碎叶'],
   ['桥下水声比昨天响。小狐狸想起刚才说的那句“包在我身上”，脸有点发热。它指给伙伴看断栏杆，说：“我想改走大路。刚才我没想到这里会变。”','桥下水声','ocean','桥下的水声'],
   ['大家沿原路回到岔口，绕到有人维护的石桥。风吹过花坡时，小狐狸告诉朋友：“我本来怕你们觉得我胆小。”朋友递给它一片叶子：“谢谢你先说出来。”','风吹过花坡','wind','花坡上的风']
  ]
 },{
  title:'Turning Back at the Bridge',subtitle:'Sometimes it takes courage to turn around.',
  tags:['Courage','Changing plans'],description:'Fox promises to lead friends on a shortcut. Overnight rain has changed the trail.',
  question:'What did Fox do when the wooden bridge looked slippery?',
  answers:['Ran across as fast as possible','Explained the problem and led the group back','Asked a friend to cross first'],
  discussion:'Have you ever promised something and then needed to change your plan? How might you tell the others?',
  paragraphs:[
   ['Fox led his friends to see the wildflowers. “The wooden bridge will save us time,” he said. Leaves crunched underfoot on the way. At the bridge, the boards shone with rain. One piece of the railing hung down.','Leaves crunched','steps','Leaves by the bridge'],
   ['The stream sounded louder than yesterday. Fox remembered saying he could lead the group and felt his face grow warm. He pointed out the broken rail. “Let us take the long way. I had not counted on this.”','The stream sounded','ocean','Water under the bridge'],
   ['They went back to the fork and crossed at the stone bridge. A breeze swept across the meadow. “I thought you might call me afraid,” Fox said. A friend handed him a leaf. “Thank you for saying something.”','A breeze swept','wind','Wind over the flowers']
  ]
 }),
 book({
  id:'fable-three-names',category:'勇气冒险',age:6,scene:'sky',animal:'bear',color:'#c9ad87',
  cover:'/covers/theme-adventure-2.webp',musicId:'journey',correct:0
 },{
  title:'地图上的三个名字',subtitle:'走在最前面的人，也是被别人帮助的人。',
  tags:['合作','分享功劳'],description:'小熊找到了观景台，却在给路线图写名字时，想起两位没有第一个到达的伙伴。',
  question:'小熊为什么在地图上写下三个名字？',
  answers:['这条路是大家用不同办法一起找到的','它突然忘了自己叫什么','它想让地图看起来更长'],
  discussion:'一次合作里，有什么贡献容易被忽略？你可以怎样把它说出来？',
  paragraphs:[
   ['三只小动物要一起画一张通往观景台的地图。小熊踩着石阶跑在最前，很快就看到了屋顶。它高兴地想，等回去，地图上只要写上自己的名字。','踩着石阶','steps','山路上的石阶'],
   ['一阵风把地图掀起来，小熊伸手按住纸。它想起岔口的小兔发现了旧路牌，又想起小刺猬沿路留下记号。连自己跑的那几级台阶，也是朋友先指给它看的。','一阵风','wind','山顶吹过的风'],
   ['交地图时，台下有人拍起手。小熊在最下方写了三个名字，又把地图递给伙伴，请他们各画一个符号。后来有人拿着地图出门，第一次就找到了路。','拍起手','applause','地图收到掌声']
  ]
 },{
  title:'Three Names on the Map',subtitle:'The person at the front may have had help along the way.',
  tags:['Teamwork','Sharing credit'],description:'Bear reaches the lookout first. Drawing the map reminds him who helped him get there.',
  question:'Why did Bear put three names on the map?',
  answers:['Everyone helped find the route in a different way','He forgot his own name','He wanted the map to look longer'],
  discussion:'What kinds of work can be easy to miss in a team? How could you point them out?',
  paragraphs:[
   ['Three friends set out to draw a map to the lookout. Bear hurried up the stone steps and saw the roof first. He thought that when they handed in the map, he could put his name at the bottom.','the stone steps','steps','Steps up the hill'],
   ['Wind lifted the map, and Bear held it down. He remembered Rabbit spotting the old sign at the fork. Hedgehog had marked the turns along the way. A friend had even pointed out the steps Bear had run up.','Wind lifted the map','wind','Wind at the lookout'],
   ['People clapped when the map was ready. Bear wrote three names along the bottom. He passed the map around so each friend could add a mark. Later, a hiker used it and found the lookout on the first try.','People clapped','applause','Applause for the map']
  ]
 }),
 book({
  id:'fable-unsigned-tile',category:'历史故事',age:6,scene:'forest',animal:'hedgehog',color:'#ae97a1',
  cover:'/covers/theme-history-1.webp',musicId:'journey',correct:1
 },{
  title:'没人署名的砖',subtitle:'不知道答案时，可以先把真正看见的记下来。',
  tags:['历史线索','诚实求证'],description:'小雅在旧市集找到一块带花纹的砖。她想给展牌写上一个响亮的名字，砖却什么也没说。',
  question:'小雅最后怎样写那块砖的展牌？',
  answers:['写上最有名的工匠','写下花纹和发现地点，再说明作者还不知道','把花纹改成自己的名字'],
  discussion:'有人问起一件你也不知道的事，你能分享哪些已经确认的线索？',
  contentNote:'故事为原创虚构。为旧物记录地点、材质和可见特征，是整理历史线索的一种方法。',
  paragraphs:[
   ['雨停后，修缮旧市集的师傅翻出一块花砖。小雅听滴水落在街边，低头看见砖上有一朵花和半道指印。她想，展牌上要是能写个有名的工匠就好了。','滴水','rain','檐下滴水'],
   ['老师轻敲木框，提醒她看砖的背面。那里没有名字。小雅找了几块旁边的砖，发现花纹有深有浅，有的还带着不同的手印。她没法把它们认作同一个人的作品。','轻敲木框','knock','老师提醒看背面'],
   ['第二天，来参观的人走到牌子前。牌上记着找到砖的地方，还有那朵花；末尾写了“制作者尚不清楚”。有人认出花纹，愿意回去问问家里的老人。','走到牌子前','steps','展牌前的脚步']
  ]
 },{
  title:'The Tile with No Signature',subtitle:'When you do not know the answer, start with what you can see.',
  tags:['Clues from the past','Evidence'],description:'Ada finds a patterned tile in an old market and wants to name the person who made it.',
  question:'What did Ada write on the display label?',
  answers:['The name of a famous tile maker','The pattern, where it was found, and that the maker was unknown','Her own name instead of the pattern'],
  discussion:'When someone asks you a question you cannot answer yet, what facts can you share?',
  contentNote:'This story is fictional. Recording where an object was found and what it looks like can help people study the past.',
  paragraphs:[
   ['After the rain, a worker repairing the old market uncovered a tile. Water dripped from the roof. Ada saw a flower and half a fingerprint in the clay. She imagined putting a famous maker’s name on the display label.','Water dripped','rain','Drops from the roof'],
   ['Her teacher tapped the wooden frame and asked her to look at the back. There was no name. Ada found more tiles nearby. Some flowers were deep and some were faint. The prints did not all look alike.','tapped the wooden frame','knock','Look at the back'],
   ['The next day, visitors walked up to the label. It gave the place where the tile was found and described the flower. It ended with “maker unknown.” One visitor recognized the pattern and offered to ask an older relative about it.','visitors walked up','steps','Visitors at the display']
  ]
 }),
 book({
  id:'fable-new-window-print',category:'历史故事',age:6,scene:'forest',animal:'rabbit',color:'#ca9e77',
  cover:'/covers/theme-history-4.webp',musicId:'rain',correct:2
 },{
  title:'木版上的一扇新窗',subtitle:'保留旧记忆，也可以给今天添一笔。',
  tags:['木版印刷','传承'],description:'大家每年都印同一幅街景。搬来不久的小宁想画上新开的一扇窗。',
  question:'小宁和师傅怎样让旧街景和新窗都能留下来？',
  answers:['把旧木版烧掉','不许任何人画新街景','留下旧木版，再刻一块新版'],
  discussion:'如果要画你们住的地方，你会保留哪个旧细节，又想加上什么新变化？',
  contentNote:'这是一篇以传统木版印刷为背景的虚构故事。木版可以反复上墨，在纸上印出图案。',
  paragraphs:[
   ['窗外下雨时，小宁帮师傅给旧木版刷墨。纸揭起来，街角的老店和石阶清清楚楚。她在那条街住了不久，想在图里添上新开的那扇窗。','窗外下雨','rain','印坊的雨声'],
   ['师傅把两块木头轻轻并在桌上，说：“这块留下去年的街。我们可以用另一块来记今年。”小宁在新木头上画好窗的位置，也把老石阶留在了图里。','轻轻并在桌上','knock','并排的两块木版'],
   ['两张印好的纸挂在门边，风吹得纸角动了动。经过的人能看出窗从哪一年开始出现。住了很久的人指着旧图讲故事，新住户也能指着新图接着讲。','风吹得纸角动了动','wind','纸上的街景轻轻摇']
  ]
 },{
  title:'A New Window in the Woodblock',subtitle:'Keep the old memory and make room for the present.',
  tags:['Woodblock printing','Passing things on'],description:'The same street is printed every year. Nell wants the new shop window to appear in the picture.',
  question:'How did they keep both the old street and the new window?',
  answers:['Burned the old woodblock','Refused to make another street picture','Kept the old block and carved a new one'],
  discussion:'In a picture of your neighborhood, what old detail would you keep? What recent change would you add?',
  contentNote:'This fictional story is set in a traditional print shop. A woodblock can be inked more than once to print the same picture.',
  paragraphs:[
   ['Rain tapped the window while Nell helped ink an old woodblock. When they lifted the paper, there were the corner shop and its stone steps. Nell had just moved to the street. She wanted to add the window that had opened that year.','Rain tapped the window','rain','Rain at the print shop'],
   ['The printer set two blocks on the table with a soft knock. “This one keeps last year’s street,” he said. “We can use the other for this year.” Nell drew the window on the new block. She kept the stone steps too.','a soft knock','knock','Two blocks on the table'],
   ['Both pictures hung by the door and stirred in the wind. People could see which year the window appeared. Neighbors who had lived there for years told stories with the old print. New neighbors pointed to the new one and carried on.','stirred in the wind','wind','Paper moves in the wind']
  ]
 }),
 book({
  id:'fable-two-soups',category:'世界文化',age:5,scene:'forest',animal:'fox',color:'#d5ad8c',
  cover:'/covers/theme-culture-1.webp',musicId:'journey',correct:0
 },{
  title:'一碗有两种香味的汤',subtitle:'招待别人，可以先给他一点选择。',
  tags:['家庭习惯','好奇与礼貌'],description:'邻居带来一锅熟悉又陌生的豆汤。艾米以为端上一模一样的味道才算有礼貌。',
  question:'艾米怎样同时照顾两家的吃法？',
  answers:['摆好配料，让大家自己选择加什么','偷偷把邻居带来的配料收走','每一碗都调成同样的味道'],
  discussion:'用什么说法，能问清朋友的习惯，又不让他觉得自己的做法很奇怪？',
  paragraphs:[
   ['墙外响起敲门声，邻居端来一锅豆汤。他家吃时喜欢加一点柠檬。艾米家常放软软的烤洋葱。艾米正想替每个人盛好同一种，就闻到了不同的香味。','敲门声','knock','邻居敲门'],
   ['厨房里的小锅还在冒泡。艾米问：“你们想怎么吃？”邻居家的弟弟说想尝洋葱；艾米的奶奶想试一点柠檬。艾米请大人把两样配料摆在桌中间。','还在冒泡','bubbles','小锅咕嘟响'],
   ['吃完饭，风从纱窗吹进来。艾米在菜谱边上画了两个小碟子，写下“请自己选”。下次带汤去别人家，她准备先问一声，桌上还有他们喜欢的配料吗。','风从纱窗吹进来','wind','饭后的微风']
  ]
 },{
  title:'Soup with Two Kinds of Good Smell',subtitle:'Offering a choice can make someone feel at home.',
  tags:['Family customs','Kind questions'],description:'A neighbor brings bean soup that smells familiar and different at the same time.',
  question:'How did Amy make room for both families’ ways to serve the soup?',
  answers:['Put the toppings on the table and let people choose','Put away the neighbor’s toppings without asking','Made every bowl taste the same'],
  discussion:'How could you ask about someone’s habits without making their way sound strange?',
  paragraphs:[
   ['A knock came at the door. The neighbor had brought bean soup. His family ate it with a little lemon. Amy’s family liked soft roasted onions in theirs. She was about to fix every bowl the same way when the different smells reached her.','A knock','knock','A neighbor at the door'],
   ['A small pot still bubbled in the kitchen. “How would you like yours?” Amy asked. The boy next door wanted to try onion. Amy’s grandma wanted lemon. Amy asked an adult to put both toppings in the middle of the table.','still bubbled','bubbles','A pot simmers'],
   ['After dinner, a breeze came through the screen. Amy drew two dishes by the recipe and wrote, “Choose your own.” Next time she took soup to someone’s house, she would ask what they liked to put on it.','a breeze came','wind','A breeze after dinner']
  ]
 }),
 book({
  id:'fable-empty-chair',category:'晚安时光',age:4,scene:'space',animal:'rabbit',color:'#a8b1d5',
  cover:'/covers/theme-bedtime-4.webp',musicId:'lullaby',correct:1
 },{
  title:'给月亮留一把空椅子',subtitle:'可以一边想念，一边把今晚过好。',
  tags:['想念','家庭变化'],description:'哥哥离家去上学了。小兔把一把空椅子放到月光下面。',
  question:'最后，小兔怎样把空椅子留给哥哥？',
  answers:['一直盯着椅子不肯睡','把想说的话画下来，带着想念去休息','把家里所有椅子都藏起来'],
  discussion:'想念一个暂时见不到的人时，你愿意留给对方什么小消息？',
  paragraphs:[
   ['哥哥去外地上学，吃过晚饭也听不到他回来的脚步。小兔把哥哥常坐的椅子搬到窗下，说要在这里等。爸爸陪它坐着，直到月光照到椅背。','回来的脚步','steps','等不到的脚步'],
   ['风铃响了一声。小兔不想把椅子搬走，又有点困。爸爸拿来纸笔。小兔画了今天喝的汤、窗边的月亮，还有一只睡得很香的小兔，打算明天拍给哥哥看。','风铃响了一声','chime','窗边的风铃'],
   ['它把画折好，放在空椅上。月光还在那里，小兔打了个哈欠，拉住爸爸的手往卧室走。椅子可以等哥哥回来。今晚，小兔可以先睡。','月光还在那里','sparkle','椅背上的月光']
  ]
 },{
  title:'An Empty Chair for the Moon',subtitle:'You can miss someone and still rest tonight.',
  tags:['Missing someone','Family changes'],description:'Big Brother has gone away to school. Rabbit puts his empty chair in the moonlight.',
  question:'How did Rabbit make use of the empty chair?',
  answers:['Stared at it and stayed awake','Left a picture for Brother and went to rest','Hid every chair in the house'],
  discussion:'What little message could you leave for someone you miss?',
  paragraphs:[
   ['Big Brother had gone away to school. After dinner, Rabbit did not hear his steps coming home. She carried his favorite chair to the window and said she would wait there. Dad sat beside her until moonlight reached the back of the chair.','his steps coming home','steps','Listening for steps'],
   ['The wind chime rang once. Rabbit still wanted the chair to stay, but she felt sleepy. Dad brought paper and a pencil. She drew their soup, the moon, and a soundly sleeping rabbit. Tomorrow she would send a picture to Brother.','The wind chime rang','chime','One chime at the window'],
   ['Rabbit folded the sheet and set it on the seat. Moonlight was still there. She yawned, took Dad’s hand, and went to her room. The chair could wait for Brother. Rabbit could sleep now.','Moonlight was still there','sparkle','Moonlight on the chair']
  ]
 })
];
