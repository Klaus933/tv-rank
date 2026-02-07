// 电视剧数据模拟（支持多种内容类型）
const tvShows = [
    {
        id: 1,
        title: "繁花",
        platform: ["youku"],
        platformName: ["优酷"],
        rating: 9.2,
        ratingValue: 9250,
        ratingChange: 5.2,
        viewership: 2580,
        episodes: 36,
        genre: "都市情感",
        director: "王家卫",
        releaseDate: "2024-01-01",
        actors: ["胡歌", "马伊琍", "唐嫣", "辛芷蕾"],
        description: "改编自金宇澄同名小说，讲述上世纪六十年代的上海，阿宝（宝总）在黄河路的商海沉浮。这部剧以细腻的笔触描绘了那个时代的繁华与沧桑，展现了普通人在时代变迁中的奋斗与抉择，是一部充满怀旧情怀和人文关怀的年代剧佳作。",
        poster: "flower",
        keywords: ["王家卫", "上海", "商战", "年代剧", "口碑爆棚"],
        highlights: "视觉盛宴，顶级演员阵容，王家卫首次执导电视剧",
        ranking: { hot: 1, rising: 3, classic: 8 },
        trend: [8.5, 8.7, 8.9, 9.0, 9.1, 9.2, 9.2, 9.3, 9.2, 9.2]
    },
    {
        id: 2,
        title: "庆余年第二季",
        platform: ["tencent"],
        platformName: ["腾讯视频"],
        rating: 8.8,
        ratingValue: 8800,
        ratingChange: 2.1,
        viewership: 3120,
        episodes: 45,
        genre: "古装权谋",
        director: "孙皓",
        releaseDate: "2024-01-15",
        actors: ["张若昀", "李沁", "陈道明", "吴刚"],
        description: "范闲在庆国的传奇继续，揭开更多身世之谜，朝堂斗争更加激烈。本季剧情更加跌宕起伏，范闲不仅要面对来自各方的挑战，还要在复杂的政治斗争中寻找自己的道路，权谋与情感交织，让观众欲罢不能。",
        poster: "qingyun",
        keywords: ["权谋", "古装", "张若昀", "IP改编", "热度爆棚"],
        highlights: "原著IP，权谋精彩，老戏骨云集",
        ranking: { hot: 2, rising: 1, classic: 3 },
        trend: [7.8, 8.0, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.8]
    },
    {
        id: 3,
        title: "墨雨云间",
        platform: ["iqiyi"],
        platformName: ["爱奇艺"],
        rating: 8.5,
        ratingValue: 8500,
        ratingChange: -1.2,
        viewership: 2680,
        episodes: 40,
        genre: "古装言情",
        director: "任海曜",
        releaseDate: "2024-01-10",
        actors: ["吴谨言", "王星越", "陈奕龙", "麦迪娜"],
        description: "薛芳菲重生复仇，运筹帷幄，惩奸除恶，书写传奇人生。作为一部经典复仇爽剧，本剧节奏紧凑、情节环环相扣，女主角在逆境中重生的坚强与智慧令人动容，每一集都充满了惊喜与感动。",
        poster: "moyu",
        keywords: ["复仇", "古装", "重生", "爽剧", "口碑佳作"],
        highlights: "复仇爽剧，剧情紧凑，演技在线",
        ranking: { hot: 3, rising: 5, classic: 12 },
        trend: [8.2, 8.3, 8.4, 8.5, 8.5, 8.5, 8.5, 8.6, 8.5, 8.5]
    },
    {
        id: 4,
        title: "神隐",
        platform: ["mgtv"],
        platformName: ["芒果TV"],
        rating: 8.3,
        ratingValue: 8300,
        ratingChange: 3.5,
        viewership: 2250,
        episodes: 42,
        genre: "仙侠玄幻",
        director: "尹涛",
        releaseDate: "2024-01-05",
        actors: ["赵露思", "王安宇", "向涵之", "张睿"],
        description: "夜华白浅三生三世的爱恨情仇，仙界风云再起。本剧延续了经典仙侠IP的唯美风格，讲述了三界之中跨越千年的爱恋故事，特效制作精良，演员阵容强大，是一部视觉与情感并重的仙侠佳作。",
        poster: "shenyin",
        keywords: ["仙侠", "赵露思", "王安宇", "仙恋", "特效"],
        highlights: "仙侠大制作，顶级特效，仙恋凄美",
        ranking: { hot: 4, rising: 2, classic: 5 },
        trend: [7.5, 7.7, 7.9, 8.0, 8.1, 8.2, 8.3, 8.3, 8.3, 8.3]
    },
    {
        id: 5,
        title: "唐朝诡事录",
        platform: ["youku"],
        platformName: ["优酷"],
        rating: 8.7,
        ratingValue: 8700,
        ratingChange: 1.8,
        viewership: 1980,
        episodes: 36,
        genre: "古装悬疑",
        director: "柏杉",
        releaseDate: "2024-01-08",
        actors: ["杨旭文", "杨志刚", "郜思雯", "陈创"],
        description: "金吾卫中郎将卢凌风与狄公徒弟苏无名联手破解唐朝奇案。本剧以唐朝为背景，融合了历史与悬疑元素，每个案件都设计巧妙、线索环环相扣，服化道精美考究，为观众呈现了一个真实的唐朝世界。",
        poster: "tangcha",
        keywords: ["悬疑", "唐朝", "探案", "古装", "口碑"],
        highlights: "唐朝探案，剧情烧脑，服化道精美",
        ranking: { hot: 5, rising: 7, classic: 2 },
        trend: [8.0, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.7, 8.7]
    },
    {
        id: 6,
        title: "宁安如梦",
        platform: ["iqiyi"],
        platformName: ["爱奇艺"],
        rating: 8.4,
        ratingValue: 8400,
        ratingChange: -2.3,
        viewership: 2450,
        episodes: 44,
        genre: "古装权谋",
        director: "朱锐斌",
        releaseDate: "2024-01-03",
        actors: ["刘宇宁", "白鹿", "王安宇", "何奉天"],
        description: "姜雪宁与谢危的爱恨情仇，权谋交织的悲欢故事。本剧将爱情与权谋完美结合，剧情反转不断，人物关系错综复杂，展现了在权力斗争中人性的复杂与多面，是一部剧情精彩、演技在线的古装佳作。",
        poster: "ningan",
        keywords: ["权谋", "古装", "白鹿", "刘宇宁", "反转"],
        highlights: "权谋反转，颜值在线，剧情跌宕",
        ranking: { hot: 6, rising: 10, classic: 7 },
        trend: [8.6, 8.5, 8.5, 8.4, 8.4, 8.4, 8.4, 8.4, 8.4, 8.4]
    },
    {
        id: 7,
        title: "与凤行",
        platform: ["iqiyi"],
        platformName: ["爱奇艺"],
        rating: 8.1,
        ratingValue: 8100,
        ratingChange: 4.6,
        viewership: 2950,
        episodes: 40,
        genre: "古装仙侠",
        director: "邓科",
        releaseDate: "2024-01-12",
        actors: ["赵丽颖", "林更新", "刘冠麟", "张佳宁"],
        description: "神女沈璃与行止的奇幻冒险，三界情深。本剧以仙侠为题材，讲述了神女与神君之间跨越身份的浪漫爱情，特效制作精良，场景唯美梦幻，为观众呈现了一个充满奇幻色彩的三界世界。",
        poster: "yufengxing",
        keywords: ["仙侠", "赵丽颖", "林更新", "神女", "热度"],
        highlights: "赵丽颖回归，仙侠大IP，CP感强",
        ranking: { hot: 7, rising: 1, classic: 15 },
        trend: [7.2, 7.4, 7.6, 7.8, 7.9, 8.0, 8.1, 8.1, 8.1, 8.1]
    },
    {
        id: 8,
        title: "三大队",
        platform: ["tencent"],
        platformName: ["腾讯视频"],
        rating: 8.9,
        ratingValue: 8900,
        ratingChange: 0.5,
        viewership: 1650,
        episodes: 24,
        genre: "刑侦",
        director: "张冀",
        releaseDate: "2024-01-18",
        actors: ["张译", "魏晨", "李晨", "张颂文"],
        description: "追逃小队跨越十二年，千里追凶，维护正义。本剧以真实案例为背景，讲述了刑警们在追捕逃犯过程中的艰辛与坚持，展现了公安干警的忠诚与奉献，剧情紧张刺激，情感真挚动人。",
        poster: "sandadui",
        keywords: ["刑侦", "张译", "张颂文", "真实", "口碑"],
        highlights: "真实案件改编，演技炸裂，剧情感人",
        ranking: { hot: 8, rising: 15, classic: 1 },
        trend: [8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 8.9, 8.9, 8.9, 8.9]
    },
    {
        id: 9,
        title: "我的阿勒泰",
        platform: ["mgtv"],
        platformName: ["芒果TV"],
        rating: 8.6,
        ratingValue: 8600,
        ratingChange: 2.9,
        viewership: 980,
        episodes: 8,
        genre: "田园治愈",
        director: "滕丛丛",
        releaseDate: "2024-01-20",
        actors: ["周依然", "马苏", "黄维德", "李路"],
        description: "都市女孩李文秀回到阿勒泰，寻找生活本真。本剧以新疆阿勒泰为背景，讲述了都市女孩在草原上的生活经历，风景如画，故事温暖治愈，展现了不同生活方式的美好，是一部充满人文情怀的佳作。",
        poster: "aletai",
        keywords: ["治愈", "田园", "周依然", "新疆", "文艺"],
        highlights: "唯美治愈，自然风光，生活哲学",
        ranking: { hot: 9, rising: 4, classic: 10 },
        trend: [8.0, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.6, 8.6, 8.6]
    },
    {
        id: 10,
        title: "蜀锦人家",
        platform: ["youku"],
        platformName: ["优酷"],
        rating: 8.2,
        ratingValue: 8200,
        ratingChange: 3.2,
        viewership: 1850,
        episodes: 30,
        genre: "古装言情",
        director: "潘冠群",
        releaseDate: "2024-01-14",
        actors: ["秦岚", "韩东君", "胡兵", "刘琳"],
        description: "宋时蜀锦女子的创业传奇，爱与成长的故事。本剧以宋代为背景，讲述了蜀锦女子的创业历程，展现了古代女性的智慧与勇气，服化道精美考究，为观众呈现了一个真实的宋代世界，是一部兼具历史感与女性力量的佳作。",
        poster: "shujin",
        keywords: ["古装", "秦岚", "韩东君", "创业", "女性"],
        highlights: "女子创业，古装制作精良，励志",
        ranking: { hot: 10, rising: 6, classic: 20 },
        trend: [7.5, 7.7, 7.9, 8.0, 8.1, 8.2, 8.2, 8.2, 8.2, 8.2]
    },
    {
        id: 11,
        title: "琅琊榜之风起长林",
        platform: ["youku"],
        platformName: ["优酷"],
        rating: 9.7,
        ratingValue: 9700,
        ratingChange: 0,
        viewership: 3850,
        episodes: 54,
        genre: "古装权谋",
        director: "孔笙",
        releaseDate: "2017-12-18",
        actors: ["黄晓明", "刘昊然", "佟丽娅", "吴昊宸"],
        description: "长林王府的忠诚与热血，家国情怀的千古绝唱。本剧以虚构的朝代为背景，讲述了长林王府的兴衰历程，展现了忠诚、勇气、家国情怀等主题，人物形象鲜明，剧情跌宕起伏，是一部情感真挚、制作精良的古装佳作。",
        poster: "langyabao",
        keywords: ["古装", "权谋", "黄晓明", "刘昊然", "经典"],
        highlights: "琅琊榜续作，权谋巅峰，演技精湛",
        ranking: { hot: 15, rising: 20, classic: 1 },
        trend: [9.7, 9.7, 9.7, 9.7, 9.7, 9.7, 9.7, 9.7, 9.7, 9.7]
    },
    {
        id: 12,
        title: "山海情",
        platform: ["mgtv"],
        platformName: ["芒果TV"],
        rating: 9.4,
        ratingValue: 9400,
        ratingChange: 0,
        viewership: 2780,
        episodes: 23,
        genre: "农村扶贫",
        director: "孔笙",
        releaseDate: "2021-01-12",
        actors: ["黄轩", "张嘉益", "闫妮", "黄觉"],
        description: "宁夏闽宁镇的真实故事，扶贫攻坚的感人历程。本剧以真实案例为背景，讲述了扶贫干部与村民们的奋斗故事，展现了扶贫攻坚的艰辛与成果，情感真挚动人，是一部充满人文关怀的现实主义佳作。",
        poster: "shanhaixing",
        keywords: ["扶贫", "真实", "黄轩", "孔笙", "经典"],
        highlights: "真实故事，扶贫题材，演技炸裂",
        ranking: { hot: 12, rising: 25, classic: 2 },
        trend: [9.4, 9.4, 9.4, 9.4, 9.4, 9.4, 9.4, 9.4, 9.4, 9.4]
    },
    {
        id: 13,
        title: "漫长的季节",
        platform: ["xiaomi"],
        platformName: ["小米电视"],
        rating: 9.5,
        ratingValue: 9500,
        ratingChange: 1.2,
        viewership: 1450,
        episodes: 12,
        genre: "悬疑",
        director: "辛爽",
        releaseDate: "2023-04-22",
        actors: ["范伟", "秦昊", "陈明昊", "李庚希"],
        description: "桦林小城的悬疑故事，跨越二十年的真相。本剧以悬疑为题材，讲述了一起跨越二十年的案件，剧情设计巧妙，线索环环相扣，人物关系错综复杂，是一部节奏紧凑、情节烧脑的悬疑佳作。",
        poster: "manchang",
        keywords: ["悬疑", "范伟", "秦昊", "辛爽", "神作"],
        highlights: "悬疑巅峰，年代质感，演技封神",
        ranking: { hot: 11, rising: 8, classic: 4 },
        trend: [9.2, 9.3, 9.4, 9.5, 9.5, 9.5, 9.5, 9.5, 9.5, 9.5]
    },
    {
        id: 14,
        title: "狂飙",
        platform: ["xiaomi"],
        platformName: ["小米电视"],
        rating: 9.1,
        ratingValue: 9100,
        ratingChange: -0.5,
        viewership: 4580,
        episodes: 39,
        genre: "刑侦",
        director: "徐纪周",
        releaseDate: "2023-01-14",
        actors: ["张译", "张颂文", "李一桐", "张志坚"],
        description: "刑警安欣与黑恶势力二十年的较量。本剧以真实案例为背景，讲述了反黑斗争的艰辛历程，展现了公安干警的忠诚与奉献，剧情紧张刺激，情感真挚动人，是一部充满正能量的现实主义佳作。",
        poster: "kuangbiao",
        keywords: ["刑侦", "张译", "张颂文", "扫黑除恶", "爆款"],
        highlights: "扫黑题材，张译张颂文飙戏，现象级",
        ranking: { hot: 13, rising: 18, classic: 6 },
        trend: [9.3, 9.2, 9.2, 9.1, 9.1, 9.1, 9.1, 9.1, 9.1, 9.1]
    },
    {
        id: 15,
        title: "觉醒年代",
        platform: ["huawei"],
        platformName: ["华为电视"],
        rating: 9.6,
        ratingValue: 9600,
        ratingChange: 0,
        viewership: 3250,
        episodes: 43,
        genre: "历史",
        director: "张永新",
        releaseDate: "2021-02-01",
        actors: ["于和伟", "张桐", "张晚意", "马启越"],
        description: "中国共产党的诞生历程，先驱者的觉醒之路。本剧以建党初期为背景，讲述了先驱者们探索救国道路的艰辛历程，人物形象鲜明，情感真挚动人，是一部充满正能量的历史剧佳作。",
        poster: "jueshen",
        keywords: ["历史", "革命", "于和伟", "正剧", "经典"],
        highlights: "革命历史，演技精湛，教育意义",
        ranking: { hot: 16, rising: 30, classic: 3 },
        trend: [9.6, 9.6, 9.6, 9.6, 9.6, 9.6, 9.6, 9.6, 9.6, 9.6]
    },
    {
        id: 16,
        title: "隐秘的角落",
        platform: ["huawei"],
        platformName: ["华为电视"],
        rating: 9.3,
        ratingValue: 9300,
        ratingChange: 0.8,
        viewership: 1680,
        episodes: 12,
        genre: "悬疑",
        director: "辛爽",
        releaseDate: "2020-06-16",
        actors: ["秦昊", "王景春", "张颂文", "刘琳"],
        description: "三个孩子无意间记录了一场谋杀案，引发一连串悲剧。本剧以悬疑为题材，讲述了孩子们的成长故事，剧情设计巧妙，情感真挚动人，展现了人性的复杂与多面，是一部充满思考的佳作。",
        poster: "yinmi",
        keywords: ["悬疑", "秦昊", "张颂文", "未成年", "神作"],
        highlights: "悬疑神作，儿童视角，演技震撼",
        ranking: { hot: 14, rising: 12, classic: 5 },
        trend: [9.0, 9.1, 9.2, 9.3, 9.3, 9.3, 9.3, 9.3, 9.3, 9.3]
    },
    {
        id: 17,
        title: "都挺好",
        platform: ["skyworth"],
        platformName: ["创维"],
        rating: 8.8,
        ratingValue: 8800,
        ratingChange: -1.5,
        viewership: 2850,
        episodes: 46,
        genre: "都市情感",
        director: "简川訸",
        releaseDate: "2019-03-01",
        actors: ["姚晨", "倪大红", "郭京飞", "杨祐宁"],
        description: "一个家庭的生活琐事，折射社会现实。本剧以家庭为背景，讲述了一家三代的日常生活，情节真实自然，情感真挚动人，展现了普通人的生活状态与心理变化，是一部充满人文关怀的现实主义佳作。",
        poster: "duhao",
        keywords: ["都市", "家庭", "姚晨", "倪大红", "现实"],
        highlights: "现实主义，家庭伦理，演技在线",
        ranking: { hot: 17, rising: 22, classic: 11 },
        trend: [9.1, 9.0, 8.9, 8.8, 8.8, 8.8, 8.8, 8.8, 8.8, 8.8]
    },
    {
        id: 18,
        title: "小欢喜",
        platform: ["skyworth"],
        platformName: ["创维"],
        rating: 8.6,
        ratingValue: 8600,
        ratingChange: 2.2,
        viewership: 2580,
        episodes: 49,
        genre: "都市教育",
        director: "汪俊",
        releaseDate: "2019-07-31",
        actors: ["黄磊", "海清", "陶虹", "沙溢"],
        description: "三个家庭备战高考的悲欢离合。本剧以高考为背景，讲述了三个家庭的孩子与家长的故事，情节真实自然，情感真挚动人，展现了教育焦虑与亲子关系，是一部充满现实思考的佳作。",
        poster: "xiaohuanxi",
        keywords: ["教育", "都市", "黄磊", "海清", "高考"],
        highlights: "教育题材，家庭温情，写实",
        ranking: { hot: 18, rising: 13, classic: 13 },
        trend: [8.3, 8.4, 8.5, 8.6, 8.6, 8.6, 8.6, 8.6, 8.6, 8.6]
    },
    {
        id: 19,
        title: "人民的名义",
        platform: ["hisense"],
        platformName: ["海信"],
        rating: 9.3,
        ratingValue: 9300,
        ratingChange: 0,
        viewership: 4250,
        episodes: 55,
        genre: "反腐",
        director: "李路",
        releaseDate: "2017-03-28",
        actors: ["陆毅", "张丰毅", "吴刚", "许亚军"],
        description: "反贪风暴席卷官场，正义终将战胜邪恶。本剧以反贪为题材，讲述了反贪斗争的艰辛历程，人物形象鲜明，情感真挚动人，展现了正义与邪恶的较量，是一部充满正能量的现实主义佳作。",
        poster: "renmin",
        keywords: ["反腐", "政治", "陆毅", "吴刚", "爆款"],
        highlights: "反腐题材，老戏骨云集，尺度",
        ranking: { hot: 19, rising: 28, classic: 9 },
        trend: [9.3, 9.3, 9.3, 9.3, 9.3, 9.3, 9.3, 9.3, 9.3, 9.3]
    },
    {
        id: 20,
        title: "大江大河",
        platform: ["hisense"],
        platformName: ["海信"],
        rating: 9.0,
        ratingValue: 9000,
        ratingChange: 1.5,
        viewership: 3120,
        episodes: 47,
        genre: "历史",
        director: "孔笙",
        releaseDate: "2018-12-10",
        actors: ["王凯", "杨烁", "董子健", "童瑶"],
        description: "改革开放初期，三代人的奋斗故事。本剧以改革开放为背景，讲述了三代人的创业历程，人物形象鲜明，情感真挚动人，展现了时代变迁与个人奋斗，是一部充满正能量的年代剧佳作。",
        poster: "dajiangdahe",
        keywords: ["历史", "改革", "王凯", "孔笙", "经典"],
        highlights: "改革开放，时代变迁，群像戏",
        ranking: { hot: 20, rising: 17, classic: 14 },
        trend: [8.7, 8.8, 8.9, 9.0, 9.0, 9.0, 9.0, 9.0, 9.0, 9.0]
    },
    {
        id: 21,
        title: "长安三万里",
        platform: ["yidong"],
        platformName: ["移动高清"],
        rating: 8.8,
        ratingValue: 8800,
        ratingChange: 3.8,
        viewership: 2280,
        episodes: 26,
        genre: "古装历史",
        director: "谢君伟",
        releaseDate: "2024-01-22",
        actors: ["吕艳婷", "囧森瑟夫", "瀚墨", "白茶"],
        description: "李白与高适的友情故事，盛唐气象尽收眼底。本剧以唐代为背景，讲述了李白与高适的友情故事，人物形象鲜明，情感真挚动人，展现了盛唐气象与文人情怀，是一部兼具历史感与人文价值的佳作。",
        poster: "changsan",
        keywords: ["历史", "李白", "动画", "唐诗", "文化"],
        highlights: "盛唐气象，诗词之美，视觉盛宴",
        ranking: { hot: 5, rising: 2, classic: 6 },
        trend: [8.0, 8.2, 8.4, 8.5, 8.6, 8.7, 8.8, 8.8, 8.8, 8.8]
    },
    {
        id: 22,
        title: "去有风的地方",
        platform: ["yidong"],
        platformName: ["移动高清"],
        rating: 8.7,
        ratingValue: 8700,
        ratingChange: 2.5,
        viewership: 2650,
        episodes: 40,
        genre: "田园治愈",
        director: "丁梓光",
        releaseDate: "2023-01-03",
        actors: ["刘亦菲", "李现", "胡冰卿", "牛骏峰"],
        description: "都市女性来到云南大理，寻找人生新方向。本剧以大理为背景，讲述了都市女性的心灵之旅，风景如画，故事温暖治愈，展现了不同生活方式的美好，是一部充满人文情怀的佳作。",
        poster: "youfeng",
        keywords: ["治愈", "大理", "刘亦菲", "李现", "风景"],
        highlights: "刘亦菲李现CP，治愈系，大理美景",
        ranking: { hot: 6, rising: 9, classic: 16 },
        trend: [8.3, 8.4, 8.5, 8.6, 8.7, 8.7, 8.7, 8.7, 8.7, 8.7]
    },
    {
        id: 23,
        title: "三体",
        platform: ["yidong"],
        platformName: ["移动高清"],
        rating: 8.9,
        ratingValue: 8900,
        ratingChange: 1.5,
        viewership: 3820,
        episodes: 30,
        genre: "科幻",
        director: "杨磊",
        releaseDate: "2023-01-15",
        actors: ["张鲁一", "于和伟", "陈瑾", "王子文"],
        description: "地球文明与三体文明的接触，人类命运的抉择。本剧以科幻为题材，讲述了人类与外星文明的第一次接触，剧情设计巧妙，科学严谨，展现了人类面对未知时的勇敢与智慧，是一部兼具科学性与人文价值的科幻佳作。",
        poster: "santi",
        keywords: ["科幻", "三体", "刘慈欣", "硬科幻", "热度"],
        highlights: "刘慈欣IP改编，硬科幻，视觉震撼",
        ranking: { hot: 3, rising: 6, classic: 4 },
        trend: [8.5, 8.6, 8.7, 8.8, 8.9, 8.9, 8.9, 8.9, 8.9, 8.9]
    },
    {
        id: 24,
        title: "梦华录",
        platform: ["yidong"],
        platformName: ["移动高清"],
        rating: 8.6,
        ratingValue: 8600,
        ratingChange: 2.0,
        viewership: 2980,
        episodes: 40,
        genre: "古装言情",
        director: "杨阳",
        releaseDate: "2022-06-02",
        actors: ["刘亦菲", "陈晓", "柳岩", "林允"],
        description: "宋代女性的创业故事，友情与爱情的交织。本剧以宋代为背景，讲述了女性的创业历程，展现了古代女性的智慧与勇气，服化道精美考究，为观众呈现了一个真实的宋代世界，是一部兼具历史感与女性力量的佳作。",
        poster: "menghualu",
        keywords: ["古装", "刘亦菲", "陈晓", "宋代", "女性"],
        highlights: "宋代女性创业，颜值在线，服化道精",
        ranking: { hot: 7, rising: 11, classic: 18 },
        trend: [8.2, 8.3, 8.4, 8.5, 8.6, 8.6, 8.6, 8.6, 8.6, 8.6]
    },
    // 综艺节目数据
    {
        id: 25,
        title: "奔跑吧 第9季",
        contentType: "zong_yi",
        platform: ["iqiyi"],
        platformName: ["爱奇艺"],
        rating: 7.8,
        ratingValue: 7800,
        ratingChange: 1.2,
        viewership: 4580,
        episodes: 12,
        genre: "综艺",
        director: "姚译添",
        releaseDate: "2025-01-10",
        actors: ["李晨", "郑恺", "沙溢", "白鹿", "范丞丞", "宋雨琦", "张真源", "李昀锐"],
        description: "奔跑吧兄弟第九季，全新旅程开启。本季成员们将踏上丝绸之路的冒险之旅，在各种挑战中展现团队精神，传递正能量。",
        poster: "pao_ba",
        keywords: ["综艺", "真人秀", "李晨", "郑恺", "白鹿", "范丞丞"],
        highlights: "经典综艺，明星阵容，搞笑互动",
        ranking: { hot: 1, rising: 2, classic: 15 },
        trend: [7.2, 7.3, 7.5, 7.6, 7.7, 7.8, 7.8, 7.8, 7.8, 7.8]
    },
    {
        id: 26,
        title: "王牌对王牌 第9季",
        contentType: "zong_yi",
        platform: ["iqiyi"],
        platformName: ["爱奇艺"],
        rating: 7.5,
        ratingValue: 7500,
        ratingChange: 0.8,
        viewership: 3850,
        episodes: 12,
        genre: "综艺",
        director: "吴彤",
        releaseDate: "2025-02-15",
        actors: ["沈涛", "谢娜", "沈腾", "关晓彤", "沙溢", "杨迪", "宋亚轩"],
        description: "王牌对王牌第九季，王牌家族再次集结。本季将带来更多惊喜和欢乐，各路明星嘉宾齐聚一堂，游戏比拼精彩纷呈。",
        poster: "wang_pai",
        keywords: ["综艺", "游戏", "沈腾", "谢娜", "沙溢", "宋亚轩"],
        highlights: "王牌家族，游戏竞技，爆笑综艺",
        ranking: { hot: 2, rising: 3, classic: 18 },
        trend: [7.0, 7.1, 7.2, 7.3, 7.4, 7.5, 7.5, 7.5, 7.5, 7.5]
    },
    {
        id: 27,
        title: "最强大脑 第13季",
        contentType: "zong_yi",
        platform: ["iqiyi"],
        platformName: ["爱奇艺"],
        rating: 8.0,
        ratingValue: 8000,
        ratingChange: 1.5,
        viewership: 2200,
        episodes: 13,
        genre: "综艺",
        director: "王培杰",
        releaseDate: "2026-01-08",
        actors: ["蒋昌建", "水哥", "王昱珩"],
        description: "最强大脑第十三季，天才选手云集。本季将带来更烧脑的挑战，展现人类智慧的无穷魅力，科学竞技精彩纷呈。",
        poster: "zui_qiang",
        keywords: ["综艺", "智力", "科学", "烧脑"],
        highlights: "智力竞技，科学挑战，脑力比拼",
        ranking: { hot: 3, rising: 1, classic: 12 },
        trend: [7.5, 7.6, 7.7, 7.8, 7.9, 8.0, 8.0, 8.0, 8.0, 8.0]
    },
    {
        id: 28,
        title: "哈哈哈哈哈 第5季",
        contentType: "zong_yi",
        platform: ["iqiyi"],
        platformName: ["爱奇艺"],
        rating: 7.6,
        ratingValue: 7600,
        ratingChange: -0.5,
        viewership: 3200,
        episodes: 10,
        genre: "综艺",
        director: "李琳",
        releaseDate: "2025-10-20",
        actors: ["邓超", "陈赫", "范志毅", "王勉", "敖瑞鹏", "任重"],
        description: "哈哈哈哈哈第五季，快乐旅程继续。本季将前往更多美丽的地方，体验不同的生活方式，传递快乐和正能量。",
        poster: "hahaha",
        keywords: ["综艺", "旅行", "邓超", "陈赫", "范志毅"],
        highlights: "旅行综艺，搞笑互动，明星阵容",
        ranking: { hot: 4, rising: 8, classic: 20 },
        trend: [7.8, 7.7, 7.6, 7.6, 7.6, 7.6, 7.6, 7.6, 7.6, 7.6]
    },
    {
        id: 29,
        title: "种地吧 第2季",
        contentType: "zong_yi",
        platform: ["iqiyi"],
        platformName: ["爱奇艺"],
        rating: 9.1,
        ratingValue: 9100,
        ratingChange: 2.3,
        viewership: 1850,
        episodes: 15,
        genre: "综艺",
        director: "杨长岭",
        releaseDate: "2024-03-15",
        actors: ["蒋敦豪", "鹭卓", "李耕耘", "李昊", "赵一博", "卓沅", "赵小童"],
        description: "种地吧第二季，少年们回归田园。本季将继续展现真实的农业劳动，传递劳动精神和青春力量，温暖治愈。",
        poster: "zhong_di",
        keywords: ["综艺", "田园", "劳动", "治愈", "青春"],
        highlights: "田园生活，真实劳动，青春力量",
        ranking: { hot: 5, rising: 1, classic: 8 },
        trend: [8.5, 8.6, 8.7, 8.8, 8.9, 9.0, 9.1, 9.1, 9.1, 9.1]
    }
];

