import type {
  CompareCard,
  ConceptCard,
  EnglishSectionType,
  EnglishTemplateCard,
  HighlightStyle,
  KnowledgeCard,
  KnowledgePack,
  MetricItem,
  NursingCaseCard,
  PoliticsModule,
  PoliticsSignalCard,
  SubjectId,
  WarningItem,
} from '../types/knowledge';
import nursingRaw from './nursing.json';
import comparisonsRaw from './comparisons.json';
import politicsRaw from './politics.json';
import englishRaw from './english.json';

const VALID_SUBJECTS: readonly SubjectId[] = ['nursing_308', 'politics_101', 'english_201'];
const VALID_STYLES: readonly HighlightStyle[] = ['default', 'green', 'blue', 'red', 'amber'];
const VALID_SEVERITIES = ['critical', 'caution'] as const;
const VALID_CLUE_CATEGORIES = ['history', 'symptom', 'sign', 'exam'] as const;
const VALID_PRIORITIES = ['primary', 'secondary', 'potential'] as const;
const VALID_ACCENT_COLORS = ['blue', 'emerald', 'violet', 'amber'] as const;
const VALID_POLITICS_MODULES: readonly PoliticsModule[] = [
  '马原',
  '习思想',
  '毛中特',
  '史纲',
  '思修',
  '当代时政',
];
const VALID_EXAM_TARGETS = ['choice', 'q34', 'q35', 'q36', 'q37', 'q38'] as const;
const VALID_ENGLISH_SECTIONS: readonly EnglishSectionType[] = [
  'part_a_letter',
  'part_a_notice',
  'part_b_cartoon',
  'part_b_chart',
  'reading_strategy',
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function assertString(value: unknown, path: string): asserts value is string {
  if (typeof value !== 'string') {
    throw new Error(`${path}: expected string`);
  }
}

function assertClozeString(value: unknown, path: string): asserts value is string {
  assertString(value, path);
  let pos = 0;
  while (pos < value.length) {
    const openIdx = value.indexOf('{{', pos);
    const closeIdx = value.indexOf('}}', pos);
    if (openIdx === -1 && closeIdx === -1) break;
    if (closeIdx !== -1 && (openIdx === -1 || closeIdx < openIdx)) {
      throw new Error(`${path}: unmatched '}}' in "${value}"`);
    }
    const nextOpen = value.indexOf('{{', openIdx + 2);
    if (closeIdx === -1) {
      throw new Error(`${path}: unclosed '{{' in "${value}"`);
    }
    if (nextOpen !== -1 && nextOpen < closeIdx) {
      throw new Error(`${path}: nested '{{' in "${value}"`);
    }
    if (closeIdx === openIdx + 2) {
      throw new Error(`${path}: empty '{{}}' in "${value}"`);
    }
    pos = closeIdx + 2;
  }
}

function validateWarnings(warnings: unknown, path: string): asserts warnings is WarningItem[] {
  if (!Array.isArray(warnings)) throw new Error(`${path}: expected warnings array`);
  for (let i = 0; i < warnings.length; i += 1) {
    const w = warnings[i];
    const wPath = `${path}[${i}]`;
    if (!isRecord(w)) throw new Error(`${wPath}: expected object`);
    assertString(w.id, `${wPath}.id`);
    assertClozeString(w.text, `${wPath}.text`);
    if (w.reason !== undefined) assertString(w.reason, `${wPath}.reason`);
    if (!VALID_SEVERITIES.includes(w.severity as (typeof VALID_SEVERITIES)[number])) {
      throw new Error(`${wPath}.severity: invalid value ${String(w.severity)}`);
    }
  }
}

function validateConceptCard(card: unknown, path: string): asserts card is ConceptCard {
  if (!isRecord(card)) throw new Error(`${path}: expected object`);
  assertClozeString(card.plainSummary, `${path}.plainSummary`);
  if (!Array.isArray(card.keyPoints)) throw new Error(`${path}.keyPoints: expected array`);
  for (let i = 0; i < card.keyPoints.length; i += 1) {
    const kp = card.keyPoints[i];
    const kpPath = `${path}.keyPoints[${i}]`;
    if (!isRecord(kp)) throw new Error(`${kpPath}: expected object`);
    assertString(kp.id, `${kpPath}.id`);
    assertString(kp.label, `${kpPath}.label`);
    assertClozeString(kp.content, `${kpPath}.content`);
    if (!VALID_STYLES.includes(kp.style as HighlightStyle)) {
      throw new Error(`${kpPath}.style: invalid style ${String(kp.style)}`);
    }
    if (kp.detail !== undefined) assertString(kp.detail, `${kpPath}.detail`);
  }
  if (card.metrics !== undefined) {
    if (!Array.isArray(card.metrics)) throw new Error(`${path}.metrics: expected array`);
    for (let i = 0; i < card.metrics.length; i += 1) {
      const m = card.metrics[i];
      const mPath = `${path}.metrics[${i}]`;
      if (!isRecord(m)) throw new Error(`${mPath}: expected object`);
      assertString(m.id, `${mPath}.id`);
      assertString(m.name, `${mPath}.name`);
      assertClozeString(m.value, `${mPath}.value`);
      if (m.context !== undefined) assertString(m.context, `${mPath}.context`);
    }
  }
  validateWarnings(card.warnings, `${path}.warnings`);
  if (card.mnemonic !== undefined) assertString(card.mnemonic, `${path}.mnemonic`);
  if (card.shortAnswerPrompts !== undefined) {
    if (!Array.isArray(card.shortAnswerPrompts)) throw new Error(`${path}.shortAnswerPrompts: expected array`);
    card.shortAnswerPrompts.forEach((p, idx) => assertString(p, `${path}.shortAnswerPrompts[${idx}]`));
  }
  if (card.relatedCompareIds !== undefined) {
    if (!Array.isArray(card.relatedCompareIds)) throw new Error(`${path}.relatedCompareIds: expected array`);
    card.relatedCompareIds.forEach((id, idx) => assertString(id, `${path}.relatedCompareIds[${idx}]`));
  }
  if (card.relatedCaseIds !== undefined) {
    if (!Array.isArray(card.relatedCaseIds)) throw new Error(`${path}.relatedCaseIds: expected array`);
    card.relatedCaseIds.forEach((id, idx) => assertString(id, `${path}.relatedCaseIds[${idx}]`));
  }
}

function validateCompareCard(card: unknown, path: string): asserts card is CompareCard {
  if (!isRecord(card)) throw new Error(`${path}: expected object`);
  assertString(card.distinctionTip, `${path}.distinctionTip`);
  if (!Array.isArray(card.entities) || card.entities.length < 2) {
    throw new Error(`${path}.entities: expected >= 2 entities`);
  }
  const entityIds = new Set<string>();
  for (let i = 0; i < card.entities.length; i += 1) {
    const e = card.entities[i];
    const ePath = `${path}.entities[${i}]`;
    if (!isRecord(e)) throw new Error(`${ePath}: expected object`);
    assertString(e.id, `${ePath}.id`);
    assertString(e.name, `${ePath}.name`);
    assertString(e.shortName, `${ePath}.shortName`);
    assertString(e.tagline, `${ePath}.tagline`);
    if (e.accentColor !== undefined && !VALID_ACCENT_COLORS.includes(e.accentColor as (typeof VALID_ACCENT_COLORS)[number])) {
      throw new Error(`${ePath}.accentColor: invalid color ${String(e.accentColor)}`);
    }
    entityIds.add(e.id);
  }
  if (!Array.isArray(card.dimensions)) throw new Error(`${path}.dimensions: expected array`);
  for (let i = 0; i < card.dimensions.length; i += 1) {
    const row = card.dimensions[i];
    const rowPath = `${path}.dimensions[${i}]`;
    if (!isRecord(row) || !isRecord(row.values)) throw new Error(`${rowPath}: invalid dimension row`);
    assertString(row.dimension, `${rowPath}.dimension`);
    for (const eid of entityIds) {
      assertClozeString(row.values[eid], `${rowPath}.values.${eid}`);
    }
  }
  if (!Array.isArray(card.pkItems)) throw new Error(`${path}.pkItems: expected array`);
  for (let i = 0; i < card.pkItems.length; i += 1) {
    const pk = card.pkItems[i];
    const pkPath = `${path}.pkItems[${i}]`;
    if (!isRecord(pk)) throw new Error(`${pkPath}: expected object`);
    assertString(pk.id, `${pkPath}.id`);
    assertString(pk.clue, `${pkPath}.clue`);
    assertString(pk.correctEntityId, `${pkPath}.correctEntityId`);
    assertString(pk.explanation, `${pkPath}.explanation`);
    if (!entityIds.has(pk.correctEntityId)) {
      throw new Error(`${pkPath}.correctEntityId: unknown entity ${pk.correctEntityId}`);
    }
  }
  if (card.warnings !== undefined) validateWarnings(card.warnings, `${path}.warnings`);
}

function validateCaseCard(card: unknown, path: string): asserts card is NursingCaseCard {
  if (!isRecord(card)) throw new Error(`${path}: expected object`);
  assertString(card.system, `${path}.system`);
  if (!Array.isArray(card.vignetteSegments) || card.vignetteSegments.length === 0) {
    throw new Error(`${path}.vignetteSegments: expected non-empty array`);
  }
  for (let i = 0; i < card.vignetteSegments.length; i += 1) {
    const seg = card.vignetteSegments[i];
    const sPath = `${path}.vignetteSegments[${i}]`;
    if (!isRecord(seg)) throw new Error(`${sPath}: expected object`);
    assertString(seg.id, `${sPath}.id`);
    assertString(seg.text, `${sPath}.text`);
    if (typeof seg.isClue !== 'boolean') throw new Error(`${sPath}.isClue: expected boolean`);
    if (seg.isClue) {
      if (!VALID_CLUE_CATEGORIES.includes(seg.clueCategory as (typeof VALID_CLUE_CATEGORIES)[number])) {
        throw new Error(`${sPath}.clueCategory: invalid value ${String(seg.clueCategory)}`);
      }
      assertString(seg.clueHint, `${sPath}.clueHint`);
    }
  }
  if (!isRecord(card.clinicalDiagnosis)) throw new Error(`${path}.clinicalDiagnosis: expected object`);
  assertClozeString(card.clinicalDiagnosis.name, `${path}.clinicalDiagnosis.name`);
  if (!Array.isArray(card.clinicalDiagnosis.basis)) throw new Error(`${path}.clinicalDiagnosis.basis: expected array`);
  card.clinicalDiagnosis.basis.forEach((b, idx) => assertClozeString(b, `${path}.clinicalDiagnosis.basis[${idx}]`));

  if (!Array.isArray(card.nursingDiagnoses)) throw new Error(`${path}.nursingDiagnoses: expected array`);
  for (let i = 0; i < card.nursingDiagnoses.length; i += 1) {
    const d = card.nursingDiagnoses[i];
    const dPath = `${path}.nursingDiagnoses[${i}]`;
    if (!isRecord(d)) throw new Error(`${dPath}: expected object`);
    assertString(d.id, `${dPath}.id`);
    assertString(d.problem, `${dPath}.problem`);
    if (d.relatedTo !== undefined) assertString(d.relatedTo, `${dPath}.relatedTo`);
    if (d.manifestedBy !== undefined) assertString(d.manifestedBy, `${dPath}.manifestedBy`);
    if (!VALID_PRIORITIES.includes(d.priority as (typeof VALID_PRIORITIES)[number])) {
      throw new Error(`${dPath}.priority: invalid priority ${String(d.priority)}`);
    }
    if (d.priorityReason !== undefined) assertString(d.priorityReason, `${dPath}.priorityReason`);
  }

  if (!Array.isArray(card.measures)) throw new Error(`${path}.measures: expected array`);
  for (let i = 0; i < card.measures.length; i += 1) {
    const m = card.measures[i];
    const mPath = `${path}.measures[${i}]`;
    if (!isRecord(m)) throw new Error(`${mPath}: expected object`);
    assertString(m.dimension, `${mPath}.dimension`);
    if (!Array.isArray(m.points)) throw new Error(`${mPath}.points: expected array`);
    for (let j = 0; j < m.points.length; j += 1) {
      const pt = m.points[j];
      const ptPath = `${mPath}.points[${j}]`;
      if (!isRecord(pt)) throw new Error(`${ptPath}: expected object`);
      assertString(pt.id, `${ptPath}.id`);
      assertClozeString(pt.text, `${ptPath}.text`);
    }
  }
  if (card.extraQuestions !== undefined) {
    if (!Array.isArray(card.extraQuestions)) throw new Error(`${path}.extraQuestions: expected array`);
    for (let i = 0; i < card.extraQuestions.length; i += 1) {
      const q = card.extraQuestions[i];
      const qPath = `${path}.extraQuestions[${i}]`;
      if (!isRecord(q)) throw new Error(`${qPath}: expected object`);
      assertString(q.id, `${qPath}.id`);
      assertString(q.question, `${qPath}.question`);
      assertClozeString(q.answer, `${qPath}.answer`);
    }
  }
  if (card.warnings !== undefined) validateWarnings(card.warnings, `${path}.warnings`);
  if (card.relatedConceptIds !== undefined) {
    if (!Array.isArray(card.relatedConceptIds)) throw new Error(`${path}.relatedConceptIds: expected array`);
    card.relatedConceptIds.forEach((id, idx) => assertString(id, `${path}.relatedConceptIds[${idx}]`));
  }
}

function validatePoliticsSignalCard(card: unknown, path: string): asserts card is PoliticsSignalCard {
  if (!isRecord(card)) throw new Error(`${path}: expected object`);
  if (!VALID_POLITICS_MODULES.includes(card.module as PoliticsModule)) {
    throw new Error(`${path}.module: invalid module ${String(card.module)}`);
  }
  if (!VALID_EXAM_TARGETS.includes(card.examTarget as (typeof VALID_EXAM_TARGETS)[number])) {
    throw new Error(`${path}.examTarget: invalid examTarget ${String(card.examTarget)}`);
  }
  if (!Array.isArray(card.signalWords) || card.signalWords.length === 0) {
    throw new Error(`${path}.signalWords: expected non-empty array`);
  }
  card.signalWords.forEach((w, idx) => assertString(w, `${path}.signalWords[${idx}]`));
  assertString(card.principleName, `${path}.principleName`);
  assertClozeString(card.principleContent, `${path}.principleContent`);
  assertClozeString(card.methodology, `${path}.methodology`);
  assertString(card.plainExplanation, `${path}.plainExplanation`);

  if (card.distractorPrinciples !== undefined) {
    if (!Array.isArray(card.distractorPrinciples)) {
      throw new Error(`${path}.distractorPrinciples: expected array`);
    }
    card.distractorPrinciples.forEach((d, idx) => assertString(d, `${path}.distractorPrinciples[${idx}]`));
  }
  if (card.caseDemo !== undefined) {
    if (!isRecord(card.caseDemo)) throw new Error(`${path}.caseDemo: expected object`);
    assertString(card.caseDemo.material, `${path}.caseDemo.material`);
    if (!Array.isArray(card.caseDemo.steps) || card.caseDemo.steps.length === 0) {
      throw new Error(`${path}.caseDemo.steps: expected non-empty array`);
    }
    card.caseDemo.steps.forEach((st, idx) => {
      const stPath = `${path}.caseDemo.steps[${idx}]`;
      if (!isRecord(st)) throw new Error(`${stPath}: expected object`);
      assertString(st.label, `${stPath}.label`);
      assertString(st.content, `${stPath}.content`);
    });
  }
  if (card.timelineAnchor !== undefined) {
    if (!isRecord(card.timelineAnchor)) throw new Error(`${path}.timelineAnchor: expected object`);
    assertString(card.timelineAnchor.year, `${path}.timelineAnchor.year`);
    assertString(card.timelineAnchor.event, `${path}.timelineAnchor.event`);
    assertClozeString(card.timelineAnchor.milestone, `${path}.timelineAnchor.milestone`);
  }
  if (card.warnings !== undefined) validateWarnings(card.warnings, `${path}.warnings`);
}

function validateEnglishTemplateCard(card: unknown, path: string): asserts card is EnglishTemplateCard {
  if (!isRecord(card)) throw new Error(`${path}: expected object`);
  if (!VALID_ENGLISH_SECTIONS.includes(card.sectionType as EnglishSectionType)) {
    throw new Error(`${path}.sectionType: invalid sectionType ${String(card.sectionType)}`);
  }
  if (!Array.isArray(card.applicableScenarios) || card.applicableScenarios.length === 0) {
    throw new Error(`${path}.applicableScenarios: expected non-empty array`);
  }
  card.applicableScenarios.forEach((s, idx) => assertString(s, `${path}.applicableScenarios[${idx}]`));
  if (card.targetWordCount !== undefined) assertString(card.targetWordCount, `${path}.targetWordCount`);
  if (card.recommendedMinutes !== undefined && typeof card.recommendedMinutes !== 'number') {
    throw new Error(`${path}.recommendedMinutes: expected number`);
  }
  if (card.formatHeader !== undefined) assertString(card.formatHeader, `${path}.formatHeader`);
  if (card.formatFooter !== undefined) assertString(card.formatFooter, `${path}.formatFooter`);

  if (!Array.isArray(card.paragraphs) || card.paragraphs.length === 0) {
    throw new Error(`${path}.paragraphs: expected non-empty array`);
  }
  for (let i = 0; i < card.paragraphs.length; i += 1) {
    const p = card.paragraphs[i];
    const pPath = `${path}.paragraphs[${i}]`;
    if (!isRecord(p)) throw new Error(`${pPath}: expected object`);
    assertString(p.id, `${pPath}.id`);
    assertString(p.roleLabel, `${pPath}.roleLabel`);
    assertString(p.chineseOutline, `${pPath}.chineseOutline`);
    if (!Array.isArray(p.segments) || p.segments.length === 0) {
      throw new Error(`${pPath}.segments: expected non-empty array`);
    }
    for (let j = 0; j < p.segments.length; j += 1) {
      const seg = p.segments[j];
      const segPath = `${pPath}.segments[${j}]`;
      if (!isRecord(seg)) throw new Error(`${segPath}: expected object`);
      if (seg.kind === 'text') {
        assertString(seg.text, `${segPath}.text`);
      } else if (seg.kind === 'slot') {
        assertString(seg.slotId, `${segPath}.slotId`);
        assertString(seg.label, `${segPath}.label`);
        assertString(seg.defaultValue, `${segPath}.defaultValue`);
        if (!Array.isArray(seg.suggestions) || seg.suggestions.length === 0) {
          throw new Error(`${segPath}.suggestions: expected non-empty array`);
        }
        seg.suggestions.forEach((s, idx) => assertString(s, `${segPath}.suggestions[${idx}]`));
      } else if (seg.kind === 'upgrade') {
        assertString(seg.basicWord, `${segPath}.basicWord`);
        assertString(seg.meaning, `${segPath}.meaning`);
        if (!Array.isArray(seg.upgrades) || seg.upgrades.length === 0) {
          throw new Error(`${segPath}.upgrades: expected non-empty array`);
        }
        seg.upgrades.forEach((u, idx) => assertString(u, `${segPath}.upgrades[${idx}]`));
      } else {
        throw new Error(`${segPath}.kind: invalid segment kind ${String(seg.kind)}`);
      }
    }
  }
  if (card.warnings !== undefined) validateWarnings(card.warnings, `${path}.warnings`);
}

export function validateKnowledgePack(raw: unknown, label: string): KnowledgePack {
  if (!isRecord(raw)) throw new Error(`${label}: expected pack object`);
  assertString(raw.packVersion, `${label}.packVersion`);
  assertString(raw.updatedAt, `${label}.updatedAt`);
  if (!VALID_SUBJECTS.includes(raw.subject as SubjectId)) {
    throw new Error(`${label}.subject: invalid subject ${String(raw.subject)}`);
  }
  if (!Array.isArray(raw.cards)) throw new Error(`${label}.cards: expected array`);

  const cards: KnowledgeCard[] = [];
  for (let i = 0; i < raw.cards.length; i += 1) {
    const c = raw.cards[i];
    const cPath = `${label}.cards[${i}]`;
    if (!isRecord(c)) throw new Error(`${cPath}: expected card object`);
    assertString(c.id, `${cPath}.id`);
    assertString(c.subCategory, `${cPath}.subCategory`);
    assertString(c.title, `${cPath}.title`);
    if (!VALID_SUBJECTS.includes(c.subject as SubjectId)) {
      throw new Error(`${cPath}.subject: invalid subject ${String(c.subject)}`);
    }
    if (!Array.isArray(c.tags)) throw new Error(`${cPath}.tags: expected array`);
    c.tags.forEach((t, idx) => assertString(t, `${cPath}.tags[${idx}]`));
    if (c.importance !== 1 && c.importance !== 2 && c.importance !== 3) {
      throw new Error(`${cPath}.importance: invalid importance ${String(c.importance)}`);
    }
    if (c.sourceRef !== undefined) assertString(c.sourceRef, `${cPath}.sourceRef`);

    if (c.cardType === 'concept') {
      validateConceptCard(c, cPath);
      cards.push(c);
    } else if (c.cardType === 'compare') {
      validateCompareCard(c, cPath);
      cards.push(c);
    } else if (c.cardType === 'nursing_case') {
      validateCaseCard(c, cPath);
      cards.push(c);
    } else if (c.cardType === 'politics_signal') {
      validatePoliticsSignalCard(c, cPath);
      cards.push(c);
    } else if (c.cardType === 'english_template') {
      validateEnglishTemplateCard(c, cPath);
      cards.push(c);
    } else {
      throw new Error(`${cPath}.cardType: unsupported cardType ${String(c.cardType)}`);
    }
  }

  return {
    packVersion: raw.packVersion,
    subject: raw.subject as SubjectId,
    updatedAt: raw.updatedAt,
    cards,
  };
}

export function validateCrossReferences(packs: KnowledgePack[]): void {
  const merged = packs.flatMap((p) => p.cards);
  const allIds = new Set<string>();
  for (const card of merged) {
    if (allIds.has(card.id)) {
      throw new Error(`Duplicate card id across packs: ${card.id}`);
    }
    allIds.add(card.id);
  }

  const compareIds = new Set(merged.filter((c) => c.cardType === 'compare').map((c) => c.id));
  const caseIds = new Set(merged.filter((c) => c.cardType === 'nursing_case').map((c) => c.id));
  const conceptIds = new Set(merged.filter((c) => c.cardType === 'concept').map((c) => c.id));

  for (const card of merged) {
    if (card.cardType === 'concept') {
      for (const cmpId of card.relatedCompareIds ?? []) {
        if (!compareIds.has(cmpId)) {
          throw new Error(`${card.id}: broken relatedCompareId "${cmpId}"`);
        }
      }
      for (const caseId of card.relatedCaseIds ?? []) {
        if (!caseIds.has(caseId)) {
          throw new Error(`${card.id}: broken relatedCaseId "${caseId}"`);
        }
      }
    } else if (card.cardType === 'nursing_case') {
      for (const conceptId of card.relatedConceptIds ?? []) {
        if (!conceptIds.has(conceptId)) {
          throw new Error(`${card.id}: broken relatedConceptId "${conceptId}"`);
        }
      }
    }
  }
}

export const nursingPack: KnowledgePack = validateKnowledgePack(nursingRaw, 'nursing.json');
export const comparisonsPack: KnowledgePack = validateKnowledgePack(comparisonsRaw, 'comparisons.json');
export const politicsPack: KnowledgePack = validateKnowledgePack(politicsRaw, 'politics.json');
export const englishPack: KnowledgePack = validateKnowledgePack(englishRaw, 'english.json');

validateCrossReferences([nursingPack, comparisonsPack, politicsPack, englishPack]);

// ============================================================================
// 全站聚合导出（供阶段三前端直接使用）
// ============================================================================

export const allCards: KnowledgeCard[] = [
  ...nursingPack.cards,
  ...comparisonsPack.cards,
  ...politicsPack.cards,
  ...englishPack.cards,
];

export interface AggregatedWarning {
  cardId: string;
  cardTitle: string;
  subject: SubjectId;
  subCategory: string;
  warning: WarningItem;
}

export interface AggregatedMetric {
  cardId: string;
  cardTitle: string;
  subject: SubjectId;
  subCategory: string;
  metric: MetricItem;
}

export function getAllCompareCards(): CompareCard[] {
  return allCards.filter((card): card is CompareCard => card.cardType === 'compare');
}

export function getAllWarnings(cards: KnowledgeCard[] = allCards): AggregatedWarning[] {
  const results: AggregatedWarning[] = [];
  for (const card of cards) {
    if ('warnings' in card && Array.isArray(card.warnings)) {
      for (const warning of card.warnings) {
        results.push({
          cardId: card.id,
          cardTitle: card.title,
          subject: card.subject,
          subCategory: card.subCategory,
          warning,
        });
      }
    }
  }
  return results;
}

export function getAllMetrics(cards: KnowledgeCard[] = allCards): AggregatedMetric[] {
  const results: AggregatedMetric[] = [];
  for (const card of cards) {
    if (card.cardType === 'concept' && Array.isArray(card.metrics)) {
      for (const metric of card.metrics) {
        results.push({
          cardId: card.id,
          cardTitle: card.title,
          subject: card.subject,
          subCategory: card.subCategory,
          metric,
        });
      }
    }
  }
  return results;
}

export function getHistoryTimeline(): PoliticsSignalCard[] {
  return politicsPack.cards
    .filter(
      (card): card is PoliticsSignalCard =>
        card.cardType === 'politics_signal' && card.timelineAnchor !== undefined,
    )
    .sort((a, b) => {
      const yearA = Number.parseInt(a.timelineAnchor?.year ?? '0', 10);
      const yearB = Number.parseInt(b.timelineAnchor?.year ?? '0', 10);
      return yearA - yearB;
    });
}
