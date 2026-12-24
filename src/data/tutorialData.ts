import type { TutorialCharacterDemo } from '../types/typing';

export interface ExtractionRuleCard {
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly visualChips: readonly string[];
  readonly tip: string;
}

export const EXTRACTION_RULES: readonly ExtractionRuleCard[] = [
  {
    code: 'RULE 01',
    title: '取碼方向：由上而下、由左而右、由外而內',
    description: '依自然書寫與視覺順序拆解漢字部件，永遠從左上外圍開始，逐步向右下內側取碼。',
    visualChips: ['上 → 下', '左 → 右', '外 → 內'],
    tip: '例：「明」由左到右取「日、月」；「國」由外到內先取外框「田」。',
  },
  {
    code: 'RULE 02',
    title: '連體字：最多取 4 碼（首、二、三、尾）',
    description: '字形相連、無法切分成獨立字首與字身的漢字，依序取第 1、2、3 碼與最尾碼，超過四碼時省略中間筆畫。',
    visualChips: ['首 (1)', '二 (2)', '三 (3)', '…', '尾'],
    tip: '例：「束」為連體字取「木中」；「東」取「木田」。',
  },
  {
    code: 'RULE 03',
    title: '分割字：字首最多 2 碼＋字身最多 3 碼',
    description: '可清楚分成「字首」與「字身」兩大塊時，字首取「首、尾」（最多 2 碼）；字身取「首、二、尾」（最多 3 碼），合計最多 5 碼。',
    visualChips: ['字首 (≤2 碼)', '＋', '字身 (≤3 碼)'],
    tip: '例：「語」= 字首「言」(卜口) + 字身「吾」(一一口) = YRMMR。',
  },
  {
    code: 'RULE 04',
    title: '精簡原則與完整原則',
    description: '若一筆畫組合有兩種拆法，優先選擇「碼數較少」的精簡拆法，並盡量保持字根完整、不將單一完整字根無故拆碎。',
    visualChips: ['優先取完整字根', '能少不繁'],
    tip: '例：「天」拆為「一大」(MK)，不拆成「二＋人」；「王」拆為「一土」(MG)。',
  },
  {
    code: 'RULE 05',
    title: '包含省略原則（三面／四面包圍）',
    description: '當字首或字身的尾碼被外框（如 囗、冂、匚、凵 等）三面或四面包圍、且該部位已超過限定碼數時，省略內部筆畫，只取外框作尾碼。',
    visualChips: ['三面／四面包圍', '超過碼數上限', '省內部・取外框'],
    tip: '例：「醜」的字首「酉」超出 2 碼限制，省略內部取「一田」(MW) + 鬼(HUI) = MWHUI。',
  },
];

export interface ExceptionExampleItem {
  readonly char: string;
  readonly cj5: string;
  readonly note: string;
  readonly cj3?: string;
}

export const COMPOUND_CHAR_GUIDES: readonly ExceptionExampleItem[] = [
  { char: '門', cj5: 'AN', note: '一律只取首尾「日弓」；衍生字：問(ANR)、間(ANA)、開(ANMT)' },
  { char: '目', cj5: 'BU', note: '一律取首尾「月山」；衍生字：見(BUHU)、想(DBUP)' },
  { char: '隹', cj5: 'OG', note: '一律取首尾「人土」；衍生字：集(OGD)、難(TOOG)、離(YBOG)' },
  { char: '虍', cj5: 'YP', note: '作字首固定取「卜心」；衍生字：虎(YPHU)、虛(YPTM)、處(YPHEN)' },
  { char: '鬥', cj5: 'LN', note: '一律取首尾「中弓」；衍生字：鬧(LNYLB)' },
  { char: '鬼', cj5: 'HUI', cj3: 'HI', note: '三代為複合字取「竹戈」，五代取消複合資格改依正常結構取「竹山戈」' },
];

export const SPECIAL_OVERLAP_GUIDES: readonly ExceptionExampleItem[] = [
  { char: '末', cj5: 'DJ', note: '「木」與「十」重疊，先取「木」(D) 再取「十」(J)' },
  { char: '束', cj5: 'DL', note: '「木」與「口」重疊，先取「木」(D) 再取貫穿「中」(L)' },
  { char: '東', cj5: 'DW', note: '「木」與「日」重疊，先取「木」(D) 再取「田」(W)' },
  { char: '來', cj5: 'DOO', note: '「木」與雙「人」重疊，先取「木」(D) 再取「人人」(OO)' },
  { char: '夾', cj5: 'KOO', note: '「大」與雙「人」重疊，先取「大」(K) 再取「人人」(OO)' },
  { char: '爽', cj5: 'KKKK', note: '「大」與四「乂」重疊，先取「大」(K) 再取「大大大」(KKK)' },
  { char: '切', cj5: 'PSH', note: '「七」重疊取「心」(P)，再取右側「刀」(SH)' },
  { char: '成', cj5: 'IHS', note: '「戈」重疊先取「戈」(I)，再取撇(H) 與內折(S)' },
];

export const DIFFICULT_X_GUIDES: readonly {
  readonly pattern: '首難尾' | '首難';
  readonly char: string;
  readonly cj5: string;
  readonly note: string;
}[] = [
  { pattern: '首難尾', char: '身', cj5: 'HXH', note: '中間多橫難拆，取「竹＋難＋竹」（作字首時精簡為 HH，如射 HHDI）' },
  { pattern: '首難尾', char: '慶', cj5: 'IXE', note: '「广」起筆戈(I)＋中間鹿心難拆(X)＋底「夂」(E)' },
  { pattern: '首難尾', char: '龜', cj5: 'NXU', note: '頂部「⺈」(N)＋中間複雜結構(X)＋底鉤「乚」(U)' },
  { pattern: '首難尾', char: '鹿', cj5: 'IXP', note: '「广」起筆戈(I)＋中間難拆(X)＋底「比」尾心(P)' },
  { pattern: '首難尾', char: '寫', cj5: 'JHXF', note: '字首「宀」(J)＋「舄」取首難尾「竹難火」(HXF)' },
  { pattern: '首難尾', char: '兼', cj5: 'TXC', note: '頂「丷」轉「廿」(T)＋中間難拆(X)＋底「八」金(C)' },
  { pattern: '首難', char: '臼', cj5: 'HX', note: '起筆撇「竹」(H)＋其餘相連難拆直接取「難」(X)' },
  { pattern: '首難', char: '齊', cj5: 'YX', note: '頂點「卜」(Y)＋下方繁雜結構取「難」(X)；如濟(EYX)' },
];

export const CONFUSED_PREFIX_COMPARISON = {
  shiGroup: {
    radical: '礻（示字旁）',
    code: 'IF',
    radicalsText: '戈火',
    rule: '左旁僅有「一點」，與祭祀、祝福、神祇、視覺相關，固定取「戈火 (IF)」。',
    examples: [
      { char: '社', cj5: 'IFG' },
      { char: '福', cj5: 'IFMRW' },
      { char: '神', cj5: 'IFLWL' },
      { char: '禮', cj5: 'IFTWT' },
      { char: '視', cj5: 'IFBUU' },
    ],
  },
  yiGroup: {
    radical: '衤（衣字旁）',
    code: 'L',
    radicalsText: '中',
    rule: '左旁多出「右側短撇（共兩點）」，與衣物、布料相關，固定只取單碼「中 (L)」。',
    examples: [
      { char: '初', cj5: 'LSH' },
      { char: '被', cj5: 'LDHE' },
      { char: '補', cj5: 'LIJB' },
      { char: '袖', cj5: 'LLW' },
      { char: '裕', cj5: 'LCOR' },
    ],
  },
} as const;

export const PUNCTUATION_REFERENCE_LIST: readonly {
  readonly symbol: string;
  readonly name: string;
  readonly code: string;
  readonly winShortcut: string;
}[] = [
  { symbol: '，', name: '全形逗號', code: 'ZXAB', winShortcut: 'Ctrl + ,' },
  { symbol: '。', name: '全形句號', code: 'ZXAD', winShortcut: 'Ctrl + .' },
  { symbol: '、', name: '全形頓號', code: 'ZXAC', winShortcut: "Ctrl + '" },
  { symbol: '；', name: '全形分號', code: 'ZXAG', winShortcut: 'Ctrl + ;' },
  { symbol: '：', name: '全形冒號', code: 'ZXAH', winShortcut: 'Ctrl + Shift + ;' },
  { symbol: '？', name: '全形問號', code: 'ZXAI', winShortcut: 'Ctrl + Shift + /' },
  { symbol: '！', name: '全形感嘆號', code: 'ZXAJ', winShortcut: 'Ctrl + Shift + 1' },
  { symbol: '「', name: '左單引號', code: 'ZXCD', winShortcut: '輸入 ZXCD' },
  { symbol: '」', name: '右單引號', code: 'ZXCE', winShortcut: '輸入 ZXCE' },
  { symbol: '『', name: '左雙引號', code: 'ZXCH', winShortcut: '輸入 ZXCH' },
  { symbol: '』', name: '右雙引號', code: 'ZXCI', winShortcut: '輸入 ZXCI' },
  { symbol: '（', name: '全形左括號', code: 'ZXBE', winShortcut: 'Ctrl + Shift + 9' },
  { symbol: '）', name: '全形右括號', code: 'ZXBF', winShortcut: 'Ctrl + Shift + 0' },
  { symbol: '【', name: '左實心方括號', code: 'ZXBQ', winShortcut: 'Ctrl + [' },
  { symbol: '】', name: '右實心方括號', code: 'ZXBR', winShortcut: 'Ctrl + ]' },
  { symbol: '《', name: '左雙書名號', code: 'ZXBU', winShortcut: 'Ctrl + Shift + ,' },
  { symbol: '》', name: '右雙書名號', code: 'ZXBV', winShortcut: 'Ctrl + Shift + .' },
  { symbol: '…', name: '省略號', code: 'ZXAL', winShortcut: '輸入 ZXAL' },
  { symbol: '—', name: '破折號', code: 'ZXAY', winShortcut: '輸入 ZXAY' },
];

export const AUXILIARY_SHAPE_GUIDES: readonly {
  readonly radical: string;
  readonly key: string;
  readonly variants: readonly string[];
  readonly example: string;
}[] = [
  { radical: '手', key: 'Q', variants: ['扌', '龵'], example: '打 (QMN)、看 (HQBU)' },
  { radical: '水', key: 'E', variants: ['氵', '氺', '又'], example: '清 (EQMB)、友 (KE)' },
  { radical: '火', key: 'F', variants: ['灬', '小', '⺌'], example: '然 (BKF)、少 (FH)' },
  { radical: '人', key: 'O', variants: ['亻', '𠂉', '入'], example: '休 (OD)、作 (OOS 五代)' },
  { radical: '尸', key: 'S', variants: ['匚', 'コ', '五代側尸'], example: '面 (MWSL 五代)、非 (LMSY 五代)' },
  { radical: '十', key: 'J', variants: ['宀（寶蓋頭）'], example: '字 (JND)、安 (JV)' },
  { radical: '女', key: 'V', variants: ['糹（絞絲旁）', 'ㄑ'], example: '練 (VFDWF)、組 (VFBM)' },
  { radical: '田', key: 'W', variants: ['囗（大口框）', '罒'], example: '國 (WIRM)、因 (WK)' },
];