// 平台图标映射
const platformIcons = {
    yidong: "fas fa-mobile-alt",
    iqiyi: "fas fa-play-circle",
    youku: "fas fa-video",
    tencent: "fab fa-tencent-weibo",
    mgtv: "fas fa-fire",
    xiaomi: "fas fa-tv",
    huawei: "fas fa-tv",
    skyworth: "fas fa-tv",
    hisense: "fas fa-tv"
};

// 平台颜色映射
const platformColors = {
    yidong: "#00b5e2",
    iqiyi: "#00a1d6",
    youku: "#eb1a1d",
    tencent: "#00a1d6",
    mgtv: "#ff6900",
    xiaomi: "#ff5722",
    huawei: "#1a237e",
    skyworth: "#ffd700",
    hisense: "#007acc"
};

// 获取所有平台
function getPlatforms() {
    return ["all", "yidong", "iqiyi", "youku", "tencent", "mgtv", "xiaomi", "huawei", "skyworth", "hisense"];
}

// 获取平台名称
function getPlatformName(platform) {
    const platformMap = {
        all: "全部平台",
        yidong: "移动高清",
        iqiyi: "爱奇艺",
        youku: "优酷",
        tencent: "腾讯视频",
        mgtv: "芒果TV",
        xiaomi: "小米电视",
        huawei: "华为电视",
        skyworth: "创维",
        hisense: "海信"
    };
    return platformMap[platform] || platform;
}

