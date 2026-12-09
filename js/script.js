
"use strict";

// ========================================
// 1. 大千注音鍵盤配置
// ========================================


const keyboardRows = [
    // 數字鍵
    [
        ["1", "ㄅ", "Digit1"],
        ["2", "ㄉ", "Digit2"],
        ["3", "ˇ", "Digit3"],
        ["4", "ˋ", "Digit4"],
        ["5", "ㄓ", "Digit5"],
        ["6", "ˊ", "Digit6"],
        ["7", "˙", "Digit7"],
        ["8", "ㄚ", "Digit8"],
        ["9", "ㄞ", "Digit9"],
        ["0", "ㄢ", "Digit0"],
        ["-", "ㄦ", "Minus"]
    ],

    // QWERTY 列
    [
        ["Q", "ㄆ", "KeyQ"],
        ["W", "ㄊ", "KeyW"],
        ["E", "ㄍ", "KeyE"],
        ["R", "ㄐ", "KeyR"],
        ["T", "ㄔ", "KeyT"],
        ["Y", "ㄗ", "KeyY"],
        ["U", "ㄧ", "KeyU"],
        ["I", "ㄛ", "KeyI"],
        ["O", "ㄟ", "KeyO"],
        ["P", "ㄣ", "KeyP"]
    ],

    // ASDF 列
    [
        ["A", "ㄇ", "KeyA"],
        ["S", "ㄋ", "KeyS"],
        ["D", "ㄎ", "KeyD"],
        ["F", "ㄑ", "KeyF"],
        ["G", "ㄕ", "KeyG"],
        ["H", "ㄘ", "KeyH"],
        ["J", "ㄨ", "KeyJ"],
        ["K", "ㄜ", "KeyK"],
        ["L", "ㄠ", "KeyL"],
        [";", "ㄤ", "Semicolon"]
    ],

    // ZXCV 列
    [
        ["Z", "ㄈ", "KeyZ"],
        ["X", "ㄌ", "KeyX"],
        ["C", "ㄏ", "KeyC"],
        ["V", "ㄒ", "KeyV"],
        ["B", "ㄖ", "KeyB"],
        ["N", "ㄙ", "KeyN"],
        ["M", "ㄩ", "KeyM"],
        [",", "ㄝ", "Comma"],
        [".", "ㄡ", "Period"],
        ["/", "ㄥ", "Slash"]
    ]
];

const bopomofoToCode = {};
const toneToCode = {
    "ˇ": "Digit3",
    "ˋ": "Digit4",
    "ˊ": "Digit6",
    "˙": "Digit7"
};

keyboardRows.flat().forEach(([key, zhuyin, code]) => {
    if (!Object.hasOwn(toneToCode, zhuyin)) {
        bopomofoToCode[zhuyin] = code;
    }
});

// ========================================
// 2. 練習問題
// ========================================

