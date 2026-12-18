# -*- coding: utf-8 -*-
import json
from datetime import datetime, timezone
from pathlib import Path

from build_nursing_pack import walk_strings

# =============================================================================
# (A) ConceptCard: 4 张 201 英语（一）核心攻略与替换词总表卡
# =============================================================================
english_concepts = [
    {
        "id": "yy-01",
        "cardType": "concept",
        "subject": "english_201",
        "subCategory": "英语（一）·考场策略",
        "title": "试卷结构、分值与考场推荐做题顺序及时间分配",
        "tags": ["必背数值", "高频简答"],
        "importance": 3,
        "sourceRef": "《201英语（一）备考核心资料》P1",
        "plainSummary": "阅读 40 分 + 写作 30 分合占 70 分是主战场；考场建议先写大小作文趁清醒拿稳模板分，再做阅读、新题型、翻译，最后做完形。",
        "keyPoints": [
            {
                "id": "yy01-1",
                "label": "整体战略与词汇要求",
                "content": "试卷满分 {{100 分}}、考试时间 {{180 分钟}}；词汇量要求约 {{5500 词}}。{{阅读（40 分）+ 写作（30 分）= 70 分}}，得阅读者得天下，稳作文者保高分",
                "style": "green"
            },
            {
                "id": "yy01-2",
                "label": "考场黄金做题顺序（1→6）",
                "content": "① {{小作文（15–20 min）}} → ② {{大作文（30–35 min）}} → ③ {{阅读 Part A（70–75 min）}} → ④ {{新题型 Part B（15–20 min）}} → ⑤ {{翻译 Part C（20–25 min）}} → ⑥ {{完形填空（15 min）}}",
                "style": "blue"
            },
            {
                "id": "yy01-3",
                "label": "各阶段复习重点",
                "content": "前期死磕{{真题词汇与长难句}}；中期精刷近 15 年真题阅读（至少 {{2–3 遍}}）；后期打磨个人专属作文模板并限时模考",
                "style": "amber"
            }
        ],
        "metrics": [
            {"id": "m-yy01-1", "name": "写作 Part A（小作文 · 10分）", "value": "推荐 {{15–20 分钟}}｜约 {{100 词}}", "context": "第 1 步写，目标 7–8 分"},
            {"id": "m-yy01-2", "name": "写作 Part B（大作文 · 20分）", "value": "推荐 {{30–35 分钟}}｜{{160–200 词}}", "context": "第 2 步写，目标 14–16 分"},
            {"id": "m-yy01-3", "name": "阅读理解 Part A（20题 · 40分）", "value": "推荐 {{70–75 分钟}}（每篇 {{15–18 分钟}}）", "context": "第 3 步做，目标 28–34 分"},
            {"id": "m-yy01-4", "name": "阅读新题型 Part B（5题 · 10分）", "value": "推荐 {{15–20 分钟}}", "context": "第 4 步做，性价比极高，目标 8–10 分"},
            {"id": "m-yy01-5", "name": "翻译 Part C（5句 · 10分）", "value": "推荐 {{20–25 分钟}}", "context": "第 5 步做，按意群踩点给分，目标 5–7 分"},
            {"id": "m-yy01-6", "name": "完形填空（20题 · 10分）", "value": "推荐 {{15 分钟}}（每题 0.5 分）", "context": "第 6 步最后做，目标 5–7 分"}
        ],
        "warnings": [
            {
                "id": "w-yy01-1",
                "text": "切忌在单个阅读难句或完形填空 0.5 分小题上死磕超时，务必保障{{写作（30 分）与阅读 A（40 分）}}的完整用时",
                "severity": "caution"
            }
        ]
    },
    {
        "id": "yy-02",
        "cardType": "concept",
        "subject": "english_201",
        "subCategory": "英语（一）·阅读理解",
        "title": "阅读理解（40 分）五步标准做题法 & 五大错误选项陷阱",
        "tags": ["阅读避坑", "禁忌红线"],
        "importance": 3,
        "sourceRef": "《201英语（一）备考核心资料》P1-P2",
        "plainSummary": "先读题干划定位词，按题文同序回原文盯转折/因果/强调句，选同义替换项并果断剔除绝对词、偷换、无中生有、正反倒置与就事论事五大坑。",
        "keyPoints": [
            {
                "id": "yy02-1",
                "label": "五步标准做题法①②",
                "content": "① {{先读题干，不看选项}}：划出定位词（人名、地名、大写专有名词、年份数字、核心名词）并预判题型；② {{题文同序，精准定位}}：回原文锁定出题句及其前后一句",
                "style": "green"
            },
            {
                "id": "yy02-2",
                "label": "五步标准做题法③④⑤",
                "content": "③ {{精读定位句，抓逻辑词}}：盯紧转折（{{but, however, yet, rather than}}）、因果（{{because, thus, therefore}}）及强调/比较级（考点十有八九藏在转折之后）；④ {{同义替换选正解}}（从不照搬原词而是同义改写）；⑤ {{排除典型干扰项}}",
                "style": "blue"
            }
        ],
        "warnings": [
            {
                "id": "w-yy02-1",
                "text": "陷阱一【绝对化表述】：选项出现 {{must, all, never, only, completely, totally}} 等绝对词时高度警惕（除非原文明确限定）",
                "severity": "critical"
            },
            {
                "id": "w-yy02-2",
                "text": "陷阱二【偷换概念/张冠李戴】：把 A 的特征安在 B 头上，或把原文的{{“部分”}}偷换成{{“全部”}}",
                "severity": "critical"
            },
            {
                "id": "w-yy02-3",
                "text": "陷阱三【无中生有/过度推断】：选项本身符合常识，但{{原文根本未提及}}或推得太远",
                "severity": "critical"
            },
            {
                "id": "w-yy02-4",
                "text": "陷阱四【正反混淆/因果倒置】：把原文的{{肯定改为否定}}，或把{{原因与结果颠倒}}",
                "severity": "critical"
            },
            {
                "id": "w-yy02-5",
                "text": "陷阱五【就事论事（例证题陷阱）】：问某例子/引用是为了证明什么时，答案绝不是例子本身内容，而是{{例子前后的论点句}}",
                "severity": "critical"
            }
        ]
    },
    {
        "id": "yy-03",
        "cardType": "concept",
        "subject": "english_201",
        "subCategory": "英语（一）·完形/新题型/翻译",
        "title": "完形填空、新题型（小标题/7选5/排序）与英译汉提分策略",
        "tags": ["阅读避坑", "高频简答"],
        "importance": 2,
        "sourceRef": "《201英语（一）备考核心资料》P2",
        "plainSummary": "完形抓首句和逻辑复现，新题型抓段首尾句和代词/冠词指代，英译汉“先找主干、再拆修饰、顺语序”绝不留空。",
        "keyPoints": [
            {
                "id": "yy03-1",
                "label": "完形填空（10 分）：重逻辑轻语法",
                "content": "先看{{首句}}（通常不设空，定全文基调）；优先做{{逻辑关系题}}（转折 however/while、让步 although、因果 therefore、递进 moreover）和{{固定搭配题}}；注意上下文{{原词复现或同义复现}}",
                "style": "green"
            },
            {
                "id": "yy03-2",
                "label": "新题型（10 分）：三大题型抓手",
                "content": "{{小标题题}}：通读每段{{首尾句与高频复现词}}，找概括段落主旨的短语；{{7 选 5 / 排序题}}：死盯{{代词指代}}（this, these, such, they, it）、{{冠词}}（a/an 首次出现，the 再次指代）及段落首尾逻辑衔接词",
                "style": "blue"
            },
            {
                "id": "yy03-3",
                "label": "英译汉（10 分）：三步拆句法",
                "content": "核心：{{先找主干，再拆修饰，最后顺语序}}。先划出主谓宾，再将定语从句、状语从句、非谓语动词短语拆成汉语短句；遇到生词结合上下文词性合理推测，{{切忌留空}}",
                "style": "amber"
            }
        ],
        "warnings": [
            {
                "id": "w-yy03-1",
                "text": "翻译遇生词{{切忌留空}}，按意群踩点给分，写出已知主干与合理词义推测可保住部分分值",
                "severity": "caution"
            }
        ]
    },
    {
        "id": "yy-04",
        "cardType": "concept",
        "subject": "english_201",
        "subCategory": "英语（一）·写作高分词汇",
        "title": "大作文高频亮眼替换词总表（6 大类通用升级词）",
        "tags": ["作文模板", "必背数值"],
        "importance": 3,
        "sourceRef": "《201英语（一）备考核心资料》P4",
        "plainSummary": "把作文里最土的 important / think / increase / good / bad / solve 换成考场亮眼词组，每类背熟 2–3 个即可稳步提档。",
        "keyPoints": [
            {
                "id": "yy04-1",
                "label": "1. important（重要）",
                "content": "{{vital, crucial, indispensable, of paramount significance, play a pivotal role in}}",
                "style": "green"
            },
            {
                "id": "yy04-2",
                "label": "2. think / believe（认为）",
                "content": "{{maintain, contend, hold the view that, be firmly convinced that}}",
                "style": "blue"
            },
            {
                "id": "yy04-3",
                "label": "3. increase / grow（增长）",
                "content": "{{soar, surge, mount, witness a steady rise / dramatic growth}}",
                "style": "blue"
            },
            {
                "id": "yy04-4",
                "label": "4. good / beneficial（有益）",
                "content": "{{rewarding, constructive, conducive to, yield tremendous benefits}}",
                "style": "green"
            },
            {
                "id": "yy04-5",
                "label": "5. bad / harmful（有害）",
                "content": "{{detrimental, adverse, alarming, pose a serious threat to}}",
                "style": "red"
            },
            {
                "id": "yy04-6",
                "label": "6. solve / deal with（解决）",
                "content": "{{address, tackle, cope with, alleviate, take effective measures to}}",
                "style": "amber"
            }
        ],
        "warnings": [
            {
                "id": "w-yy04-1",
                "text": "使用替换词务必核对{{介词搭配与词性}}（如 {{conducive to}} 接名词/动名词、{{of paramount significance}} 作表语）",
                "severity": "caution"
            }
        ]
    }
]

# =============================================================================
# (B) EnglishTemplateCard: 4 张交互式拼装作文模板卡
# =============================================================================
english_templates = [
    {
        "id": "yy-tpl-letter",
        "cardType": "english_template",
        "subject": "english_201",
        "subCategory": "英语（一）·Part A 小作文",
        "title": "小作文通用三段式书信模板（建议信 / 邀请信 / 推荐信等）",
        "tags": ["作文模板", "必背数值"],
        "importance": 3,
        "sourceRef": "《201英语（一）备考核心资料》P2-P3",
        "sectionType": "part_a_letter",
        "applicableScenarios": ["建议信", "邀请信", "推荐信", "道歉信", "感谢信", "投诉信"],
        "targetWordCount": "100 词左右",
        "recommendedMinutes": 18,
        "formatHeader": "Dear [Sir or Madam / Professor Smith / Jack],",
        "formatFooter": "Yours sincerely,\nLi Ming",
        "paragraphs": [
            {
                "id": "let-p1",
                "roleLabel": "第一段：表明写信目的",
                "chineseOutline": "写信表明核心目的（提建议 / 诚挚邀请 / 推荐好物），结合对方背景表达分享想法的意愿。",
                "segments": [
                    {"kind": "text", "text": "I am writing this letter to "},
                    {
                        "kind": "slot",
                        "slotId": "letter-purpose",
                        "label": "核心写信目的",
                        "defaultValue": "offer some practical suggestions on ...",
                        "suggestions": [
                            "offer some practical suggestions on ...",
                            "sincerely invite you to attend ...",
                            "recommend a wonderful book/place to you",
                            "express my heartfelt gratitude for ..."
                        ]
                    },
                    {"kind": "text", "text": ". Knowing that "},
                    {
                        "kind": "slot",
                        "slotId": "letter-background",
                        "label": "背景信息",
                        "defaultValue": "you are preparing for ...",
                        "suggestions": [
                            "you are preparing for ...",
                            "an activity will be held next week",
                            "you are planning a trip to China"
                        ]
                    },
                    {"kind": "text", "text": ", I would like to share my thoughts with you."}
                ]
            },
            {
                "id": "let-p2",
                "roleLabel": "第二段：分点展开核心内容（2–3 点）",
                "chineseOutline": "用 To begin with / In addition / Last but not least 串联 2–3 条具体建议或细节及好处。",
                "segments": [
                    {"kind": "text", "text": "To begin with, it would be advisable to "},
                    {
                        "kind": "slot",
                        "slotId": "letter-point1",
                        "label": "要点一",
                        "defaultValue": "enrich the activity forms",
                        "suggestions": [
                            "enrich the activity forms",
                            "reserve a seat in advance",
                            "read original classic works regularly"
                        ]
                    },
                    {"kind": "text", "text": ", which can effectively "},
                    {
                        "kind": "slot",
                        "slotId": "letter-benefit1",
                        "label": "带来的好处或原因",
                        "defaultValue": "arouse participants' enthusiasm",
                        "suggestions": [
                            "arouse participants' enthusiasm",
                            "improve efficiency and avoid unnecessary trouble",
                            "broaden our horizons"
                        ]
                    },
                    {"kind": "text", "text": ". In addition, I strongly suggest that "},
                    {
                        "kind": "slot",
                        "slotId": "letter-point2",
                        "label": "要点二",
                        "defaultValue": "you make a detailed schedule beforehand",
                        "suggestions": [
                            "you make a detailed schedule beforehand",
                            "more interactive sessions be included",
                            "we exchange ideas face to face"
                        ]
                    },
                    {"kind": "text", "text": ". Last but not least, "},
                    {
                        "kind": "slot",
                        "slotId": "letter-point3",
                        "label": "要点三",
                        "defaultValue": "timely feedback and communication",
                        "suggestions": [
                            "timely feedback and communication",
                            "your active participation",
                            "visiting local cultural landmarks"
                        ]
                    },
                    {"kind": "text", "text": " will undoubtedly make the whole experience more "},
                    {
                        "kind": "upgrade",
                        "basicWord": "good / rewarding",
                        "meaning": "有益的、值得的",
                        "upgrades": ["rewarding", "constructive", "fruitful", "memorable"]
                    },
                    {"kind": "text", "text": " and enjoyable."}
                ]
            },
            {
                "id": "let-p3",
                "roleLabel": "第三段：客套结尾与期待回复",
                "chineseOutline": "礼貌希望对方觉得内容有帮助，表示如有需要随时联系，并期待尽早回复。",
                "segments": [
                    {"kind": "text", "text": "I sincerely hope that you will find these "},
                    {
                        "kind": "slot",
                        "slotId": "letter-closing-noun",
                        "label": "对应名词",
                        "defaultValue": "suggestions",
                        "suggestions": ["suggestions", "details", "recommendations", "arrangements"]
                    },
                    {"kind": "text", "text": " "},
                    {
                        "kind": "upgrade",
                        "basicWord": "good / helpful",
                        "meaning": "有益的、有帮助的",
                        "upgrades": ["helpful", "constructive", "conducive", "beneficial"]
                    },
                    {"kind": "text", "text": ". Should you need any further information, please do not hesitate to contact me. I am looking forward to your favorable reply at your earliest convenience."}
                ]
            }
        ],
        "warnings": [
            {
                "id": "w-tpl-letter",
                "text": "书信格式务必规范：左上角称呼（Dear ...,）用逗号，右下角固定落款 {{Yours sincerely,}} 换行写 {{Li Ming}}（严禁写自己真实姓名）",
                "severity": "critical"
            }
        ]
    },
    {
        "id": "yy-tpl-notice",
        "cardType": "english_template",
        "subject": "english_201",
        "subCategory": "英语（一）·Part A 小作文",
        "title": "告示（Notice）万能两段式模板",
        "tags": ["作文模板"],
        "importance": 3,
        "sourceRef": "《201英语（一）备考核心资料》P3",
        "sectionType": "part_a_notice",
        "applicableScenarios": ["校园活动通知", "招募志愿者告示", "讲座/竞赛通知"],
        "targetWordCount": "100 词左右",
        "recommendedMinutes": 15,
        "formatHeader": "Notice",
        "formatFooter": "The Student Union",
        "paragraphs": [
            {
                "id": "not-p1",
                "roleLabel": "第一段：宣布活动（目的 + 组织者 + 时间地点）",
                "chineseOutline": "点明活动目的（丰富校园生活、开阔眼界），交代活动名称、主办方、时间与地点。",
                "segments": [
                    {"kind": "text", "text": "To enrich students' campus life and broaden their horizons, the Student Union is scheduled to hold a "},
                    {
                        "kind": "slot",
                        "slotId": "notice-event",
                        "label": "活动名称",
                        "defaultValue": "campus volunteer recruitment / English speech contest",
                        "suggestions": [
                            "campus volunteer recruitment",
                            "English speech contest",
                            "traditional culture lecture",
                            "charity book fair"
                        ]
                    },
                    {"kind": "text", "text": " at "},
                    {
                        "kind": "slot",
                        "slotId": "notice-place",
                        "label": "活动地点",
                        "defaultValue": "the University Auditorium",
                        "suggestions": ["the University Auditorium", "the Student Activity Center", "Lecture Hall 201"]
                    },
                    {"kind": "text", "text": " on "},
                    {
                        "kind": "slot",
                        "slotId": "notice-time",
                        "label": "活动时间",
                        "defaultValue": "next Saturday afternoon (2:00 p.m.)",
                        "suggestions": ["next Saturday afternoon (2:00 p.m.)", "May 12th at 9:00 a.m.", "this Friday evening"]
                    },
                    {"kind": "text", "text": "."}
                ]
            },
            {
                "id": "not-p2",
                "roleLabel": "第二段：补充细则与号召报名",
                "chineseOutline": "简述参与条件或活动亮点，并号召感兴趣者在截止时间前通过指定方式报名。",
                "segments": [
                    {"kind": "text", "text": "It is "},
                    {
                        "kind": "upgrade",
                        "basicWord": "important",
                        "meaning": "重要的",
                        "upgrades": ["vital", "crucial", "of paramount significance"]
                    },
                    {"kind": "text", "text": " to note that all participants are expected to "},
                    {
                        "kind": "slot",
                        "slotId": "notice-req",
                        "label": "参与要求/活动内容",
                        "defaultValue": "prepare relevant materials and arrive 15 minutes early",
                        "suggestions": [
                            "prepare relevant materials and arrive 15 minutes early",
                            "demonstrate strong teamwork and communication skills",
                            "bring student ID cards for registration"
                        ]
                    },
                    {"kind": "text", "text": ". Anyone who is interested in this event is warmly welcome to sign up via "},
                    {
                        "kind": "slot",
                        "slotId": "notice-channel",
                        "label": "报名方式",
                        "defaultValue": "the official campus website",
                        "suggestions": ["the official campus website", "email (union@university.edu)", "Room 105 in the Student Center"]
                    },
                    {"kind": "text", "text": " before "},
                    {
                        "kind": "slot",
                        "slotId": "notice-deadline",
                        "label": "截止时间",
                        "defaultValue": "next Wednesday",
                        "suggestions": ["next Wednesday", "5:00 p.m. on Friday", "the end of this month"]
                    },
                    {"kind": "text", "text": ". Don't miss this great opportunity!"}
                ]
            }
        ],
        "warnings": [
            {
                "id": "w-tpl-notice",
                "text": "告示（Notice）无需写 Dear 称呼，必须居中写标题 {{Notice}}，右下角署名一般为 {{The Student Union}}（切勿误写成书信落款 Yours sincerely）",
                "severity": "critical"
            }
        ]
    },
    {
        "id": "yy-tpl-cartoon",
        "cardType": "english_template",
        "subject": "english_201",
        "subCategory": "英语（一）·Part B 大作文",
        "title": "大作文图画（漫画）万能三段式模板",
        "tags": ["作文模板", "必背数值"],
        "importance": 3,
        "sourceRef": "《201英语（一）备考核心资料》P3-P4",
        "sectionType": "part_b_cartoon",
        "applicableScenarios": ["个人品质（坚持/自信/合作）", "社会现象（环保/文化传承/数字素养）"],
        "targetWordCount": "160–200 词",
        "recommendedMinutes": 35,
        "paragraphs": [
            {
                "id": "car-p1",
                "roleLabel": "第一段：描述图画（3–4 句）",
                "chineseOutline": "点出漫画生动呈现的主体人物、动作与场景，引用底部配文，转折点题“简单却蕴含深刻哲理”。",
                "segments": [
                    {"kind": "text", "text": "As is vividly depicted in the thought-provoking drawing, "},
                    {
                        "kind": "slot",
                        "slotId": "cartoon-scene",
                        "label": "客观描述画面主体人物、动作与场景（1–2 句）",
                        "defaultValue": "a young climber keeps forging ahead toward the summit despite steep rocks",
                        "suggestions": [
                            "a young climber keeps forging ahead toward the summit despite steep rocks",
                            "two generations are learning traditional crafts side by side with smiles",
                            "people around a table are absorbed in smartphones instead of talking"
                        ]
                    },
                    {"kind": "text", "text": ". Beneath the picture lies a striking caption, which reads, \""},
                    {
                        "kind": "slot",
                        "slotId": "cartoon-caption",
                        "label": "抄写或翻译图中文字",
                        "defaultValue": "Keep going, and the peak is within reach.",
                        "suggestions": [
                            "Keep going, and the peak is within reach.",
                            "Passing down craftsmanship from generation to generation.",
                            "Closer online, distant in real life."
                        ]
                    },
                    {"kind": "text", "text": "\" Simple as the cartoon may seem, it conveys a profound message that deserves our serious reflection."}
                ]
            },
            {
                "id": "car-p2",
                "roleLabel": "第二段：剖析寓意与原因（4–5 句）",
                "chineseOutline": "先亮出漫画揭示的正面意义或负面问题，再从“时代背景 → 个人视角 → 教育/政策支持”三层析因。",
                "segments": [
                    {"kind": "text", "text": "What the cartoon intends to highlight is "},
                    {
                        "kind": "slot",
                        "slotId": "cartoon-theme",
                        "label": "正能量主题 或 负面社会问题",
                        "defaultValue": "the undeniable significance of perseverance and cultural inheritance",
                        "suggestions": [
                            "the undeniable significance of perseverance",
                            "the undeniable significance of cultural inheritance",
                            "the alarming issue of over-dependence on digital devices"
                        ]
                    },
                    {"kind": "text", "text": ". Multiple factors account for this phenomenon. First and foremost, with the rapid advancement of economy and technology, "},
                    {
                        "kind": "slot",
                        "slotId": "cartoon-reason1",
                        "label": "原因一（社会/时代背景层面）",
                        "defaultValue": "modern life is filled with both unprecedented opportunities and fierce competition",
                        "suggestions": [
                            "modern life is filled with both unprecedented opportunities and fierce competition",
                            "information spreads faster than ever before"
                        ]
                    },
                    {"kind": "text", "text": ", which has reshaped people's lifestyles and values. Furthermore, from an individual perspective, "},
                    {
                        "kind": "slot",
                        "slotId": "cartoon-reason2",
                        "label": "原因二（个人意识/需求层面）",
                        "defaultValue": "an increasing number of people have come to realize that continuous effort lays the foundation for success",
                        "suggestions": [
                            "an increasing number of people have come to realize that continuous effort lays the foundation for success",
                            "young people yearn for genuine spiritual fulfillment"
                        ]
                    },
                    {"kind": "text", "text": ". Equally important is the fact that "},
                    {
                        "kind": "slot",
                        "slotId": "cartoon-reason3",
                        "label": "原因三（教育/政策/环境支持层面）",
                        "defaultValue": "favorable policies and public education create a supportive atmosphere",
                        "suggestions": [
                            "favorable policies and public education create a supportive atmosphere",
                            "schools and media actively advocate positive social values"
                        ]
                    },
                    {"kind": "text", "text": ", thereby playing a "},
                    {
                        "kind": "upgrade",
                        "basicWord": "important",
                        "meaning": "关键的、重要的",
                        "upgrades": ["pivotal", "vital", "crucial", "indispensable"]
                    },
                    {"kind": "text", "text": " role in driving this trend."}
                ]
            },
            {
                "id": "car-p3",
                "roleLabel": "第三段：总结观点与行动建议（2–3 句）",
                "chineseOutline": "重申主题重要性，从“政府/权威机构”与“个人”两方面给出行动建议并收尾。",
                "segments": [
                    {"kind": "text", "text": "In conclusion, "},
                    {
                        "kind": "slot",
                        "slotId": "cartoon-concl-topic",
                        "label": "核心主题词",
                        "defaultValue": "this commendable spirit",
                        "suggestions": ["this commendable spirit", "solving this issue", "cultural preservation"]
                    },
                    {"kind": "text", "text": " is "},
                    {
                        "kind": "upgrade",
                        "basicWord": "very important",
                        "meaning": "极其重要的",
                        "upgrades": ["of paramount importance", "indispensable", "vital"]
                    },
                    {"kind": "text", "text": " to both personal growth and social progress. On the one hand, the government and relevant authorities should "},
                    {
                        "kind": "upgrade",
                        "basicWord": "deal with / solve",
                        "meaning": "制定政策/应对解决",
                        "upgrades": ["formulate effective policies to address", "take effective measures to tackle", "cope with"]
                    },
                    {"kind": "text", "text": " related challenges and strengthen public awareness. On the other hand, we individuals ought to "},
                    {
                        "kind": "slot",
                        "slotId": "cartoon-action",
                        "label": "个人具体行动",
                        "defaultValue": "cultivate a positive attitude and put it into daily practice",
                        "suggestions": [
                            "cultivate a positive attitude and put it into daily practice",
                            "reflect critically and act responsibly in daily life"
                        ]
                    },
                    {"kind": "text", "text": ". Only through concerted efforts can we embrace a brighter and more harmonious future."}
                ]
            }
        ],
        "warnings": [
            {
                "id": "w-tpl-cartoon",
                "text": "图画首段切忌跳过画面描写直接议论；配文如有英文或中文标题，务必准确引用或意译",
                "severity": "caution"
            }
        ]
    },
    {
        "id": "yy-tpl-chart",
        "cardType": "english_template",
        "subject": "english_201",
        "subCategory": "英语（一）·Part B 大作文",
        "title": "大作文图表（柱状/折线/饼图）万能三段式模板",
        "tags": ["作文模板", "必背数值"],
        "importance": 3,
        "sourceRef": "《201英语（一）备考核心资料》P3-P4",
        "sectionType": "part_b_chart",
        "applicableScenarios": ["柱状图趋势变化", "折线图年份对比", "饼图比例分布"],
        "targetWordCount": "160–200 词",
        "recommendedMinutes": 35,
        "paragraphs": [
            {
                "id": "cht-p1",
                "roleLabel": "第一段：客观描述图表数据变化（3–4 句）",
                "chineseOutline": "点明图表主题与起止年份，具体列出 A 数据上升趋势与 B 数据对比趋势，并总结数据反映的社会普遍现象。",
                "segments": [
                    {"kind": "text", "text": "As is clearly illustrated in the "},
                    {
                        "kind": "slot",
                        "slotId": "chart-type",
                        "label": "图表类型",
                        "defaultValue": "bar/line chart",
                        "suggestions": ["bar chart", "line chart", "pie chart", "table"]
                    },
                    {"kind": "text", "text": " above, there has been a remarkable change in "},
                    {
                        "kind": "slot",
                        "slotId": "chart-topic",
                        "label": "图表核心主题",
                        "defaultValue": "college students' career choices",
                        "suggestions": [
                            "college students' career choices",
                            "the number of museum visitors",
                            "residents' green consumption habits"
                        ]
                    },
                    {"kind": "text", "text": " from "},
                    {
                        "kind": "slot",
                        "slotId": "chart-start-year",
                        "label": "起始年份",
                        "defaultValue": "2018",
                        "suggestions": ["2015", "2018", "2020"]
                    },
                    {"kind": "text", "text": " to "},
                    {
                        "kind": "slot",
                        "slotId": "chart-end-year",
                        "label": "结束年份",
                        "defaultValue": "2025",
                        "suggestions": ["2023", "2024", "2025"]
                    },
                    {"kind": "text", "text": ". Specifically, the figure for "},
                    {
                        "kind": "slot",
                        "slotId": "chart-item-a",
                        "label": "数据 A",
                        "defaultValue": "Item A",
                        "suggestions": ["Item A", "online learning", "new energy vehicles"]
                    },
                    {"kind": "text", "text": " "},
                    {
                        "kind": "upgrade",
                        "basicWord": "increased sharply",
                        "meaning": "大幅增长",
                        "upgrades": ["witnessed a sharp increase", "soared", "surged", "mounted steadily"]
                    },
                    {"kind": "text", "text": " from "},
                    {
                        "kind": "slot",
                        "slotId": "chart-val1",
                        "label": "数值 1",
                        "defaultValue": "20%",
                        "suggestions": ["20%", "1.5 million", "30%"]
                    },
                    {"kind": "text", "text": " to "},
                    {
                        "kind": "slot",
                        "slotId": "chart-val2",
                        "label": "数值 2",
                        "defaultValue": "65%",
                        "suggestions": ["65%", "4.8 million", "72%"]
                    },
                    {"kind": "text", "text": ", whereas "},
                    {
                        "kind": "slot",
                        "slotId": "chart-item-b",
                        "label": "数据 B",
                        "defaultValue": "Item B",
                        "suggestions": ["Item B", "traditional offline channels", "other categories"]
                    },
                    {"kind": "text", "text": " showed a contrasting trend. Undoubtedly, these statistics mirror a widespread phenomenon in contemporary society."}
                ]
            },
            {
                "id": "cht-p2",
                "roleLabel": "第二段：剖析数据背后原因（4–5 句）",
                "chineseOutline": "点出图表凸显的趋势实质，结合经济科技背景、个人意识变化及政策支持三层析因。",
                "segments": [
                    {"kind": "text", "text": "What the chart intends to highlight is "},
                    {
                        "kind": "slot",
                        "slotId": "chart-meaning",
                        "label": "核心寓意或趋势",
                        "defaultValue": "the undeniable significance of digital transformation and green development",
                        "suggestions": [
                            "the undeniable significance of innovation-driven growth",
                            "the growing awareness of cultural and physical well-being",
                            "the alarming issue of imbalanced resource distribution"
                        ]
                    },
                    {"kind": "text", "text": ". Many experts "},
                    {
                        "kind": "upgrade",
                        "basicWord": "think / believe",
                        "meaning": "认为、主张",
                        "upgrades": ["maintain", "contend", "hold the view", "are firmly convinced"]
                    },
                    {"kind": "text", "text": " that multiple factors account for this phenomenon. First and foremost, with the rapid advancement of economy and technology, people's lifestyles and values have been profoundly reshaped. Furthermore, from an individual perspective, an increasing number of people realize that such changes are "},
                    {
                        "kind": "upgrade",
                        "basicWord": "good / beneficial",
                        "meaning": "有益的、促进的",
                        "upgrades": ["conducive to", "rewarding for", "constructive for"]
                    },
                    {"kind": "text", "text": " long-term development. Equally important is the fact that supportive policies play a pivotal role in driving this trend."}
                ]
            },
            {
                "id": "cht-p3",
                "roleLabel": "第三段：趋势预测与合理建议（2–3 句）",
                "chineseOutline": "总结该趋势对个人与社会的重要性，分别给出政府调控与个人实践两方面建议。",
                "segments": [
                    {"kind": "text", "text": "In conclusion, this tendency is of paramount importance to both personal growth and social progress. On the one hand, the government and relevant authorities should "},
                    {
                        "kind": "upgrade",
                        "basicWord": "deal with / solve",
                        "meaning": "应对、解决",
                        "upgrades": ["address", "tackle", "cope with", "alleviate"]
                    },
                    {"kind": "text", "text": " potential "},
                    {
                        "kind": "upgrade",
                        "basicWord": "bad / harmful",
                        "meaning": "不利的、有害的",
                        "upgrades": ["adverse", "detrimental", "alarming"]
                    },
                    {"kind": "text", "text": " impacts through effective guidance. On the other hand, we individuals ought to adapt proactively and put rational choices into daily practice. Only through concerted efforts can we embrace a brighter and more harmonious future."}
                ]
            }
        ],
        "warnings": [
            {
                "id": "w-tpl-chart",
                "text": "描述图表必须包含{{具体起止年份与准确数值变化}}，切勿虚构原文未给出的百分比或绝对数",
                "severity": "critical"
            }
        ]
    }
]


