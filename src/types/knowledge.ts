// ============================================================================
// 基础枚举与通用约定
// ============================================================================

/** 三大考研科目标识 */
export type SubjectId = 'nursing_308' | 'politics_101' | 'english_201';

/**
 * 支持“挖空默背”的文本约定：
 * 凡用双大括号包裹的片段（如 "持续低流量吸氧 {{1-2 L/min}}"），
 * 阅读模式下高亮显示，开启默背模式后自动渲染为点击可揭晓的遮罩块。
 */
export type ClozeText = string;

/** 视觉语义配色规范（全应用统一，降低记忆负荷） */
export type HighlightStyle =
  | 'default' // 常规要点
  | 'green'   // 金标准 / 首选治疗 / 标志性表现 / 正确踩分词
  | 'blue'    // 数值 / 公式 / 时间节点 / 临界值
  | 'red'     // 禁忌 / 严禁 / 高危并发症 / 失分陷阱
  | 'amber';  // 大白话速懂 / 口诀 / 技巧提示

/** 跨章节横向聚合用的标准专题标签（用于自动生成“全库禁忌榜”等超级视图） */
export type AggregationTag =
  | '禁忌红线'
  | '必背数值'
  | '临床卧位'
  | '急救首选'
  | '管道护理'
  | '计算公式'
  | '高频简答'
  | '易混鉴别'
  | '信号词'
  | '历史时间线'
  | '土地政策'
  | '作文模板'
  | '阅读避坑'
  | (string & {});

/** 独立警示项（全库所有卡片的 warnings 会自动汇总进“考前禁忌红榜”） */
export interface WarningItem {
  id: string;
  /** 警示内容（支持挖空，例如："肝性脑病{{禁用肥皂水}}灌肠"） */
  text: ClozeText;
  /** 背后机制或后果（如："碱性液增加肠道氨吸收，加重肝性脑病"） */
  reason?: string;
  /** critical = 绝对红线/一错即挂；caution = 易错细节/注意项 */
  severity: 'critical' | 'caution';
}

/** 独立数值/公式项（用于自动汇总进“308 必背数值速查表”） */
export interface MetricItem {
  id: string;
  /** 项目名称（如："Ⅱ型呼衰吸氧流量"、"水封瓶长管没入深度"） */
  name: string;
  /** 核心数值或公式（支持挖空，如："{{1-2 L/min（25%-29%）}}"） */
  value: ClozeText;
  /** 适用条件或临床意义 */
  context?: string;
}

/** 所有知识卡片的公共基类 */
export interface BaseCard {
  /** 全局唯一 ID（建议前缀区分：nk-内科 / wk-外科 / jh-基护 / dl-导论 / zz-政治 / yy-英语 / cmp-鉴别） */
  id: string;
  subject: SubjectId;
  /** 二级分类（如："内科护理学·呼吸系统"、"马原·唯物辩证法"） */
  subCategory: string;
  /** 卡片主标题 */
  title: string;
  /** 多维标签，支持横向聚合与搜索过滤 */
  tags: AggregationTag[];
  /** 考频权重：3 = 必考核心，2 = 高频重点，1 = 了解补充 */
  importance: 1 | 2 | 3;
  /** 溯源文件名与页码（方便随时对照原 PDF 核查） */
  sourceRef?: string;
}

// ============================================================================
// 1. 精讲知识卡（ConceptCard）
// 适用：单个疾病、基护操作、护理理论、政治核心原理、英语阅读技巧
// ============================================================================

export interface ConceptKeyPoint {
  id: string;
  /** 维度标签（如："标志性表现"、"金标准"、"首选药物"、"核心护理"） */
  label: string;
  content: ClozeText;
  style: HighlightStyle;
  /** 展开补充说明（可选，不占用主视觉） */
  detail?: string;
}

export interface ConceptCard extends BaseCard {
  cardType: 'concept';
  /** 一句话大白话拆解，先懂再背 */
  plainSummary: string;
  /** 结构化核心要点（替代大段文字） */
  keyPoints: ConceptKeyPoint[];
  /** 提炼出的必背数值/公式（可选，自动同步到全局数值库） */
  metrics?: MetricItem[];
  /** 绝对禁忌与注意事项（红框置顶/常驻，自动同步到全局红榜） */
  warnings: WarningItem[];
  /** 记忆口诀（如："三高一低"、"三不一短"、"六勤一好"） */
  mnemonic?: string;
  /** 关联的高频简答题提问（用于自测背诵） */
  shortAnswerPrompts?: string[];
  /** 关联的易混辨析卡 ID */
  relatedCompareIds?: string[];
  /** 关联的病例卡 ID */
  relatedCaseIds?: string[];
}