const questionSets = {
    beginner: [
        ["你好", "ㄋㄧˇ ㄏㄠˇ"],
        ["謝謝", "ㄒㄧㄝˋ ㄒㄧㄝˋ"],
        ["台灣", "ㄊㄞˊ ㄨㄢ"],
        ["學生", "ㄒㄩㄝˊ ㄕㄥ"],
        ["老師", "ㄌㄠˇ ㄕ"],
        ["朋友", "ㄆㄥˊ ㄧㄡˇ"],
        ["學校", "ㄒㄩㄝˊ ㄒㄧㄠˋ"],
        ["中文", "ㄓㄨㄥ ㄨㄣˊ"],
        ["日本", "ㄖˋ ㄅㄣˇ"],
        ["早安", "ㄗㄠˇ ㄢ"],
        ["晚安", "ㄨㄢˇ ㄢ"],
        ["再見", "ㄗㄞˋ ㄐㄧㄢˋ"],
        ["今天", "ㄐㄧㄣ ㄊㄧㄢ"],
        ["明天", "ㄇㄧㄥˊ ㄊㄧㄢ"],
        ["昨天", "ㄗㄨㄛˊ ㄊㄧㄢ"],
        ["吃飯", "ㄔ ㄈㄢˋ"],
        ["喝水", "ㄏㄜ ㄕㄨㄟˇ"],
        ["牛奶", "ㄋㄧㄡˊ ㄋㄞˇ"],
        ["咖啡", "ㄎㄚ ㄈㄟ"],
        ["水果", "ㄕㄨㄟˇ ㄍㄨㄛˇ"],
        ["蘋果", "ㄆㄧㄥˊ ㄍㄨㄛˇ"],
        ["香蕉", "ㄒㄧㄤ ㄐㄧㄠ"],
        ["天氣", "ㄊㄧㄢ ㄑㄧˋ"],
        ["下雨", "ㄒㄧㄚˋ ㄩˇ"],
        ["高興", "ㄍㄠ ㄒㄧㄥˋ"],
        ["開心", "ㄎㄞ ㄒㄧㄣ"],
        ["好吃", "ㄏㄠˇ ㄔ"],
        ["漂亮", "ㄆㄧㄠˋ ㄌㄧㄤˋ"],
        ["中國", "ㄓㄨㄥ ㄍㄨㄛˊ"],
        ["台中", "ㄊㄞˊ ㄓㄨㄥ"]
    ],

    intermediate: [
        ["我喜歡喝咖啡", "ㄨㄛˇ ㄒㄧˇ ㄏㄨㄢ ㄏㄜ ㄎㄚ ㄈㄟ"],
        ["今天是星期一", "ㄐㄧㄣ ㄊㄧㄢ ㄕˋ ㄒㄧㄥ ㄑㄧ ㄧ"],
        ["我正在學中文", "ㄨㄛˇ ㄓㄥˋ ㄗㄞˋ ㄒㄩㄝˊ ㄓㄨㄥ ㄨㄣˊ"],
        ["明天要去學校", "ㄇㄧㄥˊ ㄊㄧㄢ ㄧㄠˋ ㄑㄩˋ ㄒㄩㄝˊ ㄒㄧㄠˋ"],
        ["我想吃牛肉麵", "ㄨㄛˇ ㄒㄧㄤˇ ㄔ ㄋㄧㄡˊ ㄖㄡˋ ㄇㄧㄢˋ"],
        ["這家店很好吃", "ㄓㄜˋ ㄐㄧㄚ ㄉㄧㄢˋ ㄏㄣˇ ㄏㄠˇ ㄔ"],
        ["台灣的天氣很好", "ㄊㄞˊ ㄨㄢ ㄉㄜ˙ ㄊㄧㄢ ㄑㄧˋ ㄏㄣˇ ㄏㄠˇ"],
        ["我每天都很忙", "ㄨㄛˇ ㄇㄟˇ ㄊㄧㄢ ㄉㄡ ㄏㄣˇ ㄇㄤˊ"],
        ["他住在台中市", "ㄊㄚ ㄓㄨˋ ㄗㄞˋ ㄊㄞˊ ㄓㄨㄥ ㄕˋ"],
        ["我們一起去吃飯", "ㄨㄛˇ ㄇㄣ˙ ㄧˋ ㄑㄧˇ ㄑㄩˋ ㄔ ㄈㄢˋ"],
        ["我喜歡看電影", "ㄨㄛˇ ㄒㄧˇ ㄏㄨㄢ ㄎㄢˋ ㄉㄧㄢˋ ㄧㄥˇ"],
        ["週末想去旅行", "ㄓㄡ ㄇㄛˋ ㄒㄧㄤˇ ㄑㄩˋ ㄌㄩˇ ㄒㄧㄥˊ"],
        ["請問洗手間在哪裡", "ㄑㄧㄥˇ ㄨㄣˋ ㄒㄧˇ ㄕㄡˇ ㄐㄧㄢ ㄗㄞˋ ㄋㄚˇ ㄌㄧˇ"],
        ["這個多少錢", "ㄓㄜˋ ㄍㄜ˙ ㄉㄨㄛ ㄕㄠˇ ㄑㄧㄢˊ"],
        ["我需要你的幫忙", "ㄨㄛˇ ㄒㄩ ㄧㄠˋ ㄋㄧˇ ㄉㄜ˙ ㄅㄤ ㄇㄤˊ"],
        ["今天晚上有空嗎", "ㄐㄧㄣ ㄊㄧㄢ ㄨㄢˇ ㄕㄤˋ ㄧㄡˇ ㄎㄨㄥˋ ㄇㄚ˙"],
        ["我想買一杯飲料", "ㄨㄛˇ ㄒㄧㄤˇ ㄇㄞˇ ㄧˋ ㄅㄟ ㄧㄣˇ ㄌㄧㄠˋ"],
        ["他正在看書", "ㄊㄚ ㄓㄥˋ ㄗㄞˋ ㄎㄢˋ ㄕㄨ"],
        ["我們下課後見面", "ㄨㄛˇ ㄇㄣ˙ ㄒㄧㄚˋ ㄎㄜˋ ㄏㄡˋ ㄐㄧㄢˋ ㄇㄧㄢˋ"],
        ["我每天搭公車上學", "ㄨㄛˇ ㄇㄟˇ ㄊㄧㄢ ㄉㄚ ㄍㄨㄥ ㄔㄜ ㄕㄤˋ ㄒㄩㄝˊ"],
        ["請給我一個袋子", "ㄑㄧㄥˇ ㄍㄟˇ ㄨㄛˇ ㄧˊ ㄍㄜ˙ ㄉㄞˋ ㄗ˙"],
        ["我想學習新的語言", "ㄨㄛˇ ㄒㄧㄤˇ ㄒㄩㄝˊ ㄒㄧˊ ㄒㄧㄣ ㄉㄜ˙ ㄩˇ ㄧㄢˊ"],
        ["這附近有便利商店嗎", "ㄓㄜˋ ㄈㄨˋ ㄐㄧㄣˋ ㄧㄡˇ ㄅㄧㄢˋ ㄌㄧˋ ㄕㄤ ㄉㄧㄢˋ ㄇㄚ˙"],
        ["我忘記帶學生證了", "ㄨㄛˇ ㄨㄤˋ ㄐㄧˋ ㄉㄞˋ ㄒㄩㄝˊ ㄕㄥ ㄓㄥˋ ㄌㄜ˙"],
        ["今天的作業很多", "ㄐㄧㄣ ㄊㄧㄢ ㄉㄜ˙ ㄗㄨㄛˋ ㄧㄝˋ ㄏㄣˇ ㄉㄨㄛ"],
        ["我正在準備考試", "ㄨㄛˇ ㄓㄥˋ ㄗㄞˋ ㄓㄨㄣˇ ㄅㄟˋ ㄎㄠˇ ㄕˋ"],
        ["請慢慢說一次", "ㄑㄧㄥˇ ㄇㄢˋ ㄇㄢˋ ㄕㄨㄛ ㄧˊ ㄘˋ"],
        ["我想去圖書館讀書", "ㄨㄛˇ ㄒㄧㄤˇ ㄑㄩˋ ㄊㄨˊ ㄕㄨ ㄍㄨㄢˇ ㄉㄨˊ ㄕㄨ"],
        ["這個問題不太難", "ㄓㄜˋ ㄍㄜ˙ ㄨㄣˋ ㄊㄧˊ ㄅㄨˋ ㄊㄞˋ ㄋㄢˊ"],
        ["我們明天再討論", "ㄨㄛˇ ㄇㄣ˙ ㄇㄧㄥˊ ㄊㄧㄢ ㄗㄞˋ ㄊㄠˇ ㄌㄨㄣˋ"]
    ],

    advanced: [
        ["每天練習注音可以提高打字速度", "ㄇㄟˇ ㄊㄧㄢ ㄌㄧㄢˋ ㄒㄧˊ ㄓㄨˋ ㄧㄣ ㄎㄜˇ ㄧˇ ㄊㄧˊ ㄍㄠ ㄉㄚˇ ㄗˋ ㄙㄨˋ ㄉㄨˋ"],
        ["學習新的語言需要耐心和時間", "ㄒㄩㄝˊ ㄒㄧˊ ㄒㄧㄣ ㄉㄜ˙ ㄩˇ ㄧㄢˊ ㄒㄩ ㄧㄠˋ ㄋㄞˋ ㄒㄧㄣ ㄏㄢˋ ㄕˊ ㄐㄧㄢ"],
        ["台灣有許多值得參觀的美麗景點", "ㄊㄞˊ ㄨㄢ ㄧㄡˇ ㄒㄩˇ ㄉㄨㄛ ㄓˊ ㄉㄜ˙ ㄘㄢ ㄍㄨㄢ ㄉㄜ˙ ㄇㄟˇ ㄌㄧˋ ㄐㄧㄥˇ ㄉㄧㄢˇ"],
        ["我希望未來能成為一名工程師", "ㄨㄛˇ ㄒㄧ ㄨㄤˋ ㄨㄟˋ ㄌㄞˊ ㄋㄥˊ ㄔㄥˊ ㄨㄟˊ ㄧˋ ㄇㄧㄥˊ ㄍㄨㄥ ㄔㄥˊ ㄕ"],
        ["使用電腦可以讓工作更加有效率", "ㄕˇ ㄩㄥˋ ㄉㄧㄢˋ ㄋㄠˇ ㄎㄜˇ ㄧˇ ㄖㄤˋ ㄍㄨㄥ ㄗㄨㄛˋ ㄍㄥˋ ㄐㄧㄚ ㄧㄡˇ ㄒㄧㄠˋ ㄌㄩˋ"],
        ["每天閱讀文章能夠增加自己的知識", "ㄇㄟˇ ㄊㄧㄢ ㄩㄝˋ ㄉㄨˊ ㄨㄣˊ ㄓㄤ ㄋㄥˊ ㄍㄡˋ ㄗㄥ ㄐㄧㄚ ㄗˋ ㄐㄧˇ ㄉㄜ˙ ㄓ ㄕˋ"],
        ["良好的生活習慣對健康非常重要", "ㄌㄧㄤˊ ㄏㄠˇ ㄉㄜ˙ ㄕㄥ ㄏㄨㄛˊ ㄒㄧˊ ㄍㄨㄢˋ ㄉㄨㄟˋ ㄐㄧㄢˋ ㄎㄤ ㄈㄟ ㄔㄤˊ ㄓㄨㄥˋ ㄧㄠˋ"],
        ["遇到困難時不要輕易放棄自己的目標", "ㄩˋ ㄉㄠˋ ㄎㄨㄣˋ ㄋㄢˊ ㄕˊ ㄅㄨˊ ㄧㄠˋ ㄑㄧㄥ ㄧˋ ㄈㄤˋ ㄑㄧˋ ㄗˋ ㄐㄧˇ ㄉㄜ˙ ㄇㄨˋ ㄅㄧㄠ"],
        ["和朋友一起旅行是一件很快樂的事情", "ㄏㄢˋ ㄆㄥˊ ㄧㄡˇ ㄧˋ ㄑㄧˇ ㄌㄩˇ ㄒㄧㄥˊ ㄕˋ ㄧˊ ㄐㄧㄢˋ ㄏㄣˇ ㄎㄨㄞˋ ㄌㄜˋ ㄉㄜ˙ ㄕˋ ㄑㄧㄥˊ"],
        ["透過不斷練習我們可以取得更好的成果", "ㄊㄡˋ ㄍㄨㄛˋ ㄅㄨˋ ㄉㄨㄢˋ ㄌㄧㄢˋ ㄒㄧˊ ㄨㄛˇ ㄇㄣ˙ ㄎㄜˇ ㄧˇ ㄑㄩˇ ㄉㄜˊ ㄍㄥˋ ㄏㄠˇ ㄉㄜ˙ ㄔㄥˊ ㄍㄨㄛˇ"],
        ["在大學裡我們可以學習不同領域的知識", "ㄗㄞˋ ㄉㄚˋ ㄒㄩㄝˊ ㄌㄧˇ ㄨㄛˇ ㄇㄣ˙ ㄎㄜˇ ㄧˇ ㄒㄩㄝˊ ㄒㄧˊ ㄅㄨˋ ㄊㄨㄥˊ ㄌㄧㄥˇ ㄩˋ ㄉㄜ˙ ㄓ ㄕˋ"],
        ["保持積極的態度能幫助我們面對挑戰", "ㄅㄠˇ ㄔˊ ㄐㄧ ㄐㄧˊ ㄉㄜ˙ ㄊㄞˋ ㄉㄨˋ ㄋㄥˊ ㄅㄤ ㄓㄨˋ ㄨㄛˇ ㄇㄣ˙ ㄇㄧㄢˋ ㄉㄨㄟˋ ㄊㄧㄠˇ ㄓㄢˋ"],
        ["學校提供許多資源幫助學生適應生活", "ㄒㄩㄝˊ ㄒㄧㄠˋ ㄊㄧˊ ㄍㄨㄥ ㄒㄩˇ ㄉㄨㄛ ㄗ ㄩㄢˊ ㄅㄤ ㄓㄨˋ ㄒㄩㄝˊ ㄕㄥ ㄕˋ ㄧㄥˋ ㄕㄥ ㄏㄨㄛˊ"],
        ["有效的時間管理可以減少不必要的壓力", "ㄧㄡˇ ㄒㄧㄠˋ ㄉㄜ˙ ㄕˊ ㄐㄧㄢ ㄍㄨㄢˇ ㄌㄧˇ ㄎㄜˇ ㄧˇ ㄐㄧㄢˇ ㄕㄠˇ ㄅㄨˋ ㄅㄧˋ ㄧㄠˋ ㄉㄜ˙ ㄧㄚ ㄌㄧˋ"],
        ["我們應該珍惜每一次學習和成長的機會", "ㄨㄛˇ ㄇㄣ˙ ㄧㄥ ㄍㄞ ㄓㄣ ㄒㄧˊ ㄇㄟˇ ㄧˊ ㄘˋ ㄒㄩㄝˊ ㄒㄧˊ ㄏㄢˋ ㄔㄥˊ ㄓㄤˇ ㄉㄜ˙ ㄐㄧ ㄏㄨㄟˋ"],
        ["不同國家的文化有各自獨特的特色", "ㄅㄨˋ ㄊㄨㄥˊ ㄍㄨㄛˊ ㄐㄧㄚ ㄉㄜ˙ ㄨㄣˊ ㄏㄨㄚˋ ㄧㄡˇ ㄍㄜˋ ㄗˋ ㄉㄨˊ ㄊㄜˋ ㄉㄜ˙ ㄊㄜˋ ㄙㄜˋ"],
        ["遇到問題時可以先冷靜思考再尋找答案", "ㄩˋ ㄉㄠˋ ㄨㄣˋ ㄊㄧˊ ㄕˊ ㄎㄜˇ ㄧˇ ㄒㄧㄢ ㄌㄥˇ ㄐㄧㄥˋ ㄙ ㄎㄠˇ ㄗㄞˋ ㄒㄩㄣˊ ㄓㄠˇ ㄉㄚˊ ㄢˋ"],
        ["網路讓我們能夠快速取得世界各地的資訊", "ㄨㄤˇ ㄌㄨˋ ㄖㄤˋ ㄨㄛˇ ㄇㄣ˙ ㄋㄥˊ ㄍㄡˋ ㄎㄨㄞˋ ㄙㄨˋ ㄑㄩˇ ㄉㄜˊ ㄕˋ ㄐㄧㄝˋ ㄍㄜˋ ㄉㄧˋ ㄉㄜ˙ ㄗ ㄒㄩㄣˋ"],
        ["運動不但能保持健康也能改善心情", "ㄩㄣˋ ㄉㄨㄥˋ ㄅㄨˋ ㄉㄢˋ ㄋㄥˊ ㄅㄠˇ ㄔˊ ㄐㄧㄢˋ ㄎㄤ ㄧㄝˇ ㄋㄥˊ ㄍㄞˇ ㄕㄢˋ ㄒㄧㄣ ㄑㄧㄥˊ"],
        ["在陌生的環境中主動溝通非常重要", "ㄗㄞˋ ㄇㄛˋ ㄕㄥ ㄉㄜ˙ ㄏㄨㄢˊ ㄐㄧㄥˋ ㄓㄨㄥ ㄓㄨˇ ㄉㄨㄥˋ ㄍㄡ ㄊㄨㄥ ㄈㄟ ㄔㄤˊ ㄓㄨㄥˋ ㄧㄠˋ"],
        ["每天安排適當的休息能提高學習效率", "ㄇㄟˇ ㄊㄧㄢ ㄢ ㄆㄞˊ ㄕˋ ㄉㄤˋ ㄉㄜ˙ ㄒㄧㄡ ㄒㄧˊ ㄋㄥˊ ㄊㄧˊ ㄍㄠ ㄒㄩㄝˊ ㄒㄧˊ ㄒㄧㄠˋ ㄌㄩˋ"],
        ["良好的溝通能讓團隊合作更加順利", "ㄌㄧㄤˊ ㄏㄠˇ ㄉㄜ˙ ㄍㄡ ㄊㄨㄥ ㄋㄥˊ ㄖㄤˋ ㄊㄨㄢˊ ㄉㄨㄟˋ ㄏㄜˊ ㄗㄨㄛˋ ㄍㄥˋ ㄐㄧㄚ ㄕㄨㄣˋ ㄌㄧˋ"],
        ["學會獨立思考有助於解決生活中的問題", "ㄒㄩㄝˊ ㄏㄨㄟˋ ㄉㄨˊ ㄌㄧˋ ㄙ ㄎㄠˇ ㄧㄡˇ ㄓㄨˋ ㄩˊ ㄐㄧㄝˇ ㄐㄩㄝˊ ㄕㄥ ㄏㄨㄛˊ ㄓㄨㄥ ㄉㄜ˙ ㄨㄣˋ ㄊㄧˊ"],
        ["科技的進步改變了人們溝通的方式", "ㄎㄜ ㄐㄧˋ ㄉㄜ˙ ㄐㄧㄣˋ ㄅㄨˋ ㄍㄞˇ ㄅㄧㄢˋ ㄌㄜ˙ ㄖㄣˊ ㄇㄣ˙ ㄍㄡ ㄊㄨㄥ ㄉㄜ˙ ㄈㄤ ㄕˋ"],
        ["如果有不懂的地方應該勇敢提出問題", "ㄖㄨˊ ㄍㄨㄛˇ ㄧㄡˇ ㄅㄨˋ ㄉㄨㄥˇ ㄉㄜ˙ ㄉㄧˋ ㄈㄤ ㄧㄥ ㄍㄞ ㄩㄥˇ ㄍㄢˇ ㄊㄧˊ ㄔㄨ ㄨㄣˋ ㄊㄧˊ"],
        ["透過團隊合作可以完成更困難的任務", "ㄊㄡˋ ㄍㄨㄛˋ ㄊㄨㄢˊ ㄉㄨㄟˋ ㄏㄜˊ ㄗㄨㄛˋ ㄎㄜˇ ㄧˇ ㄨㄢˊ ㄔㄥˊ ㄍㄥˋ ㄎㄨㄣˋ ㄋㄢˊ ㄉㄜ˙ ㄖㄣˋ ㄨˋ"],
        ["培養閱讀習慣能讓我們持續吸收新知識", "ㄆㄟˊ ㄧㄤˇ ㄩㄝˋ ㄉㄨˊ ㄒㄧˊ ㄍㄨㄢˋ ㄋㄥˊ ㄖㄤˋ ㄨㄛˇ ㄇㄣ˙ ㄔˊ ㄒㄩˋ ㄒㄧ ㄕㄡ ㄒㄧㄣ ㄓ ㄕˋ"],
        ["每個人都可以找到適合自己的學習方法", "ㄇㄟˇ ㄍㄜ˙ ㄖㄣˊ ㄉㄡ ㄎㄜˇ ㄧˇ ㄓㄠˇ ㄉㄠˋ ㄕˋ ㄏㄜˊ ㄗˋ ㄐㄧˇ ㄉㄜ˙ ㄒㄩㄝˊ ㄒㄧˊ ㄈㄤ ㄈㄚˇ"],
        ["面對新的挑戰時我們應該保持信心", "ㄇㄧㄢˋ ㄉㄨㄟˋ ㄒㄧㄣ ㄉㄜ˙ ㄊㄧㄠˇ ㄓㄢˋ ㄕˊ ㄨㄛˇ ㄇㄣ˙ ㄧㄥ ㄍㄞ ㄅㄠˇ ㄔˊ ㄒㄧㄣˋ ㄒㄧㄣ"],
        ["持續努力才能逐漸接近自己的理想目標", "ㄔˊ ㄒㄩˋ ㄋㄨˇ ㄌㄧˋ ㄘㄞˊ ㄋㄥˊ ㄓㄨˊ ㄐㄧㄢˋ ㄐㄧㄝ ㄐㄧㄣˋ ㄗˋ ㄐㄧˇ ㄉㄜ˙ ㄌㄧˇ ㄒㄧㄤˇ ㄇㄨˋ ㄅㄧㄠ"]
    ]
};

