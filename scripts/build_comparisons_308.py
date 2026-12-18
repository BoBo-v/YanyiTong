# -*- coding: utf-8 -*-
import json
from pathlib import Path

comparisons_308 = [
    {
        "id": "cmp-nursing-theories",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "护理学导论·核心护理理论",
        "title": "三大核心护理理论对比（奥瑞姆 vs 罗伊 vs 纽曼）",
        "tags": ["易混鉴别", "高频简答"],
        "importance": 3,
        "sourceRef": "《护理学导论》P4",
        "distinctionTip": "抓核心关键词：奥瑞姆看“自理缺陷与三种补偿系统”，罗伊看“三种刺激与四个适应方式”，纽曼看“三道防线与三级预防”。",
        "entities": [
            {"id": "orem", "name": "自理理论（奥瑞姆 Orem）", "shortName": "奥瑞姆·自理", "tagline": "自理需求 > 自理能力时介入补偿", "accentColor": "blue"},
            {"id": "roy", "name": "适应模式（罗伊 Roy）", "shortName": "罗伊·适应", "tagline": "控制三种刺激，促进四个方式适应", "accentColor": "emerald"},
            {"id": "neuman", "name": "系统模式（纽曼 Neuman）", "shortName": "纽曼·系统", "tagline": "三道防线抵御压力源，三级预防干预", "accentColor": "violet"}
        ],
        "dimensions": [
            {
                "dimension": "核心结构组成",
                "isKeyDiff": True,
                "values": {
                    "orem": "{{自理理论、自理缺陷理论、护理系统理论}}三部分",
                    "roy": "面对三种刺激：{{主要刺激、相关刺激、固有刺激}}",
                    "neuman": "基本结构 + 三道防线：{{应变防御线、正常防御线、抵抗线}}"
                }
            },
            {
                "dimension": "护理系统 / 干预机制",
                "isKeyDiff": True,
                "values": {
                    "orem": "三种系统：①{{完全补偿}}（昏迷/高位截瘫）②{{部分补偿}}（术后）③{{支持-教育}}（慢病）",
                    "roy": "通过生理/认知调节器，在{{生理功能、自我概念、角色功能、相互依赖}}四方面适应",
                    "neuman": "一级预防（强{{应变防线}}）→ 二级预防（强{{抵抗线}}）→ 三级预防（恢复期防复发）"
                }
            },
            {
                "dimension": "护理介入时机与目标",
                "values": {
                    "orem": "当{{治疗性自理需求 > 自理能力}}（出现自理缺陷）时介入",
                    "roy": "控制刺激、减少无效性反应、促进适应性反应",
                    "neuman": "维持和恢复系统稳定，阻止压力源穿透防线"
                }
            }
        ],
        "pkItems": [
            {"id": "pk-nt-1", "clue": "包含完全补偿系统、部分补偿系统、支持-教育系统", "correctEntityId": "orem", "explanation": "奥瑞姆（Orem）自理理论将护理系统分为完全补偿、部分补偿、支持-教育三类。"},
            {"id": "pk-nt-2", "clue": "人由基本结构及应变防御线、正常防御线、抵抗线构成", "correctEntityId": "neuman", "explanation": "纽曼（Neuman）系统模式以同心圆三道防线为标志。"},
            {"id": "pk-nt-3", "clue": "面对主要刺激、相关刺激、固有刺激，通过生理和认知调节器适应", "correctEntityId": "roy", "explanation": "罗伊（Roy）适应模式强调三种刺激与四个适应方式。"},
            {"id": "pk-nt-4", "clue": "当治疗性自理需求大于自理能力时出现缺陷，需要护理介入", "correctEntityId": "orem", "explanation": "自理缺陷理论是奥瑞姆理论的核心介入判据。"},
            {"id": "pk-nt-5", "clue": "压力源未侵入时实施一级预防以强化最外层应变防御线", "correctEntityId": "neuman", "explanation": "纽曼将三级预防与三道防线一一对应：一级强应变、二级强抵抗、三级防复发。"},
            {"id": "pk-nt-6", "clue": "从生理功能、自我概念、角色功能、相互依赖四个方面评价适应反应", "correctEntityId": "roy", "explanation": "四个适应方式是罗伊适应模式的专属高频考点。"}
        ]
    },
    {
        "id": "cmp-nurse-patient",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "护理学导论·护患关系",
        "title": "护患关系三种基本模式（萨斯-荷伦德模式）",
        "tags": ["易混鉴别", "高频简答"],
        "importance": 3,
        "sourceRef": "《护理学导论》P2",
        "distinctionTip": "按病人意识与病程区分：无意识/危重选主动-被动，急性/术后选指导-合作（临床最常见），慢性/康复选共同参与。",
        "entities": [
            {"id": "active-passive", "name": "主动-被动型", "shortName": "主动-被动", "tagline": "护士完全主动，病人完全被动", "accentColor": "blue"},
            {"id": "guidance-coop", "name": "指导-合作型", "shortName": "指导-合作", "tagline": "护士指导、病人配合（临床最常见）", "accentColor": "emerald"},
            {"id": "mutual", "name": "共同参与型", "shortName": "共同参与", "tagline": "护患平等合作、共同决策", "accentColor": "violet"}
        ],
        "dimensions": [
            {
                "dimension": "护患角色地位",
                "values": {
                    "active-passive": "护士完全主动，病人完全被动",
                    "guidance-coop": "护士指导，病人配合",
                    "mutual": "护患平等合作，共同决策"
                }
            },
            {
                "dimension": "适用对象（核心考点）",
                "isKeyDiff": True,
                "values": {
                    "active-passive": "{{昏迷、休克、全麻、精神病急性期及婴幼儿}}",
                    "guidance-coop": "{{急性病患者、术后恢复期患者}}（临床最常见）",
                    "mutual": "{{慢性病患者}}、有一定文化程度的康复期患者"
                }
            }
        ],
        "pkItems": [
            {"id": "pk-np-1", "clue": "适用于昏迷、休克、全麻、精神病急性期及婴幼儿", "correctEntityId": "active-passive", "explanation": "患者无法自主配合，必须采用主动-被动型。"},
            {"id": "pk-np-2", "clue": "临床最常见，适用于急性病患者和术后恢复期患者", "correctEntityId": "guidance-coop", "explanation": "指导-合作型是临床护理中最常见的护患关系模式。"},
            {"id": "pk-np-3", "clue": "适用于慢性病患者及有一定文化程度的康复期患者", "correctEntityId": "mutual", "explanation": "慢病与康复期患者需共同参与决策，属共同参与型。"},
            {"id": "pk-np-4", "clue": "护士完全主动、病人完全被动", "correctEntityId": "active-passive", "explanation": "典型单向主导关系，属主动-被动型。"}
        ]
    },
    {
        "id": "cmp-role-maladapt",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "护理学导论·健康与疾病",
        "title": "病人角色适应不良的四种高频易混类型",
        "tags": ["易混鉴别"],
        "importance": 2,
        "sourceRef": "《护理学导论》P1",
        "distinctionTip": "缺如=不认病；冲突=认了但纠结原角色；强化=赖在病床不想出院；消退=被迫离床干原事（另第5种：角色行为异常=悲观绝望甚至自杀）。",
        "entities": [
            {"id": "absent", "name": "角色行为缺如", "shortName": "缺如", "tagline": "否认自己有病，未进入病人角色", "accentColor": "blue"},
            {"id": "conflict", "name": "角色行为冲突", "shortName": "冲突", "tagline": "与原有社会角色矛盾、心理挣扎", "accentColor": "amber"},
            {"id": "reinforce", "name": "角色行为强化", "shortName": "强化", "tagline": "安于病人角色、好转仍不愿出院", "accentColor": "emerald"},
            {"id": "regress", "name": "角色行为消退", "shortName": "消退", "tagline": "因突发事件被迫放弃病人角色", "accentColor": "violet"}
        ],
        "dimensions": [
            {
                "dimension": "核心行为特征",
                "isKeyDiff": True,
                "values": {
                    "absent": "{{否认自己有病}}，未能进入病人角色（初诊重病或缺乏自知力者）",
                    "conflict": "进入病人角色后与原有社会角色发生矛盾，{{心理挣扎焦虑}}",
                    "reinforce": "{{安于病人角色}}，产生退缩和依赖心理，病情好转仍不愿出院",
                    "regress": "因突发家庭或工作事件，{{被迫放弃病人角色}}去承担原有社会角色"
                }
            }
        ],
        "pkItems": [
            {"id": "pk-rm-1", "clue": "初诊重病时否认自己有病，未能进入病人角色", "correctEntityId": "absent", "explanation": "否认有病、未进入病人角色，属于角色行为缺如。"},
            {"id": "pk-rm-2", "clue": "病情好转仍不愿出院，安于病人角色产生依赖心理", "correctEntityId": "reinforce", "explanation": "过度依赖病人角色、退缩不愿出院属于角色行为强化。"},
            {"id": "pk-rm-3", "clue": "因突发家庭或工作事件，被迫放弃病人角色去承担原社会角色", "correctEntityId": "regress", "explanation": "已进入病人角色又因突发事件被迫放弃，属于角色行为消退。"},
            {"id": "pk-rm-4", "clue": "进入病人角色后与原有社会角色矛盾，心理挣扎焦虑", "correctEntityId": "conflict", "explanation": "新旧角色冲突导致焦虑挣扎，属于角色行为冲突。"}
        ]
    },
    {
        "id": "cmp-diagnosis-diff",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "护理学导论·护理程序",
        "title": "护理诊断 vs 医疗诊断",
        "tags": ["易混鉴别", "高频简答"],
        "importance": 3,
        "sourceRef": "《护理学导论》P3",
        "distinctionTip": "医生看“疾病病理本质”（相对固定）；护士看“人对健康问题的反应”（动态变化）。",
        "entities": [
            {"id": "nursing-dx", "name": "护理诊断", "shortName": "护理诊断", "tagline": "关注人对健康问题的反应，动态变化", "accentColor": "emerald"},
            {"id": "medical-dx", "name": "医疗诊断", "shortName": "医疗诊断", "tagline": "关注疾病病理本质，相对固定", "accentColor": "blue"}
        ],
        "dimensions": [
            {"dimension": "临床焦点", "isKeyDiff": True, "values": {"nursing-dx": "关注人对健康问题的{{反应}}", "medical-dx": "关注疾病的{{病理本质}}"}},
            {"dimension": "变化特点", "isKeyDiff": True, "values": {"nursing-dx": "随病情{{动态变化}}", "medical-dx": "在病程中{{相对固定}}"}},
            {"dimension": "下达主体", "values": {"nursing-dx": "由{{护士}}下达（PES 公式陈述）", "medical-dx": "由{{医生}}下达"}}
        ],
        "pkItems": [
            {"id": "pk-dx-1", "clue": "关注疾病病理本质、相对固定、由医生下达", "correctEntityId": "medical-dx", "explanation": "医疗诊断聚焦疾病病理本质，相对固定。"},
            {"id": "pk-dx-2", "clue": "关注人对健康问题的反应、随病情动态变化、由护士下达", "correctEntityId": "nursing-dx", "explanation": "护理诊断聚焦患者反应，随护理过程动态变化。"},
            {"id": "pk-dx-3", "clue": "采用 PES 公式（问题 + 相关因素 + 症状体征）陈述", "correctEntityId": "nursing-dx", "explanation": "PES 三部分陈述是现存护理诊断的标准格式。"},
            {"id": "pk-dx-4", "clue": "如“急性前壁心肌梗死”“胃十二指肠溃疡急性穿孔”", "correctEntityId": "medical-dx", "explanation": "直接指明疾病病理实体的是医疗诊断。"}
        ]
    },
    {
        "id": "cmp-cold-heat",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "基础护理学·冷热疗法",
        "title": "冷疗 vs 热疗核心禁忌对比",
        "tags": ["易混鉴别", "禁忌红线", "高频简答"],
        "importance": 3,
        "sourceRef": "《基础护理学》P3 & 《核心复习资料》P2",
        "distinctionTip": "冷疗禁枕耳阴/心腹足与血运障碍；热疗禁未确诊急腹症、面部危险三角区、脏器出血及扭伤 48 小时内。",
        "entities": [
            {"id": "cold", "name": "冷疗禁忌", "shortName": "冷疗禁忌", "tagline": "防冻伤、反射性心率减慢/冠脉收缩/腹泻", "accentColor": "blue"},
            {"id": "heat", "name": "热疗禁忌", "shortName": "热疗禁忌", "tagline": "防掩盖急腹症、颅内感染、加重出血与早期肿胀", "accentColor": "amber"}
        ],
        "dimensions": [
            {
                "dimension": "核心禁忌证",
                "isKeyDiff": True,
                "values": {
                    "cold": "{{局部血液循环障碍}}、{{慢性炎症或深部化脓病灶}}、组织损伤破裂、对冷过敏者",
                    "heat": "{{未明确诊断的急腹症}}（防掩盖病情）、{{面部危险三角区感染}}（防海绵窦血栓性静脉炎/颅内感染）、{{各种脏器出血}}、{{软组织损伤或扭伤早期（48 小时内）}}"
                }
            },
            {
                "dimension": "特殊禁忌部位及原因",
                "isKeyDiff": True,
                "values": {
                    "cold": "{{枕后/耳廓/阴囊}}（防冻伤）、{{心前区}}（防心率减慢/心律失常）、{{腹部}}（防腹泻）、{{足底}}（防一过性冠状动脉收缩）",
                    "heat": "{{面部危险三角区}}（易致颅内感染）"
                }
            }
        ],
        "pkItems": [
            {"id": "pk-ch-1", "clue": "禁用于心前区（防反射性心率减慢、心律失常）", "correctEntityId": "cold", "explanation": "心前区用冷易致反射性心率减慢与心律失常。"},
            {"id": "pk-ch-2", "clue": "禁用于未明确诊断的急腹症（防掩盖病情）", "correctEntityId": "heat", "explanation": "热疗会止痛而掩盖急腹症病情，属热疗绝对禁忌。"},
            {"id": "pk-ch-3", "clue": "禁用于足底（防引起一过性冠状动脉收缩）", "correctEntityId": "cold", "explanation": "足底用冷可反射性引起一过性冠状动脉收缩。"},
            {"id": "pk-ch-4", "clue": "禁用于面部危险三角区感染（防海绵窦血栓性静脉炎/颅内感染）", "correctEntityId": "heat", "explanation": "危险三角区用热会促使细菌随无瓣膜静脉扩散入颅。"},
            {"id": "pk-ch-5", "clue": "软组织损伤或扭伤早期 48 小时内禁用", "correctEntityId": "heat", "explanation": "扭伤 48 小时内应冷敷收缩血管，禁用热疗。"},
            {"id": "pk-ch-6", "clue": "禁用于枕后、耳廓、阴囊（防冻伤）及腹部（防腹泻）", "correctEntityId": "cold", "explanation": "枕耳阴防冻伤、腹部防腹泻均是冷疗经典禁忌部位。"}
        ]
    },
    {
        "id": "cmp-fever-types",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "基础护理学·生命体征",
        "title": "四大常见热型鉴别（稽留热 / 弛张热 / 间歇热 / 不规则热）",
        "tags": ["易混鉴别", "必背数值"],
        "importance": 3,
        "sourceRef": "《基础护理学》P2",
        "distinctionTip": "波动 ≤1℃ 是稽留；>1℃ 且最低仍高于正常是弛张；高热与正常交替是间歇；无规律是不规则。",
        "entities": [
            {"id": "continued", "name": "稽留热", "shortName": "稽留热", "tagline": "39–40℃，24h 波动 ≤1℃", "accentColor": "blue"},
            {"id": "remittent", "name": "弛张热", "shortName": "弛张热", "tagline": ">39℃，24h 波动 >1℃，最低仍高于正常", "accentColor": "amber"},
            {"id": "intermittent", "name": "间歇热", "shortName": "间歇热", "tagline": "高热与正常体温有规律交替", "accentColor": "emerald"},
            {"id": "irregular", "name": "不规则热", "shortName": "不规则热", "tagline": "发热无一定规律", "accentColor": "violet"}
        ],
        "dimensions": [
            {
                "dimension": "体温波动特征",
                "isKeyDiff": True,
                "values": {
                    "continued": "持续 {{39–40℃}} 左右，24 小时波动 {{≤1℃}}",
                    "remittent": "体温 {{>39℃}}，24 小时波动 {{>1℃}}，最低体温{{仍高于正常}}",
                    "intermittent": "{{高热与正常体温}}交替有规律出现",
                    "irregular": "发热{{无一定规律}}"
                }
            },
            {
                "dimension": "代表疾病（必背）",
                "isKeyDiff": True,
                "values": {
                    "continued": "{{肺炎链球菌肺炎、伤寒}}",
                    "remittent": "{{败血症、风湿热、化脓性炎症}}",
                    "intermittent": "{{疟疾}}",
                    "irregular": "{{流行性感冒、癌性发热}}"
                }
            }
        ],
        "pkItems": [
            {"id": "pk-ft-1", "clue": "体温持续 39–40℃，24 小时波动 ≤1℃，见于肺炎球菌肺炎、伤寒", "correctEntityId": "continued", "explanation": "持续高热且 24h 波动 ≤1℃ 为稽留热。"},
            {"id": "pk-ft-2", "clue": "体温 >39℃，24 小时波动 >1℃，最低体温仍高于正常（败血症/风湿热）", "correctEntityId": "remittent", "explanation": "波动幅度 >1℃ 但不降到正常体温为弛张热。"},
            {"id": "pk-ft-3", "clue": "高热与正常体温有规律交替出现，见于疟疾", "correctEntityId": "intermittent", "explanation": "疟疾呈典型间歇热。"},
            {"id": "pk-ft-4", "clue": "发热无一定规律，见于流行性感冒、癌性发热", "correctEntityId": "irregular", "explanation": "流感与癌性发热常见不规则热。"}
        ]
    },
    {
        "id": "cmp-injection-4",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "基础护理学·给药护理",
        "title": "四种常用注射法进针角度与部位对比（ID / H / IM / IV）",
        "tags": ["易混鉴别", "必背数值"],
        "importance": 3,
        "sourceRef": "《基础护理学》P3",
        "distinctionTip": "角度从小到大记：皮内 5° → 静脉 15°–30° → 皮下 30°–40° → 肌内 90°。",
        "entities": [
            {"id": "id", "name": "皮内注射（ID）", "shortName": "皮内 ID", "tagline": "5° 角，皮试与预防接种", "accentColor": "blue"},
            {"id": "iv", "name": "静脉注射（IV）", "shortName": "静脉 IV", "tagline": "15°–30° 角，四肢浅静脉", "accentColor": "violet"},
            {"id": "h", "name": "皮下注射（H）", "shortName": "皮下 H", "tagline": "30°–40° 角，三角肌下缘/腹部", "accentColor": "emerald"},
            {"id": "im", "name": "肌内注射（IM）", "shortName": "肌内 IM", "tagline": "90° 垂直，臀大肌外上 1/3", "accentColor": "amber"}
        ],
        "dimensions": [
            {"dimension": "进针角度", "isKeyDiff": True, "values": {"id": "{{5° 角}}", "iv": "{{15°–30° 角}}", "h": "{{30°–40° 角}}", "im": "{{90° 垂直进针}}"}},
            {"dimension": "常用部位与注意", "isKeyDiff": True, "values": {
                "id": "{{前臂掌侧下段}}（皮试）、三角肌下缘（预防接种）",
                "iv": "{{四肢浅静脉}}",
                "h": "上臂{{三角肌下缘}}、腹部、大腿前侧及外侧",
                "im": "臀大肌（十字法/连线法外上 1/3）；{{2 岁以下婴幼儿不宜选臀大肌}}，宜选臀中肌/臀小肌"
            }}
        ],
        "pkItems": [
            {"id": "pk-inj-1", "clue": "5° 角进针，皮试选前臂掌侧下段", "correctEntityId": "id", "explanation": "皮内注射（ID）为 5° 角，常用于药物过敏试验。"},
            {"id": "pk-inj-2", "clue": "30°–40° 角进针，选上臂三角肌下缘、腹部或大腿前外侧", "correctEntityId": "h", "explanation": "皮下注射（H）进针角度为 30°–40°。"},
            {"id": "pk-inj-3", "clue": "90° 垂直进针，2 岁以下婴幼儿不宜选臀大肌", "correctEntityId": "im", "explanation": "肌内注射（IM）90° 垂直进针，2 岁以下改选臀中肌/臀小肌。"},
            {"id": "pk-inj-4", "clue": "15°–30° 角进针，选用四肢浅静脉", "correctEntityId": "iv", "explanation": "静脉注射（IV）进针角度 15°–30°。"}
        ]
    },
    {
        "id": "cmp-infusion-3",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "基础护理学·输液反应",
        "title": "静脉输液三大常见反应鉴别（发热 / 急性肺水肿 / 空气栓塞）",
        "tags": ["易混鉴别", "急救首选", "临床卧位", "高频简答"],
        "importance": 3,
        "sourceRef": "《基础护理学》P3-P4",
        "distinctionTip": "发热看寒战高热；肺水肿看粉红泡沫痰+端坐双腿下垂+乙醇湿化；空气栓塞看水泡声+左侧头低足高位。",
        "entities": [
            {"id": "fever", "name": "发热反应", "shortName": "发热反应", "tagline": "最常见：发冷、寒战、高热 38–41℃", "accentColor": "amber"},
            {"id": "edema", "name": "循环负荷过重（急性肺水肿）", "shortName": "急性肺水肿", "tagline": "粉红色泡沫样痰 + 双肺湿啰音", "accentColor": "blue"},
            {"id": "air", "name": "空气栓塞", "shortName": "空气栓塞", "tagline": "心前区响亮持续“水泡声” + 濒死感", "accentColor": "violet"}
        ],
        "dimensions": [
            {"dimension": "标志性临床表现", "isKeyDiff": True, "values": {
                "fever": "发冷、寒战、高热（{{38–41℃}}），伴头痛、恶心呕吐（输液/输血最常见）",
                "edema": "突发呼吸困难、胸闷咳嗽、咳{{粉红色泡沫样痰}}，双肺满布湿啰音",
                "air": "突发胸部异常不适、胸骨后疼痛、严重发绀、濒死感，心前区闻及响亮持续{{“水泡声”}}"
            }},
            {"dimension": "特征急救体位", "isKeyDiff": True, "values": {
                "fever": "卧床休息与物理降温",
                "edema": "{{端坐位、双腿下垂}}（减少静脉回流）",
                "air": "{{左侧卧位并头低足高位}}（使空气浮向右心室尖部，避开肺动脉入口）"
            }},
            {"dimension": "首要处理要点", "values": {
                "fever": "轻者减慢滴速，重者立即停止输液；保留剩余药液及输液器送检",
                "edema": "立即停止输液；高流量吸氧（{{6–8 L/min}}）+ {{20%–30% 乙醇湿化}}；必要时四肢轮扎",
                "air": "立即夹闭静脉通路；左侧头低足高位；高流量吸氧"
            }}
        ],
        "pkItems": [
            {"id": "pk-inf-1", "clue": "咳粉红色泡沫样痰，立即停止输液并取端坐位、双腿下垂", "correctEntityId": "edema", "explanation": "循环负荷过重（急性肺水肿）特征为粉红泡沫痰与端坐双腿下垂。"},
            {"id": "pk-inf-2", "clue": "心前区闻及响亮持续“水泡声”，立即置左侧卧位并头低足高位", "correctEntityId": "air", "explanation": "左侧头低足高位可使空气浮向右心室尖部，避开肺动脉入口。"},
            {"id": "pk-inf-3", "clue": "输液/输血最常见，表现为发冷、寒战、高热 38–41℃", "correctEntityId": "fever", "explanation": "发热反应是最常见的输液与输血反应。"},
            {"id": "pk-inf-4", "clue": "给予 6–8 L/min 高流量吸氧并用 20%–30% 乙醇湿化", "correctEntityId": "edema", "explanation": "乙醇湿化降低肺泡泡沫表面张力，是急性肺水肿特效护理。"},
            {"id": "pk-inf-5", "clue": "轻者减慢滴速，重者停输并保留剩余药液/输液器送检", "correctEntityId": "fever", "explanation": "发热反应需保留剩余药液与输液器送检以查明致热原。"}
        ]
    },
    {
        "id": "cmp-transfusion-2",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "基础护理学·输血反应",
        "title": "输血两大严重特有反应（溶血反应 vs 枸橼酸钠中毒）",
        "tags": ["易混鉴别", "急救首选", "高频简答"],
        "importance": 3,
        "sourceRef": "《基础护理学》P4",
        "distinctionTip": "溶血反应最严重（腰背痛→酱油色尿→少尿无尿，碱化尿液+腰部热敷）；枸橼酸钠中毒是大量库血致低血钙抽搐，每 1000ml 补钙 10ml。",
        "entities": [
            {"id": "hemolysis", "name": "溶血反应（输血最严重）", "shortName": "溶血反应", "tagline": "腰背剧痛 → 酱油色尿 → 急性肾衰", "accentColor": "violet"},
            {"id": "citrate", "name": "枸橼酸钠中毒（大量输库血）", "shortName": "枸橼酸钠中毒", "tagline": "低血钙表现：手足抽搐、出血倾向", "accentColor": "blue"}
        ],
        "dimensions": [
            {"dimension": "典型临床表现", "isKeyDiff": True, "values": {
                "hemolysis": "一阶段：{{头胀痛、四肢麻木、腰背部剧烈疼痛}}；二阶段：{{黄疸、血红蛋白尿（酱油色尿）}}；三阶段：{{少尿、无尿（急性肾衰）}}",
                "citrate": "{{手足抽搐}}、出血倾向、血压下降、心率缓慢（低血钙表现）"
            }},
            {"dimension": "首要急救与护理", "isKeyDiff": True, "values": {
                "hemolysis": "立即停输维持通路；余血与血标本重做血型鉴定与交叉配血；{{双侧腰部封闭或热水袋热敷}}；静注{{碳酸氢钠碱化尿液}}",
                "citrate": "每输入库存血 {{1000 ml}}，遵医嘱静注 {{10% 葡萄糖酸钙或氯化钙 10 ml}}"
            }}
        ],
        "pkItems": [
            {"id": "pk-tr-1", "clue": "先腰背部剧烈疼痛、四肢麻木，继而黄疸、酱油色尿，最后少尿无尿", "correctEntityId": "hemolysis", "explanation": "这是输血最严重反应——溶血反应的经典三阶段。"},
            {"id": "pk-tr-2", "clue": "大量输入库存血后出现手足抽搐、出血倾向、心率缓慢", "correctEntityId": "citrate", "explanation": "库存血中的枸橼酸钠与游离钙结合引起低血钙中毒。"},
            {"id": "pk-tr-3", "clue": "双侧腰部封闭或热敷解除肾血管痉挛，静注碳酸氢钠碱化尿液", "correctEntityId": "hemolysis", "explanation": "保护肾脏、防止血红蛋白结晶堵塞肾小管是溶血反应救治核心。"},
            {"id": "pk-tr-4", "clue": "每输入库存血 1000 ml 遵医嘱静脉注射 10% 葡萄糖酸钙 10 ml", "correctEntityId": "citrate", "explanation": "补钙是预防与处理枸橼酸钠中毒的精准措施。"}
        ]
    },
    {
        "id": "cmp-ulcer-gu-du",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "内科护理学·消化系统",
        "title": "胃溃疡（GU）vs 十二指肠溃疡（DU）",
        "tags": ["易混鉴别"],
        "importance": 3,
        "sourceRef": "《内科护理学》P4",
        "distinctionTip": "胃溃疡“饱痛”（进食-疼痛-缓解，中老年）；十二指肠溃疡“饿痛/夜痛”（疼痛-进食-缓解，青壮年）。",
        "entities": [
            {"id": "gu", "name": "胃溃疡（GU）", "shortName": "胃溃疡 GU", "tagline": "进食后 0.5–1h 痛（中老年）", "accentColor": "blue"},
            {"id": "du", "name": "十二指肠溃疡（DU）", "shortName": "十二指肠溃疡 DU", "tagline": "空腹痛/夜间痛（青壮年）", "accentColor": "emerald"}
        ],
        "dimensions": [
            {"dimension": "疼痛时间规律", "isKeyDiff": True, "values": {"gu": "{{进食后 0.5–1 小时痛}}（{{进食–疼痛–缓解}}）", "du": "{{空腹痛、夜间痛}}（{{疼痛–进食–缓解}}）"}},
            {"dimension": "好发人群", "values": {"gu": "好发于{{中老年}}", "du": "好发于{{青壮年}}"}}
        ],
        "pkItems": [
            {"id": "pk-ulc-1", "clue": "进食后 0.5–1 小时疼痛，呈“进食–疼痛–缓解”规律", "correctEntityId": "gu", "explanation": "餐后痛是胃溃疡（GU）的标志性疼痛节律。"},
            {"id": "pk-ulc-2", "clue": "空腹痛、夜间痛，呈“疼痛–进食–缓解”规律", "correctEntityId": "du", "explanation": "空腹/夜间痛且进食缓解是十二指肠溃疡（DU）特征。"},
            {"id": "pk-ulc-3", "clue": "好发于中老年患者", "correctEntityId": "gu", "explanation": "胃溃疡多见于中老年。"},
            {"id": "pk-ulc-4", "clue": "好发于青壮年患者", "correctEntityId": "du", "explanation": "十二指肠溃疡多见于青壮年。"}
        ]
    },
    {
        "id": "cmp-hemoptysis-hematemesis",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "内科护理学·消化与呼吸系统",
        "title": "咯血 vs 呕血鉴别",
        "tags": ["易混鉴别"],
        "importance": 3,
        "sourceRef": "《内科护理学》P4",
        "distinctionTip": "咯血：喉痒咳嗽、鲜红泡沫、碱性、黑便少；呕血：上腹恶心呕出、暗红/咖啡色混食物残渣、酸性、常伴黑便。",
        "entities": [
            {"id": "hemoptysis", "name": "咯血（呼吸道）", "shortName": "咯血", "tagline": "咳嗽咯出、鲜红泡沫、碱性", "accentColor": "blue"},
            {"id": "hematemesis", "name": "呕血（消化道）", "shortName": "呕血", "tagline": "恶心呕出、暗红/咖啡色、酸性伴黑便", "accentColor": "amber"}
        ],
        "dimensions": [
            {"dimension": "前驱与排出方式", "values": {"hemoptysis": "{{喉部痒感}}、{{咳嗽}}后咯出", "hematemesis": "{{上腹不适}}、{{恶心呕吐}}出"}},
            {"dimension": "颜色与混杂物", "isKeyDiff": True, "values": {"hemoptysis": "{{鲜红色}}、混有{{泡沫}}", "hematemesis": "{{暗红/咖啡色}}、混有{{食物残渣}}"}},
            {"dimension": "酸碱性与黑便", "isKeyDiff": True, "values": {"hemoptysis": "{{碱性}}；{{黑便少见}}", "hematemesis": "{{酸性}}；{{常伴黑便}}"}}
        ],
        "pkItems": [
            {"id": "pk-hh-1", "clue": "喉部痒感、咳嗽后咯出，鲜红色混有泡沫", "correctEntityId": "hemoptysis", "explanation": "鲜红带泡沫、经咳嗽咯出属于咯血。"},
            {"id": "pk-hh-2", "clue": "呈暗红或咖啡色、混有食物残渣、酸性、常伴黑便", "correctEntityId": "hematemesis", "explanation": "经胃酸作用呈酸性咖啡色并伴黑便属于呕血。"},
            {"id": "pk-hh-3", "clue": "出血呈碱性，黑便少见", "correctEntityId": "hemoptysis", "explanation": "呼吸道出血呈碱性且少见黑便。"},
            {"id": "pk-hh-4", "clue": "上腹不适、恶心呕吐而出", "correctEntityId": "hematemesis", "explanation": "上消化道出血常伴上腹不适与恶心呕吐。"}
        ]
    },
    {
        "id": "cmp-stroke-diff",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "内科护理学·神经系统",
        "title": "脑出血 vs 脑血栓形成（脑梗死）",
        "tags": ["易混鉴别", "必背数值"],
        "importance": 3,
        "sourceRef": "《内科护理学》P3-P4",
        "distinctionTip": "动出血（CT 高密度影）、静梗死（24–48h 后 CT 低密度影，4.5h 内可溶栓）。",
        "entities": [
            {"id": "ich", "name": "脑出血", "shortName": "脑出血", "tagline": "活动中/激动突发、头痛重、CT 高密度影", "accentColor": "violet"},
            {"id": "infarct", "name": "脑血栓形成（脑梗死）", "shortName": "脑血栓/脑梗死", "tagline": "安静/睡眠中起病、意识多清、CT 低密度影", "accentColor": "blue"}
        ],
        "dimensions": [
            {"dimension": "起病状态", "isKeyDiff": True, "values": {"ich": "{{活动中/情绪激动时}}突发", "infarct": "{{安静/睡眠中}}起病"}},
            {"dimension": "症状与意识", "values": {"ich": "{{意识障碍与头痛呕吐重}}、血压显著升高", "infarct": "{{意识多清醒}}"}},
            {"dimension": "头颅 CT 表现", "isKeyDiff": True, "values": {"ich": "首选 CT 呈{{高密度影}}", "infarct": "24–48h 后头颅 CT 呈{{低密度影}}"}},
            {"dimension": "核心救护要点", "values": {"ich": "绝对卧床 {{2–4 周}}、抬高床头 {{15°–30°}}、20% 甘露醇快速静滴", "infarct": "发病 {{4.5 小时内}}符合指征者可行静脉溶栓"}}
        ],
        "pkItems": [
            {"id": "pk-st-1", "clue": "活动中或情绪激动时突发，头痛呕吐重，头颅 CT 呈高密度影", "correctEntityId": "ich", "explanation": "动时突发 + 高密度影 = 脑出血。"},
            {"id": "pk-st-2", "clue": "安静或睡眠中起病，意识多清醒", "correctEntityId": "infarct", "explanation": "安静/睡眠中血流减慢易发脑血栓形成。"},
            {"id": "pk-st-3", "clue": "24–48 小时后头颅 CT 呈低密度影", "correctEntityId": "infarct", "explanation": "脑梗死病灶在 CT 上呈低密度影。"},
            {"id": "pk-st-4", "clue": "发病 4.5 小时内符合指征者可行静脉溶栓", "correctEntityId": "infarct", "explanation": "4.5 小时溶栓时间窗属于缺血性脑梗死。"},
            {"id": "pk-st-5", "clue": "需绝对卧床 2–4 周、床头抬高 15°–30°、20% 甘露醇脱水", "correctEntityId": "ich", "explanation": "脑出血需绝对卧床 2–4 周防再出血，并脱水降颅压。"}
        ]
    },
    {
        "id": "cmp-resp-failure",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "内科护理学·呼吸系统",
        "title": "Ⅰ型呼吸衰竭 vs Ⅱ型呼吸衰竭",
        "tags": ["易混鉴别", "必背数值", "禁忌红线"],
        "importance": 3,
        "sourceRef": "《内科护理学》P1 & P4",
        "distinctionTip": "Ⅰ型仅缺氧（可较高浓度吸氧）；Ⅱ型缺氧伴 CO2 潴留（PaCO2 > 50 mmHg），必须持续低流量低浓度吸氧、禁用镇静剂。",
        "entities": [
            {"id": "type1", "name": "Ⅰ型呼吸衰竭", "shortName": "Ⅰ型呼衰", "tagline": "仅缺氧（PaO2 < 60），可较高浓度吸氧", "accentColor": "emerald"},
            {"id": "type2", "name": "Ⅱ型呼吸衰竭", "shortName": "Ⅱ型呼衰", "tagline": "缺氧 + PaCO2 > 50，低流量持续吸氧", "accentColor": "violet"}
        ],
        "dimensions": [
            {"dimension": "血气分析标准", "isKeyDiff": True, "values": {"type1": "{{PaO2 < 60 mmHg}}，PaCO2 正常或降低", "type2": "{{PaO2 < 60 mmHg}} 且 {{PaCO2 > 50 mmHg}}"}},
            {"dimension": "氧疗原则与禁忌", "isKeyDiff": True, "values": {"type1": "可给予{{较高浓度吸氧}}", "type2": "必须{{持续低流量低浓度吸氧}}（{{1–2 L/min，25%–29%}}）；{{禁用镇静剂}}，警惕肺性脑病"}}
        ],
        "pkItems": [
            {"id": "pk-rf-1", "clue": "仅缺氧（PaO2 < 60 mmHg，PaCO2 正常或降低），可高浓度吸氧", "correctEntityId": "type1", "explanation": "无二氧化碳潴留时为Ⅰ型呼衰，可高浓度给氧。"},
            {"id": "pk-rf-2", "clue": "PaO2 < 60 mmHg 且 PaCO2 > 50 mmHg", "correctEntityId": "type2", "explanation": "伴高碳酸血症（PaCO2 > 50 mmHg）为Ⅱ型呼衰。"},
            {"id": "pk-rf-3", "clue": "必须持续低流量低浓度吸氧（1–2 L/min，25%–29%）", "correctEntityId": "type2", "explanation": "Ⅱ型呼衰高浓度吸氧会解除缺氧对化学感受器的兴奋导致呼吸抑制。"},
            {"id": "pk-rf-4", "clue": "禁用镇静剂，密切观察神志警惕肺性脑病", "correctEntityId": "type2", "explanation": "镇静剂会加重Ⅱ型呼衰呼吸抑制和 CO2 潴留。"}
        ]
    },
    {
        "id": "cmp-heart-failure",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "内科护理学·循环系统",
        "title": "左心衰竭 vs 右心衰竭",
        "tags": ["易混鉴别"],
        "importance": 3,
        "sourceRef": "《内科护理学》P1",
        "distinctionTip": "左心衰看肺循环淤血（呼吸困难/粉红泡沫痰/交替脉）；右心衰看体循环淤血（颈静脉怒张/肝大/下肢对称凹陷性水肿）。",
        "entities": [
            {"id": "left-hf", "name": "左心衰竭", "shortName": "左心衰", "tagline": "肺循环淤血：呼吸困难、湿啰音、交替脉", "accentColor": "blue"},
            {"id": "right-hf", "name": "右心衰竭", "shortName": "右心衰", "tagline": "体循环淤血：颈静脉怒张、肝大、下肢水肿", "accentColor": "amber"}
        ],
        "dimensions": [
            {"dimension": "淤血部位", "isKeyDiff": True, "values": {"left-hf": "{{肺循环淤血}}为主", "right-hf": "{{体循环淤血}}为主"}},
            {"dimension": "典型症状与体征", "isKeyDiff": True, "values": {
                "left-hf": "最早{{劳力性呼吸困难}}；典型{{夜间阵发性呼吸困难、端坐呼吸}}；急性肺水肿咳{{粉红色泡沫样痰}}、双肺湿啰音；重要体征{{交替脉}}",
                "right-hf": "{{颈静脉怒张}}、{{肝大}}、{{肝颈静脉回流征阳性}}、{{下肢对称性凹陷性水肿}}"
            }}
        ],
        "pkItems": [
            {"id": "pk-hf-1", "clue": "最早出现劳力性呼吸困难，典型表现夜间阵发性呼吸困难、端坐呼吸", "correctEntityId": "left-hf", "explanation": "左心衰导致肺循环淤血，以不同程度呼吸困难为主。"},
            {"id": "pk-hf-2", "clue": "颈静脉怒张、肝大、肝颈静脉回流征阳性", "correctEntityId": "right-hf", "explanation": "体循环静脉淤血是右心衰的典型体征。"},
            {"id": "pk-hf-3", "clue": "下肢对称性凹陷性水肿", "correctEntityId": "right-hf", "explanation": "体循环静水压增高引起身体低垂部位对称性凹陷性水肿，属右心衰。"},
            {"id": "pk-hf-4", "clue": "急性肺水肿咳粉红色泡沫样痰，且可触及交替脉", "correctEntityId": "left-hf", "explanation": "急性肺水肿与交替脉均为左心衰标志。"}
        ]
    },
    {
        "id": "cmp-angina-ami",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "内科护理学·循环系统",
        "title": "心绞痛 vs 急性心肌梗死（AMI）",
        "tags": ["易混鉴别", "必背数值", "禁忌红线"],
        "importance": 3,
        "sourceRef": "《内科护理学》P2",
        "distinctionTip": "心绞痛 3–5 分钟、含硝酸甘油可缓解；心梗 >30 分钟、含硝酸甘油无效、肌钙蛋白升高、ST 段弓背向上抬高。",
        "entities": [
            {"id": "angina", "name": "心绞痛", "shortName": "心绞痛", "tagline": "持续 3–5 分钟，含硝酸甘油缓解", "accentColor": "emerald"},
            {"id": "ami", "name": "急性心肌梗死（AMI）", "shortName": "急性心梗 AMI", "tagline": "持续 >30 分钟，含硝酸甘油不缓解", "accentColor": "violet"}
        ],
        "dimensions": [
            {"dimension": "持续时间", "isKeyDiff": True, "values": {"angina": "持续 {{3–5 分钟}}", "ami": "持续 {{>30 分钟}}"}},
            {"dimension": "硝酸甘油反应", "isKeyDiff": True, "values": {"angina": "含服硝酸甘油{{可缓解}}", "ami": "含服硝酸甘油{{不能缓解}}，伴濒死感、大汗"}},
            {"dimension": "心电图与特异性标志物", "values": {"angina": "无心肌坏死标志物升高", "ami": "{{肌钙蛋白（cTnI/cTnT）}}特异性敏感性最高；ECG 呈 {{ST 段弓背向上抬高}}、病理性 Q 波"}}
        ],
        "pkItems": [
            {"id": "pk-aa-1", "clue": "持续 3–5 分钟，含服硝酸甘油可缓解", "correctEntityId": "angina", "explanation": "短暂发作且含服硝酸甘油有效是心绞痛特征。"},
            {"id": "pk-aa-2", "clue": "持续 >30 分钟，含服硝酸甘油不能缓解，伴濒死感、大汗", "correctEntityId": "ami", "explanation": "持续 >30 分钟不缓解伴大汗濒死感提示急性心梗。"},
            {"id": "pk-aa-3", "clue": "肌钙蛋白 cTnI/cTnT 显著升高，ST 段弓背向上抬高", "correctEntityId": "ami", "explanation": "肌钙蛋白和 ST 段弓背抬高是 AMI 核心确诊指标。"},
            {"id": "pk-aa-4", "clue": "发病 24 小时内绝对卧床休息且禁用洋地黄类药物", "correctEntityId": "ami", "explanation": "AMI 急性期 24 小时内禁用洋地黄，防诱发室颤。"}
        ]
    },
    {
        "id": "cmp-dehydration-3",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "外科护理学·水电解质失衡",
        "title": "三种脱水鉴别（等渗性 / 低渗性 / 高渗性脱水）",
        "tags": ["易混鉴别", "必背数值"],
        "importance": 3,
        "sourceRef": "《外科护理学》P1",
        "distinctionTip": "低渗 Na+<135 无口渴易休克；等渗 135–145 外科最常见；高渗 Na+>150 最早最突出是口渴。",
        "entities": [
            {"id": "iso", "name": "等渗性脱水", "shortName": "等渗性", "tagline": "外科最常见，Na+ 135–145 mmol/L", "accentColor": "blue"},
            {"id": "hypo", "name": "低渗性脱水", "shortName": "低渗性", "tagline": "Na+ < 135，无口渴、易早期休克", "accentColor": "amber"},
            {"id": "hyper", "name": "高渗性脱水", "shortName": "高渗性", "tagline": "Na+ > 150，最早最突出表现口渴", "accentColor": "violet"}
        ],
        "dimensions": [
            {"dimension": "血清 Na+ 范围", "isKeyDiff": True, "values": {"iso": "{{135–145 mmol/L}}（水钠等比例丧失）", "hypo": "{{< 135 mmol/L}}", "hyper": "{{> 150 mmol/L}}"}},
            {"dimension": "典型表现与病因", "isKeyDiff": True, "values": {
                "iso": "{{外科最常见}}（如急性腹膜炎、肠梗阻）",
                "hypo": "慢性失液后只补水不补钠；{{无口渴}}、{{易早期出现休克}}",
                "hyper": "水分摄入不足或大量出汗；最早且最突出表现为{{口渴}}"
            }},
            {"dimension": "首选补液", "values": {
                "iso": "首选{{平衡盐溶液}}或等渗盐水",
                "hypo": "以{{含盐溶液或高渗盐水}}为主",
                "hyper": "首选 {{5% 葡萄糖溶液}}或 {{0.45% 低渗盐水}}"
            }}
        ],
        "pkItems": [
            {"id": "pk-dh-1", "clue": "外科最常见（急性腹膜炎、肠梗阻），血钠 135–145 mmol/L，首选平衡盐溶液", "correctEntityId": "iso", "explanation": "等渗性脱水是外科最常见类型。"},
            {"id": "pk-dh-2", "clue": "血钠 < 135 mmol/L，无口渴，易早期出现休克", "correctEntityId": "hypo", "explanation": "低渗性脱水无口渴但血容量下降快、极易早期休克。"},
            {"id": "pk-dh-3", "clue": "血钠 > 150 mmol/L，最早且最突出表现为口渴", "correctEntityId": "hyper", "explanation": "高渗性脱水血浆渗透压高，最早最突出症状是口渴。"},
            {"id": "pk-dh-4", "clue": "补液首选 5% 葡萄糖溶液或 0.45% 低渗盐水", "correctEntityId": "hyper", "explanation": "高渗性脱水需补低渗液降低渗透压。"},
            {"id": "pk-dh-5", "clue": "慢性失液后只补水不补钠，补液以含盐溶液或高渗盐水为主", "correctEntityId": "hypo", "explanation": "只补水不补钠典型导致低渗性脱水。"}
        ]
    },
    {
        "id": "cmp-potassium-diff",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "外科护理学·水电解质失衡",
        "title": "低钾血症 vs 高钾血症（表现、心电图与急救）",
        "tags": ["易混鉴别", "必背数值", "急救首选", "禁忌红线", "高频简答"],
        "importance": 3,
        "sourceRef": "《外科护理学》P1",
        "distinctionTip": "低钾 T 波低平/U 波（补钾四原则，严禁静推）；高钾 T 波高而尖（首选 10% 葡萄糖酸钙护心）。",
        "entities": [
            {"id": "hypok", "name": "低钾血症（K+ < 3.5）", "shortName": "低钾血症", "tagline": "最早肌无力，T 波低平/U 波，补钾四原则", "accentColor": "blue"},
            {"id": "hyperk", "name": "高钾血症（K+ > 5.5）", "shortName": "高钾血症", "tagline": "T 波高而尖，易骤停，首选葡萄糖酸钙", "accentColor": "violet"}
        ],
        "dimensions": [
            {"dimension": "血钾诊断标准", "isKeyDiff": True, "values": {"hypok": "血清 K+ {{< 3.5 mmol/L}}", "hyperk": "血清 K+ {{> 5.5 mmol/L}}"}},
            {"dimension": "典型心电图表现", "isKeyDiff": True, "values": {"hypok": "{{T 波低平/倒置、出现 U 波}}（最早表现为肌无力）", "hyperk": "{{T 波高而尖}}、QRS 波增宽（极易致室颤/心脏骤停）"}},
            {"dimension": "核心治疗与红线", "isKeyDiff": True, "values": {
                "hypok": "四原则：①{{见尿补钾}}（>40 ml/h 或 >500 ml/d）②浓度 {{≤0.3%}} ③速度 {{≤20 mmol/h，严禁静推}} ④总量 {{3–6 g/d}}",
                "hyperk": "立即停钾；首选静注 {{10% 葡萄糖酸钙 10–20 ml}}（对抗心肌毒性）；静滴 5% 碳酸氢钠或“糖+胰岛素”促钾内移；最有效排钾：{{血液透析}}"
            }}
        ],
        "pkItems": [
            {"id": "pk-k-1", "clue": "最早表现为肌无力，心电图见 T 波低平倒置及 U 波", "correctEntityId": "hypok", "explanation": "肌无力与 U 波是低钾血症典型表现。"},
            {"id": "pk-k-2", "clue": "心电图呈 T 波高而尖，极易致室颤或心脏骤停", "correctEntityId": "hyperk", "explanation": "高尖 T 波是高钾血症危象信号。"},
            {"id": "pk-k-3", "clue": "急救首选缓慢静脉注射 10% 葡萄糖酸钙 10–20 ml 对抗心肌毒性", "correctEntityId": "hyperk", "explanation": "钙离子能快速拮抗高钾心肌毒性，是急救首选。"},
            {"id": "pk-k-4", "clue": "浓度 ≤0.3%（1000 ml 液体加 10% KCl 不超 30 ml），严禁静脉推注", "correctEntityId": "hypok", "explanation": "低钾静脉补钾必须严守浓度与速度红线，严禁静推。"}
        ]
    },
    {
        "id": "cmp-pneumothorax",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "外科护理学·胸部外科",
        "title": "张力性气胸 vs 开放性气胸",
        "tags": ["易混鉴别", "急救首选"],
        "importance": 3,
        "sourceRef": "《外科护理学》P3",
        "distinctionTip": "张力性高压活瓣（皮下气肿、气管向健侧移位）→ 患侧锁骨中线第 2 肋间穿刺抽气；开放性纵隔扑动 → 立即无菌敷料封闭伤口。",
        "entities": [
            {"id": "tension", "name": "张力性气胸（最危急）", "shortName": "张力性气胸", "tagline": "高压状态、皮下气肿、气管向健侧移位", "accentColor": "violet"},
            {"id": "open", "name": "开放性气胸", "shortName": "开放性气胸", "tagline": "纵隔扑动，立即封闭伤口变闭合", "accentColor": "blue"}
        ],
        "dimensions": [
            {"dimension": "病理与标志体征", "isKeyDiff": True, "values": {"tension": "胸膜腔高压；极度呼吸困难、发绀、{{皮下气肿（握雪感）}}、{{气管向健侧移位}}", "open": "{{纵隔扑动}}严重影响呼吸和循环功能"}},
            {"dimension": "现场/急诊首要措施", "isKeyDiff": True, "values": {"tension": "立即在{{患侧锁骨中线第 2 肋间}}穿刺抽气减压，随后行胸腔闭式引流", "open": "立即用{{无菌敷料封闭伤口}}，变开放性气胸为闭合性气胸"}}
        ],
        "pkItems": [
            {"id": "pk-pt-1", "clue": "颈胸壁触及皮下气肿（握雪感），气管明显向健侧移位", "correctEntityId": "tension", "explanation": "胸膜腔高压导致皮下气肿与纵隔气管向健侧移位，属张力性气胸。"},
            {"id": "pk-pt-2", "clue": "核心病理变化为“纵隔扑动”影响呼吸循环", "correctEntityId": "open", "explanation": "胸壁开放伤口随呼吸进出气体引起纵隔扑动。"},
            {"id": "pk-pt-3", "clue": "首要急救措施为患侧锁骨中线第 2 肋间穿刺抽气减压", "correctEntityId": "tension", "explanation": "张力性气胸急救第一步是迅速穿刺排气减压。"},
            {"id": "pk-pt-4", "clue": "现场首要措施是用无菌敷料封闭伤口变开放为闭合", "correctEntityId": "open", "explanation": "封闭伤口可立即终止纵隔扑动。"}
        ]
    },
    {
        "id": "cmp-hernia-diff",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "外科护理学·腹部外科",
        "title": "腹股沟斜疝 vs 腹股沟直疝",
        "tags": ["易混鉴别"],
        "importance": 3,
        "sourceRef": "《外科护理学》P4",
        "distinctionTip": "斜疝：儿童青壮年、经腹股沟管进阴囊、压内环口不再突出、极易嵌顿；直疝：老年男性、经直疝三角不进阴囊、压内环口仍突出、极少嵌顿。",
        "entities": [
            {"id": "indirect", "name": "腹股沟斜疝", "shortName": "斜疝", "tagline": "青壮年/儿童、可入阴囊、极易嵌顿", "accentColor": "blue"},
            {"id": "direct", "name": "腹股沟直疝", "shortName": "直疝", "tagline": "老年男性、不入阴囊、极少嵌顿", "accentColor": "emerald"}
        ],
        "dimensions": [
            {"dimension": "好发人群", "values": {"indirect": "{{儿童及青壮年}}", "direct": "{{老年男性}}"}},
            {"dimension": "突出路径与阴囊", "isKeyDiff": True, "values": {"indirect": "经{{腹股沟管}}突出，{{可进入阴囊}}", "direct": "经{{直疝三角}}突出，{{不进入阴囊}}"}},
            {"dimension": "压住内环口试验", "isKeyDiff": True, "values": {"indirect": "压住内环口疝块{{不再突出}}", "direct": "压住内环口疝块{{仍可突出}}"}},
            {"dimension": "嵌顿机会", "values": {"indirect": "{{极易嵌顿}}", "direct": "{{极少嵌顿}}"}}
        ],
        "pkItems": [
            {"id": "pk-hr-1", "clue": "回纳后压住内环口，疝块不再突出", "correctEntityId": "indirect", "explanation": "斜疝经内环口突出，压住内环口即不再突出。"},
            {"id": "pk-hr-2", "clue": "多见于老年男性，经直疝三角突出，不进入阴囊", "correctEntityId": "direct", "explanation": "直疝多见于老年男性且不入阴囊。"},
            {"id": "pk-hr-3", "clue": "可进入阴囊且极易发生嵌顿", "correctEntityId": "indirect", "explanation": "斜疝路径长、疝囊颈窄，极易嵌顿。"},
            {"id": "pk-hr-4", "clue": "压住内环口后疝块仍可突出，极少嵌顿", "correctEntityId": "direct", "explanation": "直疝不经内环口且基底宽，极少嵌顿。"}
        ]
    },
    {
        "id": "cmp-ileus-diff",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "外科护理学·腹部外科",
        "title": "单纯性肠梗阻 vs 绞窄性肠梗阻",
        "tags": ["易混鉴别"],
        "importance": 3,
        "sourceRef": "《外科护理学》P3-P4",
        "distinctionTip": "一旦出现“持续性剧痛 + 腹膜刺激征 + 血性呕吐物/便 + 休克”，即提示肠绞窄，须立即手术。",
        "entities": [
            {"id": "simple", "name": "单纯性肠梗阻", "shortName": "单纯性", "tagline": "阵发性绞痛、无腹膜刺激征、可先非手术", "accentColor": "emerald"},
            {"id": "strangulated", "name": "绞窄性肠梗阻", "shortName": "绞窄性", "tagline": "持续剧痛、腹膜刺激征、血性液、须立即手术", "accentColor": "violet"}
        ],
        "dimensions": [
            {"dimension": "腹痛特点", "isKeyDiff": True, "values": {"simple": "{{阵发性绞痛}}", "strangulated": "{{持续性剧痛阵发性加剧}}"}},
            {"dimension": "伴随体征与休克", "isKeyDiff": True, "values": {"simple": "{{无腹膜刺激征}}，全身情况较稳", "strangulated": "出现{{腹膜刺激征、休克、血性呕吐物/便}}"}},
            {"dimension": "处理原则", "values": {"simple": "可先{{非手术观察}}", "strangulated": "{{须立即手术}}"}}
        ],
        "pkItems": [
            {"id": "pk-il-1", "clue": "持续性剧痛阵发性加剧，伴血性呕吐物或血便", "correctEntityId": "strangulated", "explanation": "持续剧痛与血性液是肠管血运障碍（绞窄）的强烈信号。"},
            {"id": "pk-il-2", "clue": "阵发性绞痛，无腹膜刺激征，全身情况较稳，可先非手术观察", "correctEntityId": "simple", "explanation": "无绞窄征象的单纯性肠梗阻可先行禁食、胃肠减压保守观察。"},
            {"id": "pk-il-3", "clue": "出现明显腹膜刺激征与休克，须立即手术", "correctEntityId": "strangulated", "explanation": "绞窄性肠梗阻延误易致肠坏死穿孔，必须急诊手术。"}
        ]
    },
    {
        "id": "cmp-hematoma-diff",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "外科护理学·颅脑外科",
        "title": "急性硬膜外血肿 vs 急性硬膜下血肿",
        "tags": ["易混鉴别"],
        "importance": 3,
        "sourceRef": "《外科护理学》P4",
        "distinctionTip": "“中间清醒期”（昏迷–清醒–再昏迷）= 急性硬膜外血肿；持续昏迷进行性加重 = 急性硬膜下血肿。",
        "entities": [
            {"id": "epidural", "name": "急性硬膜外血肿", "shortName": "硬膜外血肿", "tagline": "多伴颅骨骨折，典型“中间清醒期”", "accentColor": "blue"},
            {"id": "subdural", "name": "急性硬膜下血肿", "shortName": "硬膜下血肿", "tagline": "多伴脑挫裂伤，持续昏迷无清醒期", "accentColor": "violet"}
        ],
        "dimensions": [
            {"dimension": "常见伴发伤", "values": {"epidural": "多伴{{颅骨骨折}}", "subdural": "多伴{{严重脑挫裂伤}}"}},
            {"dimension": "意识障碍特征", "isKeyDiff": True, "values": {"epidural": "典型存在{{“中间清醒期”}}（昏迷–清醒–再昏迷）", "subdural": "意识障碍呈{{持续性进行性加重}}，{{无明显中间清醒期}}"}}
        ],
        "pkItems": [
            {"id": "pk-hm-1", "clue": "典型表现为意识障碍存在“中间清醒期”（昏迷–清醒–再昏迷）", "correctEntityId": "epidural", "explanation": "中间清醒期是急性硬膜外血肿最具特征的考点。"},
            {"id": "pk-hm-2", "clue": "多伴严重脑挫裂伤，意识障碍持续性进行性加重，无中间清醒期", "correctEntityId": "subdural", "explanation": "急性硬膜下血肿多无中间清醒期。"},
            {"id": "pk-hm-3", "clue": "多伴颅骨骨折", "correctEntityId": "epidural", "explanation": "硬膜外血肿常因颅骨骨折损伤脑膜中动脉所致。"}
        ]
    },
    {
        "id": "cmp-dumping-diff",
        "cardType": "compare",
        "subject": "nursing_308",
        "subCategory": "外科护理学·腹部外科",
        "title": "胃大部切除术后：早期倾倒综合征 vs 晚期倾倒综合征",
        "tags": ["易混鉴别", "必背数值"],
        "importance": 2,
        "sourceRef": "《外科护理学》P3",
        "distinctionTip": "早期 10–30 分钟（平卧缓解、餐时限水）；晚期 2–4 小时（又称低血糖综合征，吃糖缓解）。",
        "entities": [
            {"id": "early-dump", "name": "早期倾倒综合征", "shortName": "早期倾倒", "tagline": "进食后 10–30 min，平卧 10–20 min 缓解", "accentColor": "blue"},
            {"id": "late-dump", "name": "晚期倾倒综合征（低血糖）", "shortName": "晚期倾倒", "tagline": "进食后 2–4 h，进食含糖食物缓解", "accentColor": "amber"}
        ],
        "dimensions": [
            {"dimension": "发生时间", "isKeyDiff": True, "values": {"early-dump": "进食后 {{10–30 分钟}}", "late-dump": "进食后 {{2–4 小时}}（低血糖综合征）"}},
            {"dimension": "缓解方式与指导", "isKeyDiff": True, "values": {
                "early-dump": "{{平卧 10–20 分钟}}缓解；少食多餐、{{高蛋白低碳水化合物}}、{{餐时限制饮水}}、餐后平卧",
                "late-dump": "{{进食含糖食物}}可缓解"
            }}
        ],
        "pkItems": [
            {"id": "pk-dp-1", "clue": "进食后 10–30 分钟发生，平卧 10–20 分钟缓解", "correctEntityId": "early-dump", "explanation": "餐后半小时内发作且平卧缓解是早期倾倒综合征。"},
            {"id": "pk-dp-2", "clue": "又称低血糖综合征，进食后 2–4 小时发生，进食含糖食物缓解", "correctEntityId": "late-dump", "explanation": "餐后 2–4 小时反应性低血糖属晚期倾倒综合征。"},
            {"id": "pk-dp-3", "clue": "指导进食高蛋白低碳水化合物、餐时限制饮水、餐后平卧", "correctEntityId": "early-dump", "explanation": "限制餐时饮水与餐后平卧可减慢胃排空，防治早期倾倒综合征。"}
        ]
    }
]

pack = {
    "packVersion": "1.0.0",
    "subject": "nursing_308",
    "updatedAt": "2026-12-17",
    "cards": comparisons_308
}

out_path = Path(r"C:\Users\q1894\Desktop\code\yi-app\src\data\comparisons.json")
out_path.parent.mkdir(parents=True, exist_ok=True)
out_path.write_text(json.dumps(pack, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Wrote {len(comparisons_308)} CompareCards to {out_path}")
