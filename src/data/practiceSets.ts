import { ALL_DICTIONARY_ENTRIES, CJ5_VS_CJ3_DIFF_ENTRIES } from './cangjieDict';

export const LEVEL1_RADICAL_CHARS: readonly string[] = ALL_DICTIONARY_ENTRIES.filter(
  (e) => e.level === 1
).map((e) => e.char);

export const LEVEL2_BASIC_CHARS: readonly string[] = ALL_DICTIONARY_ENTRIES.filter(
  (e) => e.level === 2
).map((e) => e.char);

export const LEVEL3_SENTENCES: readonly string[] = [
  '明月幾時有 把酒問青天 不知天上宮闕 今夕是何年',
  '每天專注練習打字 掌握節奏與準確率 速度自然會提升',
  '倉頡第五代取碼規則清楚 從基本字根開始建立肌肉記憶',
  '春風溫暖陽光清亮 山河海湖在眼前展現極美風景',
  '學習速成只需取字根頭尾兩碼 搭配選字技巧就能輕鬆上手',
  '不要急著求快 先把每個字根鍵位記熟 準確率最重要',
  '靜心呼吸放鬆手指 保持標準定位鍵位置 享受穩定打字節奏',
  '面對非同小可的挑戰 昨天作的決定今天依然應該堅持完成',
  '電腦鍵盤與文字世界連結 透過練習讓思考自然化為清晰文章',
  '書桌前一杯清茶 窗外夜空星光明亮 靜靜寫下今日心情與想法',
  '簡潔介面沒有多餘干擾 讓新手專心體會每個中文字的結構美',
  '善用錯字本與熱力圖分析弱點字根 針對性練習效率加倍',
];

export const FREE_PRACTICE_CHINESE_POOL: readonly string[] = [
  ...LEVEL3_SENTENCES,
  '明好林休 早安朋友 天空晴朗 白雲清風 山水如畫',
  '倉頡五代 面非昨作 黃廣應屬 靈鬼兔假 差異字實戰練習',
];

export const ENGLISH_WORD_BANK: readonly string[] = [
  'focus', 'minimal', 'typing', 'rhythm', 'calm', 'clean', 'steady', 'light',
  'matte', 'amber', 'keycap', 'finger', 'home', 'space', 'swift', 'clear',
  'practice', 'memory', 'muscle', 'stroke', 'radical', 'simple', 'silent',
  'modern', 'smooth', 'caret', 'speed', 'accuracy', 'streak', 'growth',
  'habit', 'daily', 'craft', 'design', 'balance', 'clarity', 'gentle',
  'warmth', 'shadow', 'frame', 'screen', 'sound', 'click', 'tactile',
  'board', 'matrix', 'index', 'middle', 'ring', 'pinky', 'thumb', 'shift',
  'enter', 'pause', 'start', 'finish', 'learn', 'level', 'stage', 'master',
  'chart', 'trend', 'score', 'record', 'local', 'smart', 'guide', 'drill',
  'target', 'match', 'quick', 'exact', 'flow', 'quiet', 'still', 'bright',
];

export const ENGLISH_SENTENCES: readonly string[] = [
  'focus on accuracy first and speed will follow naturally with steady daily rhythm',
  'keep your fingers resting lightly on the home row keys asdf and jkl to build muscle memory',
  'clean minimalist spaces quiet the mind so every keystroke feels calm and deliberate',
  'consistent short practice sessions beat occasional long drills for lasting typing fluency',
  'smooth motion and relaxed wrists help you type longer without tension or fatigue',
];

export const CJ5_DIFF_SHOWCASE_CHARS: readonly string[] = CJ5_VS_CJ3_DIFF_ENTRIES.map(
  (e) => e.char
);

export interface TopicDrillPreset {
  readonly id: string;
  readonly title: string;
  readonly badge: string;
  readonly description: string;
  readonly text: string;
}

/** 參考 hkcards 專項分科練習系統打造的 6 大主題強化題組 */
export const SPECIALIZED_TOPIC_DRILLS: readonly TopicDrillPreset[] = [
  {
    id: 'auxiliary-shapes',
    title: '輔助字形專練',
    badge: '偏旁變形',
    description: '集中演練 亻、氵、扌、灬、宀、糹、囗 等最常用輔助字形。',
    text: '休打清然 字安練國 們江把熟 家結因回 河指燈組 園窗紅綠',
  },
  {
    id: 'confused-prefix',
    title: '易錯字首 礻 vs 衤',
    badge: '示字旁／衣字旁',
    description: '徹底分清「示字旁 礻 (IF)」與「衣字旁 衤 (L)」，不再打錯字首！',
    text: '社視福神 禮祝祖福 初被補袖 裕裙初被 福神補袖 禮祝被裕',
  },
  {
    id: 'difficult-x',
    title: '難字（X 鍵）專練',
    badge: '首難尾／首難',
    description: '熟悉「身、慶、龜、鹿、寫、姊、臼、齊、兼」等 X 鍵難字取碼。',
    text: '身慶龜鹿 寫與臼齊 濟擠姊兼 賺謙寫身 慶龜鹿齊 兼與姊臼',
  },
  {
    id: 'compound-chars',
    title: '複合字與衍生字',
    badge: '門目隹虍鬥',
    description: '掌握複合字「一律取首尾兩碼」原則與衍生高頻漢字。',
    text: '門問間目 見鬥鬧隹 雄雅集雖 離難虎虛 處門目集 雖離難處',
  },
  {
    id: 'special-overlap',
    title: '特殊重疊字',
    badge: '木火大七戈先取',
    description: '練習「末、束、東、來、夾、爽、切、成、乘、威」重疊優先原則。',
    text: '末束東來 夾爽切乘 成威末束 東來夾爽 切乘成威 束東來爽',
  },
  {
    id: 'cj5-vs-cj3',
    title: '五代 vs 三代差異字',
    badge: '版本對照',
    description: '演練五代新增側「尸」與「水」輔助字形及取消特例之關鍵字。',
    text: '面非乍昨 作怎假鬼 魂醜黃廣 橫應屬遲 靈兔面非 昨作黃應',
  },
  {
    id: 'punctuation-zx',
    title: '中文全形標點（ZX）',
    badge: '標點實戰',
    description: '透過標準倉頡 ZX 碼練習常用全形逗號、句號、引號、括號與問嘆號。',
    text: '，。、； ：？！… —（）「 」『』【 】《》，。 ？！「」',
  },
];

function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateChinesePracticeText(
  category: 'free' | 'level1' | 'level2' | 'level3' | 'weakness',
  weakChars: readonly string[] = []
): string {
  if (category === 'weakness' && weakChars.length > 0) {
    // Repeat weak chars mixed with high-frequency context so user drills ~32 chars
    const pool: string[] = [];
    const uniqueWeak = Array.from(new Set(weakChars));
    while (pool.length < 32) {
      pool.push(...shuffleArray(uniqueWeak));
    }
    const trimmed = pool.slice(0, 32);
    // Group into readable 4-char chunks separated by spaces
    const chunks: string[] = [];
    for (let i = 0; i < trimmed.length; i += 4) {
      chunks.push(trimmed.slice(i, i + 4).join(''));
    }
    return chunks.join(' ');
  }

  if (category === 'level1') {
    const seq = [...shuffleArray(LEVEL1_RADICAL_CHARS), ...shuffleArray(LEVEL1_RADICAL_CHARS).slice(0, 12)];
    const chunks: string[] = [];
    for (let i = 0; i < seq.length; i += 4) {
      chunks.push(seq.slice(i, i + 4).join(''));
    }
    return chunks.join(' ');
  }

  if (category === 'level2') {
    // Highlight classic beginner chars (明好林休) early while randomizing
    const classics = ['明', '好', '林', '休'];
    const rest = shuffleArray(LEVEL2_BASIC_CHARS.filter((c) => !classics.includes(c))).slice(0, 28);
    const combined = [...shuffleArray(classics), ...rest];
    const chunks: string[] = [];
    for (let i = 0; i < combined.length; i += 4) {
      chunks.push(combined.slice(i, i + 4).join(''));
    }
    return chunks.join(' ');
  }

  if (category === 'level3') {
    const picked = shuffleArray(LEVEL3_SENTENCES).slice(0, 2);
    return picked.join(' ');
  }

  // free practice: combine 2 rich sentences
  const picked = shuffleArray(FREE_PRACTICE_CHINESE_POOL).slice(0, 2);
  return picked.join(' ');
}

export function generateEnglishPracticeText(
  category: 'free' | 'level1' | 'level2' | 'level3' | 'weakness',
  weakKeys: readonly string[] = []
): string {
  if (category === 'weakness' && weakKeys.length > 0) {
    const lowerWeak = weakKeys.map((k) => k.toLowerCase());
    const matched = ENGLISH_WORD_BANK.filter((w) =>
      lowerWeak.some((ch) => w.includes(ch))
    );
    const source = matched.length >= 8 ? matched : ENGLISH_WORD_BANK;
    const words: string[] = [];
    while (words.length < 24) {
      words.push(...shuffleArray(source));
    }
    return words.slice(0, 24).join(' ');
  }

  if (category === 'level1') {
    // Home row & foundational finger drills
    const homeRow = [
      'asdf', 'jkl', 'sad', 'lad', 'ask', 'fall', 'flask', 'dad', 'all', 'add',
      'salad', 'alfalfa', 'lass', 'dash', 'half', 'glad', 'flag', 'hall', 'jazz', 'fast',
    ];
    return shuffleArray(homeRow).slice(0, 18).join(' ');
  }

  if (category === 'level2') {
    const shortWords = ENGLISH_WORD_BANK.filter((w) => w.length <= 5);
    return shuffleArray(shortWords).slice(0, 22).join(' ');
  }

  if (category === 'level3') {
    return shuffleArray(ENGLISH_SENTENCES).slice(0, 2).join(' ');
  }

  return shuffleArray(ENGLISH_WORD_BANK).slice(0, 26).join(' ');
}
