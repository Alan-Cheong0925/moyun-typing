import React from 'react';
import { Keyboard, Play } from 'lucide-react';
import { keysToRadicals } from '../../data/cangjieRadicals';
import {
  COMPOUND_CHAR_GUIDES,
  CONFUSED_PREFIX_COMPARISON,
  DIFFICULT_X_GUIDES,
  PUNCTUATION_REFERENCE_LIST,
  SPECIAL_OVERLAP_GUIDES,
} from '../../data/tutorialData';

export interface ExceptionsPunctuationTabProps {
  readonly onStartTopicDrill: (text: string, label: string) => void;
  readonly onTryCharacter: (char: string) => void;
}

export const ExceptionsPunctuationTab: React.FC<ExceptionsPunctuationTabProps> = ({
  onStartTopicDrill,
  onTryCharacter,
}) => {
  const { shiGroup, yiGroup } = CONFUSED_PREFIX_COMPARISON;

  return (
    <div className="space-y-10">
      {/* 1. Confused Prefixes: 礻 vs 衤 */}
      <section className="p-5 sm:p-6 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-bold text-ink dark:text-ink">
              易錯字首辨析：「礻 示字旁」vs「衤 衣字旁」
            </h2>
            <p className="text-xs text-muted dark:text-muted mt-0.5">
              新手最容易混淆的兩組偏旁，只差右邊一撇，但倉頡字首取碼完全不同。
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onStartTopicDrill(
                '社視福神 禮祝祖福 初被補袖 裕裙初被 福神補袖 禮祝被裕',
                '易錯字首 礻 vs 衤 專練'
              )
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-pill text-xs font-semibold bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink hover:opacity-90 active:scale-95 transition-all"
          >
            <Play className="w-3.5 h-3.5" />
            <span>專練 礻 vs 衤</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[shiGroup, yiGroup].map((grp) => (
            <div
              key={grp.code}
              className="p-4 rounded-pill bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-base font-bold text-ink dark:text-ink">{grp.radical}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-accent/15 text-accent dark:text-accent font-mono text-xs font-semibold">
                  {grp.radicalsText} ({grp.code})
                </span>
              </div>
              <p className="text-xs text-subtle dark:text-subtle leading-relaxed">{grp.rule}</p>
              <div className="flex flex-wrap gap-2">
                {grp.examples.map((ex) => (
                  <button
                    key={ex.char}
                    type="button"
                    onClick={() => onTryCharacter(ex.char)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-key bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60 hover:border-accent text-xs transition-colors"
                  >
                    <span className="text-base font-medium text-ink dark:text-ink">{ex.char}</span>
                    <span className="font-mono text-accent dark:text-accent">{ex.cj5}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Three Classic Exceptions: Compound / Special Overlap / Difficult (X) */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-bold text-ink dark:text-ink">
            倉頡三大例外字：複合字・特殊重疊字・難字（X 鍵）
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted dark:text-muted">
            EXCEPTIONS & X KEY
          </span>
        </div>

        {/* 2A. Compound Characters */}
        <div className="p-5 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-bold text-accent dark:text-accent">
                例外（一）複合字 — 一律只取首尾兩碼
              </h3>
              <p className="text-xs text-subtle dark:text-subtle mt-0.5">
                為簡化常見部件與減少重碼，無論獨立成字或作為偏旁皆固定只取「首、尾」兩碼（註：五代已取消「鬼」字複合特例）。
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartTopicDrill(
                  '門問間目 見鬥鬧隹 雄雅集雖 離難虎虛 處鬼魂醜',
                  '複合字與衍生字專練'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill text-xs font-medium bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 text-ink dark:text-ink hover:border-accent/60 hover:text-accent transition-colors"
            >
              <Keyboard className="w-3.5 h-3.5" />
              <span>練習複合字</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {COMPOUND_CHAR_GUIDES.map((item) => (
              <div
                key={item.char}
                className="p-3.5 rounded-pill bg-panel/70 dark:bg-panel/70 border border-hairline/40 dark:border-hairline/40 flex items-start gap-3"
              >
                <button
                  type="button"
                  onClick={() => onTryCharacter(item.char)}
                  className="w-11 h-11 shrink-0 rounded-key bg-elevated dark:bg-elevated border border-hairline/60 hover:border-accent text-xl font-medium text-ink dark:text-ink flex items-center justify-center"
                >
                  {item.char}
                </button>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="text-sm font-semibold text-accent dark:text-accent">
                      {keysToRadicals(item.cj5)}
                    </span>
                    <span className="font-mono text-xs text-muted dark:text-muted">
                      ({item.cj5})
                    </span>
                    {item.cj3 && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-coral/15 text-coral dark:text-coral">
                        三代 {item.cj3}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-subtle dark:text-subtle leading-relaxed">
                    {item.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2B. Special Overlapping Characters */}
        <div className="p-5 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-bold text-accent dark:text-accent">
                例外（二）特殊重疊字 — 木、火、大、七（心）、戈 優先取碼
              </h3>
              <p className="text-xs text-subtle dark:text-subtle mt-0.5">
                當上述五個字形與其他筆畫重疊交錯時，須打破上下左右常規，先取這五個字形，再取重疊其上的筆畫。
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartTopicDrill('末束東來 夾爽切乘 成威末束 東來夾爽', '特殊重疊字專練')
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill text-xs font-medium bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 text-ink dark:text-ink hover:border-accent/60 hover:text-accent transition-colors"
            >
              <Keyboard className="w-3.5 h-3.5" />
              <span>練習特殊字</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {SPECIAL_OVERLAP_GUIDES.map((item) => (
              <button
                key={item.char}
                type="button"
                onClick={() => onTryCharacter(item.char)}
                className="text-left p-3 rounded-pill bg-panel/70 dark:bg-panel/70 border border-hairline/40 dark:border-hairline/40 hover:border-accent/60 transition-colors"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-2xl font-medium text-ink dark:text-ink">{item.char}</span>
                  <span className="font-mono text-xs text-accent dark:text-accent font-semibold">
                    {keysToRadicals(item.cj5)} ({item.cj5})
                  </span>
                </div>
                <p className="text-[11px] text-subtle dark:text-subtle leading-relaxed">
                  {item.note}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* 2C. Difficult Characters (X Key) */}
        <div className="p-5 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-bold text-accent dark:text-accent">
                例外（三）難字 — 以「難」鍵（X）取代繁瑣難拆部位
              </h3>
              <p className="text-xs text-subtle dark:text-subtle mt-0.5">
                難字分為「首難尾」（頭尾清楚、中間難拆）與「首難」（尾部難拆）兩大類，輕鬆記下常見代表字即可應付絕大多數場景。
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartTopicDrill('身慶龜鹿 寫與臼齊 濟擠姊兼 賺謙寫身', '難字（X 鍵）專練')
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill text-xs font-medium bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 text-ink dark:text-ink hover:border-accent/60 hover:text-accent transition-colors"
            >
              <Keyboard className="w-3.5 h-3.5" />
              <span>練習難字 (X)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {DIFFICULT_X_GUIDES.map((item) => (
              <button
                key={item.char}
                type="button"
                onClick={() => onTryCharacter(item.char)}
                className="text-left p-3.5 rounded-pill bg-panel/70 dark:bg-panel/70 border border-hairline/40 dark:border-hairline/40 hover:border-accent/60 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-2xl font-medium text-ink dark:text-ink">{item.char}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-elevated dark:bg-elevated text-muted dark:text-muted">
                    {item.pattern}
                  </span>
                </div>
                <div className="font-mono text-xs text-accent dark:text-accent font-semibold mb-1.5">
                  {keysToRadicals(item.cj5)} ({item.cj5})
                </div>
                <p className="text-[11px] text-subtle dark:text-subtle leading-relaxed">
                  {item.note}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Traditional Chinese Full-Width Punctuation Reference (ZX Codes) */}
      <section className="p-5 sm:p-6 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-bold text-ink dark:text-ink">
              常用全形中文標點符號速查（倉頡 ZX 碼）
            </h2>
            <p className="text-xs text-muted dark:text-muted mt-0.5">
              標準倉頡均以「Z（重）＋ X（難）」開頭輸入全形中文標點，本網站亦支援直接實戰演練！
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onStartTopicDrill(
                '，。、； ：？！… —（）「 」『』【 】《》，。 ？！「」',
                '中文全形標點（ZX）專練'
              )
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-pill text-xs font-semibold bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink hover:opacity-90 active:scale-95 transition-all"
          >
            <Play className="w-3.5 h-3.5" />
            <span>實戰練習常用標點</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
          {PUNCTUATION_REFERENCE_LIST.map((p) => (
            <button
              key={p.code}
              type="button"
              onClick={() => onTryCharacter(p.symbol)}
              className="text-left p-3 rounded-pill bg-panel/70 dark:bg-panel/70 border border-hairline/40 dark:border-hairline/40 hover:border-accent/60 transition-colors"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-2xl font-medium text-ink dark:text-ink leading-none">
                  {p.symbol}
                </span>
                <span className="font-mono text-xs font-bold text-accent dark:text-accent">
                  {p.code}
                </span>
              </div>
              <div className="text-xs text-ink/90 dark:text-ink/90 font-medium">{p.name}</div>
              <div className="text-[10px] font-mono text-muted dark:text-muted mt-0.5">
                {keysToRadicals(p.code)}
              </div>
              <div className="text-[10px] font-mono text-subtle/80 dark:text-subtle/80 mt-1">
                {p.winShortcut}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ExceptionsPunctuationTab;
