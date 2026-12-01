/**
 * 《测测你的灵魂对应哪位中国历史人物》题库与人物数据
 * 架构说明：数据与业务逻辑解耦，后续只需替换本文件中的 CONFIG / DIMENSIONS / QUESTIONS / PERSONAS，
 * 即可快速衍生“七宗罪”“性格底色”“动物塑”“灵魂城市”等新测试产品。
 */

window.SOUL_TEST_DATA = {
  meta: {
    title: "测测你的灵魂对应哪位中国历史人物",
    subtitle: "穿过千年烟云，寻找与你同频的传奇魂印",
    disclaimer: "本测试为趣味人格探索，非历史知识考核，亦非专业心理诊断。",
    estimatedMinutes: "约 3 分钟",
    questionCount: 40
  },

  dimensions: [
    { key: "strategy",   name: "谋略洞察", short: "谋略", desc: "全局推演、审时度势与看穿表象的敏锐度" },
    { key: "ambition",   name: "破局决断", short: "决断", desc: "掌控局面、敢立规矩与果断拍板的魄力" },
    { key: "elegance",   name: "风骨才情", short: "风骨", desc: "细腻感知、审美表达与丰盈的精神世界" },
    { key: "chivalry",   name: "赤诚侠气", short: "侠气", desc: "重诺守信、是非分明与护短担当的热血" },
    { key: "freedom",    name: "旷达松弛", short: "旷达", desc: "反内耗自洽、不慕虚名与忠于自我的洒脱" },
    { key: "resilience", name: "锋芒铁血", short: "锋芒", desc: "逆境扛压、绝境反击与一往无前的定力" }
  ],

  chapters: [
    { id: 1, name: "第一卷 · 日常惯性", range: [1, 8] },
    { id: 2, name: "第二卷 · 处事破局", range: [9, 16] },
    { id: 3, name: "第三卷 · 社交磁场", range: [17, 24] },
    { id: 4, name: "第四卷 · 情绪波澜", range: [25, 32] },
    { id: 5, name: "第五卷 · 心之所向", range: [33, 40] }
  ],

  // 40 道生活化单选题：覆盖日常习惯、处事方式、社交模式、情绪反应、兴趣偏好
  // 权重经过均衡设计，确保 6 大维度满分空间一致，14 位人物均有清晰落点
  questions: [
    // ========== 第一卷 · 日常惯性 (1-8) ==========
    {
      id: 1, chapter: 1,
      text: "难得有一个完全空白的周末，没有任何人催你，你最可能怎么度过？",
      options: [
        { label: "A", text: "自然醒后泡杯茶或咖啡，看窗外发呆、逛逛公园，不设任何日程", scores: { freedom: 3, elegance: 1 } },
        { label: "B", text: "列一张清单，把积压的琐事和未来两周的计划一次性理清", scores: { strategy: 3, ambition: 1 } },
        { label: "C", text: "约三五合拍的朋友吃顿痛快的，或者临时起意来场短途奔赴", scores: { chivalry: 2, freedom: 2 } },
        { label: "D", text: "挑一件一直想啃下的技能或运动，狠狠投入大半天", scores: { resilience: 3, ambition: 1 } }
      ]
    },
    {
      id: 2, chapter: 1,
      text: "走进一家从没去过的餐厅，菜单厚厚一本，你通常怎么点菜？",
      options: [
        { label: "A", text: "先看招牌推荐和邻桌点单率，快速算出性价比最高的组合", scores: { strategy: 3, resilience: 1 } },
        { label: "B", text: "直接让老板上最拿手的几道，大家吃得尽兴最重要", scores: { ambition: 2, chivalry: 2 } },
        { label: "C", text: "会被菜名、摆盘或时令食材吸引，凭当时的心境挑最对味的", scores: { elegance: 3, freedom: 1 } },
        { label: "D", text: "习惯点自己熟悉或稳妥的菜，很少为了猎奇去冒险", scores: { resilience: 2, freedom: 2 } }
      ]
    },
    {
      id: 3, chapter: 1,
      text: "手机电量突然掉到 10%，而你离家还有一小时，你的第一反应是？",
      options: [
        { label: "A", text: "早有预案——包里常备充电宝，或者脑中立刻算出最近借电点", scores: { strategy: 3, resilience: 1 } },
        { label: "B", text: "无所谓，刚好顺理成章断网一小时，看看沿途风景放空", scores: { freedom: 3, elegance: 1 } },
        { label: "C", text: "先给重要的人发条消息报备，免得有人找我着急，再切省电模式", scores: { chivalry: 3, strategy: 1 } },
        { label: "D", text: "马上处理完最紧要的几条工作/事务消息，确保大局不掉链子", scores: { ambition: 3, resilience: 1 } }
      ]
    },
    {
      id: 4, chapter: 1,
      text: "整理房间或书桌时，你的真实状态更接近哪一种？",
      options: [
        { label: "A", text: "乱中有序，别人看着杂，但我闭着眼都知道每样东西藏在哪", scores: { freedom: 3, elegance: 1 } },
        { label: "B", text: "分类明确、动线顺手，物品归位能让我内心特别踏实", scores: { strategy: 3, ambition: 1 } },
        { label: "C", text: "平时顾不上细抠，但一旦下决心收拾，就会彻底断舍离翻新一遍", scores: { ambition: 2, resilience: 2 } },
        { label: "D", text: "书桌一角总留给有纪念意义的小物件、香薰或喜欢的书画摆件", scores: { elegance: 3, chivalry: 1 } }
      ]
    },
    {
      id: 5, chapter: 1,
      text: "计划一次长途旅行，你最享受的环节往往是？",
      options: [
        { label: "A", text: "出发前把路线、时间、备选方案做成严密攻略的掌控感", scores: { strategy: 3, ambition: 1 } },
        { label: "B", text: "到了陌生城市扔掉攻略，钻进老巷子偶遇未知小店的惊喜", scores: { freedom: 3, elegance: 1 } },
        { label: "C", text: "去征服高山、戈壁或经典地标，留下“我来过、我做到”的畅快", scores: { resilience: 3, ambition: 1 } },
        { label: "D", text: "和同行的人一路吐槽、互相照应，把沿途笑料攒成共同回忆", scores: { chivalry: 3, freedom: 1 } }
      ]
    },
    {
      id: 6, chapter: 1,
      text: "深夜睡不着觉时，你脑海里最常冒出来的是？",
      options: [
        { label: "A", text: "复盘最近发生的几件事，推演如果换一种走法结局会怎样", scores: { strategy: 3, resilience: 1 } },
        { label: "B", text: "关于未来目标的野心和蓝图，越想越清醒，恨不得立刻行动", scores: { ambition: 3, resilience: 1 } },
        { label: "C", text: "一段触动心弦的台词、旋律、画面，或者某种说不清的情绪余韵", scores: { elegance: 3, freedom: 1 } },
        { label: "D", text: "干脆不逼自己睡，刷点奇闻怪谈或发会儿呆，困了自然就着了", scores: { freedom: 3, chivalry: 1 } }
      ]
    },
    {
      id: 7, chapter: 1,
      text: "买一件价格不菲的东西时，什么最容易让你爽快下单？",
      options: [
        { label: "A", text: "它设计有灵魂、质感绝佳，哪怕小众冷门，我一眼就爱上", scores: { elegance: 3, freedom: 1 } },
        { label: "B", text: "长期算下来最耐用、最提效率，是对自己最划算的投资", scores: { strategy: 2, ambition: 2 } },
        { label: "C", text: "它是送给家人或挚友的礼物，对方拆开那一刻一定开心", scores: { chivalry: 3, elegance: 1 } },
        { label: "D", text: "它是犒赏自己打完一场硬仗的战利品，配得上我的付出", scores: { resilience: 2, ambition: 2 } }
      ]
    },
    {
      id: 8, chapter: 1,
      text: "如果明天起必须戒掉一项现代便利，你觉得哪件事最难忍？",
      options: [
        { label: "A", text: "不能随时查资料、看地图和掌握最新信息，像蒙着眼走路", scores: { strategy: 3, ambition: 1 } },
        { label: "B", text: "不能听音乐、看电影、读好文字，生活瞬间失去色彩", scores: { elegance: 3, freedom: 1 } },
        { label: "C", text: "不能随时联系关心的人，有事连个照应都递不过去", scores: { chivalry: 3, resilience: 1 } },
        { label: "D", text: "不能说走就走、自由支配节奏，每天被固定框架拴死", scores: { freedom: 3, resilience: 1 } }
      ]
    },

    // ========== 第二卷 · 处事破局 (9-16) ==========
    {
      id: 9, chapter: 2,
      text: "团队项目临近截止，核心环节突然掉链子，全员慌作一团，你会？",
      options: [
        { label: "A", text: "立刻喊停争吵，迅速重排优先级并指派分工，亲自盯最难的一环", scores: { ambition: 3, resilience: 1 } },
        { label: "B", text: "先花五分钟摸清根因和底牌，拿出一套止损且能过关的替代方案", scores: { strategy: 3, resilience: 1 } },
        { label: "C", text: "二话不说撸袖子顶上去干最苦的活，绝不让队友一个人背锅", scores: { chivalry: 3, resilience: 1 } },
        { label: "D", text: "先稳住大家崩溃的情绪，用轻松的话化解僵局，再一起拆解问题", scores: { freedom: 2, elegance: 2 } }
      ]
    },
    {
      id: 10, chapter: 2,
      text: "面对一条明显不合理、但大家都在默默遵守的旧规矩，你的态度是？",
      options: [
        { label: "A", text: "正面挑战或寻找突破口，规则本来就是用来被更强的人改写的", scores: { ambition: 3, resilience: 1 } },
        { label: "B", text: "表面不硬碰，私下摸透规则漏洞，用巧劲把事办成", scores: { strategy: 3, freedom: 1 } },
        { label: "C", text: "如果它伤害到无辜的人，我管不住嘴，一定会站出来替人说话", scores: { chivalry: 3, ambition: 1 } },
        { label: "D", text: "不陪它玩，能绕开就绕开，去寻找更自在的新天地", scores: { freedom: 3, elegance: 1 } }
      ]
    },
    {
      id: 11, chapter: 2,
      text: "做一个关乎未来几年的重大决定时，你最信赖的依据是？",
      options: [
        { label: "A", text: "利弊推演和最坏情况兜底，想清楚退路才敢落子", scores: { strategy: 3, resilience: 1 } },
        { label: "B", text: "哪个选项天花板更高、更能让我掌控主动权，就赌哪一个", scores: { ambition: 3, strategy: 1 } },
        { label: "C", text: "内心最真实的悸动和审美直觉——不想为了稳妥委屈自己一生", scores: { elegance: 2, freedom: 2 } },
        { label: "D", text: "问心无愧、对得起自己的原则和在乎的人，难走也认了", scores: { chivalry: 2, resilience: 2 } }
      ]
    },
    {
      id: 12, chapter: 2,
      text: "接手一项没人愿意碰的“烂摊子”任务，你的内心独白更接近？",
      options: [
        { label: "A", text: "越是没人敢接，做成后的含金量越高，这正是立威的好机会", scores: { ambition: 3, resilience: 1 } },
        { label: "B", text: "先别急着蛮干，拆开看看真正卡死在哪，找到七寸就能四两拨千斤", scores: { strategy: 3, ambition: 1 } },
        { label: "C", text: "既然落我头上，咬牙也得把它啃下来，绝不让人看轻", scores: { resilience: 3, chivalry: 1 } },
        { label: "D", text: "顺手接就接了，心态放平当练级，成败都不必拿它折磨自己", scores: { freedom: 3, elegance: 1 } }
      ]
    },
    {
      id: 13, chapter: 2,
      text: "当你发现对手比你资源多、势头猛时，你会采取什么策略？",
      options: [
        { label: "A", text: "避其锋芒、保存实力，等对方露出破绽再一击制胜", scores: { strategy: 3, freedom: 1 } },
        { label: "B", text: "不按对方熟悉的赛道打，另辟蹊径直插核心，打一场闪电战", scores: { resilience: 3, ambition: 1 } },
        { label: "C", text: "联合一切可以合作的盟友，借势聚力，把牌桌重新洗一遍", scores: { ambition: 2, strategy: 2 } },
        { label: "D", text: "懒得陷入恶性内耗，专注打磨自己不可替代的风格和作品", scores: { elegance: 3, freedom: 1 } }
      ]
    },
    {
      id: 14, chapter: 2,
      text: "你正在推进一件事，旁边总有人泼冷水说“不可能成功”，你会？",
      options: [
        { label: "A", text: "越质疑越兴奋，把反对声当燃料，用结果堵住所有人的嘴", scores: { resilience: 3, ambition: 1 } },
        { label: "B", text: "冷静过滤情绪，只提取对方话里真正有价值的漏洞拿去补强", scores: { strategy: 3, resilience: 1 } },
        { label: "C", text: "笑笑不争辩，千金难买我乐意，走自己的路让别人说去", scores: { freedom: 3, elegance: 1 } },
        { label: "D", text: "看对方是不是真心为我好——是朋友就认真聊，是挑衅就当场怼回去", scores: { chivalry: 3, ambition: 1 } }
      ]
    },
    {
      id: 15, chapter: 2,
      text: "如果一件事情大功告成，大家都在抢着邀功，你通常会？",
      options: [
        { label: "A", text: "明确亮出自己该得的功劳和筹码，但也会公正分给出力的人", scores: { ambition: 3, chivalry: 1 } },
        { label: "B", text: "把风头让出去，暗中把人脉、经验和下一步棋局握在手里", scores: { strategy: 3, freedom: 1 } },
        { label: "C", text: "不争虚名，但谁要是敢把脏水泼到我队友身上，我第一个翻脸", scores: { chivalry: 3, resilience: 1 } },
        { label: "D", text: "事了拂衣去，懒得参与表功大会，早想好今晚去哪喝一杯庆祝了", scores: { freedom: 3, elegance: 1 } }
      ]
    },
    {
      id: 16, chapter: 2,
      text: "在效率与美感发生冲突时（比如一份展示稿或一件作品），你倾向于？",
      options: [
        { label: "A", text: "先抢占先机跑通结果，完美可以留到赢了之后慢慢打磨", scores: { ambition: 3, resilience: 1 } },
        { label: "B", text: "哪怕多熬一小时，也绝不交出一份连自己审美都过不了关的东西", scores: { elegance: 3, resilience: 1 } },
        { label: "C", text: "找到最省力的 80 分平衡点，既体面又不至于透支自己", scores: { strategy: 2, freedom: 2 } },
        { label: "D", text: "如果是替信任我的人做的，一定精益求精，绝不糊弄交代", scores: { chivalry: 3, elegance: 1 } }
      ]
    },

    // ========== 第三卷 · 社交磁场 (17-24) ==========
    {
      id: 17, chapter: 3,
      text: "参加一个大半人都不认识的聚会，一小时后你通常处于什么状态？",
      options: [
        { label: "A", text: "很快摸清谁是核心人物、谁和谁投契，聊得恰到好处却不露底牌", scores: { strategy: 3, ambition: 1 } },
        { label: "B", text: "不知不觉成了话题中心，大家被我的观点和气场带着走", scores: { ambition: 3, elegance: 1 } },
        { label: "C", text: "在角落和一两个气味相投的人聊得忘我，完全忽略外面的喧嚣", scores: { elegance: 2, freedom: 2 } },
        { label: "D", text: "主动照顾被冷落的新人，或者三句话就和投缘的人称兄道弟", scores: { chivalry: 3, freedom: 1 } }
      ]
    },
    {
      id: 18, chapter: 3,
      text: "朋友深夜突然发消息说遇到大麻烦、需要帮忙，你的第一反应是？",
      options: [
        { label: "A", text: "先别哭，立刻问清来龙去脉，帮他列出最管用的三步急救方案", scores: { strategy: 3, chivalry: 1 } },
        { label: "B", text: "问清地址直接穿衣服出门，这种时候人在现场比讲大道理强一万倍", scores: { chivalry: 3, resilience: 1 } },
        { label: "C", text: "立刻动用自己能调动的资源和人脉，帮他把事摆平再说", scores: { ambition: 2, chivalry: 2 } },
        { label: "D", text: "静静陪着倾听，接住他的崩溃，等天亮风散再陪他慢慢想办法", scores: { elegance: 2, freedom: 2 } }
      ]
    },
    {
      id: 19, chapter: 3,
      text: "你最无法忍受身边人身上的哪种特质？",
      options: [
        { label: "A", text: "背信弃义、墙头草，出事时第一个把朋友推出去挡枪", scores: { chivalry: 3, resilience: 1 } },
        { label: "B", text: "蠢而不自知、反复踩坑还拖累全局，沟通成本极高", scores: { strategy: 2, ambition: 2 } },
        { label: "C", text: "市侩庸俗、眼里只有攀比和算计，毫无灵气与趣味", scores: { elegance: 3, freedom: 1 } },
        { label: "D", text: "控制欲爆棚、爹味说教，总想把别人的生活塞进他的模具里", scores: { freedom: 3, ambition: 1 } }
      ]
    },
    {
      id: 20, chapter: 3,
      text: "别人对你的第一印象，和你熟了之后的真实反差往往是？",
      options: [
        { label: "A", text: "初见觉得温和克制，熟了才发现我骨子里极具主见、看事极毒", scores: { strategy: 3, elegance: 1 } },
        { label: "B", text: "初见觉得有距离感甚至强势，熟了才发现我其实极护短、重情义", scores: { ambition: 2, chivalry: 2 } },
        { label: "C", text: "初见觉得文静清冷，熟了才发现我脑洞清奇、吐槽功力拉满", scores: { elegance: 2, freedom: 2 } },
        { label: "D", text: "初见觉得随和好说话，真碰到底线才发现我硬得像块铁板", scores: { resilience: 3, chivalry: 1 } }
      ]
    },
    {
      id: 21, chapter: 3,
      text: "微信群里有人阴阳怪气地暗讽你或你的朋友，你会怎么回应？",
      options: [
        { label: "A", text: "四两拨千斤，用一句体面又带刺的幽默反杀，让对方自己下不来台", scores: { elegance: 2, strategy: 2 } },
        { label: "B", text: "直接正面点名把话摊开说清楚，我不吃暗亏，也绝不惯着小人", scores: { chivalry: 2, resilience: 2 } },
        { label: "C", text: "先不急着在群里失态，记下这一笔，回头在真正的关键局让他付出代价", scores: { ambition: 3, strategy: 1 } },
        { label: "D", text: "懒得和不在一个维度的人纠缠，内心翻个白眼直接静音退场", scores: { freedom: 3, elegance: 1 } }
      ]
    },
    {
      id: 22, chapter: 3,
      text: "你交朋友最看重哪种“同频感”？",
      options: [
        { label: "A", text: "旗鼓相当、互相启发，聊几句就能点燃彼此的灵感和野心", scores: { ambition: 2, strategy: 2 } },
        { label: "B", text: "真诚磊落、彼此托底，平时不必天天粘着，有事一喊必到", scores: { chivalry: 3, resilience: 1 } },
        { label: "C", text: "懂得彼此的留白和审美，哪怕并肩坐着不说话也觉得舒服", scores: { elegance: 3, freedom: 1 } },
        { label: "D", text: "不评判、不内耗，能一起大笑、一起发疯、也能一起摆烂", scores: { freedom: 3, chivalry: 1 } }
      ]
    },
    {
      id: 23, chapter: 3,
      text: "当你在一段关系中察觉到对方渐渐疏远，你通常会？",
      options: [
        { label: "A", text: "看破不说破，顺其自然收回热情，相逢是缘，散场也体面", scores: { freedom: 3, elegance: 1 } },
        { label: "B", text: "如果是我珍视的人，会坦诚问一次原因，绝不留不明不白的遗憾", scores: { chivalry: 3, elegance: 1 } },
        { label: "C", text: "冷静复盘关系变质的原因，判断值不值得挽回，不值得就果断止损", scores: { strategy: 2, ambition: 2 } },
        { label: "D", text: "哪怕心里难过也不会卑微挽留，转身把自己活得更耀眼", scores: { resilience: 3, ambition: 1 } }
      ]
    },
    {
      id: 24, chapter: 3,
      text: "在一个合作小圈子里，大家最习惯找你扮演什么角色？",
      options: [
        { label: "A", text: "军师智囊——遇事拿不定主意，总想先听听我的分析", scores: { strategy: 3, elegance: 1 } },
        { label: "B", text: "主心骨——拍板定调、扛责推进，有我在大家就不慌", scores: { ambition: 3, resilience: 1 } },
        { label: "C", text: "气氛与审美担当——总能带来意想不到的好点子和情绪价值", scores: { elegance: 2, freedom: 2 } },
        { label: "D", text: "先锋与护盾——冲锋陷阵我先上，受委屈了我也替大家撑腰", scores: { chivalry: 2, resilience: 2 } }
      ]
    },

    // ========== 第四卷 · 情绪波澜 (25-32) ==========
    {
      id: 25, chapter: 4,
      text: "辛苦准备了很久的一件事突然黄了，当天晚上你会怎么消化？",
      options: [
        { label: "A", text: "痛快吃一顿或喝两杯，发泄完告诉自己“旧的不去新的不来”", scores: { freedom: 3, chivalry: 1 } },
        { label: "B", text: "沉默片刻，立刻拿出纸笔拆解失败节点，盘算下一次怎么翻盘", scores: { strategy: 2, resilience: 2 } },
        { label: "C", text: "把翻涌的情绪写下来、听悲壮的歌或独自夜走，在文字和音乐里疗愈", scores: { elegance: 3, resilience: 1 } },
        { label: "D", text: "不甘心！睡一觉立刻重整旗鼓，不把场子找回来绝不罢休", scores: { ambition: 3, resilience: 1 } }
      ]
    },
    {
      id: 26, chapter: 4,
      text: "被亲近或敬重的人狠狠误解，你最真实的反应是？",
      options: [
        { label: "A", text: "极度难受，但我倔强得不肯低头祈求理解，宁愿等时间证明清白", scores: { resilience: 3, elegance: 1 } },
        { label: "B", text: "直接摊牌讲清楚事实，清者自清，若对方仍执迷不悟那便分道扬镳", scores: { chivalry: 3, ambition: 1 } },
        { label: "C", text: "先评估误解的根源和后果，选最合适的时机用证据化解", scores: { strategy: 3, resilience: 1 } },
        { label: "D", text: "叹口气一笑置之，人各有执念，连自己都未必全懂自己，何必强求别人", scores: { freedom: 3, elegance: 1 } }
      ]
    },
    {
      id: 27, chapter: 4,
      text: "压力大到快喘不过气时，什么能最快把你拉回满血状态？",
      options: [
        { label: "A", text: "一场酣畅淋漓的运动、飙车或彻底投入一件需要拼尽全力的事", scores: { resilience: 3, chivalry: 1 } },
        { label: "B", text: "躲进无人打扰的自然山水、老茶馆或独处空间，彻底失联一天", scores: { freedom: 3, elegance: 1 } },
        { label: "C", text: "把混乱的思绪画成清单或逻辑图，一旦看见解法，焦虑就瞬间消失", scores: { strategy: 3, ambition: 1 } },
        { label: "D", text: "找懂我的知己彻夜长谈，或者沉浸在一部好书、好电影里", scores: { elegance: 2, chivalry: 2 } }
      ]
    },
    {
      id: 28, chapter: 4,
      text: "看到弱者被明显欺负，或者极其不公的新闻时，你的内心波澜是？",
      options: [
        { label: "A", text: "血一下就涌上头，恨不得当场拔刀相助，至少绝不冷眼旁观", scores: { chivalry: 3, resilience: 1 } },
        { label: "B", text: "深感刺痛与悲悯，会把这份情绪记在心里，转化成表达或长久的善意", scores: { elegance: 3, chivalry: 1 } },
        { label: "C", text: "愤怒之余会立刻思考背后的结构性问题，只有手握话语权才能真正改变它", scores: { ambition: 2, strategy: 2 } },
        { label: "D", text: "感慨世事荒诞，提醒自己守住本心，绝不变成自己讨厌的那种人", scores: { freedom: 2, strategy: 2 } }
      ]
    },
    {
      id: 29, chapter: 4,
      text: "面对突如其来的巨大赞美和掌声，你心底的第一念头通常是？",
      options: [
        { label: "A", text: "大方笑纳，这本来就是我应得的，顺便想想怎么把声势再放大", scores: { ambition: 3, freedom: 1 } },
        { label: "B", text: "嘴上客气，心里立刻拉响警报：捧得越高摔得越重，得保持清醒", scores: { strategy: 3, resilience: 1 } },
        { label: "C", text: "开心之余马上想到一起出力的伙伴，功劳不能只挂在我一个人名下", scores: { chivalry: 3, elegance: 1 } },
        { label: "D", text: "有点不好意思又觉得挺好玩，热闹归热闹，转身该干嘛还干嘛", scores: { freedom: 3, elegance: 1 } }
      ]
    },
    {
      id: 30, chapter: 4,
      text: "以下哪种“情绪内耗”最偶尔会困扰到你？",
      options: [
        { label: "A", text: "想得太远、顾虑太周全，有时还没出发脑子就已经先累了", scores: { strategy: 3, elegance: 1 } },
        { label: "B", text: "对自己要求太狠，达不到心里的高标准就会暗自较劲", scores: { resilience: 2, ambition: 2 } },
        { label: "C", text: "太重感情、太容易共情，总把别人的难处也背到自己肩上", scores: { chivalry: 2, elegance: 2 } },
        { label: "D", text: "其实我不太容易长期内耗，天塌下来先睡一觉再说", scores: { freedom: 3, resilience: 1 } }
      ]
    },
    {
      id: 31, chapter: 4,
      text: "如果人生陷入长达一两年的低谷期，你觉得自己会变成什么样？",
      options: [
        { label: "A", text: "蛰伏蓄力、不动声色地学本事，等东风一起便绝地翻盘", scores: { strategy: 2, resilience: 2 } },
        { label: "B", text: "苦中作乐，研究美食、写字种花，照样把清贫日子过出诗意", scores: { freedom: 2, elegance: 2 } },
        { label: "C", text: "绝不认命，哪怕撞得头破血流也要亲手撕开一条出路", scores: { ambition: 2, resilience: 2 } },
        { label: "D", text: "看透人情冷暖后反而更笃定，谁在低谷拉过我一把，我记一辈子", scores: { chivalry: 3, resilience: 1 } }
      ]
    },
    {
      id: 32, chapter: 4,
      text: "你表达爱意、欣赏或关心的方式，通常偏向哪一种？",
      options: [
        { label: "A", text: "嘴上不爱说肉麻话，但早已悄悄替对方铺好路、避好坑", scores: { strategy: 3, chivalry: 1 } },
        { label: "B", text: "热烈坦荡，喜欢就夸、在乎就护，恨不得把最好的都捧到对方面前", scores: { chivalry: 2, ambition: 2 } },
        { label: "C", text: "藏在细腻的细节里——记住他随口提过的喜好，分享同一片晚霞和好词", scores: { elegance: 3, chivalry: 1 } },
        { label: "D", text: "给足对方自由和松弛感，彼此做最真实的自己，不绑架不强求", scores: { freedom: 3, elegance: 1 } }
      ]
    },

    // ========== 第五卷 · 心之所向 (33-40) ==========
    {
      id: 33, chapter: 5,
      text: "如果可以瞬间拥有一种“开挂天赋”，你最想选哪一项？",
      options: [
        { label: "A", text: "洞悉人心与未来走向，永远比别人多看透三步棋", scores: { strategy: 3, ambition: 1 } },
        { label: "B", text: "一呼百应的号召力与决断力，能够亲手缔造一个属于自己的时代", scores: { ambition: 3, resilience: 1 } },
        { label: "C", text: "妙笔生花、惊艳千年的创造力，把世间万物化成不朽美学", scores: { elegance: 3, freedom: 1 } },
        { label: "D", text: "绝世身手与无畏胆魄，天涯海角去留无碍，能护尽想护之人", scores: { chivalry: 2, resilience: 2 } }
      ]
    },
    {
      id: 34, chapter: 5,
      text: "下面四幅画面，哪一幅最能瞬间击中你的审美和向往？",
      options: [
        { label: "A", text: "大雪满弓刀，策马踏破贺兰山缺的少年锋芒", scores: { resilience: 3, ambition: 1 } },
        { label: "B", text: "小舟从此逝，江海寄余生，竹杖芒鞋听雨品茗的清幽", scores: { freedom: 3, elegance: 1 } },
        { label: "C", text: "红烛摇曳的深夜书房，一盘未完的棋局与运筹天下的沙盘", scores: { strategy: 3, resilience: 1 } },
        { label: "D", text: "明月高悬的长安酒肆，知己满座、击节高歌、一醉方休的酣畅", scores: { chivalry: 2, elegance: 2 } }
      ]
    },
    {
      id: 35, chapter: 5,
      text: "看影视剧或小说时，你最容易被哪类角色圈粉？",
      options: [
        { label: "A", text: "智商碾压全场、微笑间扭转乾坤的顶级谋士或幕后执棋者", scores: { strategy: 3, freedom: 1 } },
        { label: "B", text: "从泥潭一路杀到权力巅峰、手段果决的野心家与王者", scores: { ambition: 3, resilience: 1 } },
        { label: "C", text: "意气风发、宁折不弯、哪怕燃尽自己也要守住承诺的孤胆侠客", scores: { chivalry: 3, resilience: 1 } },
        { label: "D", text: "看透世事浮华、才华横溢却游戏人间的绝世怪才与逍遥客", scores: { freedom: 2, elegance: 2 } }
      ]
    },
    {
      id: 36, chapter: 5,
      text: "假如一觉醒来意外穿越回古代，你最怕被分配到哪种人生？",
      options: [
        { label: "A", text: "一辈子待在方寸后院按部就班，毫无施展抱负和掌控命运的机会", scores: { ambition: 3, resilience: 1 } },
        { label: "B", text: "每天被迫阿谀奉承、搞无聊的官场礼节，连喘口气都得看人脸色", scores: { freedom: 3, elegance: 1 } },
        { label: "C", text: "身处险境却两眼一抹黑，被别人当棋子耍得团团转", scores: { strategy: 3, ambition: 1 } },
        { label: "D", text: "眼睁睁看着在意的人受苦，自己却无能为力、只能忍气吞声", scores: { chivalry: 3, resilience: 1 } }
      ]
    },
    {
      id: 37, chapter: 5,
      text: "对你来说，“成功的人生”最核心的衡量标准是？",
      options: [
        { label: "A", text: "做成过别人觉得不可能的大事，在历史上或行业里留下响亮名字", scores: { ambition: 3, resilience: 1 } },
        { label: "B", text: "活得通透尽兴，爱过、玩过、创作过，没被世俗标准驯服过", scores: { freedom: 2, elegance: 2 } },
        { label: "C", text: "用自己的智慧和力量守护好身边人，让世界因为我变得好一点点", scores: { chivalry: 2, strategy: 2 } },
        { label: "D", text: "历经风雨却从未丢掉骨气与初心，回望一生坦荡无愧", scores: { resilience: 2, elegance: 2 } }
      ]
    },
    {
      id: 38, chapter: 5,
      text: "如果在你的书房挂一幅四字书法，你会选哪一幅？",
      options: [
        { label: "A", text: "「运筹帷幄」——静观其变，落子无悔", scores: { strategy: 3, resilience: 1 } },
        { label: "B", text: "「破浪乘风」——直挂云帆，敢争天下先", scores: { ambition: 2, resilience: 2 } },
        { label: "C", text: "「赤子丹心」——侠骨柔肠，一诺千金", scores: { chivalry: 3, elegance: 1 } },
        { label: "D", text: "「清风自来」——松弛旷达，万物皆为我所用", scores: { freedom: 3, elegance: 1 } }
      ]
    },
    {
      id: 39, chapter: 5,
      text: "你觉得自己身上最被外界低估的隐藏特质是？",
      options: [
        { label: "A", text: "我其实看人看事极其透彻，只是很多时候懒得拆穿", scores: { strategy: 3, freedom: 1 } },
        { label: "B", text: "我骨子里的野心和狠劲，真逼到绝路我比谁都敢赌、能扛", scores: { ambition: 2, resilience: 2 } },
        { label: "C", text: "我内心极其柔软细腻，对美和情绪的感受力远超外表", scores: { elegance: 3, chivalry: 1 } },
        { label: "D", text: "我对认定的事和人极度死心眼，忠诚度高到超乎想象", scores: { chivalry: 3, resilience: 1 } }
      ]
    },
    {
      id: 40, chapter: 5,
      text: "最后一题：如果千年之后后人只用一句话评价你，你最希望听到的是？",
      options: [
        { label: "A", text: "「此人深谋远虑，有经天纬地之才，却始终清醒克制。」", scores: { strategy: 3, elegance: 1 } },
        { label: "B", text: "「此人胆魄惊世，敢破旧局开新天，活得酣畅淋漓。」", scores: { ambition: 3, resilience: 1 } },
        { label: "C", text: "「此人重情重义，风雪满身却热血难凉，是难得的真豪杰。」", scores: { chivalry: 3, resilience: 1 } },
        { label: "D", text: "「此人灵魂有趣、才情绝尘，一生自在，从未向平庸妥协。」", scores: { freedom: 2, elegance: 2 } }
      ]
    }
  ],

  // 7 大阵营 × 2 位 = 14 位极具辨识度与社交对比度的中国历史人物
  // profile: [strategy, ambition, elegance, chivalry, freedom, resilience] (0~100 理想画像)
  personas: [
    // ---------- 谋士阵营 ----------
    {
      id: "zhugeliang",
      name: "诸葛亮",
      archetype: "谋士",
      dynasty: "东汉末年 · 蜀汉",
      seal: "卧龙",
      accentColor: "#2B4A58",
      rarity: "6.4%",
      tag: "清醒兜底的顶级全局军师",
      quote: "别人只看眼前输赢，你早已在脑中推演完未来十步。",
      traits: ["全局预判", "情绪稳如磐石", "重诺兜底", "嘴硬心软"],
      summary: "你拥有极强的洞察力与条理感，越是众人慌乱的局面，你反而越冷静。你不爱虚张声势，却习惯提前把退路和风险算进骨子里；一旦答应了托付，哪怕明知前路艰难，也会亲力亲为扛到最后一刻。",
      matchReason: "你在面对复杂选择与突发状况时，始终偏向理性拆解、提前布防，同时带着一份近乎执拗的责任感与长期定力——这正是卧龙先生“淡泊明志，宁静致远，鞠躬尽瘁”的灵魂底色。",
      hiddenStrength: "极其稀缺的「危机控场力」与「长期信用资产」。只要你在场，团队和朋友就会莫名安心；你不需要靠大嗓门抢话语权，时间自会证明你的判断。",
      easterEgg: "如果穿越回古代，你大概率刚进城三天就悄悄摸清了全城物价和暗桩，顺手改良了老板的账本；唯一要注意的是——别什么琐事都自己揽，小心把自己熬成全村最累的卷王。",
      soulmate: { name: "杜甫", desc: "同样重诺深情、以天下为念，彼此最懂那份克制背后的重量" },
      rival: { name: "李白", desc: "一个步步为营、一个天马行空，凑一起能吵出一部喜剧" },
      profile: { strategy: 98, ambition: 52, elegance: 65, chivalry: 58, freedom: 25, resilience: 92 }
    },
    {
      id: "zhangliang",
      name: "张良",
      archetype: "谋士",
      dynasty: "秦末汉初",
      seal: "留侯",
      accentColor: "#335C67",
      rarity: "5.2%",
      tag: "功成身退的高维执棋大师",
      quote: "看透世间所有牌局，却从不被名利拴住脚步。",
      traits: ["四两拨千斤", "通透松弛", "边界极清", "大智若愚"],
      summary: "你表面温和随和、从不与人硬碰硬，实则心里跟明镜似的，谁在演戏、局势往哪走，你三分钟就能看穿。你最迷人的地方在于“拿得起、放得下”——该出手时一击定乾坤，事成之后绝不恋栈贪功。",
      matchReason: "你的答卷同时展现出极高的谋略洞察与难得的旷达松弛：既能用巧劲破局，又不愿陷入低级内耗和权力漩涡，活脱脱就是运筹帷幄却笑辞万户侯的留侯张良。",
      hiddenStrength: "顶级的「识局与抽身智慧」。很多聪明人败在太贪心或太爱显摆，而你懂得隐藏锋芒、精准借力，总能避开大坑、笑到最后。",
      easterEgg: "如果穿越回古代，你绝对是那种平时在茶馆下棋晒太阳、关键时刻递出一张纸条就能改写战局的扫地僧，庆功宴还没散，你已经收拾细软去云游四海了。",
      soulmate: { name: "庄子", desc: "两个高维清醒玩家凑一块，看红尘闹剧能笑着聊通宵" },
      rival: { name: "曹操", desc: "一个想把棋下完就收手，一个总想把棋盘扩大十倍" },
      profile: { strategy: 98, ambition: 48, elegance: 42, chivalry: 36, freedom: 82, resilience: 64 }
    },

    // ---------- 帝王阵营 ----------
    {
      id: "caocao",
      name: "曹操",
      archetype: "帝王",
      dynasty: "东汉末年",
      seal: "枭雄",
      accentColor: "#7A2E28",
      rarity: "6.8%",
      tag: "爱才且敢掀桌的乱世操盘手",
      quote: "世人笑我太清醒、太有野心，可牌桌从来只认赢家。",
      traits: ["实用主义", "极速决断", "惜才大度", "豪迈多面"],
      summary: "你骨子里藏着一股极强的掌控欲与破局魄力，厌恶虚伪客套，只看真实结果。你既能冷静算计利弊、在乱局中抓准机会，又有“对酒当歌”的浪漫豪情；你可以容忍有本事的人有脾气，唯独受不了平庸和拖沓。",
      matchReason: "你的破局决断与谋略洞察双双领跑，面对阻碍习惯主动抢占先机而非被动等待，还藏着不俗的才情与自信——这正是兼具政治家铁腕与诗人风骨的魏武帝曹操。",
      hiddenStrength: "极强的「资源整合力」与「反脆弱心态」。哪怕输掉一场关键战役，你也能大笑三声迅速复盘，从废墟里重新攒出一副王炸。",
      easterEgg: "如果穿越回古代，你三天就能把一盘散沙的草台班子整合成高效战队；但切记管住自己爱吐槽的嘴，别每次看穿别人的小心思都忍不住微笑揭穿。",
      soulmate: { name: "武则天", desc: "强者惜强者，联手能直接把旧规则掀翻重造" },
      rival: { name: "陶渊明", desc: "你忙着一统江湖，他只想种豆南山，互相觉得对方不可理喻" },
      profile: { strategy: 90, ambition: 98, elegance: 60, chivalry: 30, freedom: 35, resilience: 72 }
    },
    {
      id: "wuzetian",
      name: "武则天",
      archetype: "帝王",
      dynasty: "盛唐 · 武周",
      seal: "女皇",
      accentColor: "#9E2A2B",
      rarity: "5.9%",
      tag: "越被质疑越强大的规则改写者",
      quote: "既然世俗的规矩容不下我的野心，那便由我来定新规矩。",
      traits: ["大女主气场", "绝境逆袭", "雷厉风行", "内心极稳"],
      summary: "你有着惊人的野心与心理承压能力，从不甘心做别人剧本里的配角。越是有人泼冷水说“你不行”，你骨子里的狠劲反而越被点燃。你懂得在羽翼未丰时隐忍蓄力，一旦握住主动权，便能雷厉风行打开全新局面。",
      matchReason: "你在破局决断与锋芒铁血两个维度表现极为耀眼，不盲从陈规、不因流言动摇，敢赌敢扛且目标感极强——这与千古唯一女皇武则天的灵魂频率高度共振。",
      hiddenStrength: "超凡的「逆境爆发力」与「定调能力」。别人被一点风浪吓退时，你已经踩着风浪登上了更高的台阶，天生适合带队冲刺或独当一面。",
      easterEgg: "如果穿越回古代，给你一个破落小铺子，三年后你都能把它做成京城第一连锁品牌；顺带留下一块无字碑，潇洒表示“功过随便你们评，反正姐爽过了”。",
      soulmate: { name: "曹操", desc: "势均力敌的顶级操盘手，聊野心从来不觉得对方狂妄" },
      rival: { name: "张良", desc: "你想建不世之功，他总在旁边淡定劝你别卷了去隐居" },
      profile: { strategy: 62, ambition: 98, elegance: 48, chivalry: 28, freedom: 25, resilience: 96 }
    },

    // ---------- 文人阵营 ----------
    {
      id: "sushi",
      name: "苏轼",
      archetype: "文人",
      dynasty: "北宋",
      seal: "东坡",
      accentColor: "#3D6B5E",
      rarity: "9.2%",
      tag: "把苦难熬成烟火的顶级生活家",
      quote: "谁怕？一蓑烟雨任平生，顺手还能炖锅东坡肉。",
      traits: ["顶级反内耗", "人间有趣", "才华满溢", "温暖通透"],
      summary: "你是人群里极难得的“高质量松弛感”代表。你并非没经历过低谷和委屈，只是你拥有一种把一地鸡毛酿成段子和美食的魔力。你审美在线、幽默感十足，既能与高人谈玄论道，也能和路边摊老板相谈甚欢。",
      matchReason: "你的风骨才情与旷达松弛高度融合，面对挫折不钻牛角尖，始终保有对生活细节的热爱与善意——全中国历史里，最懂把逆境过成诗的灵魂，非苏东坡莫属。",
      hiddenStrength: "罕见的「情绪炼金术」与「跨圈层亲和力」。你总能在大家紧绷焦虑时带来治愈和灵感，走到哪里都能很快找到属于自己的快乐和朋友。",
      easterEgg: "如果穿越回古代，哪怕被发配到最偏远的荒岛，你也能开发出十道网红特产、写出三本畅销游记，顺便把当地县令发展成你的头号铁粉。",
      soulmate: { name: "李白", desc: "两大顶级浪漫灵魂碰杯，能从明月聊到火锅直到天亮" },
      rival: { name: "诸葛亮", desc: "他拉着你连夜做五年规划，你只想拉他去吃夜宵看月亮" },
      profile: { strategy: 48, ambition: 26, elegance: 90, chivalry: 86, freedom: 92, resilience: 60 }
    },
    {
      id: "liqingzhao",
      name: "李清照",
      archetype: "文人",
      dynasty: "两宋之交",
      seal: "易安",
      accentColor: "#6B4E71",
      rarity: "6.5%",
      tag: "细腻却极刚烈的清醒审美家",
      quote: "看似婉约细腻，实则生当作人杰，绝不向委屈低头。",
      traits: ["审美洁癖", "爱憎分明", "外柔内刚", "直觉敏锐"],
      summary: "你对美、情绪和人际细节有着极高的感知力，容易被一首歌、一片晚霞或一句真诚的话打动。但千万别把你的温柔当成软弱——你骨子里极其傲气清醒，面对背叛和不公时，敢爱敢恨、绝不将就，随时能亮出锋利底线。",
      matchReason: "你兼具极高的风骨才情与不容侵犯的赤诚锋芒：平时追求精致与精神共鸣，关键时刻却比谁都硬气果断，像极了既写“绿肥红瘦”又敢怒怼不公的易安居士李清照。",
      hiddenStrength: "极其敏锐的「审美直觉」与「识人雷达」。你很难被拙劣的画饼忽悠，也天生擅长用细腻的表达直击人心最柔软的地方。",
      easterEgg: "如果穿越回古代，你一边收藏绝版孤本、品茶玩桌游，一边顺手就能把京城里所有虚伪文人吐槽个遍，怼得对方哑口无言还得夸你文采好。",
      soulmate: { name: "辛弃疾", desc: "一个婉约带刺、一个豪放藏柔，彼此最懂那份风骨" },
      rival: { name: "曹操", desc: "你最看重风雅与真心，最受不了他凡事都先算性价比" },
      profile: { strategy: 52, ambition: 76, elegance: 98, chivalry: 64, freedom: 38, resilience: 72 }
    },

    // ---------- 侠客阵营 ----------
    {
      id: "jingke",
      name: "荆轲",
      archetype: "侠客",
      dynasty: "战国末期",
      seal: "易水",
      accentColor: "#46495C",
      rarity: "5.4%",
      tag: "一诺千金的孤勇理想主义者",
      quote: "明知前路风萧萧，但既然答应了你，便绝不回头。",
      traits: ["重诺如山", "极度护短", "宁折不弯", "热血深沉"],
      summary: "你平时可能话不多、甚至显得有些低调慢热，可心里烧着一团极纯粹的火。你极其看重信义与尊严，讨厌油滑敷衍；别人对你一分好，你能还十分。只要是自己认定的朋友或原则，哪怕全世界反对你也会孤身顶上。",
      matchReason: "你在赤诚侠气与锋芒铁血两个维度极其突出，做事凭本心而非纯算计，关键时刻敢为在乎的人和信念押上全部筹码——这正是“士为知己者死”的千古第一侠客荆轲。",
      hiddenStrength: "让人甘愿托付后背的「绝对忠诚度」与「破釜沉舟的勇气」。在这个人人都精于算计的时代，你的真诚与胆色是最稀缺的降维打击。",
      easterEgg: "如果穿越回古代，你一定是酒肆里最酷的独行剑客：平时安静喝酒撸狗，一旦看见恶霸欺负熟人，掀桌子比谁都快，事后还记得把酒钱拍在桌上。",
      soulmate: { name: "花木兰", desc: "同样重情重义、关键时刻绝不退缩，最佳并肩搭档" },
      rival: { name: "张良", desc: "他劝你先迂回算十步，你觉得直接亮剑更痛快" },
      profile: { strategy: 26, ambition: 54, elegance: 32, chivalry: 98, freedom: 42, resilience: 96 }
    },
    {
      id: "xinqiji",
      name: "辛弃疾",
      archetype: "侠客",
      dynasty: "南宋",
      seal: "稼轩",
      accentColor: "#8C4A32",
      rarity: "7.1%",
      tag: "文武双全的满腔热血多面手",
      quote: "既能醉里挑灯看剑，也能回头在灯火阑珊处写尽温柔。",
      traits: ["侠骨柔肠", "行动派文青", "义气爆棚", "反差魅力"],
      summary: "你身上有一种极为迷人的反差感：既有侠客般的果敢热血和惊人执行力，敢单枪匹马冲进复杂局面解决问题，又藏着一颗极细腻深情的心。你不是纸上谈兵的空想家，而是既懂诗意浪漫、又敢真刀真枪干大事的狠人。",
      matchReason: "你的赤诚侠气、风骨才情与锋芒铁血同时在线，既能共情人间烟火，又怀着一股不肯凉透的少年意气——这正是“上马击狂胡，下马草军书”的词中之龙辛弃疾。",
      hiddenStrength: "罕见的「感性与行动力双修」。你既能把想法表达得极有感染力，又真的能撸起袖子把它落地，是天生的核心干将与灵魂队友。",
      easterEgg: "如果穿越回古代，你白天带五十骑直捣对手老巢拿下满场MVP，晚上回营还能随手写两句朋友圈文案，直接霸榜大宋热搜第一。",
      soulmate: { name: "李清照", desc: "审美同频、骨气相投，聊天永远有接得住的梗" },
      rival: { name: "庄子", desc: "你想拉着大家燃起来干票大的，他只想躺平讨论鱼快不快乐" },
      profile: { strategy: 48, ambition: 72, elegance: 88, chivalry: 96, freedom: 32, resilience: 78 }
    },

    // ---------- 诗人阵营 ----------
    {
      id: "libai",
      name: "李白",
      archetype: "诗人",
      dynasty: "盛唐",
      seal: "谪仙",
      accentColor: "#2F5D8C",
      rarity: "8.6%",
      tag: "拒绝被驯服的浪漫天赋型玩家",
      quote: "仰天大笑出门去，凡是困住灵魂的条条框框，我一概不认。",
      traits: ["天生高光", "极度自由", "灵感爆棚", "赤子狂气"],
      summary: "你天生带着一股明媚张扬的少年气，最怕枯燥重复的规训和无聊的攀比。你凭灵感和热爱活着，遇到投缘的人能瞬间掏心掏肺，遇到看不惯的虚伪则懒得敷衍。哪怕偶尔踩坑，转头看一眼明月山河，你又能满血复活。",
      matchReason: "你的旷达松弛与风骨才情直冲云霄，还混杂着鲜衣怒马的侠气与自信——不被世俗KPI定义、永远追着光和自由跑的灵魂，非诗仙李白莫属。",
      hiddenStrength: "极具感染力的「原创灵感」与「人群磁场」。你不需要刻意讨好谁，只要忠于自己的热情去表达，就天然自带让人向往的主角光环。",
      easterEgg: "如果穿越回古代，你大概是全大唐最让老板又爱又头疼的天才：交出来的作品篇篇封神，但想让你准点打卡开早会？不好意思，你已经坐船去游三峡了。",
      soulmate: { name: "苏轼", desc: "旷达遇上浪漫，凑一起能把平淡日子过成盛唐晚宴" },
      rival: { name: "诸葛亮", desc: "他觉得你太不按计划来，你觉得他活得太紧绷" },
      profile: { strategy: 24, ambition: 62, elegance: 98, chivalry: 60, freedom: 98, resilience: 40 }
    },
    {
      id: "dufu",
      name: "杜甫",
      archetype: "诗人",
      dynasty: "盛唐 · 中唐",
      seal: "诗圣",
      accentColor: "#5C6B5E",
      rarity: "6.1%",
      tag: "温柔却有千钧重量的人间记录者",
      quote: "哪怕自己身在风雨里，心里依然惦记着替别人撑一把伞。",
      traits: ["深度共情", "极致细腻", "温柔坚韧", "真诚笃定"],
      summary: "你有一双极其敏锐且温柔的眼睛，别人匆匆掠过的细节与苦楚，你总能第一时间察觉并放在心上。你从不靠浮夸的口号标榜自己，而是用扎实的行动、克制的深情和极高的自我要求，默默成为身边人最可靠的港湾。",
      matchReason: "你的风骨才情、锋芒定力与赤诚善意紧密交织：对世界报以极深共情，对自己却有着沉甸甸的担当与匠心——这正是温柔厚重、历尽沧桑仍赤诚如初的诗圣杜甫。",
      hiddenStrength: "深沉的「洞察共情力」与「匠人级打磨能力」。你做的作品或经营的关系或许不靠一时噱头爆红，却最经得起时间检验、最能赢得长久信赖。",
      easterEgg: "如果穿越回古代，你是朋友圈里最暖的“人间观察家”——哪怕自己淋着雨，发帖第一句还在关心“今天降温了，大家出门记得带伞”，顺便写出一句流传千年的金句。",
      soulmate: { name: "诸葛亮", desc: "灵魂深处同样背负温柔与责任，一眼就能认出同类" },
      rival: { name: "庄子", desc: "你总忍不住操心身边人，他总劝你放下执念随风去" },
      profile: { strategy: 74, ambition: 26, elegance: 96, chivalry: 84, freedom: 28, resilience: 78 }
    },

    // ---------- 将领阵营 ----------
    {
      id: "huoqubing",
      name: "霍去病",
      archetype: "将领",
      dynasty: "西汉",
      seal: "冠军",
      accentColor: "#9A3412",
      rarity: "6.3%",
      tag: "不走寻常路的闪电破局王者",
      quote: "少跟我讲前人的旧兵法，我想赢的局，现在就出发。",
      traits: ["一往无前", "直觉破局", "极速执行", "少年锋芒"],
      summary: "你浑身透着一股干脆利落的冲劲，最烦拖泥带水、光说不练。面对难题时，你不爱被“从来如此”的经验束缚，更相信临场直觉与全力以赴的速度。只要目标足够燃，你能爆发出让所有人目瞪口呆的行动力。",
      matchReason: "你的锋芒铁血与破局决断双双拉满，同时带着极强的行动果敢与不服输的锐气——这正是十七岁封冠军侯、直奔封狼居胥的天才少年战神霍去病。",
      hiddenStrength: "极其稀缺的「闪电破局力」。当别人还在开会论证可行性时，你已经单骑突进拿下了关键成果，天生适合开荒、冲锋和打硬仗。",
      easterEgg: "如果穿越回古代，你是那种听完枯燥教程三分钟就合上书、直接上马拿第一的天赋型选手，庆功时酷酷丢下一句“匈奴未灭，何以家为”，直接封神。",
      soulmate: { name: "武则天", desc: "都欣赏绝对实力与破局魄力，合作效率直接拉爆" },
      rival: { name: "陶渊明", desc: "一个油门踩到底冲锋，一个在田埂上喝茶看云，节奏差十倍" },
      profile: { strategy: 38, ambition: 94, elegance: 24, chivalry: 76, freedom: 54, resilience: 98 }
    },
    {
      id: "huamulan",
      name: "花木兰",
      archetype: "将领",
      dynasty: "南北朝",
      seal: "木兰",
      accentColor: "#8B3A4C",
      rarity: "7.8%",
      tag: "关键时刻顶在最前的硬核守护者",
      quote: "平时可温柔织锦，一旦风雪袭来，我也能披甲替家人挡千军。",
      traits: ["外柔内刚", "责任感爆棚", "不贪虚名", "能扛大事"],
      summary: "你身上藏着极强的韧性与反差感：平时亲切、接地气、不爱炫耀，但只要家人、朋友或团队遇到难关，你绝不会退缩推诿，而是默默披上铠甲扛下最重的那份担子。更难得的是，哪怕立下大功，你内心向往的依然是简单真挚的生活。",
      matchReason: "你同时拥有滚烫的赤诚侠气与超强的锋芒韧性，既有冲锋陷阵的硬核实力，又不迷恋虚浮权势——这正是替父从军、功成辞官归故里的巾帼传奇花木兰。",
      hiddenStrength: "顶级的「抗压托底能力」与「角色切换力」。你既能在高压战场独当一面，又能在回归日常时迅速卸下铠甲，保持内心的温暖与真实。",
      easterEgg: "如果穿越回古代，你在军营里十年愣是凭实力混成顶级王牌，功成身退时老板要给你升大官，你摆摆手说“不用了，借我匹快马回家干饭就行”。",
      soulmate: { name: "荆轲", desc: "都是把情义和承诺看得比命重的人，绝不互相辜负" },
      rival: { name: "曹操", desc: "你拼命是为了守护在乎的人，他总觉得你不图权位太可惜" },
      profile: { strategy: 72, ambition: 38, elegance: 42, chivalry: 96, freedom: 52, resilience: 94 }
    },

    // ---------- 隐士阵营 ----------
    {
      id: "taoyuanming",
      name: "陶渊明",
      archetype: "隐士",
      dynasty: "东晋",
      seal: "五柳",
      accentColor: "#4A6B53",
      rarity: "8.1%",
      tag: "拒绝无效内卷的松弛感天花板",
      quote: "不为五斗米折腰，我的精神花园里，清风明月全免费。",
      traits: ["反内卷大师", "精神富足", "温和有骨气", "自洽治愈"],
      summary: "你对无意义的社交应酬、虚头巴脑的攀比有着天然免疫。你追求的从来不是别人眼里的光鲜排场，而是内心踏实、节奏自在的真实生活。别以为你佛系就没脾气——真要逼你违背本心去讨好谁，你转身走得比谁都干脆。",
      matchReason: "你的旷达松弛一骑绝尘，对名利场保持着清醒的距离感，同时拥有丰盈的审美与精神自洽——这正是挂印归田、悠然见南山的五柳先生陶渊明。",
      hiddenStrength: "现代社会最昂贵的「低功耗高幸福感体质」。别人花大价钱买不到的松弛与平静，你泡一壶热茶、看一页好书、种一盆绿植就能轻松拥有。",
      easterEgg: "如果穿越回古代，你入职大厂（官府）第八十天就因为受不了奇葩汇报流程果断裸辞，回家开起田园vlog，结果成了全晋朝最让人羡慕的顶流博主。",
      soulmate: { name: "苏轼", desc: "一个种菊饮酒、一个烹茶炖肉，田园慢生活最佳拍档" },
      rival: { name: "霍去病", desc: "他恨不得一天建功万里，你只想睡到自然醒看南山" },
      profile: { strategy: 40, ambition: 18, elegance: 62, chivalry: 46, freedom: 99, resilience: 58 }
    },
    {
      id: "zhuangzi",
      name: "庄子",
      archetype: "隐士",
      dynasty: "战国中期",
      seal: "南华",
      accentColor: "#3B5978",
      rarity: "7.5%",
      tag: "看穿套路的高维哲学摸鱼家",
      quote: "世人皆在局中焦虑，唯你笑着站在云端看清一切荒诞。",
      traits: ["脑洞清奇", "通透毒舌", "精神极度自由", "反常规思维"],
      summary: "你有着极高的智识敏锐度与奇特的视角，总能一眼看穿各种社会规训和精致套路，然后用一句荒诞又精准的幽默轻轻戳破。你不屑于按世俗剧本去抢所谓的高位，对你而言，拥有绝对自由的头脑和有趣的灵魂才是最高级的奢侈。",
      matchReason: "你的旷达松弛与谋略洞察形成了罕见的高维组合：既看得懂世间博弈的底层逻辑，又潇洒跳出棋盘之外游戏人间——这正是梦蝶逍遥、婉拒相位的奇才庄子。",
      hiddenStrength: "降维打击级的「独立思考力」与「反PUA体质」。任何画大饼、制造焦虑的话术到你面前都会自动失效，你的奇思妙想往往能给身边人打开全新世界。",
      easterEgg: "如果穿越回古代，大老板派重金请你出山做高管，你一边钓着鱼一边笑着回怼：“我宁愿在泥潭里自由打滚，也不想进庙堂当精致标本”，把对方整不会了。",
      soulmate: { name: "张良", desc: "同样看透规则却不恋红尘，聊天句句都是高维默契" },
      rival: { name: "武则天", desc: "她致力于掌控世间一切秩序，你致力于拆解一切秩序的意义" },
      profile: { strategy: 90, ambition: 18, elegance: 92, chivalry: 24, freedom: 98, resilience: 26 }
    }
  ]
};
