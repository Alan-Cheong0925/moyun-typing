import type { InputMode, PracticeCategory, TimerPreset } from '../types/typing';

export const APP_BRAND = {
  name: '墨韻打字',
  subtitle: '倉頡五代・速成・英文極簡練習室',
  footerLeft: '保持英文鍵盤即可直接輸入 • Tab 重新開始 • Esc 暫停練習',
  footerRight: '本機自動記錄進度，無需註冊登入',
} as const;

export const NAV_ITEMS: readonly {
  readonly path: string;
  readonly label: string;
  readonly id: 'free' | 'levels' | 'dictionary' | 'tutorial' | 'stats';
}[] = [
  { path: '/', label: '自由練習', id: 'free' },
  { path: '/levels', label: '漸進闖關', id: 'levels' },
  { path: '/dictionary', label: '查碼字典', id: 'dictionary' },
  { path: '/tutorial', label: '新手教學', id: 'tutorial' },
  { path: '/stats', label: '數據與弱點', id: 'stats' },
];

export const INPUT_MODE_OPTIONS: readonly {
  readonly id: InputMode;
  readonly label: string;
  readonly shortLabel: string;
  readonly speedUnit: 'CPM' | 'WPM';
}[] = [
  { id: 'cangjie', label: '倉頡五代', shortLabel: '倉頡', speedUnit: 'CPM' },
  { id: 'quick', label: '速成', shortLabel: '速成', speedUnit: 'CPM' },
  { id: 'english', label: '英文', shortLabel: '英文', speedUnit: 'WPM' },
];

export const LEVEL_OPTIONS: readonly {
  readonly id: PracticeCategory;
  readonly label: string;
  readonly badge: string;
  readonly description: string;
}[] = [
  {
    id: 'level1',
    label: 'L1 記字根',
    badge: 'Level 1',
    description: '隨機演練 24 個基本字根（竹、戈、十、大、中…），建立不看鍵盤的肌肉記憶。',
  },
  {
    id: 'level2',
    label: 'L2 基礎二碼字',
    badge: 'Level 2',
    description: '精選結構清晰的常用二碼入門字（明、林、休、早、好…），熟悉基本組合節奏。',
  },
  {
    id: 'level3',
    label: 'L3 常用短句',
    badge: 'Level 3',
    description: '高頻繁體中文字與日常實戰短句，循序漸進過渡到流暢盲打。',
  },
];

export const TIMER_OPTIONS: readonly {
  readonly value: TimerPreset;
  readonly label: string;
}[] = [
  { value: 30, label: '30s' },
  { value: 60, label: '60s' },
  { value: 180, label: '180s' },
  { value: 0, label: '∞' },
];

export const ONBOARDING_STEPS: readonly {
  readonly step: number;
  readonly title: string;
  readonly highlight: string;
  readonly description: string;
  readonly tip: string;
}[] = [
  {
    step: 1,
    title: '雙手基準定位鍵（F 與 J）',
    highlight: '左手食指放 F（火），右手食指放 J（十）',
    description:
      '觸摸實體鍵盤上 F 與 J 鍵帽底部的微小凸點，其餘手指自然輕放於 ASDF 與 JKL; 基準列。盲打的核心是每次按鍵後手指回到基準列。',
    tip: '下方虛擬鍵盤的 F 與 J 鍵也標有定位橫線，幫助你隨時對齊手感。',
  },
  {
    step: 2,
    title: '看懂雙標示鍵帽與拆碼提示',
    highlight: '左上角為英文字母，中央為對應倉頡字根',
    description:
      '無需切換電腦系統輸入法！保持「英文鍵盤狀態」，直接按對應英文字母，網站會自動將按鍵即時轉換成倉頡五代或速成字根並高亮下一個目標按鍵。',
    tip: '速成模式輸入首尾兩碼後，會顯示模擬選字列，按空白鍵選第 1 字或按數字鍵 1–9 快速選字。',
  },
  {
    step: 3,
    title: '直接按鍵即開始計時',
    highlight: '零干擾專注模式，隨時按 Tab 重新開始',
    description:
      '點擊畫布或直接按下第一個目標按鍵即刻啟動計時；開始打字後頂部導覽列會柔和淡化，移動滑鼠或按 Esc 暫停時自動恢復顯示。',
    tip: '建議新手先到「漸進闖關」從 Level 1 記字根開始，熟練後再挑戰自由計時！',
  },
];