// ========================================
// 3. HTML要素
// ========================================

const difficultySelect = document.getElementById("difficulty");
const showKeyboardCheckbox = document.getElementById("show-keyboard");
const showAnswerCheckbox = document.getElementById("show-answer");

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score");
const questionDisplay = document.getElementById("question");
const answerDisplay = document.getElementById("answer");
const typedDisplay = document.getElementById("typed-text");
const resultMessage = document.getElementById("result-message");

const keyboardContainer = document.getElementById("keyboard");
const keyboardSection = document.getElementById("keyboard-section");

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const resetButton = document.getElementById("reset-button");
const againButton = document.getElementById("again-button");

const completeScreen = document.getElementById("complete-screen");
const finalResult = document.getElementById("final-result");

// ========================================
// 4. ゲーム状態
// ========================================

let questions = [];
let currentQuestionIndex = 0;
let currentPosition = 0;
let score = 0;
let isPlaying = false;

let typedZhuyin = "";
let wrongCode = null;
let lastCorrectCode = null;
let nextQuestionTimer = null;

// ========================================
// 5. 問題をランダムに選択
// ========================================

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function getQuestionKeys(zhuyinText) {
    const syllables = zhuyinText.trim().split(/\s+/);
    const keys = [];

    syllables.forEach(syllable => {
        for (const character of syllable) {
            const code = bopomofoToCode[character] || toneToCode[character];

            if (!code) {
                console.warn("對應的按鍵不存在：", character);
                continue;
            }

            keys.push({
                code: code,
                zhuyin: character
            });
        }
    });

    return keys;
}