// ============================================================================
// 2. 易混辨析 PK 卡（CompareCard）
// 适用：双栏/多栏对比表 + 左右快速分拣 PK 挑战
// ============================================================================

export interface CompareEntity {
  /** 实体唯一键（如："gu"、"du"） */
  id: string;
  /** 完整名称（如："胃溃疡（GU）"） */
  name: string;
  /** PK 按钮短标签（如："胃溃疡"） */
  shortName: string;
  /** 一句话本质特征 */
  tagline: string;
  /** 按钮与列头强调色 */
  accentColor?: 'blue' | 'emerald' | 'violet' | 'amber';
}

export interface CompareDimensionRow {
  /** 对比维度（如："疼痛规律"、"好发人群"、"CT 表现"） */
  dimension: string;
  /** key 为 CompareEntity.id，value 为该实体在此维度下的表现 */
  values: Record<string, ClozeText>;
  /** 是否为考试最核心的区分点（表格中高亮该行） */
  isKeyDiff?: boolean;
}

export interface PkSortItem {
  id: string;
  /** 弹出的特征线索卡（如："进食后 0.5-1 小时疼痛，进食-疼痛-缓解"） */
  clue: string;
  /** 正确归属的 CompareEntity.id */
  correctEntityId: string;
  /** 答错或答对后展示的一句话辨析解析 */
  explanation: string;
}

export interface CompareCard extends BaseCard {
  cardType: 'compare';
  /** 为什么容易混？一句话点破区分抓手 */
  distinctionTip: string;
  /** 参与对比的 2～4 个对象 */
  entities: CompareEntity[];
  /** 结构化对比表格行 */
  dimensions: CompareDimensionRow[];
  /** 互动“易混辨析 PK 台”分拣题池 */
  pkItems: PkSortItem[];
  /** 关联避坑警示 */
  warnings?: WarningItem[];
}

// ============================================================================
// 3. 308 病例侦探卡（NursingCaseCard）
// 适用：内外科高频病例分析题，支持“划线索 -> 排首优 -> 踩点核对”
// ============================================================================

export interface CaseVignetteSegment {
  id: string;
  /** 病例原文片段 */
  text: string;
  /** 是否属于关键诊断线索（用户点击后点亮捕获） */
  isClue: boolean;
  /** 线索类别 */
  clueCategory?: 'history' | 'symptom' | 'sign' | 'exam';
  /** 捕获线索后弹出的临床提示 */
  clueHint?: string;
}

export interface PesDiagnosisItem {
  id: string;
  /** P：护理诊断名称 */
  problem: string;
  /** E：相关因素（潜在并发症可留空） */
  relatedTo?: string;
  /** S：症状/体征表现 */
  manifestedBy?: string;
  /** 优先顺序（用于互动“首优排序挑战”，强化 ABC 原则） */
  priority: 'primary' | 'secondary' | 'potential';
  /** 排序解析 */
  priorityReason?: string;
}

export interface CaseMeasureGroup {
  /** 六维万能框架分类 */
  dimension: string;
  points: {
    id: string;
    text: ClozeText;
    /** 是否为阅卷必踩核心得分点 */
    isMustHit?: boolean;
  }[];
}

export interface NursingCaseCard extends BaseCard {
  cardType: 'nursing_case';
  /** 所属系统/专题 */
  system: string;
  /** 可交互划词的病例题干切片 */
  vignetteSegments: CaseVignetteSegment[];
  /** 标准临床诊断与核心依据 */
  clinicalDiagnosis: {
    name: ClozeText;
    basis: ClozeText[];
  };
  /** 护理诊断列表 */
  nursingDiagnoses: PesDiagnosisItem[];
  /** 按六维框架拆解的标准护理措施 */
  measures: CaseMeasureGroup[];
  /** 病例专属附加问 */
  extraQuestions?: {
    id: string;
    question: string;
    answer: ClozeText;
  }[];
  warnings?: WarningItem[];
  relatedConceptIds?: string[];
}

// ============================================================================
// 4. 政治信号词与原理映射卡（PoliticsSignalCard）
// 适用：第 34 题看词找原理、35-38 题万能框架、史纲时间线与提法防偷换
// ============================================================================

export type PoliticsModule =
  | '马原'
  | '习思想'
  | '毛中特'
  | '史纲'
  | '思修'
  | '当代时政';