// 根据平台筛选电视剧（支持多平台）
function filterShowsByPlatform(platform) {
    if (platform === "all") {
        return [...tvShows];
    }
    return tvShows.filter(show => {
        // platform 现在是数组，需要检查是否包含指定平台
        return Array.isArray(show.platform) && show.platform.includes(platform);
    });
}

// 根据内容类型筛选
function filterShowsByContentType(contentType) {
    if (contentType === "all") {
        return [...tvShows];
    }
    return tvShows.filter(show => {
        // contentType 可能不存在，默认为电视剧
        const showType = show.contentType || "dian_shi_ju";
        return showType === contentType;
    });
}

// 根据平台和内容类型筛选
function filterShowsByPlatformAndContentType(platform, contentType) {
    let shows = filterShowsByPlatform(platform);
    shows = shows.filter(show => {
        const showType = show.contentType || "dian_shi_ju";
        return showType === contentType || contentType === "all";
    });
    return shows;
}

// 根据排名类型获取排序后的电视剧
function getSortedShowsByRank(type) {
    return [...tvShows].sort((a, b) => {
        return a.ranking[type] - b.ranking[type];
    });
}

// 根据评分排序
function getSortedShowsByRating() {
    return [...tvShows].sort((a, b) => b.ratingValue - a.ratingValue);
}