function prepareQuestions() {
    const difficulty = difficultySelect.value;
    const selectedQuestions = shuffleArray(questionSets[difficulty]).slice(0, 10);

    return selectedQuestions.map(([word, zhuyin]) => ({
        word,
        zhuyin,
        keys: getQuestionKeys(zhuyin)
    }));
}

// ========================================
// 6. キーボード表示
// ========================================


function createKeyboard() {
    keyboardContainer.innerHTML = "";

    keyboardRows.forEach((row, rowIndex) => {
        const rowElement = document.createElement("div");
        rowElement.className = `keyboard-row row-${rowIndex + 1}`;

        row.forEach(([key, zhuyin, code]) => {
            const keyElement = document.createElement("div");

            keyElement.className = "key";
            keyElement.dataset.code = code;

            keyElement.innerHTML = `
                <strong>${key}</strong>
                <small>${zhuyin}</small>
            `;

            rowElement.appendChild(keyElement);
        });

        keyboardContainer.appendChild(rowElement);
    });

    const spaceElement = document.createElement("div");
    spaceElement.className = "key space-key";
    spaceElement.dataset.code = "Space";

    spaceElement.innerHTML = `
        <strong>SPACE</strong>
        <small>第一聲</small>
    `;

    keyboardContainer.appendChild(spaceElement);
}

function updateKeyboard() {
    const keyElements = document.querySelectorAll(".key");

    keyElements.forEach(element => {
        element.classList.remove("next", "correct", "wrong");

        const code = element.dataset.code;

        if (code === wrongCode) {
            element.classList.add("wrong");
        } else if (code === lastCorrectCode) {
            element.classList.add("correct");
        }
    });

    if (!isPlaying || !questions[currentQuestionIndex]) {
        return;
    }

    const currentQuestion = questions[currentQuestionIndex];
    const nextKey = currentQuestion.keys[currentPosition];

    if (nextKey) {
        const nextElement = document.querySelector(
            `.key[data-code="${nextKey.code}"]`
        );

        if (nextElement) {
            nextElement.classList.add("next");
        }
    }
}

// ========================================
// 7. 画面更新
// ========================================

function updateQuestion() {
    if (currentQuestionIndex >= questions.length) {
        finishGame();
        return;
    }

    const currentQuestion = questions[currentQuestionIndex];

    questionNumber.textContent =
        `第 ${currentQuestionIndex + 1} / ${questions.length} 題`;

    scoreDisplay.textContent = `答對：${score}`;
    questionDisplay.textContent = currentQuestion.word;

    answerDisplay.textContent = showAnswerCheckbox.checked
        ? currentQuestion.zhuyin
        : "";

    typedZhuyin = "";
    currentPosition = 0;
    wrongCode = null;
    lastCorrectCode = null;

    typedDisplay.textContent = "等待輸入...";
    resultMessage.textContent = "";

    updateKeyboard();
}

