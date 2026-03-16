export type WritingTrack = "daily" | "thoughts";

export interface MarginNote {
  title: string;
  content: string;
}

type ParagraphBlock = {
  type: "paragraph";
  text: string;
};

type QuoteBlock = {
  type: "quote";
  text: string;
  source?: string;
};

type HighlightBlock = {
  type: "highlight";
  text: string;
};

type SketchBlock = {
  type: "sketch";
  title: string;
  lines: string[];
  caption?: string;
};

type ExpandableBlock = {
  type: "expandable";
  title: string;
  text: string;
};

export type ArticleBlock =
  | ParagraphBlock
  | QuoteBlock
  | HighlightBlock
  | SketchBlock
  | ExpandableBlock;

export interface StudioArticle {
  slug: string;
  title: string;
  summary: string;
  track: WritingTrack;
  mood: string;
  readTime: number;
  updatedAt: string;
  heroVisual: string;
  heroLabel: string;
  openingLine: string;
  tags: string[];
  marginNotes: MarginNote[];
  blocks: ArticleBlock[];
}

export const studioArticles: StudioArticle[] = [
  {
    slug: "mountain-logic",
    title: "爬一座山的乐趣是什么？",
    summary: "把生活缩成一米宽的阶梯，杂音会自动退场。",
    track: "daily",
    mood: "专注与攀升",
    readTime: 6,
    updatedAt: "2026-03-16",
    heroVisual: "⛰️",
    heroLabel: "Studio Note / Daily",
    openingLine: "当方向只剩眼前那一级台阶，心就从混乱回到现场。",
    tags: ["山路", "专注", "城市逃逸"],
    marginNotes: [
      {
        title: "观察 #01",
        content: "真正的专注不是安排出来的，是被环境逼出来的。",
      },
      {
        title: "观察 #02",
        content: "路窄到只剩一步时，选择焦虑会明显下降。",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: "每一步都是确切的实在的，一步一个台阶。路宽不过一米，左右全是稀疏的不明声响，我几乎没有余力去猜它们来自哪种昆虫或鸟兽。",
      },
      {
        type: "highlight",
        text: "上山这件事的奇妙之处，是它强制你只处理“下一步”。",
      },
      {
        type: "paragraph",
        text: "偶尔遇到下山的人，彼此会交换一个短暂眼神。那一秒里，我们共享同一种同理：谁都知道这条路不好走。",
      },
      {
        type: "quote",
        text: "姐姐，要回家了。——我还没看到日落呢。",
      },
      {
        type: "sketch",
        title: "路线草图",
        lines: ["[起点]───↗", "          ↗↗", "      [补给点]──↗", "                 [山顶]"],
        caption: "路线不一定最短，但每个转弯都可能换一个风景。",
      },
      {
        type: "expandable",
        title: "展开：我真正想爬到什么地方？",
        text: "不是为了打卡，而是为了把“我正在前进”这件事，重新变成可以被身体证明的事实。山顶只是一个借口。",
      },
    ],
  },
  {
    slug: "sea-as-mother",
    title: "海边为什么像一个静音疗愈室",
    summary: "城市里很少有无条件接住你情绪的东西，海是例外。",
    track: "daily",
    mood: "疗愈与回声",
    readTime: 5,
    updatedAt: "2026-03-16",
    heroVisual: "🌊",
    heroLabel: "Studio Note / Daily",
    openingLine: "成年人最难得的奢侈，是被允许毫无逻辑地情绪化。",
    tags: ["海边", "成年人", "倾诉"],
    marginNotes: [
      {
        title: "线索",
        content: "海浪是天然白噪音，会稀释自我攻击。",
      },
      {
        title: "备忘",
        content: "需要的往往不是建议，而是被安静接住。",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: "坐在岩石上，听海浪撞击。背后是间断的人声，上空是偶尔划过的飞机轰鸣。它们把生活拆成许多可承受的小层次。",
      },
      {
        type: "paragraph",
        text: "海和城市水域最大的差别，在于它拒绝停下。它一直在表达自己，撞石头、撞沙滩、撞到我们疲惫的脚踝。",
      },
      {
        type: "highlight",
        text: "人们去海边，不是为了答案，是为了被允许不回答。",
      },
      {
        type: "quote",
        text: "我们可能都在找一个“哑妈妈”——不评判，只抱住。",
      },
      {
        type: "expandable",
        title: "展开：成年人那门“默认沉默课”",
        text: "每个人都知道某些东西很痛，但在公共空间里大家学会点到为止。海的好，是它允许你暂时退课。",
      },
    ],
  },
  {
    slug: "treadmill-button",
    title: "跑步机按钮谜题",
    summary: "同一个机器，在不同人手里像是不同世界。",
    track: "daily",
    mood: "观察与行为学",
    readTime: 4,
    updatedAt: "2026-03-16",
    heroVisual: "🏃",
    heroLabel: "Studio Note / Daily",
    openingLine: "现实经常不是“机器坏了”，而是“我们理解错了接口”。",
    tags: ["健身房", "行为观察", "试错"],
    marginNotes: [
      {
        title: "实验假设",
        content: "多数人遇到阻碍时会优先怀疑硬件，而不是交互逻辑。",
      },
      {
        title: "结论草稿",
        content: "看别人如何失败，本身就是一种说明书。",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: "我上了一台跑步机，长按启动没反应。隔壁小哥也在同样失败。我们都默认：这两台坏了。",
      },
      {
        type: "paragraph",
        text: "半小时里，先后有人接手这两台机器。相同动作，不同顺序，最后都跑了起来。机器没坏，只有我们的按钮认知坏了。",
      },
      {
        type: "sketch",
        title: "失败路径",
        lines: ["长按 ❌", "拔插头 ❌", "再长按 ❌", "拨动模式键 + 长按 ✅"],
      },
      {
        type: "highlight",
        text: "很多“无能为力”都只是流程图里漏了一条分支。",
      },
      {
        type: "expandable",
        title: "展开：为什么这件小事让我记很久？",
        text: "因为它提醒我：别急着给现实下诊断，先扩大一下操作空间。",
      },
    ],
  },
  {
    slug: "wusuo-wei",
    title: "无所谓",
    summary: "不是麻木，而是允许自己跌倒之后再决定如何继续。",
    track: "thoughts",
    mood: "松弛与底气",
    readTime: 5,
    updatedAt: "2026-03-16",
    heroVisual: "🪶",
    heroLabel: "Studio Note / Thoughts",
    openingLine: "真正的“无所谓”不是摆烂，是不再把每次跌倒当判决书。",
    tags: ["底气", "生命感", "韧性"],
    marginNotes: [
      {
        title: "注释",
        content: "把“必须立刻振作”从人生准则里删掉。",
      },
      {
        title: "警告",
        content: "逞强常被误认成成熟，但它会消耗恢复速度。",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: "人生不过是走一段路，磕磕绊绊地走。有时咕咚一下摔在地上，不必急着假装潇洒地拍拍灰尘。",
      },
      {
        type: "quote",
        text: "真伤了也可以打急救电话，喊一声身边的人。",
      },
      {
        type: "paragraph",
        text: "我们总被教育要体面，但真正救命的是承认痛感，承认当下需要帮助。",
      },
      {
        type: "highlight",
        text: "所谓底气，有时只是敢说一句：现在不行，但我会慢慢好。",
      },
      {
        type: "expandable",
        title: "展开：如果最后走到荒野尽头",
        text: "那也不是失败。那只是完整地感知：这就是我走过的全部路。终点不再是威胁，而是确认。",
      },
    ],
  },
  {
    slug: "small-town-consumption",
    title: "小镇消费力的侧写",
    summary: "住房压力小、生活成本低时，消费决策会更敢。",
    track: "thoughts",
    mood: "社会观察",
    readTime: 3,
    updatedAt: "2026-03-16",
    heroVisual: "🛵",
    heroLabel: "Studio Note / Thoughts",
    openingLine: "消费欲望从来不是单独变量，它是被生活结构推出来的。",
    tags: ["小镇青年", "消费结构", "现实经济"],
    marginNotes: [
      {
        title: "假设",
        content: "当“生存型储蓄”压力下降，体验型消费自然上升。",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: "小镇青年常被误判为冲动消费群体，但如果买房压力不在他们这一代，结论就会变得完全不同。",
      },
      {
        type: "paragraph",
        text: "生活花销可控时，花钱不再是冒险，而是补偿。某种程度上，他们是在购买掌控感。",
      },
      {
        type: "highlight",
        text: "消费不是性格缺陷，它常常是结构性处境的语言。",
      },
    ],
  },
  {
    slug: "sentence-of-courage",
    title: "我想练习一句“没什么大不了”",
    summary: "真正想拥有的不是财富，而是表达自由。",
    track: "thoughts",
    mood: "价值选择",
    readTime: 3,
    updatedAt: "2026-03-16",
    heroVisual: "🗝️",
    heroLabel: "Studio Note / Thoughts",
    openingLine: "我在意的底气，不是银行卡数字，而是说话时心跳不失控。",
    tags: ["表达", "底气", "独立思考"],
    marginNotes: [
      {
        title: "关键句",
        content: "从“我怕说错”到“我愿意承担表达后果”。",
      },
    ],
    blocks: [
      {
        type: "quote",
        text: "我的一生，不是追求从贫穷到富有的底气，是说出一句句没什么大不了的底气。",
      },
      {
        type: "paragraph",
        text: "很多人把成长理解成“更会闭嘴”。我更愿意把成长定义成：更知道什么时候应该开口。",
      },
      {
        type: "expandable",
        title: "展开：为什么这句话很难",
        text: "因为它意味着你要放弃讨好共识。每次表达都可能损失一点被喜欢的概率，但换来一点更真实的自我。",
      },
    ],
  },
  {
    slug: "beef-and-rice",
    title: "吃一碟小炒黄牛肉的过程",
    summary: "一盘食堂小炒，也能拍出一部微型生存纪录片。",
    track: "daily",
    mood: "幽默与烟火",
    readTime: 4,
    updatedAt: "2026-03-16",
    heroVisual: "🥢",
    heroLabel: "Studio Note / Daily",
    openingLine: "夹菜时的策略，和成年人管理欲望的方式很像。",
    tags: ["食堂", "细节观察", "日常哲学"],
    marginNotes: [
      {
        title: "侧记",
        content: "牛肉稀缺时，西芹自动升级成节奏控制器。",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: "最先被夹走的是面上的牛肉，动作迅速，像抢占先机。随后就进入在红油里考古的阶段。",
      },
      {
        type: "paragraph",
        text: "躲开青红辣椒，拨开西芹，寻找躲在边角的肉碎。米饭和耐心必须一起管理，不然整盘菜会失去秩序。",
      },
      {
        type: "highlight",
        text: "人在资源稀缺时，连夹菜都会出现策略学。",
      },
      {
        type: "sketch",
        title: "夹菜路径",
        lines: ["牛肉区 → 红油区 → 辣椒遮挡区", "      ↘ 西芹补位 ↗", "      [一口饭收束]"],
      },
    ],
  },
];