// 搜索电视剧
function searchShows(query) {
    const lowerQuery = query.toLowerCase();
    return tvShows.filter(show =>
        show.title.toLowerCase().includes(lowerQuery) ||
        show.genre.toLowerCase().includes(lowerQuery) ||
        show.actors.some(actor => actor.toLowerCase().includes(lowerQuery)) ||
        show.director.toLowerCase().includes(lowerQuery)
    );
}

// 生成模拟收视率数据
function generateViewershipData(showId) {
    const show = tvShows.find(s => s.id === showId);
    if (!show) return [];

    const data = [];
    const now = new Date();
    for (let i = 9; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const baseViews = 10000;
        const peakMultiplier = Math.sin(i * Math.PI / 10) * 0.5 + 1;
        const randomFactor = Math.random() * 0.2 + 0.9;
        const views = Math.floor(baseViews * peakMultiplier * randomFactor * (show.ratingValue / 10000));
        data.push({
            date: date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
            views: views
        });
    }
    return data;
}

// 生成模拟平台数据
function generatePlatformData() {
    const platforms = getPlatforms().slice(1); // 排除 'all'
    const labels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

    const datasets = platforms.map((platform, index) => {
        const platformShows = filterShowsByPlatform(platform);
        const colorValues = [
            'rgba(0, 161, 214, 0.8)',   // 爱奇艺
            'rgba(235, 26, 29, 0.8)',    // 优酷
            'rgba(0, 161, 214, 0.8)',    // 腾讯
            'rgba(255, 105, 0, 0.8)'     // 芒果
        ];

        return {
            label: getPlatformName(platform),
            data: labels.map(() => {
                const base = Math.random() * 50 + 50;
                const multiplier = platformShows.length * 0.5;
                return Math.floor(base * multiplier);
            }),
            backgroundColor: colorValues[index],
            borderColor: colorValues[index].replace('0.8', '1'),
            borderWidth: 2
        };
    });

    return { labels, datasets };
}