def validate_english_cards(cards: list[dict]) -> list[str]:
    errors: list[str] = []
    seen: set[str] = set()
    for c in cards:
        cid = c["id"]
        if cid in seen:
            errors.append(f"Duplicate id: {cid}")
        seen.add(cid)
        walk_strings(c, f"card({cid})", errors)
        if c["cardType"] == "english_template":
            if not c.get("paragraphs"):
                errors.append(f"{cid}: missing paragraphs")
            for p in c["paragraphs"]:
                if not p.get("segments"):
                    errors.append(f"{cid}: paragraph {p.get('id')} missing segments")
    return errors


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    out_path = root / "src" / "data" / "english.json"
    out_path.parent.mkdir(parents=True, exist_ok=True)

    cards = english_concepts + english_templates
    errors = validate_english_cards(cards)
    if errors:
        print("VALIDATION ERRORS:")
        for e in errors:
            print(" -", e)
        raise SystemExit(1)

    pack = {
        "packVersion": "1.0.0",
        "subject": "english_201",
        "updatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "cards": cards,
    }
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(pack, f, ensure_ascii=False, indent=2)

    print(
        f"Wrote {len(cards)} cards to {out_path} "
        f"(concept={len(english_concepts)}, template={len(english_templates)})"
    )


if __name__ == "__main__":
    main()
