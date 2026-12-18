import { useState } from 'react';
import { Calculator, CheckCircle2, RefreshCw, XCircle } from 'lucide-react';

type FormulaType = 'oxygen' | 'drip' | 'shock' | 'burn';

interface FormulaQuestion {
  type: FormulaType;
  title: string;
  prompt: string;
  unit: string;
  expectedNumeric: number;
  tolerance: number;
  /** Optional secondary choice for shock grading */
  expectedGrade?: '正常' | '休克' | '严重休克';
  /** Optional breakdown values for burn */
  burnDetail?: {
    total24h: number;
    first8h: number;
    crystalloid: number;
    colloid: number;
    water: number;
  };
  formulaText: string;
  explanation: string;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateQuestion(type: FormulaType): FormulaQuestion {
  if (type === 'oxygen') {
    const flow = randInt(1, 8);
    const fiO2 = 21 + 4 * flow;
    return {
      type,
      title: '吸氧浓度计算',
      prompt: `患者采用鼻导管给氧，氧流量调节为 ${flow} L/min，请问吸入氧浓度（%）是多少？`,
      unit: '%',
      expectedNumeric: fiO2,
      tolerance: 0.1,
      formulaText: '吸氧浓度(%) = 21 + 4 × 氧流量(L/min)',
      explanation: `21 + 4 × ${flow} = ${fiO2}%（注：Ⅱ型呼衰/COPD 常取 1–2 L/min，即 25%–29%）。`,
    };
  }

  if (type === 'drip') {
    const volume = [500, 1000, 1500, 2000][randInt(0, 3)];
    const hours = [2, 4, 5, 6, 8][randInt(0, 4)];
    const minutes = hours * 60;
    const rate = Math.round((volume * 15) / minutes);
    return {
      type,
      title: '静脉输液滴速计算（点滴系数 = 15 滴/ml）',
      prompt: `医嘱静脉输液 ${volume} ml，计划在 ${hours} 小时（${minutes} 分钟）内输完，输液器点滴系数为 15 滴/ml，每分钟应调节为多少滴？（四舍五入取整数）`,
      unit: '滴/分',
      expectedNumeric: rate,
      tolerance: 1,
      formulaText: '每分钟滴数 = [液体总量(ml) × 点滴系数(15)] ÷ 输液时间(min)',
      explanation: `(${volume} × 15) ÷ ${minutes} = ${((volume * 15) / minutes).toFixed(1)} ≈ ${rate} 滴/分。`,
    };
  }

  if (type === 'shock') {
    const presets: { hr: number; sbp: number; grade: '正常' | '休克' | '严重休克' }[] = [
      { hr: 60, sbp: 120, grade: '正常' },
      { hr: 70, sbp: 140, grade: '正常' },
      { hr: 100, sbp: 100, grade: '休克' },
      { hr: 110, sbp: 100, grade: '休克' },
      { hr: 120, sbp: 80, grade: '休克' },
      { hr: 140, sbp: 65, grade: '严重休克' },
      { hr: 150, sbp: 60, grade: '严重休克' },
    ];
    const p = presets[randInt(0, presets.length - 1)];
    const si = Number((p.hr / p.sbp).toFixed(2));
    return {
      type,
      title: '休克指数计算与分级判断',
      prompt: `急诊患者测得脉率为 ${p.hr} 次/分，收缩压为 ${p.sbp} mmHg。请计算休克指数（保留 1–2 位小数）并选择对应分级：`,
      unit: '',
      expectedNumeric: si,
      tolerance: 0.06,
      expectedGrade: p.grade,
      formulaText: '休克指数 = 脉率(次/分) ÷ 收缩压(mmHg)（≈0.5 正常，1.0 休克，>2.0 严重休克）',
      explanation: `${p.hr} ÷ ${p.sbp} = ${si}，属于「${p.grade}」（注：≥1.0 提示存在休克，>2.0 为严重休克）。`,
    };
  }

  // burn formula
  const weight = [50, 60, 70][randInt(0, 2)];
  const area = [20, 30, 40, 50][randInt(0, 3)];
  const extra = Math.round(weight * area * 1.5);
  const total24h = extra + 2000;
  const first8h = Math.round(total24h / 2);
  const crystalloid = Math.round((extra * 2) / 3);
  const colloid = extra - crystalloid;

  return {
    type: 'burn',
    title: '成人烧伤第一个 24h 补液量计算（普通型 晶胶比 2:1）',
    prompt: `患者体重 ${weight} kg，Ⅱ–Ⅲ度烧伤面积 ${area}%（一般烧伤按晶胶比 2:1）。请问第一个 24 小时补液总量是多少 ml？`,
    unit: 'ml',
    expectedNumeric: total24h,
    tolerance: 5,
    burnDetail: {
      total24h,
      first8h,
      crystalloid,
      colloid,
      water: 2000,
    },
    formulaText: '第一个 24h 总量 = 体重(kg) × 烧伤面积(%) × 1.5 ml + 生理需要量 2000 ml',
    explanation: `额外补充量 = ${weight} × ${area} × 1.5 = ${extra} ml（晶胶比 2:1 → 晶体 ${crystalloid} ml、胶体 ${colloid} ml）+ 生理需水量 2000 ml = ${total24h} ml；伤后前 8h 输入总量的 1/2（即 ${first8h} ml），后 16h 输入剩余 ${total24h - first8h} ml。`,
  };
}

const FORMULA_TABS: { id: FormulaType; label: string }[] = [
  { id: 'oxygen', label: '吸氧浓度' },
  { id: 'drip', label: '输液滴速' },
  { id: 'shock', label: '休克指数' },
  { id: 'burn', label: '烧伤补液' },
];

export function NursingFormulaLab() {
  const [activeType, setActiveType] = useState<FormulaType>('oxygen');
  const [question, setQuestion] = useState<FormulaQuestion>(() => generateQuestion('oxygen'));
  const [inputVal, setInputVal] = useState('');
  const [gradeVal, setGradeVal] = useState<'正常' | '休克' | '严重休克' | ''>('');
  const [first8hInput, setFirst8hInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [streak, setStreak] = useState(0);

  const switchFormula = (type: FormulaType) => {
    setActiveType(type);
    setQuestion(generateQuestion(type));
    setInputVal('');
    setGradeVal('');
    setFirst8hInput('');
    setSubmitted(false);
  };

  const nextRandom = () => {
    setQuestion(generateQuestion(activeType));
    setInputVal('');
    setGradeVal('');
    setFirst8hInput('');
    setSubmitted(false);
  };

  const userNum = Number.parseFloat(inputVal);
  const numericPass =
    !Number.isNaN(userNum) && Math.abs(userNum - question.expectedNumeric) <= question.tolerance;
  const gradePass = !question.expectedGrade || gradeVal === question.expectedGrade;
  const burnFirst8hPass =
    !question.burnDetail ||
    !first8hInput.trim() ||
    Math.abs(Number.parseFloat(first8hInput) - question.burnDetail.first8h) <= 5;
  const isAllCorrect = numericPass && gradePass && burnFirst8hPass;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted) return;
    setSubmitted(true);
    if (isAllCorrect) {
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-2xl border border-sky-200 bg-sky-50/75 p-3.5 dark:border-sky-800/60 dark:bg-sky-950/30">
        <div className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-sky-600 dark:text-sky-400" />
          <div>
            <div className="text-sm font-extrabold text-[var(--text-main)]">
              308 护理公式速算实验室
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">
              随机出题 · 即时判卷 · 完整拆解计算步骤
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-sky-600 px-2.5 py-1 text-xs font-bold text-white">
          连对 {streak} 题
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-1">
        {FORMULA_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => switchFormula(t.id)}
            className={`rounded-lg py-2 text-xs font-bold transition ${
              activeType === t.id
                ? 'bg-[var(--bg-card)] text-sky-700 shadow-xs dark:text-sky-300'
                : 'text-[var(--text-muted)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4"
      >
        <div className="text-xs font-bold text-sky-700 dark:text-sky-300">{question.title}</div>
        <p className="text-sm leading-relaxed font-semibold text-[var(--text-main)]">
          {question.prompt}
        </p>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[var(--text-muted)]">
            {question.type === 'burn' ? '第一个 24h 总量 (ml)' : `计算结果 ${question.unit ? `(${question.unit})` : ''}`}
          </label>
          <input
            type="number"
            step="any"
            required
            disabled={submitted}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="请输入数字..."
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2.5 text-sm font-bold text-[var(--text-main)] outline-none focus:border-sky-500"
          />
        </div>

        {question.type === 'burn' && question.burnDetail && (
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[var(--text-muted)]">
              伤后前 8 小时应输入多少 ml？（选填验证）
            </label>
            <input
              type="number"
              step="any"
              disabled={submitted}
              value={first8hInput}
              onChange={(e) => setFirst8hInput(e.target.value)}
              placeholder="前 8h 输入总量的一半（ml）..."
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-main)] outline-none focus:border-sky-500"
            />
          </div>
        )}

        {question.expectedGrade && (
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-[var(--text-muted)]">选择休克分级：</div>
            <div className="grid grid-cols-3 gap-2">
              {(['正常', '休克', '严重休克'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  disabled={submitted}
                  onClick={() => setGradeVal(g)}
                  className={`rounded-xl border py-2 text-xs font-bold transition ${
                    gradeVal === g
                      ? 'border-sky-500 bg-sky-600 text-white'
                      : 'border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-main)]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        )}

        {!submitted ? (
          <button
            type="submit"
            className="w-full rounded-xl bg-sky-600 py-2.5 text-sm font-bold text-white transition hover:bg-sky-700 active:scale-95"
          >
            提交判题
          </button>
        ) : (
          <div
            className={`space-y-2 rounded-xl border p-3 text-xs leading-relaxed ${
              isAllCorrect
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
            }`}
          >
            <div className="flex items-center gap-1.5 font-bold">
              {isAllCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>计算完全正确！</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-rose-600" />
                  <span>
                    再核对一下：标准答案 {question.expectedNumeric}
                    {question.unit}
                    {question.expectedGrade ? `（${question.expectedGrade}）` : ''}
                  </span>
                </>
              )}
            </div>
            <div className="rounded-lg bg-white/75 p-2 font-semibold text-slate-800 dark:bg-slate-900/70 dark:text-slate-200">
              公式：{question.formulaText}
            </div>
            <p>{question.explanation}</p>
            <button
              type="button"
              onClick={nextRandom}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 py-2 text-xs font-bold text-white dark:bg-slate-100 dark:text-slate-900"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>下一随机题</span>
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