// ========================================
// 8. 練習開始與重新開始
// ========================================

function startGame() {
    clearPendingQuestion();

    questions = prepareQuestions();

    currentQuestionIndex = 0;
    currentPosition = 0;
    score = 0;
    isPlaying = true;

    completeScreen.classList.add("hidden");
    startButton.disabled = true;
    difficultySelect.disabled = true;

    updateQuestion();
}

function restartGame() {
    startGame();
}

// ========================================
// 9. 練習リセット
// ========================================

function clearPendingQuestion() {
    if (nextQuestionTimer !== null) {
        clearTimeout(nextQuestionTimer);
        nextQuestionTimer = null;
    }
}

function resetGame() {
    // 次の問題へ進む予約をキャンセル
    clearPendingQuestion();

    // ゲーム状態を初期化
    questions = [];
    currentQuestionIndex = 0;
    currentPosition = 0;
    score = 0;
    isPlaying = false;

    typedZhuyin = "";
    wrongCode = null;
    lastCorrectCode = null;

    // 画面を初期状態に戻す
    questionNumber.textContent = "尚未開始";
    scoreDisplay.textContent = "答對：0";
    questionDisplay.textContent = "準備開始練習";
    answerDisplay.textContent = "";
    typedDisplay.textContent = "等待輸入...";
    resultMessage.textContent = "";

    // ボタンと難易度選択を有効化
    startButton.disabled = false;
    difficultySelect.disabled = false;

    // 完了画面を非表示
    completeScreen.classList.add("hidden");

    // キーボードの色をリセット
    keyboardContainer.querySelectorAll(".key").forEach(element => {
        element.classList.remove("next", "correct", "wrong");
    });
}