export const dailyArticles = studioArticles.filter((article) => article.track === "daily");
export const thoughtArticles = studioArticles.filter((article) => article.track === "thoughts");

export function getArticleBySlug(slug: string) {
  return studioArticles.find((article) => article.slug === slug);
}

export const studioRooms = [
  {
    id: "lab",
    label: "Lab",
    subtitle: "工作台",
    href: "/",
    icon: "🧪",
  },
  {
    id: "notes",
    label: "Notes",
    subtitle: "日常记录",
    href: "/daily",
    icon: "🗒️",
  },
  {
    id: "tools",
    label: "Tools",
    subtitle: "实用工具",
    href: "/clipboard",
    icon: "🧰",
  },
  {
    id: "play",
    label: "Play",
    subtitle: "小游戏",
    href: "/game",
    icon: "🎮",
  },
  {
    id: "archive",
    label: "Archive",
    subtitle: "碎片档案",
    href: "/thoughts",
    icon: "🗂️",
  },
  {
    id: "about",
    label: "About",
    subtitle: "创作者",
    href: "/#about-room",
    icon: "🛰️",
  },
] as const;

export const nowStatus = {
  title: "Now",
  subtitle: "正在进行中的版本",
  lines: [
    "把博客当成一个持续迭代的个人实验室。",
    "写作主题：城市情绪、成长误差、微型观察。",
    "目前在学：更节制的表达 + 更大胆的界面尝试。",
  ],
};

