import type { CangjieRadical, FingerZone, RadicalCategory } from '../types/typing';

export const CANGJIE_RADICALS: readonly CangjieRadical[] = [
  // Row 0: Q W E R T Y U I O P
  {
    key: 'Q',
    radical: '手',
    category: 'body',
    mnemonic: '手部、提手旁與三橫撇',
    auxiliaryShapes: ['扌', '龵', '夫上', '青上', '半下'],
    exampleChars: ['打', '把', '看', '青'],
    finger: 'left-pinky',
    row: 0,
  },
  {
    key: 'W',
    radical: '田',
    category: 'shapes',
    mnemonic: '方框、四面包圍與罒頭',
    auxiliaryShapes: ['囗', '罒', '母框', '黑上'],
    exampleChars: ['國', '因', '回', '思'],
    finger: 'left-ring',
    row: 0,
  },
  {
    key: 'E',
    radical: '水',
    category: 'philosophy',
    mnemonic: '三點水、又與水流筆畫',
    auxiliaryShapes: ['氵', '氺', '又', '五代犀屬水形'],
    exampleChars: ['江', '清', '友', '屬'],
    finger: 'left-middle',
    row: 0,
  },
  {
    key: 'R',
    radical: '口',
    category: 'body',
    mnemonic: '口部與獨立封閉小方框',
    auxiliaryShapes: ['口'],
    exampleChars: ['問', '古', '回', '語'],
    finger: 'left-index',
    row: 0,
  },
  {
    key: 'T',
    radical: '廿',
    category: 'shapes',
    mnemonic: '草字頭、雙豎橫與並頭',
    auxiliaryShapes: ['艹', '卄', '业', '䒑', '皿底', '共上'],
    exampleChars: ['花', '草', '善', '體'],
    finger: 'left-index',
    row: 0,
  },
  {
    key: 'Y',
    radical: '卜',
    category: 'shapes',
    mnemonic: '點直、走之底與言字頂點',
    auxiliaryShapes: ['亠', '辶', '⺊', '言首', '方首'],
    exampleChars: ['上', '文', '道', '語'],
    finger: 'right-index',
    row: 0,
  },
  {
    key: 'U',
    radical: '山',
    category: 'shapes',
    mnemonic: '向上凹形與豎折鉤',
    auxiliaryShapes: ['凵', '乚', '屮', '目底', '儿尾'],
    exampleChars: ['出', '仙', '見', '光'],
    finger: 'right-index',
    row: 0,
  },
  {
    key: 'I',
    radical: '戈',
    category: 'strokes',
    mnemonic: '點挑、斜鉤、廣字頭與厶',
    auxiliaryShapes: ['广', '丶', '厶', '弋', '礻首'],
    exampleChars: ['國', '成', '應', '社'],
    finger: 'right-middle',
    row: 0,
  },
  {
    key: 'O',
    radical: '人',
    category: 'body',
    mnemonic: '單人旁、人字頭與撇捺',
    auxiliaryShapes: ['亻', '𠂉', '入', '五代乍首', '攵首'],
    exampleChars: ['休', '你', '作', '今'],
    finger: 'right-ring',
    row: 0,
  },
  {
    key: 'P',
    radical: '心',
    category: 'body',
    mnemonic: '豎心旁、匕與彎鉤心底',
    auxiliaryShapes: ['忄', '㣺', '匕', '勹', '七重疊'],
    exampleChars: ['想', '快', '化', '切'],
    finger: 'right-pinky',
    row: 0,
  },

  // Row 1: A S D F G H J K L
  {
    key: 'A',
    radical: '日',
    category: 'philosophy',
    mnemonic: '太陽、曰與封閉橫框',
    auxiliaryShapes: ['曰', '門首', '巴上'],
    exampleChars: ['明', '早', '時', '門'],
    finger: 'left-pinky',
    row: 1,
  },
  {
    key: 'S',
    radical: '尸',
    category: 'shapes',
    mnemonic: '側蓋、右折框與五代新側尸',
    auxiliaryShapes: ['匚', 'コ', '刀框', '五代面非側尸'],
    exampleChars: ['尾', '面', '非', '展'],
    finger: 'left-ring',
    row: 1,
  },
  {
    key: 'D',
    radical: '木',
    category: 'philosophy',
    mnemonic: '木字旁、寸與才字結構',
    auxiliaryShapes: ['寸', '朩', '也尾', '子尾'],
    exampleChars: ['林', '休', '束', '好'],
    finger: 'left-middle',
    row: 1,
  },
  {
    key: 'F',
    radical: '火',
    category: 'philosophy',
    mnemonic: '四點底、小字頭與火旁',
    auxiliaryShapes: ['灬', '小頭', '⺌', '米首'],
    exampleChars: ['然', '少', '尖', '燈'],
    finger: 'left-index',
    row: 1,
  },
  {
    key: 'G',
    radical: '土',
    category: 'philosophy',
    mnemonic: '提土旁、士字與王尾',
    auxiliaryShapes: ['士', '王尾', '隹尾'],
    exampleChars: ['在', '王', '基', '集'],
    finger: 'left-index',
    row: 1,
  },
  {
    key: 'H',
    radical: '竹',
    category: 'strokes',
    mnemonic: '短撇、竹字頭與雙人旁首撇',
    auxiliaryShapes: ['丿', '⺮', '彳首', '白首', '禾首'],
    exampleChars: ['白', '我', '學', '和'],
    finger: 'right-index',
    row: 1,
  },
  {
    key: 'J',
    radical: '十',
    category: 'strokes',
    mnemonic: '十字交叉與寶蓋頭',
    auxiliaryShapes: ['宀', '十', '車首尾'],
    exampleChars: ['安', '字', '家', '寫'],
    finger: 'right-index',
    row: 1,
  },
  {
    key: 'K',
    radical: '大',
    category: 'strokes',
    mnemonic: '交叉撇捺、病字旁與力首',
    auxiliaryShapes: ['乂', '犭', '疒', 'ナ', '力首'],
    exampleChars: ['天', '友', '力', '爽'],
    finger: 'right-middle',
    row: 1,
  },
  {
    key: 'L',
    radical: '中',
    category: 'strokes',
    mnemonic: '直豎貫穿、衤衣旁與川豎',
    auxiliaryShapes: ['丨', '衤', '肀', '刂首', '書首'],
    exampleChars: ['初', '被', '補', '書'],
    finger: 'right-ring',
    row: 1,
  },

  // Row 2: Z X C V B N M
  {
    key: 'Z',
    radical: '重',
    category: 'special',
    mnemonic: '標點導引鍵（搭配 X 輸入全形標點）',
    auxiliaryShapes: ['ZX 標點前綴'],
    exampleChars: ['，', '。', '？', '「'],
    finger: 'left-pinky',
    row: 2,
  },
  {
    key: 'X',
    radical: '難',
    category: 'special',
    mnemonic: '複雜難拆部位專用替代鍵',
    auxiliaryShapes: ['臼', '齊', '身', '龜', '慶', '鹿', '舄'],
    exampleChars: ['寫', '身', '慶', '龜'],
    finger: 'left-ring',
    row: 2,
  },
  {
    key: 'C',
    radical: '金',
    category: 'philosophy',
    mnemonic: '金字旁、八字底與兒八',
    auxiliaryShapes: ['釒', '丷', '八底', '四尾'],
    exampleChars: ['只', '分', '公', '鍵'],
    finger: 'left-middle',
    row: 2,
  },
  {
    key: 'V',
    radical: '女',
    category: 'shapes',
    mnemonic: '折角、絞絲旁與豎提',
    auxiliaryShapes: ['糹', 'ㄑ', '𠄌', '衣尾', '么首'],
    exampleChars: ['好', '練', '機', '姊'],
    finger: 'left-index',
    row: 2,
  },
  {
    key: 'B',
    radical: '月',
    category: 'philosophy',
    mnemonic: '肉月旁、同字框與寶蓋無點',
    auxiliaryShapes: ['⺼', '冂', '冖', '爫', '骨首'],
    exampleChars: ['明', '朋', '體', '愛'],
    finger: 'left-index',
    row: 2,
  },
  {
    key: 'N',
    radical: '弓',
    category: 'strokes',
    mnemonic: '曲折、乙鉤、耳朵旁與橫撇',
    auxiliaryShapes: ['乙', '阝', '乛', '夕首', '了'],
    exampleChars: ['子', '了', '多', '門'],
    finger: 'right-index',
    row: 2,
  },
  {
    key: 'M',
    radical: '一',
    category: 'strokes',
    mnemonic: '橫畫、工字與廠字頭',
    auxiliaryShapes: ['工', '厂', '丅', '百首', '頁首'],
    exampleChars: ['天', '百', '工', '面'],
    finger: 'right-index',
    row: 2,
  },
];

export const KEY_TO_RADICAL_MAP: Readonly<Record<string, string>> = Object.fromEntries(
  CANGJIE_RADICALS.map((item) => [item.key, item.radical])
);

export const RADICAL_BY_KEY: Readonly<Record<string, CangjieRadical>> = Object.fromEntries(
  CANGJIE_RADICALS.map((item) => [item.key, item])
);

export const KEYBOARD_ROWS: readonly (readonly string[])[] = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

export const RADICAL_CATEGORY_GROUPS: readonly {
  readonly id: RadicalCategory;
  readonly title: string;
  readonly subtitle: string;
  readonly keys: readonly string[];
}[] = [
  {
    id: 'philosophy',
    title: '哲理類（日月金木水火土）',
    subtitle: 'A – G',
    keys: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
  },
  {
    id: 'strokes',
    title: '筆畫類（竹戈十大中一弓）',
    subtitle: 'H – N',
    keys: ['H', 'I', 'J', 'K', 'L', 'M', 'N'],
  },
  {
    id: 'body',
    title: '人身類（人心手口）',
    subtitle: 'O – R',
    keys: ['O', 'P', 'Q', 'R'],
  },
  {
    id: 'shapes',
    title: '字形類（尸廿山女田卜＋難）',
    subtitle: 'S – Y, X',
    keys: ['S', 'T', 'U', 'V', 'W', 'Y', 'X'],
  },
];