// ========================================
// 10. キー入力処理
// ========================================

function handleKeyDown(event) {
    if (!isPlaying) {
        return;
    }

    const currentQuestion = questions[currentQuestionIndex];

    if (!currentQuestion) {
        return;
    }

    const expectedKey = currentQuestion.keys[currentPosition];

    if (!expectedKey) {
        return;
    }

    const pressedCode = event.code;

    // 使用するキーのブラウザ標準動作を防ぐ
    if (
        pressedCode.startsWith("Key") ||
        pressedCode.startsWith("Digit") ||
        pressedCode === "Minus" ||
        pressedCode === "Comma" ||
        pressedCode === "Period" ||
        pressedCode === "Slash" ||
        pressedCode === "Semicolon" ||
        pressedCode === "Space"
    ) {
        event.preventDefault();
    }

    if (pressedCode === expectedKey.code) {
        // 正解
        typedZhuyin += expectedKey.zhuyin;
        currentPosition++;

        lastCorrectCode = pressedCode;
        wrongCode = null;

        typedDisplay.textContent = typedZhuyin;

        updateKeyboard();

        if (currentPosition >= currentQuestion.keys.length) {
            score++;
            scoreDisplay.textContent = `答對：${score}`;
            resultMessage.textContent = "正確！";

            nextQuestionTimer = setTimeout(() => {
                nextQuestionTimer = null;

                // タイマー実行前にリセットされていた場合は進まない
                if (!isPlaying) {
                    return;
                }

                currentQuestionIndex++;
                updateQuestion();
            }, 450);
        }
    } else {
        // 不正解
        wrongCode = pressedCode;
        resultMessage.textContent = "再試一次！";

        updateKeyboard();
    }
}

