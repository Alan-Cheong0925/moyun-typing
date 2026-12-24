import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Search, X } from 'lucide-react';
import {
  ALL_DICTIONARY_ENTRIES,
  CANGJIE_DICT,
  getEntriesByFilter,
  getQuickCode,
} from '../data/cangjieDict';
import { CharLookupCard } from '../components/dictionary/CharLookupCard';
import type { CangjieEntry, CangjieVersion } from '../types/typing';
import type { PracticeLocationState } from './PracticePage';

export interface DictionaryPageProps {
  readonly cangjieVersion: CangjieVersion;
}

type DictFilterId =
  | 'all'
  | 'diff'
  | 'difficult'
  | 'compound'
  | 'special'
  | 'confusedPrefix'
  | 'punctuation';

const FILTER_OPTIONS: readonly {
  readonly id: DictFilterId;
  readonly label: string;
}[] = [
  { id: 'all', label: '全部字庫' },
  { id: 'diff', label: '五代／三代差異' },
  { id: 'difficult', label: '難字 (X)' },
  { id: 'compound', label: '複合字' },
  { id: 'special', label: '特殊重疊字' },
  { id: 'confusedPrefix', label: '易錯字首 礻/衤' },
  { id: 'punctuation', label: '中文標點 (ZX)' },
];

const QUICK_SEARCH_PRESETS: readonly {
  readonly label: string;
  readonly value: string;
}[] = [
  { label: '明月幾時有', value: '明月幾時有' },
  { label: '五代差異：面非昨作黃應', value: '面非昨作黃應' },
  { label: '礻 vs 衤：社福神初被補', value: '社福神初被補' },
  { label: '難字：身慶龜鹿寫', value: '身慶龜鹿寫' },
  { label: '反查字碼：ZX', value: 'ZX' },
];