export const FINGER_ZONE_LABELS: Readonly<
  Record<FingerZone, { readonly label: string; readonly hand: string; readonly keys: readonly string[] }>
> = {
  'left-pinky': { label: '左小指', hand: '左手', keys: ['Q', 'A', 'Z'] },
  'left-ring': { label: '左無名指', hand: '左手', keys: ['W', 'S', 'X'] },
  'left-middle': { label: '左中指', hand: '左手', keys: ['E', 'D', 'C'] },
  'left-index': { label: '左食指', hand: '左手', keys: ['R', 'T', 'F', 'G', 'V', 'B'] },
  'right-index': { label: '右食指', hand: '右手', keys: ['Y', 'U', 'H', 'J', 'N', 'M'] },
  'right-middle': { label: '右中指', hand: '右手', keys: ['I', 'K'] },
  'right-ring': { label: '右無名指', hand: '右手', keys: ['O', 'L'] },
  'right-pinky': { label: '右小指', hand: '右手', keys: ['P'] },
  thumb: { label: '大拇指', hand: '雙手', keys: ['SPACE'] },
};

export function keysToRadicals(code: string): string {
  return code
    .toUpperCase()
    .split('')
    .map((ch) => KEY_TO_RADICAL_MAP[ch] ?? ch)
    .join('');
}