// 获取上升趋势的电视剧
function getRisingShows() {
    return [...tvShows]
        .filter(show => show.ratingChange > 0)
        .sort((a, b) => b.ratingChange - a.ratingChange)
        .slice(0, 10);
}

// 获取下降趋势的电视剧
function getDecliningShows() {
    return [...tvShows]
        .filter(show => show.ratingChange < 0)
        .sort((a, b) => a.ratingChange - b.ratingChange)
        .slice(0, 10);
}

// 中国省份列表
const provinces = [
    { code: 'all', name: '全国', region: 'all' },
    // 华北地区
    { code: 'beijing', name: '北京', region: 'huabei' },
    { code: 'tianjin', name: '天津', region: 'huabei' },
    { code: 'hebei', name: '河北', region: 'huabei' },
    { code: 'shanxi', name: '山西', region: 'huabei' },
    { code: 'neimenggu', name: '内蒙古', region: 'huabei' },
    // 东北地区
    { code: 'liaoning', name: '辽宁', region: 'dongbei' },
    { code: 'jilin', name: '吉林', region: 'dongbei' },
    { code: 'heilongjiang', name: '黑龙江', region: 'dongbei' },
    // 华东地区
    { code: 'shanghai', name: '上海', region: 'huadong' },
    { code: 'jiangsu', name: '江苏', region: 'huadong' },
    { code: 'zhejiang', name: '浙江', region: 'huadong' },
    { code: 'anhui', name: '安徽', region: 'huadong' },
    { code: 'fujian', name: '福建', region: 'huadong' },
    { code: 'jiangxi', name: '江西', region: 'huadong' },
    { code: 'shandong', name: '山东', region: 'huadong' },
    // 华中地区
    { code: 'henan', name: '河南', region: 'huazhong' },
    { code: 'hubei', name: '湖北', region: 'huazhong' },
    { code: 'hunan', name: '湖南', region: 'huazhong' },
    // 华南地区
    { code: 'guangdong', name: '广东', region: 'huanan' },
    { code: 'guangxi', name: '广西', region: 'huanan' },
    { code: 'hainan', name: '海南', region: 'huanan' },
    // 西南地区
    { code: 'chongqing', name: '重庆', region: 'xinan' },
    { code: 'sichuan', name: '四川', region: 'xinan' },
    { code: 'guizhou', name: '贵州', region: 'xinan' },
    { code: 'yunnan', name: '云南', region: 'xinan' },
    { code: 'xizang', name: '西藏', region: 'xinan' },
    // 西北地区
    { code: 'shaanxi', name: '陕西', region: 'xibei' },
    { code: 'gansu', name: '甘肃', region: 'xibei' },
    { code: 'qinghai', name: '青海', region: 'xibei' },
    { code: 'ningxia', name: '宁夏', region: 'xibei' },
    { code: 'xinjiang', name: '新疆', region: 'xibei' }
];

// 为每部电视剧添加省份收视数据
function initializeProvinceData() {
    tvShows.forEach(show => {
        if (!show.provinceData) {
            show.provinceData = {};
            // 为每个省份生成收视数据
            provinces.filter(p => p.code !== 'all').forEach(province => {
                const baseRating = show.rating + (Math.random() - 0.5) * 0.5;
                const provinceRating = Math.max(7.0, Math.min(9.9, baseRating));
                const ratingValue = Math.round(provinceRating * 1000);

                // 生成该省份的排名数据
                const provinceRanking = {
                    hot: Math.max(1, show.ranking.hot + Math.floor((Math.random() - 0.5) * 5)),
                    rising: Math.max(1, show.ranking.rising + Math.floor((Math.random() - 0.5) * 5)),
                    classic: Math.max(1, show.ranking.classic + Math.floor((Math.random() - 0.5) * 5))
                };

                show.provinceData[province.code] = {
                    rating: Math.round(provinceRating * 10) / 10,
                    ratingValue: ratingValue,
                    ratingChange: (Math.random() - 0.5) * 5,
                    ranking: provinceRanking,
                    viewership: Math.floor(Math.random() * 1000000 + 500000)
                };
            });
        }
    });
}

// 获取所有省份
function getProvinces() {
    return provinces;
}

// 按地区获取省份
function getProvincesByRegion(region) {
    if (region === 'all') {
        return provinces;
    }
    return provinces.filter(p => p.region === region);
}

// 获取省份名称
function getProvinceName(code) {
    const province = provinces.find(p => p.code === code);
    return province ? province.name : code;
}

// 获取地区名称
function getRegionName(regionCode) {
    const regionNames = {
        'all': '全国',
        'huabei': '华北地区',
        'dongbei': '东北地区',
        'huadong': '华东地区',
        'huazhong': '华中地区',
        'huanan': '华南地区',
        'xinan': '西南地区',
        'xibei': '西北地区'
    };
    return regionNames[regionCode] || regionCode;
}

// 获取电视剧在特定省份的数据
function getShowProvinceData(showId, provinceCode) {
    const show = tvShows.find(s => s.id === showId);
    if (!show) return null;

    // 如果是全国，返回原始数据
    if (provinceCode === 'all') {
        return {
            rating: show.rating,
            ratingValue: show.ratingValue,
            ratingChange: show.ratingChange,
            ranking: show.ranking,
            viewership: show.ratingValue * 1000
        };
    }

    // 初始化省份数据
    initializeProvinceData();

    // 返回省份特定数据
    return show.provinceData[provinceCode] || null;
}

// 根据省份筛选电视剧（返回带有该省份数据的剧集）
function filterShowsByProvince(provinceCode) {
    if (provinceCode === 'all') {
        return [...tvShows];
    }

    initializeProvinceData();

    return tvShows.map(show => {
        const provinceData = show.provinceData[provinceCode];
        if (!provinceData) return null;

        // 创建一个带有省份数据的副本
        return {
            ...show,
            rating: provinceData.rating,
            ratingValue: provinceData.ratingValue,
            ratingChange: provinceData.ratingChange,
            ranking: provinceData.ranking,
            viewership: provinceData.viewership,
            originalShow: show // 保留原始数据引用
        };
    }).filter(show => show !== null);
}

// 根据省份获取排序后的电视剧
function getSortedShowsByProvinceAndRank(provinceCode, type) {
    const shows = filterShowsByProvince(provinceCode);
    return [...shows].sort((a, b) => {
        return a.ranking[type] - b.ranking[type];
    });
}