export const DictionaryPage: React.FC<DictionaryPageProps> = ({ cangjieVersion }) => {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<DictFilterId>('all');
  const navigate = useNavigate();

  const trimmed = query.trim();

  const { matchedEntries, unknownChars } = useMemo(() => {
    if (!trimmed) {
      return {
        matchedEntries: getEntriesByFilter(activeFilter),
        unknownChars: [] as string[],
      };
    }

    // English code reverse lookup (e.g., "MWSL", "AB", "ZX")
    if (/^[a-zA-Z]+$/.test(trimmed)) {
      const upper = trimmed.toUpperCase();
      const exact: CangjieEntry[] = [];
      const prefix: CangjieEntry[] = [];
      for (const entry of ALL_DICTIONARY_ENTRIES) {
        const qCode = getQuickCode(entry.char, cangjieVersion);
        if (entry.cj5 === upper || entry.cj3 === upper || qCode === upper) {
          exact.push(entry);
        } else if (
          entry.cj5.startsWith(upper) ||
          (entry.cj3 && entry.cj3.startsWith(upper))
        ) {
          prefix.push(entry);
        }
      }
      return {
        matchedEntries: [...exact, ...prefix],
        unknownChars: [] as string[],
      };
    }

    // Chinese / punctuation sentence lookup: preserve user's input order!
    const found: CangjieEntry[] = [];
    const missing: string[] = [];
    const seen = new Set<string>();

    for (const ch of trimmed) {
      if (ch === ' ' || ch === '\n' || ch === '\t') continue;
      if (seen.has(ch)) continue;
      seen.add(ch);
      const entry = CANGJIE_DICT[ch];
      if (entry) {
        found.push(entry);
      } else {
        missing.push(ch);
      }
    }

    return { matchedEntries: found, unknownChars: missing };
  }, [trimmed, activeFilter, cangjieVersion]);

  const displayedEntries = trimmed ? matchedEntries : matchedEntries.slice(0, 48);

  const handlePracticeChar = (char: string) => {
    const state: PracticeLocationState = {
      mode: 'cangjie',
      category: 'free',
      customText: `${char}${char}${char}${char} ${char}${char}${char}${char}`,
      customLabel: `字典單字實戰「${char}」`,
    };
    navigate('/', { state });
  };

  const handlePracticeResults = () => {
    const chars = matchedEntries.slice(0, 24).map((e) => e.char);
    if (chars.length === 0) return;
    const chunks: string[] = [];
    for (let i = 0; i < chars.length; i += 4) {
      chunks.push(chars.slice(i, i + 4).join(''));
    }
    const label = trimmed
      ? `字典查詢詞組「${trimmed.slice(0, 12)}」`
      : `字典專區「${FILTER_OPTIONS.find((f) => f.id === activeFilter)?.label ?? ''}」`;

    const state: PracticeLocationState = {
      mode: 'cangjie',
      category: 'free',
      customText: chunks.join(' '),
      customLabel: label,
    };
    navigate('/', { state });
  };

  return (
    <main className="flex-1 w-full max-w-stage-max mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink dark:text-ink">倉頡五代・速成查碼字典</h1>
          <p className="text-xs text-muted dark:text-muted mt-1">
            支援輸入任意繁體中文字／整句拆碼，或輸入英文字根反查對應漢字（收錄 {ALL_DICTIONARY_ENTRIES.length} 組精準五代字碼、三代差異字、例外字與標點）
          </p>
        </div>

        {matchedEntries.length > 0 && (
          <button
            type="button"
            onClick={handlePracticeResults}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-pill text-xs font-semibold bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink hover:opacity-90 active:scale-95 transition-all"
          >
            <Play className="w-3.5 h-3.5" />
            <span>
              將{trimmed ? '查詢字詞' : '此分類'}送入打字練習（{Math.min(24, matchedEntries.length)} 字）
            </span>
          </button>
        )}
      </div>

      {/* Search Bar */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-muted dark:text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="輸入漢字或詞句（例如：明月幾時有、面非）或英文倉頡碼（例如：MWSL、ZX）…"
            className="w-full pl-11 pr-10 py-3.5 rounded-card bg-elevated dark:bg-elevated border border-hairline dark:border-hairline text-sm text-ink dark:text-ink placeholder:text-muted dark:placeholder:text-muted focus:outline-none focus:border-accent dark:focus:border-accent transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="清除搜尋"
              className="p-1.5 rounded-pill text-muted dark:text-muted hover:text-ink dark:hover:text-ink absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Search Examples */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-muted dark:text-muted mr-1">快速試查：</span>
          {QUICK_SEARCH_PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              onClick={() => setQuery(preset.value)}
              className="px-2.5 py-1 rounded-pill bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50 text-subtle dark:text-subtle hover:text-accent dark:hover:text-accent hover:border-accent/50 transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Pills (shown when search box is empty) */}
      {!trimmed && (
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-pill bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50">
          {FILTER_OPTIONS.map((opt) => {
            const active = activeFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setActiveFilter(opt.id)}
                className={`px-3 py-1.5 rounded-key text-xs font-medium transition-colors ${
                  active
                    ? 'bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink font-semibold'
                    : 'text-subtle dark:text-subtle hover:text-ink dark:hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Missing characters hint if user pasted rare chars */}
      {unknownChars.length > 0 && (
        <div className="px-4 py-2.5 rounded-pill bg-panel/70 dark:bg-panel/70 border border-hairline/60 dark:border-hairline/60 text-xs text-subtle dark:text-subtle">
          本機精選練習字庫暫未收錄以下生僻字元：
          <span className="font-mono text-ink dark:text-ink ml-1">{unknownChars.join('、')}</span>
        </div>
      )}

      {/* Results Grid */}
      {displayedEntries.length === 0 ? (
        <div className="py-12 text-center rounded-card bg-elevated dark:bg-elevated border border-dashed border-hairline/70 dark:border-hairline/70 text-sm text-muted dark:text-muted">
          找不到符合「{trimmed}」的字碼紀錄，請試著輸入常見繁體漢字或有效英文字根碼。
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-xs text-muted dark:text-muted font-mono">
            <span>
              共顯示 {displayedEntries.length} / {matchedEntries.length} 筆結果
            </span>
            {!trimmed && matchedEntries.length > displayedEntries.length && (
              <span>輸入關鍵字或點選分類可快速篩選更多字元</span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {displayedEntries.map((entry) => (
              <CharLookupCard
                key={entry.char}
                entry={entry}
                cangjieVersion={cangjieVersion}
                onPracticeChar={handlePracticeChar}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
};

export default DictionaryPage;
