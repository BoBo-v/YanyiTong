# -*- coding: utf-8 -*-
# 308 护理综合 10 道高频病例侦探卡（8 道专项病例 + 2 道核心复习例题）

cards_cases = [
    # =========================================================================
    # 1. 急性心肌梗死（AMI）
    # =========================================================================
    {
        "id": "case-ami-01",
        "cardType": "nursing_case",
        "subject": "nursing_308",
        "subCategory": "内科病例·循环系统",
        "title": "病例一：急性前壁心肌梗死（AMI）",
        "tags": ["急救首选", "必背数值", "禁忌红线", "高频简答"],
        "importance": 3,
        "sourceRef": "《内外科高频病例分析题库》P1",
        "system": "循环系统",
        "vignetteSegments": [
            {"id": "c01-s1", "text": "患者，男，62岁，", "isClue": False},
            {"id": "c01-s2", "text": "有高血压、高脂血症病史10年，吸烟30年。", "isClue": True, "clueCategory": "history", "clueHint": "中老年男性 + 多重冠心病危险因素"},
            {"id": "c01-s3", "text": "2小时前无明显诱因", "isClue": False},
            {"id": "c01-s4", "text": "突发胸骨后压榨性剧痛，向左肩背部放射，伴大汗、濒死感，自含硝酸甘油2片未见缓解", "isClue": True, "clueCategory": "symptom", "clueHint": "胸痛 >30 分钟且含服硝酸甘油不缓解 → 高度提示急性心梗而非心绞痛"},
            {"id": "c01-s5", "text": "，急诊入院。查体：T 36.8℃，P 104 次/分，R 22 次/分，BP 100/65 mmHg，面色苍白，痛苦面容。", "isClue": False},
            {"id": "c01-s6", "text": "心电图示 V1–V4 导联 ST 段弓背向上抬高；", "isClue": True, "clueCategory": "exam", "clueHint": "V1–V4 定位前壁心肌梗死，ST 段弓背向上抬高为典型特征"},
            {"id": "c01-s7", "text": "血清肌钙蛋白 T（cTnT）显著升高。", "isClue": True, "clueCategory": "exam", "clueHint": "心肌坏死特异性与敏感性最高标志物"}
        ],
        "clinicalDiagnosis": {
            "name": "{{急性前壁心肌梗死}}",
            "basis": [
                "中老年男性，有高血压、高脂血症及长期吸烟等冠心病危险因素",
                "突发胸骨后压榨性剧痛持续 {{>30 分钟}}，含服{{硝酸甘油不缓解}}",
                "心电图 {{V1–V4 导联 ST 段弓背向上抬高}}",
                "心肌坏死标志物 {{肌钙蛋白 T（cTnT）}}显著升高"
            ]
        },
        "nursingDiagnoses": [
            {
                "id": "c01-d1",
                "problem": "急性疼痛（胸痛）",
                "relatedTo": "心肌缺血缺氧坏死",
                "manifestedBy": "胸骨后压榨性剧痛、大汗、濒死感",
                "priority": "primary",
                "priorityReason": "剧烈疼痛可诱发交感兴奋及恶性心律失常，解除疼痛是急性期首要诉求"
            },
            {
                "id": "c01-d2",
                "problem": "活动无耐力",
                "relatedTo": "心肌氧供需失调",
                "manifestedBy": "心率增快、面色苍白、急性期需绝对卧床",
                "priority": "secondary"
            },
            {
                "id": "c01-d3",
                "problem": "潜在并发症：心律失常（尤其室颤）、心力衰竭、心源性休克",
                "priority": "potential",
                "priorityReason": "发病 24 小时内极易突发室颤导致心搏骤停"
            }
        ],
        "measures": [
            {
                "dimension": "休息与吸氧",
                "points": [
                    {"id": "c01-m1", "text": "发病 {{24 小时内绝对卧床休息}}，限制探视，减少心肌耗氧", "isMustHit": True},
                    {"id": "c01-m2", "text": "给予鼻导管吸氧（{{2–4 L/min}}）以改善心肌缺氧", "isMustHit": True}
                ]
            },
            {
                "dimension": "止痛与用药",
                "points": [
                    {"id": "c01-m3", "text": "遵医嘱给予{{吗啡或哌替啶}}止痛（观察呼吸抑制）、硝酸酯类及抗血小板/抗凝药物", "isMustHit": True},
                    {"id": "c01-m4", "text": "发病 {{24 小时内禁用洋地黄类药物}}；做好急诊溶栓或介入（PCI）术前准备", "isMustHit": True}
                ]
            },
            {
                "dimension": "病情观察与监护",
                "points": [
                    {"id": "c01-m5", "text": "持续心电、血压、血氧监测，24 小时内高度警惕{{室性心律失常（室颤）}}，床旁备好{{除颤仪}}与抢救车", "isMustHit": True}
                ]
            },
            {
                "dimension": "饮食与排便",
                "points": [
                    {"id": "c01-m6", "text": "发病初期给予低脂流质或半流质饮食，少食多餐", "isMustHit": False},
                    {"id": "c01-m7", "text": "保持大便通畅，遵医嘱予缓泻剂，{{严禁用力排便}}（防诱发恶性心律失常或心脏破裂）", "isMustHit": True}
                ]
            }
        ],
        "extraQuestions": [
            {
                "id": "c01-q1",
                "question": "为什么急性心肌梗死发病 24 小时内禁用洋地黄且严禁用力排便？",
                "answer": "24 小时内心肌处于急性缺血坏死高敏状态，使用洋地黄极易诱发{{室颤}}等致命心律失常；用力排便使腹压和心脏负荷骤增，易诱发{{恶性心律失常或心脏破裂}}。"
            }
        ],
        "warnings": [
            {"id": "w-c01-1", "text": "AMI 发病 24 小时内{{禁用洋地黄}}，且{{严禁用力排便}}", "reason": "易诱发室颤或心脏破裂", "severity": "critical"}
        ],
        "relatedConceptIds": ["nk-04"]
    },

    # =========================================================================
    # 2. 肝硬化并发上消化道出血与肝性脑病
    # =========================================================================
    {
        "id": "case-cirrhosis-02",
        "cardType": "nursing_case",
        "subject": "nursing_308",
        "subCategory": "内科病例·消化系统",
        "title": "病例二：肝硬化并发上消化道大出血与肝性脑病",
        "tags": ["急救首选", "禁忌红线", "管道护理", "必背数值"],
        "importance": 3,
        "sourceRef": "《内外科高频病例分析题库》P2",
        "system": "消化系统",
        "vignetteSegments": [
            {"id": "c02-s1", "text": "患者，男，54岁，", "isClue": False},
            {"id": "c02-s2", "text": "乙肝后肝硬化病史8年。今日中午进食油炸花生后", "isClue": True, "clueCategory": "history", "clueHint": "肝硬化基础 + 粗糙坚硬食物诱发食管胃底曲张静脉破裂"},
            {"id": "c02-s3", "text": "突发呕血约600 ml，呈暗红色，随后排柏油样黑便2次，伴头晕、心悸。", "isClue": True, "clueCategory": "symptom", "clueHint": "呕血 600 ml + 黑便 → 上消化道大出血"},
            {"id": "c02-s4", "text": "查体：T 36.6℃，", "isClue": False},
            {"id": "c02-s5", "text": "P 118 次/分，R 24 次/分，BP 85/55 mmHg，", "isClue": True, "clueCategory": "sign", "clueHint": "脉快血压低（休克指数 >1.3）→ 伴失血性休克"},
            {"id": "c02-s6", "text": "神志淡漠，", "isClue": True, "clueCategory": "sign", "clueHint": "精神神经症状提示肝性脑病"},
            {"id": "c02-s7", "text": "皮肤巩膜黄染，可见蜘蛛痣，腹部膨隆，移动性浊音阳性，", "isClue": True, "clueCategory": "sign", "clueHint": "肝功能减退与门静脉高压腹水典型体征"},
            {"id": "c02-s8", "text": "双上肢平举可见扑翼样震颤。", "isClue": True, "clueCategory": "sign", "clueHint": "扑翼样震颤为肝性脑病（昏迷前期）特征体征"}
        ],
        "clinicalDiagnosis": {
            "name": "{{食管胃底静脉曲张破裂致上消化道大出血}}（伴{{失血性休克}}）并发{{肝性脑病（昏迷前期）}}",
            "basis": [
                "乙肝肝硬化病史 + 进食粗糙食物诱因",
                "突发呕血 600 ml、柏油样黑便、脉率 118 次/分、BP 85/55 mmHg（大出血伴休克）",
                "神志淡漠 + {{扑翼样震颤}}（肝性脑病昏迷前期依据）"
            ]
        },
        "nursingDiagnoses": [
            {
                "id": "c02-d1",
                "problem": "体液不足",
                "relatedTo": "上消化道大量出血",
                "manifestedBy": "呕血、黑便、脉搏增快（118次/分）、血压下降（85/55 mmHg）",
                "priority": "primary",
                "priorityReason": "失血性休克直接危及循环与生命，需立即建立双通路补液抗休克"
            },
            {
                "id": "c02-d2",
                "problem": "急性意识障碍",
                "relatedTo": "血氨升高致肝性脑病",
                "manifestedBy": "神志淡漠、扑翼样震颤",
                "priority": "secondary"
            },
            {
                "id": "c02-d3",
                "problem": "有窒息的危险",
                "relatedTo": "大量呕血及意识障碍易致误吸",
                "priority": "potential"
            }
        ],
        "measures": [
            {
                "dimension": "抗休克与体位",
                "points": [
                    {"id": "c02-m1", "text": "立即取{{平卧位、下肢略抬高，头偏向一侧}}防误吸", "isMustHit": True},
                    {"id": "c02-m2", "text": "迅速建立{{两条静脉通路}}，快速补液、配血输血（宜输{{新鲜血}}，忌大量库存血防血氨升高）", "isMustHit": True}
                ]
            },
            {
                "dimension": "止血与管道护理",
                "points": [
                    {"id": "c02-m3", "text": "遵医嘱应用生长抑素、特利加压素等止血药；必要时配合行{{三腔二囊管}}压迫止血（每 {{12–24h 放气 15–30 min}} 防黏膜坏死，{{床旁备剪刀}}）", "isMustHit": True}
                ]
            },
            {
                "dimension": "肝性脑病针对性护理",
                "points": [
                    {"id": "c02-m4", "text": "急性出血期{{绝对禁食}}；出血停止后短期内仍需{{限制蛋白质摄入}}", "isMustHit": True},
                    {"id": "c02-m5", "text": "清除肠道积血减氨吸收：{{严禁用肥皂水灌肠}}，改用{{生理盐水或弱酸性溶液（稀醋酸）}}灌肠，或口服{{乳果糖}}酸化肠道；{{禁用镇静安眠药}}", "isMustHit": True}
                ]
            },
            {
                "dimension": "病情观察",
                "points": [
                    {"id": "c02-m6", "text": "严密监测生命体征、神志瞳孔、呕血黑便次数及量、{{24 小时尿量}}", "isMustHit": False}
                ]
            }
        ],
        "extraQuestions": [
            {
                "id": "c02-q1",
                "question": "肝性脑病患者为何严禁用肥皂水灌肠及大量输注库存血？",
                "answer": "{{肥皂水呈碱性}}会促使肠道铵离子转化为氨被大量吸收入血；{{库存血}}保存时间越长含氨量越高，且易诱发肝性脑病加重，故宜输新鲜血并用生理盐水或弱酸性溶液灌肠。"
            }
        ],
        "warnings": [
            {"id": "w-c02-1", "text": "肝性脑病{{严禁用肥皂水灌肠}}、{{禁用镇静安眠药}}、忌大量输库存血", "reason": "均会加重氨中毒或抑制中枢诱发肝昏迷", "severity": "critical"}
        ],
        "relatedConceptIds": ["nk-05"]
    },

    # =========================================================================
    # 3. 糖尿病酮症酸中毒（DKA）
    # =========================================================================
    {
        "id": "case-dka-03",
        "cardType": "nursing_case",
        "subject": "nursing_308",
        "subCategory": "内科病例·内分泌系统",
        "title": "病例三：糖尿病酮症酸中毒（DKA）",
        "tags": ["急救首选", "必背数值", "高频简答"],
        "importance": 3,
        "sourceRef": "《内外科高频病例分析题库》P2-P3",
        "system": "内分泌系统",
        "vignetteSegments": [
            {"id": "c03-s1", "text": "患者，女，24岁，", "isClue": False},
            {"id": "c03-s2", "text": "1型糖尿病病史5年，近期因感冒自行停用胰岛素2天。", "isClue": True, "clueCategory": "history", "clueHint": "感染 + 擅停胰岛素为 DKA 最常见诱因"},
            {"id": "c03-s3", "text": "今日出现明显恶心、呕吐、腹痛、烦渴多饮、极度乏力，渐入嗜睡状态。", "isClue": True, "clueCategory": "symptom", "clueHint": "胃肠症状、多饮脱水与意识改变"},
            {"id": "c03-s4", "text": "查体：T 37.9℃，P 116 次/分，", "isClue": False},
            {"id": "c03-s5", "text": "R 28 次/分，呼吸深大，呼气有烂苹果味，BP 90/60 mmHg，皮肤干燥、弹性差。", "isClue": True, "clueCategory": "sign", "clueHint": "库斯莫尔呼吸 + 烂苹果味（丙酮气味）+ 严重脱水体征"},
            {"id": "c03-s6", "text": "辅助检查：随机血糖 24.8 mmol/L，尿酮体（++++），血 pH 7.18。", "isClue": True, "clueCategory": "exam", "clueHint": "高血糖 + 强阳性尿酮 + 酸中毒（pH < 7.35）确诊 DKA"}
        ],
        "clinicalDiagnosis": {
            "name": "{{糖尿病酮症酸中毒（DKA）}}",
            "basis": [
                "1 型糖尿病擅停胰岛素史",
                "呼吸深大、呼气有{{烂苹果味}}、明显脱水貌及嗜睡",
                "随机血糖 {{24.8 mmol/L}}、尿酮体 {{（++++）}}、血 pH {{7.18}}"
            ]
        },
        "nursingDiagnoses": [
            {
                "id": "c03-d1",
                "problem": "体液不足",
                "relatedTo": "高血糖致渗透性利尿及呕吐",
                "manifestedBy": "烦渴、皮肤干燥弹性差、血压偏低（90/60 mmHg）",
                "priority": "primary",
                "priorityReason": "严重脱水与低血容量可直接导致休克，纠正脱水为急救首要关键"
            },
            {
                "id": "c03-d2",
                "problem": "血糖不稳定（营养失调）",
                "relatedTo": "自行停用胰岛素致糖代谢紊乱",
                "manifestedBy": "血糖 24.8 mmol/L、尿酮体（++++）、pH 7.18",
                "priority": "secondary"
            },
            {
                "id": "c03-d3",
                "problem": "知识缺乏",
                "relatedTo": "缺乏糖尿病规范用药及急性并发症预防知识",
                "priority": "secondary"
            }
        ],
        "measures": [
            {
                "dimension": "迅速补液（首要关键措施）",
                "points": [
                    {"id": "c03-m1", "text": "建立两条静脉通路，遵循{{“先盐后糖、先快后慢”}}原则；先输注{{生理盐水}}扩容，当血糖降至 {{13.9 mmol/L}} 时改输 {{5% 葡萄糖加胰岛素}}，防低血糖与脑水肿", "isMustHit": True}
                ]
            },
            {
                "dimension": "小剂量胰岛素持续静滴",
                "points": [
                    {"id": "c03-m2", "text": "遵医嘱以 {{0.1 U/(kg·h)}} 持续静滴{{短效胰岛素}}，使血糖平稳下降，防下降过快诱发脑水肿", "isMustHit": True}
                ]
            },
            {
                "dimension": "纠正电解质与酸碱失衡",
                "points": [
                    {"id": "c03-m3", "text": "遵循{{“见尿补钾”}}原则（血钾正常或偏低且有尿即开始补钾）；仅在严重酸中毒（{{pH < 7.1}}）时遵医嘱少量补碱", "isMustHit": True}
                ]
            },
            {
                "dimension": "严密监测与健康教育",
                "points": [
                    {"id": "c03-m4", "text": "每 {{1–2 小时}}监测血糖、血酮、电解质及生命体征、神志和尿量", "isMustHit": False},
                    {"id": "c03-m5", "text": "病情稳定后强化健康教育，强调{{严禁自行停用或随意更改胰岛素剂量}}", "isMustHit": True}
                ]
            }
        ],
        "extraQuestions": [
            {
                "id": "c03-q1",
                "question": "DKA 补液时血糖降至多少需更换输液液体？胰岛素为何采用小剂量持续静滴？",
                "answer": "当血糖降至 {{13.9 mmol/L}} 时改输 {{5% 葡萄糖加胰岛素}}；以 {{0.1 U/(kg·h)}} 小剂量短效胰岛素静滴可有效抑制酮体生成同时避免血糖骤降诱发{{脑水肿与低血糖}}。"
            }
        ],
        "warnings": [
            {"id": "w-c03-1", "text": "DKA 不可过早过多补碱，仅在 {{pH < 7.1}} 时少量补碱；{{严禁自行停用胰岛素}}", "reason": "过度补碱可加重细胞内酸中毒与脑水肿", "severity": "caution"}
        ],
        "relatedConceptIds": ["nk-09"]
    },

    # =========================================================================
    # 4. 慢性肾衰竭（尿毒症）伴高钾血症与动静脉内瘘
    # =========================================================================
    {
        "id": "case-crf-04",
        "cardType": "nursing_case",
        "subject": "nursing_308",
        "subCategory": "内科病例·泌尿系统",
        "title": "病例四：慢性肾衰竭伴严重高钾血症与动静脉内瘘护理",
        "tags": ["急救首选", "禁忌红线", "必背数值", "高频简答"],
        "importance": 3,
        "sourceRef": "《内外科高频病例分析题库》P3-P4",
        "system": "泌尿系统",
        "vignetteSegments": [
            {"id": "c04-s1", "text": "患者，男，58岁，慢性肾小球肾炎病史15年，", "isClue": False},
            {"id": "c04-s2", "text": "规律血液透析（左前臂动静脉内瘘）1年。", "isClue": True, "clueCategory": "history", "clueHint": "明确左前臂存在需严格“四禁”保护的动静脉内瘘"},
            {"id": "c04-s3", "text": "近3天因过量食用橘子、香蕉且未按时透析，", "isClue": True, "clueCategory": "history", "clueHint": "高钾水果摄入 + 漏透 → 诱发高钾血症"},
            {"id": "c04-s4", "text": "出现极度乏力、四肢麻木、心悸、恶心呕吐、24小时尿量仅80 ml。", "isClue": True, "clueCategory": "symptom", "clueHint": "无尿（<100 ml/d）+ 高钾神经肌肉抑制表现"},
            {"id": "c04-s5", "text": "查体：BP 165/95 mmHg，", "isClue": False},
            {"id": "c04-s6", "text": "心率 48 次/分，律不齐。", "isClue": True, "clueCategory": "sign", "clueHint": "严重心动过缓与心律失常提示心肌毒性"},
            {"id": "c04-s7", "text": "实验室检查：血肌酐 820 μmol/L，血钾 6.8 mmol/L；心电图示 T 波高尖、QRS 波增宽。", "isClue": True, "clueCategory": "exam", "clueHint": "血钾 >5.5 mmol/L 伴 T 波高尖、QRS 增宽，随时心脏骤停"}
        ],
        "clinicalDiagnosis": {
            "name": "慢性肾衰竭（尿毒症期）并发{{严重高钾血症}}",
            "basis": [
                "长期慢性肾炎规律血透史，近 3 天高钾饮食且未按时透析",
                "少尿/无尿（80 ml/24h）、心动过缓（48 次/分）",
                "血钾 {{6.8 mmol/L}}，心电图 {{T 波高尖、QRS 波增宽}}"
            ]
        },
        "nursingDiagnoses": [
            {
                "id": "c04-d1",
                "problem": "潜在并发症：心室颤动、心搏骤停（严重高钾血症）",
                "priority": "primary",
                "priorityReason": "血钾 6.8 mmol/L 伴心率 48 次/分及 QRS 增宽，随时可致心脏骤停，为当前最危及生命的首优问题"
            },
            {
                "id": "c04-d2",
                "problem": "体液过多",
                "relatedTo": "肾小球滤过率严重下降及未按时透析致水钠潴留",
                "manifestedBy": "24 小时尿量仅 80 ml、血压升高（165/95 mmHg）",
                "priority": "secondary"
            },
            {
                "id": "c04-d3",
                "problem": "知识缺乏",
                "relatedTo": "缺乏低钾饮食控制及按时透析依从性知识",
                "priority": "secondary"
            }
        ],
        "measures": [
            {
                "dimension": "高钾急救：停钾与监护",
                "points": [
                    {"id": "c04-m1", "text": "立即{{停止一切含钾食物与药物}}摄入，持续{{心电监护}}，密切观察心率、心律变化", "isMustHit": True}
                ]
            },
            {
                "dimension": "对抗心肌毒性（首选）",
                "points": [
                    {"id": "c04-m2", "text": "立即遵医嘱缓慢静脉注射 {{10% 葡萄糖酸钙 10–20 ml}}（直接对抗钾对心肌的毒性）", "isMustHit": True}
                ]
            },
            {
                "dimension": "促钾内移与排钾",
                "points": [
                    {"id": "c04-m3", "text": "遵医嘱静脉滴注 {{5% 碳酸氢钠}}，或“{{高渗葡萄糖 + 胰岛素}}”促 K+ 向细胞内转移", "isMustHit": True},
                    {"id": "c04-m4", "text": "最有效排钾：立即联系安排{{急诊血液透析}}；遵医嘱予聚苯乙烯磺酸钠等阳离子交换树脂", "isMustHit": True}
                ]
            },
            {
                "dimension": "健康指导",
                "points": [
                    {"id": "c04-m5", "text": "指导严格控制高钾食物（橘子、香蕉、蘑菇等），按时规律透析", "isMustHit": False}
                ]
            }
        ],
        "extraQuestions": [
            {
                "id": "c04-q1",
                "question": "当前最危及生命的问题是什么？简述左前臂动静脉内瘘的保护要点。",
                "answer": "当前最危及生命的问题是{{严重高钾血症（6.8 mmol/L）}}，随时可诱发心室颤动或心脏骤停。左前臂动静脉内瘘保护要点：① {{“四禁”原则}}：造瘘侧肢体严禁{{测血压、抽血、静脉输液、提重物或受压}}（忌穿紧袖衣、忌戴手表、睡觉勿压迫）；② 每日自查触摸内瘘有无{{震颤}}、听诊有无{{血管杂音}}，减弱或消失立即就医；③ 保持局部清洁干燥，透析后穿刺点适度按压止血（以不出血且能触及震颤为度）。"
            }
        ],
        "warnings": [
            {"id": "w-c04-1", "text": "血液透析动静脉内瘘侧肢体严禁{{测血压、抽血、输液、提重物或受压}}", "reason": "防止内瘘闭塞、血栓形成或大出血", "severity": "critical"}
        ],
        "relatedConceptIds": ["nk-07", "wk-01"]
    },

    # =========================================================================
    # 5. 甲状腺大部切除术后出血致呼吸困难
    # =========================================================================
    {
        "id": "case-thyroid-05",
        "cardType": "nursing_case",
        "subject": "nursing_308",
        "subCategory": "外科病例·颈部外科",
        "title": "病例五：甲状腺大部切除术后切口内出血致呼吸困难",
        "tags": ["急救首选", "必背数值", "高频简答"],
        "importance": 3,
        "sourceRef": "《内外科高频病例分析题库》P4",
        "system": "颈部外科",
        "vignetteSegments": [
            {"id": "c05-s1", "text": "患者，女，38岁，因原发性甲亢行甲状腺大部切除术，", "isClue": False},
            {"id": "c05-s2", "text": "术后6小时", "isClue": True, "clueCategory": "history", "clueHint": "术后 48 小时内为呼吸困难和窒息最高发时段"},
            {"id": "c05-s3", "text": "患者突发烦躁不安、呼吸困难、发绀，自觉颈部压迫感。", "isClue": True, "clueCategory": "symptom", "clueHint": "典型气道受压缺氧表现"},
            {"id": "c05-s4", "text": "查体：P 124 次/分，R 30 次/分，BP 130/80 mmHg，", "isClue": False},
            {"id": "c05-s5", "text": "颈部明显肿胀增粗，切口敷料渗血较多。", "isClue": True, "clueCategory": "sign", "clueHint": "锁定原因为切口内出血形成血肿压迫气管"}
        ],
        "clinicalDiagnosis": {
            "name": "甲状腺术后{{呼吸困难和窒息}}（{{切口内出血血肿压迫气管}}所致）",
            "basis": [
                "甲状腺大部切除术后 {{48 小时内（术后 6 小时）}}突发烦躁、呼吸困难、发绀",
                "颈部明显肿胀增粗、切口敷料渗血较多"
            ]
        },
        "nursingDiagnoses": [
            {
                "id": "c05-d1",
                "problem": "窒息的危险 / 低效性呼吸型态",
                "relatedTo": "切口内出血血肿压迫气管",
                "manifestedBy": "呼吸困难（R 30次/分）、发绀、烦躁、颈部明显肿胀",
                "priority": "primary",
                "priorityReason": "气道压迫梗阻可于短时间内窒息死亡，必须立即床旁拆线解除压迫"
            },
            {
                "id": "c05-d2",
                "problem": "体液不足（或潜在失血性休克）",
                "relatedTo": "术后切口内活动性出血",
                "manifestedBy": "敷料渗血较多、P 124 次/分",
                "priority": "secondary"
            },
            {
                "id": "c05-d3",
                "problem": "焦虑/恐惧",
                "relatedTo": "突发严重呼吸困难及濒死感",
                "priority": "secondary"
            }
        ],
        "measures": [
            {
                "dimension": "立即解除压迫（首要）",
                "points": [
                    {"id": "c05-m1", "text": "迅速报告医生，立即在床旁{{剪开/拆除切口缝线，敞开切口，清除血肿}}，解除对气管的压迫", "isMustHit": True}
                ]
            },
            {
                "dimension": "保持气道通畅与吸氧",
                "points": [
                    {"id": "c05-m2", "text": "立即给予{{高流量吸氧}}；若清除血肿后呼吸困难仍不缓解，立即配合行{{气管切开或气管插管}}", "isMustHit": True}
                ]
            },
            {
                "dimension": "止血与监测",
                "points": [
                    {"id": "c05-m3", "text": "迅速建立静脉通路，做好再次入手术室彻底止血的准备；严密监测生命体征与血氧饱和度", "isMustHit": True}
                ]
            }
        ],
        "extraQuestions": [
            {
                "id": "c05-q1",
                "question": "甲状腺术后常规床旁应备哪些物品？",
                "answer": "床旁常规备：{{无菌气管切开包}}、{{无菌手套}}、{{拆线剪}}、吸痰器及吸氧装置。"
            }
        ],
        "warnings": [
            {"id": "w-c05-1", "text": "术后血肿压迫致窒息切忌等待送手术室，必须{{立即床旁拆线敞开切口清除血肿}}", "reason": "延误数分钟即可造成不可逆缺氧窒息死亡", "severity": "critical"}
        ],
        "relatedConceptIds": ["wk-06"]
    },

    # =========================================================================
    # 6. 张力性气胸与胸腔闭式引流
    # =========================================================================
    {
        "id": "case-pneumothorax-06",
        "cardType": "nursing_case",
        "subject": "nursing_308",
        "subCategory": "外科病例·胸部外科",
        "title": "病例六：右侧张力性气胸与胸腔闭式引流护理",
        "tags": ["急救首选", "管道护理", "必背数值", "禁忌红线", "高频简答"],
        "importance": 3,
        "sourceRef": "《内外科高频病例分析题库》P4-P5",
        "system": "胸部外科",
        "vignetteSegments": [
            {"id": "c06-s1", "text": "患者，男，32岁，", "isClue": False},
            {"id": "c06-s2", "text": "车祸致右侧胸部撞伤1小时。", "isClue": True, "clueCategory": "history", "clueHint": "胸部外伤史，明确患侧为右侧"},
            {"id": "c06-s3", "text": "入院时极度呼吸困难、大汗、发绀、烦躁不安。", "isClue": True, "clueCategory": "symptom", "clueHint": "严重通气/换气障碍与纵隔受压"},
            {"id": "c06-s4", "text": "查体：P 128 次/分，R 34 次/分，BP 88/56 mmHg，", "isClue": True, "clueCategory": "sign", "clueHint": "心率快、低血压提示纵隔移位阻碍静脉回流致休克"},
            {"id": "c06-s5", "text": "右侧胸廓饱满，呼吸运动减弱，颈部及右胸壁触及明显皮下气肿（握雪感），气管明显向左侧移位，右肺叩诊鼓音、呼吸音消失。", "isClue": True, "clueCategory": "sign", "clueHint": "皮下气肿 + 气管向健侧移位 + 鼓音呼吸音消失 → 典型张力性气胸"}
        ],
        "clinicalDiagnosis": {
            "name": "{{右侧张力性气胸}}",
            "basis": [
                "右胸外伤后极度呼吸困难、发绀伴休克表现",
                "右胸廓饱满、{{皮下气肿（握雪感）}}、{{气管向健侧（左侧）移位}}、右肺鼓音及呼吸音消失"
            ]
        },
        "nursingDiagnoses": [
            {
                "id": "c06-d1",
                "problem": "气体交换受损 / 低效性呼吸型态",
                "relatedTo": "胸膜腔高压积气致肺严重萎陷及纵隔移位",
                "manifestedBy": "极度呼吸困难、发绀、右肺呼吸音消失",
                "priority": "primary",
                "priorityReason": "胸膜腔高压迅速压迫健肺和大血管，急诊穿刺排气减压刻不容缓"
            },
            {
                "id": "c06-d2",
                "problem": "心输出量减少",
                "relatedTo": "胸腔高压与纵隔移位阻碍静脉回流",
                "manifestedBy": "BP 88/56 mmHg、P 128 次/分",
                "priority": "secondary"
            },
            {
                "id": "c06-d3",
                "problem": "潜在并发症：感染、引流管滑脱或堵塞",
                "priority": "potential"
            }
        ],
        "measures": [
            {
                "dimension": "急诊首要急救措施",
                "points": [
                    {"id": "c06-m1", "text": "立即在{{患侧（右侧）锁骨中线第 2 肋间穿刺抽气减压}}（紧急时可用粗针头尾部缚剪口橡皮指套行单向活瓣排气），随后尽快行{{胸腔闭式引流术}}", "isMustHit": True}
                ]
            },
            {
                "dimension": "胸腔闭式引流：保持密闭与无菌",
                "points": [
                    {"id": "c06-m2", "text": "水封瓶长玻璃管没入水下 {{3–4 cm}}，水封瓶始终低于胸壁引流口平面 {{60–100 cm}}，{{严禁提拉高过胸腔}}防液体倒流", "isMustHit": True}
                ]
            },
            {
                "dimension": "保持通畅与观察",
                "points": [
                    {"id": "c06-m3", "text": "患者取{{半坐卧位}}，鼓励深呼吸和有效咳嗽；定时挤压引流管防堵塞；观察水柱波动（正常 {{4–6 cm}}）及引流液量、颜色、性状", "isMustHit": True}
                ]
            }
        ],
        "extraQuestions": [
            {
                "id": "c06-q1",
                "question": "胸腔闭式引流发生脱管如何应急处理？拔管指征与配合要点是什么？",
                "answer": "脱管处理：① 若引流管从胸腔滑脱，立即{{用手捏闭伤口处皮肤}}，消毒后用{{凡士林纱布加厚敷料封闭}}伤口并报告医生；② 若仅水封瓶连接处脱落，立即{{反折近端胸管}}并更换无菌水封瓶。拔管指征：置管 48–72h 后，24h 引流液 {{<50 ml}}、脓液 {{<10 ml}}、无气体逸出、胸片肺复张良好；拔管时嘱{{深吸气后屏气}}迅速拔出并以凡士林纱布封闭。"
            }
        ],
        "warnings": [
            {"id": "w-c06-1", "text": "胸腔闭式引流{{严禁将水封瓶提拉高过胸腔平面}}", "reason": "防止瓶内水与分泌物倒流回胸膜腔", "severity": "critical"}
        ],
        "relatedConceptIds": ["wk-07"]
    },

    # =========================================================================
    # 7. 急性梗阻性化脓性胆管炎（AOSC）与 T 管护理
    # =========================================================================
    {
        "id": "case-aosc-07",
        "cardType": "nursing_case",
        "subject": "nursing_308",
        "subCategory": "外科病例·肝胆外科",
        "title": "病例七：急性梗阻性化脓性胆管炎（AOSC）与 T 管护理",
        "tags": ["急救首选", "管道护理", "必背数值", "高频简答"],
        "importance": 3,
        "sourceRef": "《内外科高频病例分析题库》P5",
        "system": "肝胆外科",
        "vignetteSegments": [
            {"id": "c07-s1", "text": "患者，女，60岁，", "isClue": False},
            {"id": "c07-s2", "text": "胆总管结石病史5年。", "isClue": True, "clueCategory": "history", "clueHint": "胆道梗阻基础"},
            {"id": "c07-s3", "text": "1天前突发右上腹绞痛，继而出现寒战、高热、皮肤巩膜黄染，", "isClue": True, "clueCategory": "symptom", "clueHint": "腹痛、寒战高热、黄疸 = Charcot 三联征"},
            {"id": "c07-s4", "text": "入院前2小时出现神志淡漠、谵妄。", "isClue": True, "clueCategory": "symptom", "clueHint": "神经中枢受抑制表现"},
            {"id": "c07-s5", "text": "查体：T 39.8℃，P 130 次/分，R 28 次/分，BP 78/50 mmHg，", "isClue": True, "clueCategory": "sign", "clueHint": "高热 + 感染性休克（三联征 + 休克 + 意识障碍 = Reynolds 五联征）"},
            {"id": "c07-s6", "text": "右上腹压痛、反跳痛及肌紧张。拟急诊行胆总管切开取石 + T 管引流术。", "isClue": False}
        ],
        "clinicalDiagnosis": {
            "name": "{{急性梗阻性化脓性胆管炎（AOSC）}}",
            "basis": [
                "胆总管结石病史",
                "典型表现为 {{Reynolds 五联征}}（腹痛、寒战高热、黄疸 + {{休克}} + {{神经中枢受抑制表现}}）"
            ]
        },
        "nursingDiagnoses": [
            {
                "id": "c07-d1",
                "problem": "组织灌注量改变 / 体液不足",
                "relatedTo": "严重胆道感染致感染性休克",
                "manifestedBy": "BP 78/50 mmHg、P 130 次/分、神志淡漠谵妄",
                "priority": "primary",
                "priorityReason": "感染性休克直接威胁生命，需抗休克同时争分夺秒手术解除胆道梗阻"
            },
            {
                "id": "c07-d2",
                "problem": "体温过高",
                "relatedTo": "胆道急性化脓性感染",
                "manifestedBy": "T 39.8℃、寒战",
                "priority": "secondary"
            },
            {
                "id": "c07-d3",
                "problem": "潜在并发症：胆瘘、T 管堵塞或脱出",
                "priority": "potential"
            }
        ],
        "measures": [
            {
                "dimension": "术前抗休克与减压",
                "points": [
                    {"id": "c07-m1", "text": "立即取{{中凹卧位}}、吸氧；迅速建立静脉通路{{抗休克补液}}", "isMustHit": True},
                    {"id": "c07-m2", "text": "早期联合应用足量{{广谱抗生素}}；物理降温；{{绝对禁食、胃肠减压}}", "isMustHit": True},
                    {"id": "c07-m3", "text": "争分夺秒完善急诊术前准备（{{解除胆道梗阻}}是治疗关键）", "isMustHit": True}
                ]
            },
            {
                "dimension": "术后 T 管妥善固定与防感染",
                "points": [
                    {"id": "c07-m4", "text": "妥善固定防牵拉滑脱；严格无菌操作，每日更换引流袋，保持{{引流袋低于切口平面}}防逆行感染；引流口周围涂{{氧化锌软膏}}防胆汁刺激", "isMustHit": True}
                ]
            },
            {
                "dimension": "术后观察与记录",
                "points": [
                    {"id": "c07-m5", "text": "记录 24 小时胆汁量（正常 {{300–700 ml}}）、颜色及性状；胆汁突然减少或增多均应查明原因", "isMustHit": True}
                ]
            }
        ],
        "extraQuestions": [
            {
                "id": "c07-q1",
                "question": "简述胆道术后 T 管的拔管指征。",
                "answer": "一般置管 {{14 天}}左右；需满足：患者无腹痛发热、黄疸消退、胆汁清亮减少、试行夹管 {{1–2 天}}无不适，且经 {{T 管造影}}证实胆道通畅、无残余结石后方可拔管。"
            }
        ],
        "warnings": [
            {"id": "w-c07-1", "text": "T 管引流袋必须{{低于切口平面}}，切忌未做造影即盲目拔管", "reason": "引流袋过高致胆汁逆流感染；未证实通畅拔管易致致命性胆汁性腹膜炎", "severity": "critical"}
        ],
        "relatedConceptIds": ["wk-08"]
    },

    # =========================================================================
    # 8. 胫腓骨骨折并发骨筋膜室综合征
    # =========================================================================
    {
        "id": "case-osteofascial-08",
        "cardType": "nursing_case",
        "subject": "nursing_308",
        "subCategory": "外科病例·骨科",
        "title": "病例八：胫腓骨骨折并发骨筋膜室综合征",
        "tags": ["急救首选", "禁忌红线", "临床卧位", "高频简答"],
        "importance": 3,
        "sourceRef": "《内外科高频病例分析题库》P6",
        "system": "骨科",
        "vignetteSegments": [
            {"id": "c08-s1", "text": "患者，男，29岁，高处坠落致右小腿胫腓骨闭合性骨折，", "isClue": True, "clueCategory": "history", "clueHint": "小腿是骨筋膜室综合征最常见好发部位之一"},
            {"id": "c08-s2", "text": "行手法复位石膏管型外固定。固定后8小时，", "isClue": True, "clueCategory": "history", "clueHint": "过紧石膏外固定导致室内容积受限"},
            {"id": "c08-s3", "text": "患者诉右小腿持续性剧烈疼痛，应用常规镇痛药不能缓解，右足趾麻木、发凉、苍白。", "isClue": True, "clueCategory": "symptom", "clueHint": "进行性剧痛（止痛药无效）+ 远端感觉/血运障碍"},
            {"id": "c08-s4", "text": "查体：右小腿高度肿胀、皮肤发亮、张力极高，", "isClue": True, "clueCategory": "sign", "clueHint": "筋膜室内高压特征体征"},
            {"id": "c08-s5", "text": "被动牵拉右足趾时引起小腿剧烈疼痛，足背动脉搏动明显减弱。", "isClue": True, "clueCategory": "sign", "clueHint": "被动牵拉痛阳性 + 动脉搏动减弱 → 确诊骨筋膜室综合征"}
        ],
        "clinicalDiagnosis": {
            "name": "胫腓骨骨折并发{{骨筋膜室综合征}}",
            "basis": [
                "小腿骨折石膏管型外固定后出现常规镇痛药不能缓解的持续性剧痛",
                "高度肿胀张力高、{{被动牵拉足趾剧痛}}、足趾麻木苍白、{{足背动脉搏动明显减弱}}"
            ]
        },
        "nursingDiagnoses": [
            {
                "id": "c08-d1",
                "problem": "外周组织灌注无效",
                "relatedTo": "石膏外固定过紧及室内压升高致动脉血供受阻",
                "manifestedBy": "剧痛、足趾苍白发凉麻木、足背动脉搏动减弱",
                "priority": "primary",
                "priorityReason": "缺血持续数小时即可致肌肉坏死甚至截肢，解除压迫恢复灌注为最紧急任务"
            },
            {
                "id": "c08-d2",
                "problem": "急性疼痛",
                "relatedTo": "骨筋膜室内压骤增与神经肌肉缺血",
                "manifestedBy": "持续性剧痛、被动牵拉痛",
                "priority": "secondary"
            },
            {
                "id": "c08-d3",
                "problem": "潜在并发症：缺血性肌挛缩、肢体坏疽、挤压综合征（急性肾衰）",
                "priority": "potential"
            }
        ],
        "measures": [
            {
                "dimension": "紧急解除外固定压迫（首要）",
                "points": [
                    {"id": "c08-m1", "text": "立即报告医生，迅速{{切开/松解石膏管型及一切外固定绷带}}，解除外部压迫", "isMustHit": True}
                ]
            },
            {
                "dimension": "体位禁忌与患肢放置",
                "points": [
                    {"id": "c08-m2", "text": "将患肢置于{{与心脏同一水平（平放）}}，{{严禁抬高患肢}}", "isMustHit": True}
                ]
            },
            {
                "dimension": "病情观察与切开减压准备",
                "points": [
                    {"id": "c08-m3", "text": "密切观察患肢末梢血运（{{5P 征}}）；若松解后无缓解，立即做好{{骨筋膜室切开减压术}}准备，术后警惕{{挤压综合征}}（监测尿量、尿色及血钾）", "isMustHit": True}
                ]
            }
        ],
        "extraQuestions": [
            {
                "id": "c08-q1",
                "question": "为什么骨筋膜室综合征患者严禁抬高患肢？若松解外固定后症状无缓解应如何处理？",
                "answer": "应将患肢{{平放于心脏同一水平}}；若{{抬高患肢}}会进一步降低局部动脉灌注压，加重肢体远端缺血与肌肉坏死。若彻底松解外固定后仍无改善，应立即行急诊{{骨筋膜室切开减压术}}（防止缺血性肌挛缩或肢体坏疽）。"
            }
        ],
        "warnings": [
            {"id": "w-c08-1", "text": "骨筋膜室综合征{{严禁抬高患肢}}，且忌单纯依赖止痛药掩盖病情", "reason": "抬高患肢降低动脉灌注压，加速肌肉神经缺血坏死", "severity": "critical"}
        ],
        "relatedConceptIds": ["wk-09"]
    },

    # =========================================================================
    # 9. COPD 合并Ⅱ型呼吸衰竭（来自《核心复习资料》例题一）
    # =========================================================================
    {
        "id": "case-copd-09",
        "cardType": "nursing_case",
        "subject": "nursing_308",
        "subCategory": "内科病例·呼吸系统",
        "title": "病例九：COPD 急性加重合并Ⅱ型呼吸衰竭",
        "tags": ["必背数值", "禁忌红线", "临床卧位", "高频简答"],
        "importance": 3,
        "sourceRef": "《核心复习资料》P3-P4 例题一",
        "system": "呼吸系统",
        "vignetteSegments": [
            {"id": "c09-s1", "text": "患者，男，68岁，吸烟史40年。", "isClue": True, "clueCategory": "history", "clueHint": "长期重度吸烟为 COPD 最重要环境危险因素"},
            {"id": "c09-s2", "text": "反复咳嗽、咳痰15年，活动后气促5年，3天前受凉后症状加重，咳黄色脓痰，不易咳出，伴明显呼吸困难、嗜睡。", "isClue": True, "clueCategory": "symptom", "clueHint": "慢性咳痰喘 + 急性感染加重 + 嗜睡（警惕早期肺性脑病）"},
            {"id": "c09-s3", "text": "查体：T 38.2℃，P 108 次/分，R 26 次/分，BP 135/85 mmHg，口唇发绀，桶状胸，双肺可闻及干湿啰音。", "isClue": True, "clueCategory": "sign", "clueHint": "桶状胸（肺气肿体征）+ 发绀 + 干湿啰音"},
            {"id": "c09-s4", "text": "动脉血气分析：pH 7.31，PaO2 52 mmHg，PaCO2 68 mmHg。", "isClue": True, "clueCategory": "exam", "clueHint": "PaO2 < 60 且 PaCO2 > 50 mmHg 伴 pH 下降 → Ⅱ型呼吸衰竭伴呼吸性酸中毒"}
        ],
        "clinicalDiagnosis": {
            "name": "{{COPD 急性加重期}} 合并 {{Ⅱ型呼吸衰竭}}（失代偿期呼吸性酸中毒）",
            "basis": [
                "长期吸烟史及 15 年慢性咳嗽咳痰、气促病史，查体桶状胸",
                "动脉血气 {{PaO2 52 mmHg (<60)}} 且 {{PaCO2 68 mmHg (>50)}}，pH 7.31"
            ]
        },
        "nursingDiagnoses": [
            {
                "id": "c09-d1",
                "problem": "气体交换受损",
                "relatedTo": "气道阻塞、通气/换气功能障碍",
                "manifestedBy": "呼吸困难、口唇发绀、PaO2 降低（52 mmHg）、PaCO2 升高（68 mmHg）",
                "priority": "primary",
                "priorityReason": "依据 ABC 原则，纠正低氧血症与改善通气换气是维持生命的首优问题"
            },
            {
                "id": "c09-d2",
                "problem": "清理呼吸道无效",
                "relatedTo": "痰液黏稠、咳嗽无力",
                "manifestedBy": "咳黄色脓痰且不易咳出",
                "priority": "secondary"
            },
            {
                "id": "c09-d3",
                "problem": "体温过高",
                "relatedTo": "肺部感染",
                "manifestedBy": "T 38.2℃",
                "priority": "secondary"
            }
        ],
        "measures": [
            {
                "dimension": "一般护理",
                "points": [
                    {"id": "c09-m1", "text": "取{{半坐卧位}}，卧床休息，保持病室空气流通、温湿度适宜", "isMustHit": True}
                ]
            },
            {
                "dimension": "保持呼吸道通畅",
                "points": [
                    {"id": "c09-m2", "text": "指导{{有效咳嗽、翻身拍背}}，遵医嘱{{雾化吸入}}稀释痰液，必要时吸痰", "isMustHit": True}
                ]
            },
            {
                "dimension": "氧疗与病情观察",
                "points": [
                    {"id": "c09-m3", "text": "落实{{持续低流量、低浓度吸氧（1–2 L/min，25%–29%）}}", "isMustHit": True},
                    {"id": "c09-m4", "text": "严密监测生命体征、神志变化（警惕{{嗜睡加重}}提示{{肺性脑病}}）及动脉血气分析", "isMustHit": True}
                ]
            },
            {
                "dimension": "用药、饮食与康复指导",
                "points": [
                    {"id": "c09-m5", "text": "遵医嘱用抗生素、支扩剂及祛痰药，{{严禁使用镇静剂}}（防抑制呼吸）；予高热量高蛋白高维生素易消化饮食，多饮水", "isMustHit": True},
                    {"id": "c09-m6", "text": "缓解期指导严格戒烟、坚持{{缩唇呼吸与腹式呼吸}}训练（吸呼比 1:2 或 1:3）", "isMustHit": False}
                ]
            }
        ],
        "extraQuestions": [
            {
                "id": "c09-q1",
                "question": "该患者应采取何种氧疗原则？为什么？",
                "answer": "应给予{{持续低流量、低浓度吸氧（1–2 L/min，氧浓度 25%–29%）}}。依据：Ⅱ型呼吸衰竭患者长期高碳酸血症，呼吸中枢对 CO2 刺激敏感性降低，主要依靠{{缺氧刺激颈动脉体和主动脉体化学感受器}}维持呼吸；若高浓度吸氧会解除缺氧兴奋作用，导致{{呼吸抑制、CO2 潴留加重，甚至诱发肺性脑病}}。"
            }
        ],
        "warnings": [
            {"id": "w-c09-1", "text": "Ⅱ型呼吸衰竭{{严禁高浓度吸氧}}，且{{严禁使用镇静剂}}", "reason": "易导致呼吸中枢抑制、二氧化碳潴留恶化及肺性脑病", "severity": "critical"}
        ],
        "relatedConceptIds": ["nk-01"]
    },

    # =========================================================================
    # 10. 胃溃疡急性穿孔伴弥漫性腹膜炎（来自《核心复习资料》例题二）
    # =========================================================================
    {
        "id": "case-perforation-10",
        "cardType": "nursing_case",
        "subject": "nursing_308",
        "subCategory": "外科病例·腹部外科",
        "title": "病例十：胃十二指肠溃疡急性穿孔伴弥漫性腹膜炎",
        "tags": ["临床卧位", "禁忌红线", "管道护理", "高频简答"],
        "importance": 3,
        "sourceRef": "《核心复习资料》P4 例题二",
        "system": "腹部外科",
        "vignetteSegments": [
            {"id": "c10-s1", "text": "患者，男，45岁，", "isClue": False},
            {"id": "c10-s2", "text": "有“胃溃疡”病史6年。2小时前饱餐后", "isClue": True, "clueCategory": "history", "clueHint": "溃疡病史 + 饱餐诱发胃内压升高穿孔"},
            {"id": "c10-s3", "text": "突发上腹部刀割样剧痛，迅速波及全腹，伴恶心、呕吐。", "isClue": True, "clueCategory": "symptom", "clueHint": "化学性腹膜炎典型刀割样剧痛并扩散全腹"},
            {"id": "c10-s4", "text": "查体：T 37.8℃，P 112 次/分，R 24 次/分，BP 92/60 mmHg，面色苍白，出冷汗，被动屈曲卧位。", "isClue": True, "clueCategory": "sign", "clueHint": "早期休克倾向 + 腹膜炎被动体位"},
            {"id": "c10-s5", "text": "全腹压痛、反跳痛及肌紧张明显，呈“板状腹”，肝浊音界缩小，肠鸣音减弱。", "isClue": True, "clueCategory": "sign", "clueHint": "板状腹 + 肝浊音界缩小（气腹表现）"},
            {"id": "c10-s6", "text": "腹部立位 X 线片示膈下游离气体。", "isClue": True, "clueCategory": "exam", "clueHint": "立位腹平片见膈下游离气体 = 消化道穿孔确诊依据"}
        ],
        "clinicalDiagnosis": {
            "name": "{{胃十二指肠溃疡急性穿孔}} 伴 {{急性弥漫性腹膜炎}}",
            "basis": [
                "既往胃溃疡病史 + 饱餐后突发上腹刀割样剧痛并波及全腹",
                "典型腹膜刺激征（{{板状腹}}）、{{肝浊音界缩小}}",
                "腹部立位 X 线片见{{膈下游离气体}}（确诊依据）"
            ]
        },
        "nursingDiagnoses": [
            {
                "id": "c10-d1",
                "problem": "体液不足",
                "relatedTo": "急性腹膜炎导致大量体液渗出至腹腔及呕吐",
                "manifestedBy": "脉搏增快（112次/分）、血压偏低（92/60 mmHg）、面色苍白、出冷汗",
                "priority": "primary",
                "priorityReason": "大量腹腔渗液可迅速进展为低血容量与感染性休克"
            },
            {
                "id": "c10-d2",
                "problem": "急性疼痛",
                "relatedTo": "消化液刺激腹膜引起化学性腹膜炎",
                "manifestedBy": "上腹部刀割样剧痛、被动屈曲卧位",
                "priority": "secondary"
            },
            {
                "id": "c10-d3",
                "problem": "焦虑/恐惧",
                "relatedTo": "突发剧烈腹痛及担心手术预后",
                "priority": "secondary"
            }
        ],
        "measures": [
            {
                "dimension": "体位与禁食",
                "points": [
                    {"id": "c10-m1", "text": "血压平稳后取{{半坐卧位}}（促使腹腔渗液流向盆腔，减少毒素吸收），{{绝对禁食、禁饮}}", "isMustHit": True}
                ]
            },
            {
                "dimension": "胃肠减压",
                "points": [
                    {"id": "c10-m2", "text": "立即行{{持续有效胃肠减压}}，抽吸胃内容物，减少消化液继续漏入腹腔", "isMustHit": True}
                ]
            },
            {
                "dimension": "补液与抗感染",
                "points": [
                    {"id": "c10-m3", "text": "迅速建立静脉通路，遵医嘱补液、纠正水电解质及酸碱失衡，早期应用{{广谱抗生素}}", "isMustHit": True}
                ]
            },
            {
                "dimension": "病情观察与止痛",
                "points": [
                    {"id": "c10-m4", "text": "严密监测生命体征、尿量及腹部体征；{{明确诊断前禁用强效镇痛药}}，诊断明确且决定手术后可遵医嘱止痛", "isMustHit": True}
                ]
            },
            {
                "dimension": "术前准备与心理护理",
                "points": [
                    {"id": "c10-m5", "text": "完善血常规、血型、交叉配血等术前常规检查及备皮；安抚情绪，解释手术必要性", "isMustHit": False}
                ]
            }
        ],
        "extraQuestions": [
            {
                "id": "c10-q1",
                "question": "为什么该患者在明确诊断前禁用强效镇痛药，何时才能镇痛？血压平稳后为何取半坐卧位？",
                "answer": "{{明确诊断前禁用强效镇痛药}}以免掩盖腹部压痛、反跳痛等体征延误诊治；诊断明确且{{决定手术后}}方可遵医嘱止痛。血压平稳后取{{半坐卧位}}可使腹腔渗液流向盆腔，因盆腔腹膜吸收能力弱，可{{减少毒素吸收}}并减轻中毒症状、局限炎症。"
            }
        ],
        "warnings": [
            {"id": "w-c10-1", "text": "急腹症在{{明确诊断前禁用强效镇痛药}}，且{{禁用热敷与灌肠}}", "reason": "镇痛与热敷掩盖体征；灌肠加重穿孔内容物外溢扩散", "severity": "critical"}
        ],
        "relatedConceptIds": ["wk-08", "nk-05"]
    }
]