// ========================================
// 11. 練習完成
// ========================================

function finishGame() {
    clearPendingQuestion();

    isPlaying = false;

    startButton.disabled = false;
    difficultySelect.disabled = false;

    questionNumber.textContent = "練習完成";
    questionDisplay.textContent = "恭喜完成所有題目！";
    answerDisplay.textContent = "";
    typedDisplay.textContent = "";
    resultMessage.textContent = "";

    keyboardContainer.querySelectorAll(".key").forEach(element => {
        element.classList.remove("next", "correct", "wrong");
    });

    finalResult.textContent =
        `本次共完成 ${questions.length} 題，答對 ${score} 題。`;

    completeScreen.classList.remove("hidden");
}

// ========================================
// 12. 表示設定
// ========================================

showKeyboardCheckbox.addEventListener("change", () => {
    keyboardSection.classList.toggle(
        "hidden",
        !showKeyboardCheckbox.checked
    );
});

showAnswerCheckbox.addEventListener("change", () => {
    if (isPlaying && questions[currentQuestionIndex]) {
        answerDisplay.textContent = showAnswerCheckbox.checked
            ? questions[currentQuestionIndex].zhuyin
            : "";
    }
});

// ========================================
// 13. ボタンイベント
// ========================================

startButton.addEventListener("click", startGame);
restartButton.addEventListener("click", restartGame);
resetButton.addEventListener("click", resetGame);
againButton.addEventListener("click", restartGame);

// キーボード入力
document.addEventListener("keydown", handleKeyDown);

// ========================================
// 14. 初期設定
// ========================================

createKeyboard();

keyboardSection.classList.toggle(
    "hidden",
    !showKeyboardCheckbox.checked
);

startButton.disabled = false;
difficultySelect.disabled = false;