export const thinkingSignals = [
  "如果焦虑是信息，不是敌人，那我该如何读取它？",
  "表达是不是一种可以训练的体能？",
  "人为什么会把“体面”误认为“成熟”？",
  "越是工具化的时代，越需要非功利的审美空间。",
];

export const recentExperiments = [
  {
    title: "Failure Log v1",
    detail: "记录这周3个判断失误，并附复盘。",
    status: "进行中",
  },
  {
    title: "随机灵感按钮",
    detail: "每次访问都从碎片池里抽一条线索。",
    status: "已上线",
  },
  {
    title: "慢读排版试验",
    detail: "通过留白和节奏降低长文阅读疲劳。",
    status: "持续优化",
  },
];

export const tinyIdeas = [
  "把网页的 hover 设计成“犹豫一下再显现”。",
  "给每篇文章附一段“写作时的天气”。",
  "做一个“今天不想被建议”开关。",
  "用节点图展示文章之间的隐性关联。",
  "开放一页“未完成草稿博物馆”。",
];

export const bookmarkShelf = [
  {
    title: "A List Apart",
    note: "关于前端与设计思考的经典站点。",
    href: "https://alistapart.com",
  },
  {
    title: "Are.na",
    note: "灵感收集和非线性知识整理。",
    href: "https://www.are.na",
  },
  {
    title: "The Creative Independent",
    note: "创作者访谈与工作方法。",
    href: "https://thecreativeindependent.com",
  },
];

export const failureLog = [
  "把“高效”误当成“有意义”，结果写作空心化。",
  "一次性设计太满，忘记给用户留呼吸区。",
  "担心不被理解而删掉最真实的句子。",
];