export interface PoliticsSignalCard extends BaseCard {
  cardType: 'politics_signal';
  module: PoliticsModule;
  /** 对应试卷题型或分析题题号 */
  examTarget: 'choice' | 'q34' | 'q35' | 'q36' | 'q37' | 'q38';
  /** 材料高频触发词（用于“看词秒选原理”互动练习） */
  signalWords: string[];
  /** 锁定的核心原理 / 固定提法名称 */
  principleName: string;
  /** 踩分标准表述（支持挖空默背） */
  principleContent: ClozeText;
  /** 对应方法论或分析题落脚话术 */
  methodology: ClozeText;
  /** 大白话速懂 */
  plainExplanation: string;
  /** 常见干扰项（用于互动模式自动生成 4 选 1 速配题） */
  distractorPrinciples?: string[];
  /** 可选：实战材料三步法示范 */
  caseDemo?: {
    material: string;
    steps: { label: string; content: string }[];
  };
  /** 可选：史纲专属时间轴锚点 */
  timelineAnchor?: {
    year: string;
    event: string;
    milestone: ClozeText;
  };
  warnings?: WarningItem[];
}

// ============================================================================
// 5. 英语作文模板与策略卡（EnglishTemplateCard）
// 适用：大小作文互动填空拼装、原地切换高分替换词、阅读干扰项清单
// ============================================================================

export type EnglishSectionType =
  | 'part_a_letter'     // 小作文：应用文书信
  | 'part_a_notice'     // 小作文：告示
  | 'part_b_cartoon'    // 大作文：图画作文
  | 'part_b_chart'      // 大作文：图表作文
  | 'reading_strategy'; // 阅读/新题型/翻译策略

export type TemplateSegment =
  | {
      kind: 'text';
      text: string;
    }
  | {
      kind: 'slot';
      slotId: string;
      /** 槽位中文提示 */
      label: string;
      /** 默认占位示例 */
      defaultValue: string;
      /** 下拉快速填入的参考语料 */
      suggestions: string[];
    }
  | {
      kind: 'upgrade';
      /** 基础普通词 */
      basicWord: string;
      /** 中文释义 */
      meaning: string;
      /** 点击可轮换的高分替换词 */
      upgrades: string[];
    };

export interface TemplateParagraph {
  id: string;
  /** 段落功能定位 */
  roleLabel: string;
  /** 中文骨架提示（盲写模式仅显示此提示） */
  chineseOutline: string;
  segments: TemplateSegment[];
}

export interface EnglishTemplateCard extends BaseCard {
  cardType: 'english_template';
  sectionType: EnglishSectionType;
  /** 适用场景 */
  applicableScenarios: string[];
  /** 建议字数 */
  targetWordCount?: string;
  /** 考场建议耗时（分钟） */
  recommendedMinutes?: number;
  /** 格式前缀与落款 */
  formatHeader?: string;
  formatFooter?: string;
  /** 互动拼装段落 */
  paragraphs: TemplateParagraph[];
  /** 考场避坑与注意事项 */
  warnings?: WarningItem[];
}

// ============================================================================
// 联合类型 & 本地离线状态（Dexie / IndexedDB）
// ============================================================================

export type KnowledgeCard =
  | ConceptCard
  | CompareCard
  | NursingCaseCard
  | PoliticsSignalCard
  | EnglishTemplateCard;

/** 离线数据包顶层封装（用于 src/data/*.json） */
export interface KnowledgePack {
  packVersion: string;
  subject: SubjectId;
  updatedAt: string;
  cards: KnowledgeCard[];
}

/** 熟练度三档：0=未学，1=陌生（今天重现），2=模糊（明天复习），3=秒懂（拉长间隔） */
export type MasteryLevel = 0 | 1 | 2 | 3;

/** 存储在手机本地 IndexedDB 中的单卡学习记录 */
export interface UserCardProgress {
  cardId: string;
  subject: SubjectId;
  mastery: MasteryLevel;
  /** 累计复习次数 */
  reviewCount: number;
  /** 在 PK 台或测验中的答错次数（大于 0 自动进入《个人高频易错本》） */
  wrongCount: number;
  /** 是否收藏/星标 */
  bookmarked: boolean;
  /** 考生自建补充口诀或刷题笔记 */
  userNote: string;
  /** 上次复习时间戳（ms） */
  lastReviewedAt: number;
  /** 下次应复习时间戳（ms），用于首页生成“今日待复习”队列 */
  nextReviewAt: number;
}

/** 本地备份导入导出结构 */
export interface LocalBackupPayload {
  schemaVersion: 1;
  exportedAt: string;
  progressList: UserCardProgress[];
  /** 用户在 App 内手动新增的自定义卡片 */
  customCards: KnowledgeCard[];
}