// 演员数据库
const actorsDatabase = {
    "胡歌": {
        name: "胡歌",
        avatar: "https://ui-avatars.com/api/?name=%E8%83%A1%E6%AD%8C&background=667eea&color=fff&size=200",
        birthDate: "1982年9月20日",
        birthPlace: "上海市",
        occupation: "演员、歌手",
        agency: "唐人影视",
        description: "中国内地影视男演员、流行乐歌手，毕业于上海戏剧学院表演系。2005年因在电视剧《仙剑奇侠传》中成功塑造了李逍遥一角而成名。",
        awards: ["白玉兰奖最佳男主角", "金鹰奖观众喜爱的男演员", "华鼎奖中国百强电视剧最佳男主角"],
        works: ["繁花", "琅琊榜", "伪装者", "仙剑奇侠传", "神话", "轩辕剑", "风中奇缘"]
    },
    "马伊琍": {
        name: "马伊琍",
        avatar: "https://ui-avatars.com/api/?name=%E9%A9%AC%E4%BC%8A%E7%90%8D&background=764ba2&color=fff&size=200",
        birthDate: "1976年6月29日",
        birthPlace: "上海市",
        occupation: "演员",
        agency: "海清影视",
        description: "中国内地女演员，1998年毕业于上海戏剧学院。以扎实的演技和低调的作风著称，是实力派女演员代表之一。",
        awards: ["白玉兰奖最佳女主角", "金鹰奖观众喜爱的女演员", "国剧盛典年度观众喜爱女演员"],
        works: ["繁花", "我的前半生", "剃刀边缘", "北上广不相信眼泪", "爱情公寓", "奋斗"]
    },
    "唐嫣": {
        name: "唐嫣",
        avatar: "https://ui-avatars.com/api/?name=%E5%94%90%E5%AB%A3&background=ff6b6b&color=fff&size=200",
        birthDate: "1983年12月6日",
        birthPlace: "上海市",
        occupation: "演员、歌手",
        agency: "唐嫣工作室",
        description: "中国内地女演员、歌手，毕业于中央戏剧学院表演系。因出演《仙剑奇侠传三》紫萱一角而走红，以甜美的形象著称。",
        awards: ["金鹰奖观众喜爱的女演员", "华鼎奖中国百强电视剧最佳女演员", "国剧盛典年度十大女演员"],
        works: ["繁花", "锦绣未央", "克拉恋人", "金玉良缘", "仙剑奇侠传三", "夏家三千金"]
    },
    "辛芷蕾": {
        name: "辛芷蕾",
        avatar: "https://ui-avatars.com/api/?name=%E8%BE%9B%E8%8A%B7%E8%95%BE&background=11998e&color=fff&size=200",
        birthDate: "1986年2月28日",
        birthPlace: "黑龙江省鹤岗市",
        occupation: "演员",
        agency: "辛芷蕾工作室",
        description: "中国内地女演员，毕业于中央戏剧学院。以独特的气质和扎实的演技在演艺圈占有一席之地，被称为高级脸代表。",
        awards: [],
        works: ["繁花", "恋爱先生", "如懿传", "庆余年", "拥抱星星的月亮", "长江图"]
    },
    "张若昀": {
        name: "张若昀",
        avatar: "https://ui-avatars.com/api/?name=%E5%BC%A0%E8%8B%A5%E6%98%80&background=38ef7d&color=fff&size=200",
        birthDate: "1988年8月24日",
        birthPlace: "北京市",
        occupation: "演员",
        agency: "张若昀工作室",
        description: "中国内地男演员，毕业于北京电影学院。凭借《庆余年》中范闲一角广受好评，是新生代实力派演员代表。",
        awards: ["国剧盛典年度演技突破男演员", "腾讯视频星光大赏年度观众认可演员"],
        works: ["庆余年第二季", "庆余年", "麻雀", "法医秦明", "雪中悍刀行", "警察荣誉"]
    },
    "李沁": {
        name: "李沁",
        avatar: "https://ui-avatars.com/api/?name=%E6%9D%8E%E6%B2%81&background=4facfe&color=fff&size=200",
        birthDate: "1990年9月27日",
        birthPlace: "江苏省苏州市",
        occupation: "演员",
        agency: "李沁工作室",
        description: "中国内地女演员，毕业于上海戏剧学院戏曲表演专业。以清纯甜美的形象和扎实的演技著称。",
        awards: ["国剧盛典年度新锐女演员", "华鼎奖中国百强电视剧最佳新锐女演员"],
        works: ["庆余年第二季", "庆余年", "楚乔传", "锦绣南歌", "红楼梦", "璀璨人生"]
    },
    "陈道明": {
        name: "陈道明",
        avatar: "https://ui-avatars.com/api/?name=%E9%99%88%E9%81%93%E6%98%8E&background=667eea&color=fff&size=200",
        birthDate: "1955年4月26日",
        birthPlace: "天津市",
        occupation: "演员、导演",
        agency: "中国电视剧制作中心",
        description: "中国内地男演员、导演，国家一级演员。是中国影视界的老戏骨，以精湛的演技和高尚的艺德著称。",
        awards: ["金鸡奖最佳男主角", "百花奖最佳男主角", "华表奖优秀男演员", "白玉兰奖最佳男主角"],
        works: ["庆余年第二季", "庆余年", "康熙王朝", "楚汉传奇", "围城", "我的1919"]
    },
    "吴刚": {
        name: "吴刚",
        avatar: "https://ui-avatars.com/api/?name=%E5%90%B4%E5%88%9A&background=f093fb&color=fff&size=200",
        birthDate: "1962年12月9日",
        birthPlace: "北京市",
        occupation: "演员",
        agency: "北京人民艺术剧院",
        description: "中国内地男演员，国家一级演员，北京人民艺术剧院演员。以饰演正面角色和反派角色都游刃有余著称。",
        awards: ["白玉兰奖最佳男主角", "金鸡奖最佳男配角", "百花奖最佳男配角"],
        works: ["庆余年第二季", "庆余年", "人民的名义", "战狼2", "狂飙", "破冰行动"]
    },
    "吴谨言": {
        name: "吴谨言",
        avatar: "https://ui-avatars.com/api/?name=%E5%90%B4%E8%B0%A8%E8%A8%81&background=ff5722&color=fff&size=200",
        birthDate: "1990年3月26日",
        birthPlace: "北京市",
        occupation: "演员",
        agency: "欢娱影视",
        description: "中国内地女演员，毕业于北京电影学院。凭借《延禧攻略》中魏璎珞一角一炮而红。",
        awards: ["华鼎奖中国古装题材电视剧最佳女演员", "国剧盛典年度新锐女演员"],
        works: ["墨雨云间", "延禧攻略", "皓镧传", "幸福还会来敲门", "尚食"]
    },
    "王星越": {
        name: "王星越",
        avatar: "https://ui-avatars.com/api/?name=%E7%8E%8B%E6%98%9F%E8%B6%8A&background=00b5e2&color=fff&size=200",
        birthDate: "2002年3月5日",
        birthPlace: "湖南省邵阳市",
        occupation: "演员",
        agency: "欢娱影视",
        description: "中国内地男演员，中央戏剧学院表演系在读。新生代演员中的人气小生。",
        awards: [],
        works: ["墨雨云间", "周生如故", "宁安如梦", "公子倾城"]
    },
    "赵露思": {
        name: "赵露思",
        avatar: "https://ui-avatars.com/api/?name=%E8%B5%B5%E9%9C%B2%E6%80%9D&background=ffd700&color=333&size=200",
        birthDate: "1998年11月9日",
        birthPlace: "四川省成都市",
        occupation: "演员",
        agency: "赵露思工作室",
        description: "中国内地女演员，毕业于明道大学。以甜美的形象和自然的演技获得观众喜爱，是新生代小花中的佼佼者。",
        awards: ["国剧盛典年度新锐女演员", "微博之夜年度潜力演员"],
        works: ["神隐", "星汉灿烂", "且试天下", "偷偷藏不住", "长歌行"]
    },
    "王安宇": {
        name: "王安宇",
        avatar: "https://ui-avatars.com/api/?name=%E7%8E%8B%E5%AE%89%E5%AE%87&background=764ba2&color=fff&size=200",
        birthDate: "1998年3月1日",
        birthPlace: "浙江省衢州市",
        occupation: "演员、歌手",
        agency: "王安宇工作室",
        description: "中国内地男演员、歌手，毕业于浙江传媒学院。新生代演员中的潜力股。",
        awards: [],
        works: ["神隐", "梦华录", "陪你逐风飞翔", "君九龄", "山海情"]
    },
    "赵丽颖": {
        name: "赵丽颖",
        avatar: "https://ui-avatars.com/api/?name=%E8%B5%B5%E4%B8%BD%E9%A2%96&background=ff6b6b&color=fff&size=200",
        birthDate: "1987年10月16日",
        birthPlace: "河北省廊坊市",
        occupation: "演员",
        agency: "和颂传媒",
        description: "中国内地女演员，以甜美的形象和扎实的演技著称，是中国最具影响力的女演员之一。",
        awards: ["金鹰奖观众喜爱的女演员", "华鼎奖中国百强电视剧最佳女演员", "白玉兰奖最佳女主角"],
        works: ["与凤行", "知否知否应是绿肥红瘦", "楚乔传", "花千骨", "杉杉来了", "陆贞传奇"]
    },
    "林更新": {
        name: "林更新",
        avatar: "https://ui-avatars.com/api/?name=%E6%9E%97%E6%9B%B4%E6%96%B0&background=667eea&color=fff&size=200",
        birthDate: "1986年2月13日",
        birthPlace: "辽宁省沈阳市",
        occupation: "演员",
        agency: "林更新工作室",
        description: "中国内地男演员，毕业于上海戏剧学院。以幽默风趣的性格和扎实的演技著称。",
        awards: ["华鼎奖中国百强电视剧最佳新锐男演员"],
        works: ["与凤行", "楚乔传", "三生三世十里桃花", "狄仁杰之神都龙王", "西游伏妖篇"]
    },
    "张译": {
        name: "张译",
        avatar: "https://ui-avatars.com/api/?name=%E5%BC%A0%E8%AF%91&background=11998e&color=fff&size=200",
        birthDate: "1978年2月17日",
        birthPlace: "黑龙江省哈尔滨市",
        occupation: "演员",
        agency: "中国人民解放军文工团",
        description: "中国内地男演员，国家一级演员。以精湛的演技和低调的作风著称，是实力派演员代表。",
        awards: ["金鸡奖最佳男主角", "百花奖最佳男主角", "华表奖优秀男演员", "白玉兰奖最佳男主角"],
        works: ["三大队", "狂飙", "我的团长我的团", "士兵突击", "红海行动", "悬崖之上"]
    },
    "魏晨": {
        name: "魏晨",
        avatar: "https://ui-avatars.com/api/?name=%E9%AD%8F%E6%99%A8&background=38ef7d&color=fff&size=200",
        birthDate: "1986年2月22日",
        birthPlace: "四川省成都市",
        occupation: "演员、歌手",
        agency: "魏晨工作室",
        description: "中国内地男演员、歌手，毕业于四川音乐学院。以清新的形象和扎实的演艺功底著称。",
        awards: [],
        works: ["三大队", "八佰", "我和我的家乡", "嫌疑人X的献身", "非凡任务"]
    },
    "张颂文": {
        name: "张颂文",
        avatar: "https://ui-avatars.com/api/?name=%E5%BC%A0%E9%A2%82%E6%96%87&background=f093fb&color=fff&size=200",
        birthDate: "1976年5月10日",
        birthPlace: "广东省韶关市",
        occupation: "演员、导演",
        agency: "张颂文工作室",
        description: "中国内地男演员、导演，毕业于北京电影学院。以扎实的演技和低调的作风著称，是实力派演员代表。",
        awards: ["华鼎奖中国百强电视剧最佳男配角", "金鹰奖观众喜爱的男演员"],
        works: ["狂飙", "隐秘的角落", "风中有朵雨做的云", "扫黑风暴", "心居"]
    },
    "周依然": {
        name: "周依然",
        avatar: "https://ui-avatars.com/api/?name=%E5%91%A8%E4%BE%9D%E7%84%B6&background=4facfe&color=fff&size=200",
        birthDate: "1995年6月21日",
        birthPlace: "重庆市",
        occupation: "演员",
        agency: "周依然工作室",
        description: "中国内地女演员，毕业于北京舞蹈学院。新生代演员中的潜力股。",
        awards: [],
        works: ["我的阿勒泰", "少年的你", "为家", "我们的婚姻"]
    },
    "秦岚": {
        name: "秦岚",
        avatar: "https://ui-avatars.com/api/?name=%E7%A7%A6%E5%AA%9B&background=ff5722&color=fff&size=200",
        birthDate: "1979年7月17日",
        birthPlace: "辽宁省沈阳市",
        occupation: "演员",
        agency: "秦岚工作室",
        description: "中国内地女演员，毕业于沈阳舞蹈学院。以优雅的形象和扎实的演技著称。",
        awards: ["金鹰奖观众喜爱的女演员", "华鼎奖中国百强电视剧最佳女演员"],
        works: ["蜀锦人家", "延禧攻略", "还珠格格3", "又见一帘幽梦", "锦绣未央"]
    },
    "韩东君": {
        name: "韩东君",
        avatar: "https://ui-avatars.com/api/?name=%E9%9F%A9%E4%B8%9C%E5%90%9B&background=00b5e2&color=fff&size=200",
        birthDate: "1992年11月11日",
        birthPlace: "黑龙江省哈尔滨市",
        occupation: "演员",
        agency: "韩东君工作室",
        description: "中国内地男演员，毕业于北京电影学院。新生代演员中的实力派。",
        awards: [],
        works: ["蜀锦人家", "无心法师", "仙剑奇侠传五", "人生若如初相见", "原来你还在这里"]
    },
    "刘宇宁": {
        name: "刘宇宁",
        avatar: "https://ui-avatars.com/api/?name=%E5%88%98%E5%AE%87%E5%AE%81&background=764ba2&color=fff&size=200",
        birthDate: "1990年1月8日",
        birthPlace: "辽宁省大连市",
        occupation: "演员、歌手",
        agency: "刘宇宁工作室",
        description: "中国内地男演员、歌手，从歌手转型演员，以独特的嗓音和扎实的演技获得观众喜爱。",
        awards: [],
        works: ["宁安如梦", "安乐传", "长风渡", "长歌行", "安乐传"]
    },
    "白鹿": {
        name: "白鹿",
        avatar: "https://ui-avatars.com/api/?name=%E7%99%BD%E9%B9%BF&background=ffd700&color=333&size=200",
        birthDate: "1994年9月23日",
        birthPlace: "江苏省常州市",
        occupation: "演员",
        agency: "欢娱影视",
        description: "中国内地女演员，从模特转型演员，以甜美的形象和自然的演技获得观众喜爱。",
        awards: ["华鼎奖中国百强电视剧最佳女演员", "国剧盛典年度新锐女演员"],
        works: ["宁安如梦", "长月烬明", "周生如故", "招摇", "烈火军校"]
    },
    "范伟": {
        name: "范伟",
        avatar: "https://ui-avatars.com/api/?name=%E8%8C%83%E4%BC%9F&background=667eea&color=fff&size=200",
        birthDate: "1964年9月2日",
        birthPlace: "辽宁省沈阳市",
        occupation: "演员",
        agency: "范伟工作室",
        description: "中国内地男演员，国家一级演员。以扎实的演技和幽默的风格著称，是实力派演员代表。",
        awards: ["金鸡奖最佳男主角", "百花奖最佳男主角", "华表奖优秀男演员"],
        works: ["漫长的季节", "我不是药神", "天下无贼", "马大帅", "手机"]
    },
    "秦昊": {
        name: "秦昊",
        avatar: "https://ui-avatars.com/api/?name=%E7%A7%A6%E6%98%8A&background=11998e&color=fff&size=200",
        birthDate: "1978年5月19日",
        birthPlace: "辽宁省沈阳市",
        occupation: "演员",
        agency: "秦昊工作室",
        description: "中国内地男演员，毕业于中央戏剧学院。以扎实的演技和低调的作风著称，是实力派演员代表。",
        awards: ["华鼎奖中国百强电视剧最佳男主角", "国剧盛典年度实力男演员"],
        works: ["漫长的季节", "隐秘的角落", "沙海", "小别离", "我们十五年"]
    },
    "姚晨": {
        name: "姚晨",
        avatar: "https://ui-avatars.com/api/?name=%E5%A7%9A%E6%99%A8&background=f093fb&color=fff&size=200",
        birthDate: "1979年9月20日",
        birthPlace: "福建省泉州市",
        occupation: "演员",
        agency: "姚晨工作室",
        description: "中国内地女演员，毕业于北京电影学院。以扎实的演技和优雅的形象著称，是实力派女演员代表。",
        awards: ["白玉兰奖最佳女主角", "金鹰奖观众喜爱的女演员", "华鼎奖中国百强电视剧最佳女演员"],
        works: ["都挺好", "都挺好", "潜伏", "武林外传", "离婚律师", "找到你"]
    },
    "倪大红": {
        name: "倪大红",
        avatar: "https://ui-avatars.com/api/?name=%E5%80%AA%E5%A4%A7%E7%BA%A2&background=38ef7d&color=fff&size=200",
        birthDate: "1960年4月18日",
        birthPlace: "黑龙江省哈尔滨市",
        occupation: "演员",
        agency: "中国国家话剧院",
        description: "中国内地男演员，国家一级演员。以精湛的演技和深厚的表演功底著称，是老戏骨代表。",
        awards: ["白玉兰奖最佳男配角", "华鼎奖中国百强电视剧最佳男配角"],
        works: ["都挺好", "大明王朝1566", "三国", "都挺好", "战狼2", "北平无战事"]
    },
    "黄磊": {
        name: "黄磊",
        avatar: "https://ui-avatars.com/api/?name=%E9%BB%84%E7%A3%8A&background=4facfe&color=fff&size=200",
        birthDate: "1971年12月6日",
        birthPlace: "江西省南昌市",
        occupation: "演员、导演、教师",
        agency: "黄磊工作室",
        description: "中国内地男演员、导演、教师，毕业于北京电影学院。以扎实的演技和幽默的风格著称。",
        awards: ["白玉兰奖最佳男主角", "金鹰奖观众喜爱的男演员"],
        works: ["小欢喜", "向往的生活", "麻烦家族", "深夜食堂", "极限挑战"]
    },
    "海清": {
        name: "海清",
        avatar: "https://ui-avatars.com/api/?name=%E6%B5%B7%E6%B8%85&background=ff5722&color=fff&size=200",
        birthDate: "1978年1月12日",
        birthPlace: "云南省昆明市",
        occupation: "演员",
        agency: "海清工作室",
        description: "中国内地女演员，毕业于北京电影学院。以接地气的表演风格著称，是实力派女演员代表。",
        awards: ["白玉兰奖最佳女主角", "金鹰奖观众喜爱的女演员", "华鼎奖中国百强电视剧最佳女演员"],
        works: ["小欢喜", "小别离", "媳妇的美好时代", "双面胶", "媳妇的美好宣言"]
    },
    "沙溢": {
        name: "沙溢",
        avatar: "https://ui-avatars.com/api/?name=%E6%B2%99%E6%BA%A2&background=00b5e2&color=fff&size=200",
        birthDate: "1978年2月15日",
        birthPlace: "吉林省长春市",
        occupation: "演员",
        agency: "沙溢工作室",
        description: "中国内地男演员，毕业于中国人民解放军艺术学院戏剧系。以幽默的风格和扎实的演技著称。",
        awards: [],
        works: ["小欢喜", "武林外传", "炊事班的故事", "欢乐饭米粒", "奔跑吧兄弟"]
    },
    "于和伟": {
        name: "于和伟",
        avatar: "https://ui-avatars.com/api/?name=%E4%BA%8E%E5%92%8C%E4%BC%9F&background=764ba2&color=fff&size=200",
        birthDate: "1971年5月25日",
        birthPlace: "辽宁省鞍山市",
        occupation: "演员",
        agency: "于和伟工作室",
        description: "中国内地男演员，国家一级演员。以精湛的演技和深厚的表演功底著称，是实力派演员代表。",
        awards: ["白玉兰奖最佳男主角", "金鹰奖观众喜爱的男演员", "华鼎奖中国百强电视剧最佳男主角"],
        works: ["三体", "觉醒年代", "大军师司马懿之军师联盟", "我是特种兵", "刑警队长"]
    },
    "王凯": {
        name: "王凯",
        avatar: "https://ui-avatars.com/api/?name=%E7%8E%8B%E5%87%AF&background=667eea&color=fff&size=200",
        birthDate: "1982年8月18日",
        birthPlace: "湖北省武汉市",
        occupation: "演员",
        agency: "王凯工作室",
        description: "中国内地男演员，毕业于中央戏剧学院。以帅气的形象和扎实的演技著称，是实力派演员代表。",
        awards: ["白玉兰奖最佳男主角", "金鹰奖观众喜爱的男演员", "华鼎奖中国百强电视剧最佳男主角"],
        works: ["大江大河", "琅琊榜", "伪装者", "欢乐颂", "北平无战事"]
    },
    "杨烁": {
        name: "杨烁",
        avatar: "https://ui-avatars.com/api/?name=%E6%9D%A8%E7%A5%81&background=11998e&color=fff&size=200",
        birthDate: "1978年9月23日",
        birthPlace: "黑龙江省齐齐哈尔市",
        occupation: "演员",
        agency: "杨烁工作室",
        description: "中国内地男演员，毕业于中央戏剧学院。以硬汉形象和扎实的演技著称。",
        awards: [],
        works: ["大江大河", "欢乐颂", "刀客家族的女人", "神犬奇兵", "我是特种兵"]
    },
    "刘亦菲": {
        name: "刘亦菲",
        avatar: "https://ui-avatars.com/api/?name=%E5%88%98%E4%BA%A6%E8%8F%B2&background=ffd700&color=333&size=200",
        birthDate: "1987年8月25日",
        birthPlace: "湖北省武汉市",
        occupation: "演员、歌手",
        agency: "刘亦菲工作室",
        description: "中国内地女演员、歌手，毕业于北京电影学院。以清纯脱俗的形象著称，是中国最具影响力的女演员之一。",
        awards: ["华鼎奖中国百强电视剧最佳女演员", "金鹰奖观众喜爱的女演员"],
        works: ["梦华录", "去有风的地方", "仙剑奇侠传", "神雕侠侣", "天龙八部", "金粉世家"]
    },
    "李现": {
        name: "李现",
        avatar: "https://ui-avatars.com/api/?name=%E6%9D%8E%E7%8E%B0&background=38ef7d&color=fff&size=200",
        birthDate: "1991年10月19日",
        birthPlace: "湖北省荆州市",
        occupation: "演员",
        agency: "李现工作室",
        description: "中国内地男演员，毕业于北京电影学院。以阳光帅气的形象和扎实的演技著称，是新生代实力派演员代表。",
        awards: ["国剧盛典年度青春演艺人气男演员", "微博之夜年度实力演员"],
        works: ["去有风的地方", "亲爱的，热爱的", "河神", "法医秦明", "中国刑警803"]
    },
    "张鲁一": {
        name: "张鲁一",
        avatar: "https://ui-avatars.com/api/?name=%E5%BC%A0%E9%B2%81%E4%B8%80&background=f093fb&color=fff&size=200",
        birthDate: "1980年6月7日",
        birthPlace: "北京市",
        occupation: "演员",
        agency: "张鲁一工作室",
        description: "中国内地男演员，毕业于中央戏剧学院。以精湛的演技和低调的作风著称，是实力派演员代表。",
        awards: ["华鼎奖中国百强电视剧最佳男主角", "国剧盛典年度实力男演员"],
        works: ["三体", "嫌疑人X的献身", "妖猫传", "这个杀手不太冷静", "黄金大劫案"]
    },
    "陈晓": {
        name: "陈晓",
        avatar: "https://ui-avatars.com/api/?name=%E9%99%88%E6%99%93&background=ff5722&color=fff&size=200",
        birthDate: "1987年7月5日",
        birthPlace: "安徽省合肥市",
        occupation: "演员",
        agency: "陈晓工作室",
        description: "中国内地男演员，毕业于中央戏剧学院。以帅气的形象和扎实的演技著称，是新生代实力派演员代表。",
        awards: ["国剧盛典年度新锐男演员", "华鼎奖中国百强电视剧最佳新锐男演员"],
        works: ["梦华录", "陆贞传奇", "神雕侠侣", "天龙八部", "那年花开月正圆", "人生之路"]
    }
};

// 获取演员信息
function getActorInfo(actorName) {
    return actorsDatabase[actorName] || null;
}