/** 10 個精選常見繁體字互動逐步拆碼示範（全數核對倉頡第五代標準） */
export const TUTORIAL_CHAR_DEMOS: readonly TutorialCharacterDemo[] = [
  {
    char: '明',
    structure: '分割字・左右結構',
    cj5: 'AB',
    quickCode: 'AB',
    summary: '最經典的二碼左右結構字，左「日」右「月」，直接對應基本字根。',
    steps: [
      {
        stepNumber: 1,
        partLabel: '字首 (1/1)',
        radical: '日',
        key: 'A',
        explanation: '左半部為獨立字首「日」，直接對應基本字根「日」。',
      },
      {
        stepNumber: 2,
        partLabel: '字身 (1/1)',
        radical: '月',
        key: 'B',
        explanation: '右半部為字身「月」，直接對應基本字根「月」。',
      },
    ],
  },
  {
    char: '好',
    structure: '分割字・左右結構',
    cj5: 'VND',
    quickCode: 'VD',
    summary: '左邊為「女」，右邊「子」拆為「弓＋木」（了＋一橫），合為三碼。',
    steps: [
      {
        stepNumber: 1,
        partLabel: '字首 (1/1)',
        radical: '女',
        key: 'V',
        explanation: '左半部「女」為字首，取基本字根「女」。',
      },
      {
        stepNumber: 2,
        partLabel: '字身 (1/2)',
        radical: '弓',
        key: 'N',
        explanation: '右半部「子」上半曲折形「了」取輔助字形「弓」。',
        auxNote: '輔助字形：了 / 乛 → 弓 (N)',
      },
      {
        stepNumber: 3,
        partLabel: '字身 (2/2)',
        radical: '木',
        key: 'D',
        explanation: '「子」中間貫穿的一橫連帶豎鉤，依倉頡規則取「木」。',
        auxNote: '「子」固定拆為「弓木 (ND)」',
      },
    ],
  },
  {
    char: '林',
    structure: '分割字・左右結構',
    cj5: 'DD',
    quickCode: 'DD',
    summary: '兩個完全相同的「木」並排，左右各取一碼即可成字。',
    steps: [
      {
        stepNumber: 1,
        partLabel: '字首 (1/1)',
        radical: '木',
        key: 'D',
        explanation: '左側「木」為字首，對應基本字根「木」。',
      },
      {
        stepNumber: 2,
        partLabel: '字身 (1/1)',
        radical: '木',
        key: 'D',
        explanation: '右側「木」為字身，再按一次「木」。',
      },
    ],
  },
  {
    char: '休',
    structure: '分割字・左右結構',
    cj5: 'OD',
    quickCode: 'OD',
    summary: '單人旁「亻」是「人」的常見輔助字形，右側為「木」。',
    steps: [
      {
        stepNumber: 1,
        partLabel: '字首 (1/1)',
        radical: '人',
        key: 'O',
        explanation: '左邊單人旁「亻」屬於「人」的輔助字形。',
        auxNote: '輔助字形：亻 → 人 (O)',
      },
      {
        stepNumber: 2,
        partLabel: '字身 (1/1)',
        radical: '木',
        key: 'D',
        explanation: '右邊為完整字根「木」。',
      },
    ],
  },
  {
    char: '想',
    structure: '分割字・上下複合結構',
    cj5: 'DBUP',
    quickCode: 'DP',
    summary: '上「相」（木＋目）下「心」，「目」取「月山 (BU)」，共四碼。',
    steps: [
      {
        stepNumber: 1,
        partLabel: '字首 (1/1)',
        radical: '木',
        key: 'D',
        explanation: '上方左側「木」獨立成塊，取「木」。',
      },
      {
        stepNumber: 2,
        partLabel: '字身 (1/3)',
        radical: '月',
        key: 'B',
        explanation: '上方右側「目」的外框「冂」取「月」。',
        auxNote: '「目」拆為外框「月」＋底「山」= BU',
      },
      {
        stepNumber: 3,
        partLabel: '字身 (2/3)',
        radical: '山',
        key: 'U',
        explanation: '「目」內部封口底形取「山」。',
      },
      {
        stepNumber: 4,
        partLabel: '字身 (3/3)',
        radical: '心',
        key: 'P',
        explanation: '最底部「心」為最後一碼。',
      },
    ],
  },
  {
    char: '國',
    structure: '外內包圍結構',
    cj5: 'WIRM',
    quickCode: 'WM',
    summary: '遵守「由外而內」原則：先取大口框「田」，再拆內部「或」(戈口一)。',
    steps: [
      {
        stepNumber: 1,
        partLabel: '字首・外框 (1/1)',
        radical: '田',
        key: 'W',
        explanation: '最外圍大口框「囗」對應輔助字形「田」。',
        auxNote: '輔助字形：囗 → 田 (W)',
      },
      {
        stepNumber: 2,
        partLabel: '字身・內部 (1/3)',
        radical: '戈',
        key: 'I',
        explanation: '內部「或」由外向內包圍的斜鉤點取「戈」。',
      },
      {
        stepNumber: 3,
        partLabel: '字身・內部 (2/3)',
        radical: '口',
        key: 'R',
        explanation: '內部中央的小口取「口」。',
      },
      {
        stepNumber: 4,
        partLabel: '字身・內部 (3/3)',
        radical: '一',
        key: 'M',
        explanation: '「口」下方的橫挑筆畫取「一」。',
      },
    ],
  },
  {
    char: '語',
    structure: '分割字・左右五碼字',
    cj5: 'YRMMR',
    quickCode: 'YR',
    summary: '標準 2+3 分割字範例：字首「言」(卜口)＋字身「吾」(一一口)。',
    steps: [
      {
        stepNumber: 1,
        partLabel: '字首 (1/2)',
        radical: '卜',
        key: 'Y',
        explanation: '「言」頂部一點取「卜」。',
        auxNote: '「言」作字首只取首尾「卜口 (YR)」',
      },
      {
        stepNumber: 2,
        partLabel: '字首 (2/2)',
        radical: '口',
        key: 'R',
        explanation: '「言」底部為「口」，完成字首二碼。',
      },
      {
        stepNumber: 3,
        partLabel: '字身 (1/3)',
        radical: '一',
        key: 'M',
        explanation: '右側「吾」頂橫取「一」。',
      },
      {
        stepNumber: 4,
        partLabel: '字身 (2/3)',
        radical: '一',
        key: 'M',
        explanation: '「五」底橫貫穿省略中間，取第二碼「一」。',
      },
      {
        stepNumber: 5,
        partLabel: '字身 (3/3)',
        radical: '口',
        key: 'R',
        explanation: '最下方為「口」，完成五碼。',
      },
    ],
  },
  {
    char: '面',
    structure: '連體字・五代經典修正字',
    cj5: 'MWSL',
    cj3: 'MWYL',
    quickCode: 'ML',
    summary: '辨別倉頡五代與三代最具代表性的漢字！五代第三碼改用新側「尸」(S)。',
    steps: [
      {
        stepNumber: 1,
        partLabel: '連體 (1/4)',
        radical: '一',
        key: 'M',
        explanation: '最上方橫畫連撇取「一」。',
      },
      {
        stepNumber: 2,
        partLabel: '連體 (2/4)',
        radical: '田',
        key: 'W',
        explanation: '外部方框結構取「田」。',
      },
      {
        stepNumber: 3,
        partLabel: '連體 (3/4)・五代差異',
        radical: '尸',
        key: 'S',
        explanation: '五代新增側「尸」輔助字形，內部左豎連橫改取「尸」（三代取「卜」Y）。',
        auxNote: '五代專屬：MWSL ｜ 三代對照：MWYL',
      },
      {
        stepNumber: 4,
        partLabel: '連體 (4/4)',
        radical: '中',
        key: 'L',
        explanation: '最尾豎畫取「中」。',
      },
    ],
  },
  {
    char: '學',
    structure: '分割字・上下結構',
    cj5: 'HBND',
    quickCode: 'HD',
    summary: '上半複雜部首「𦥯＋冖」精簡為字首兩碼「竹月 (HB)」，下半「子」取「弓木 (ND)」。',
    steps: [
      {
        stepNumber: 1,
        partLabel: '字首 (1/2)',
        radical: '竹',
        key: 'H',
        explanation: '上方左側首撇起筆取「竹」。',
      },
      {
        stepNumber: 2,
        partLabel: '字首 (2/2)',
        radical: '月',
        key: 'B',
        explanation: '上方寶蓋外框「冖」取「月」，字首最多取兩碼故完成。',
        auxNote: '字首超過兩碼時，只留首碼與尾碼！',
      },
      {
        stepNumber: 3,
        partLabel: '字身 (1/2)',
        radical: '弓',
        key: 'N',
        explanation: '下方「子」上半曲折取「弓」。',
      },
      {
        stepNumber: 4,
        partLabel: '字身 (2/2)',
        radical: '木',
        key: 'D',
        explanation: '「子」橫豎結尾取「木」。',
      },
    ],
  },
  {
    char: '體',
    structure: '分割字・左右五碼繁體字',
    cj5: 'BBTWT',
    quickCode: 'BT',
    summary: '看似筆畫繁多，拆開後卻超有規律：字首「骨」(月月)＋字身「豊」(廿田廿)。',
    steps: [
      {
        stepNumber: 1,
        partLabel: '字首 (1/2)',
        radical: '月',
        key: 'B',
        explanation: '左側「骨」上方外框取「月」。',
      },
      {
        stepNumber: 2,
        partLabel: '字首 (2/2)',
        radical: '月',
        key: 'B',
        explanation: '左側「骨」底部也是「月」，完成字首「BB」。',
      },
      {
        stepNumber: 3,
        partLabel: '字身 (1/3)',
        radical: '廿',
        key: 'T',
        explanation: '右側「豊」頂端雙豎出頭取「廿」。',
      },
      {
        stepNumber: 4,
        partLabel: '字身 (2/3)',
        radical: '田',
        key: 'W',
        explanation: '「曲」部中間方框取「田」。',
      },
      {
        stepNumber: 5,
        partLabel: '字身 (3/3)',
        radical: '廿',
        key: 'T',
        explanation: '底部「豆」的底座形取「廿」，完成五碼。',
      },
    ],
  },
];

export const QUICK_COMPARISON_ROWS: readonly {
  readonly aspect: string;
  readonly cangjie: string;
  readonly quick: string;
}[] = [
  {
    aspect: '取碼數量',
    cangjie: '完整拆碼，最多 5 碼（幾乎零重碼）',
    quick: '只取「首碼＋尾碼」，最多 2 碼',
  },
  {
    aspect: '選字操作',
    cangjie: '絕大多數按空白鍵直接出字，適合盲打',
    quick: '因重碼較多，需搭配數字鍵 1–9 或空白鍵選字',
  },
  {
    aspect: '學習曲線',
    cangjie: '需熟悉字首字身規則與省略原則，上限速度極高',
    quick: '只要記得 24 字根與頭尾概念，當天即可上手打字',
  },
  {
    aspect: '實例對比「體」',
    cangjie: '月 月 廿 田 廿（BBTWT，5 碼直出）',
    quick: '月 廿（BT，2 碼後選字）',
  },
  {
    aspect: '實例對比「語」',
    cangjie: '卜 口 一 一 口（YRMMR，5 碼直出）',
    quick: '卜 口（YR，2 碼後選字）',
  },
];

export const QUICK_INTERACTIVE_EXAMPLES: readonly {
  readonly char: string;
  readonly cj5: string;
  readonly quickCode: string;
  readonly tip: string;
}[] = [
  { char: '明', cj5: 'AB', quickCode: 'AB', tip: '原本就是二碼字，倉頡與速成完全相同。' },
  { char: '想', cj5: 'DBUP', quickCode: 'DP', tip: '只看左上「木」(D) 與最底「心」(P)，中間省略！' },
  { char: '國', cj5: 'WIRM', quickCode: 'WM', tip: '最外框「田」(W) 配最後一橫「一」(M)。' },
  { char: '學', cj5: 'HBND', quickCode: 'HD', tip: '起筆「竹」(H) 配「子」尾碼「木」(D)。' },
  { char: '體', cj5: 'BBTWT', quickCode: 'BT', tip: '省去中間三碼，僅按「月」(B) 與「廿」(T) 再選字。' },
  { char: '練', cj5: 'VFDWF', quickCode: 'VF', tip: '絞絲旁首碼「女」(V) 配「東」尾碼「火」(F)。' },
];
