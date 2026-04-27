const DIGIT_TO_LETTERS = {
  "0": ["d", "c", "o"],
  "1": ["y", "a", "u"],
  "2": ["e", "z", "t"],
  "3": ["s", "h", "n"],
  "4": ["x", "k", "i"],
  "5": ["w", "m", "v"],
  "6": ["l", "p"],
  "7": ["q", "r"],
  "8": ["b", "f"],
  "9": ["j", "g"],
};

const LETTER_TO_DIGIT = Object.entries(DIGIT_TO_LETTERS).reduce((acc, [digit, letters]) => {
  for (const letter of letters) acc[letter] = digit;
  return acc;
}, {});

const BASE_WORDS = [
  { word: "电脑", initials: "dn", category: "物品词", concreteness: 95 },
  { word: "电话", initials: "dh", category: "物品词", concreteness: 90 },
  { word: "电扇", initials: "ds", category: "物品词", concreteness: 90 },
  { word: "茶壶", initials: "ch", category: "物品词", concreteness: 92 },
  { word: "灯泡", initials: "dp", category: "物品词", concreteness: 93 },
  { word: "短裤", initials: "dk", category: "物品词", concreteness: 88 },
  { word: "耳机", initials: "ej", category: "物品词", concreteness: 92 },
  { word: "耳塞", initials: "es", category: "物品词", concreteness: 89 },
  { word: "围巾", initials: "wj", category: "物品词", concreteness: 88 },
  { word: "毛笔", initials: "mb", category: "物品词", concreteness: 90 },
  { word: "木门", initials: "mm", category: "物品词", concreteness: 89 },
  { word: "雨伞", initials: "ys", category: "物品词", concreteness: 91 },
  { word: "牙刷", initials: "ys", category: "物品词", concreteness: 92 },
  { word: "沙发", initials: "sf", category: "物品词", concreteness: 94 },
  { word: "餐桌", initials: "cz", category: "物品词", concreteness: 91 },
  { word: "纸箱", initials: "zx", category: "物品词", concreteness: 90 },
  { word: "竹椅", initials: "zy", category: "物品词", concreteness: 89 },
  { word: "玻璃杯", initials: "blb", category: "物品词", concreteness: 94 },
  { word: "保温杯", initials: "bwb", category: "物品词", concreteness: 93 },

  { word: "公园", initials: "gy", category: "地点词", concreteness: 95 },
  { word: "广场", initials: "gc", category: "地点词", concreteness: 90 },
  { word: "车站", initials: "cz", category: "地点词", concreteness: 89 },
  { word: "菜场", initials: "cc", category: "地点词", concreteness: 90 },
  { word: "超市", initials: "cs", category: "地点词", concreteness: 92 },
  { word: "学校", initials: "xx", category: "地点词", concreteness: 92 },
  { word: "博物馆", initials: "bwg", category: "地点词", concreteness: 94 },
  { word: "电影院", initials: "dyy", category: "地点词", concreteness: 91 },
  { word: "图书馆", initials: "tsg", category: "地点词", concreteness: 93 },
  { word: "火车站", initials: "hcz", category: "地点词", concreteness: 96 },
  { word: "植物园", initials: "zwy", category: "地点词", concreteness: 93 },
  { word: "便利店", initials: "bld", category: "地点词", concreteness: 89 },
  { word: "游乐园", initials: "yly", category: "地点词", concreteness: 93 },
  { word: "幼儿园", initials: "yey", category: "地点词", concreteness: 91 },

  { word: "白鹅", initials: "be", category: "动物词", concreteness: 97 },
  { word: "海牛", initials: "hn", category: "动物词", concreteness: 97 },
  { word: "鳄鱼", initials: "ey", category: "动物词", concreteness: 97 },
  { word: "老虎", initials: "lh", category: "动物词", concreteness: 98 },
  { word: "猎豹", initials: "lb", category: "动物词", concreteness: 97 },
  { word: "河马", initials: "hm", category: "动物词", concreteness: 97 },
  { word: "乌龟", initials: "wg", category: "动物词", concreteness: 97 },
  { word: "绵羊", initials: "my", category: "动物词", concreteness: 96 },
  { word: "猫头鹰", initials: "mty", category: "动物词", concreteness: 95 },
  { word: "啄木鸟", initials: "zmn", category: "动物词", concreteness: 95 },
];

const IME_3CHAR_MAP = window.IME_3CHAR_MAP || {};

const FUNCTION_WORD_CHARS = new Set([
  "的",
  "了",
  "着",
  "在",
  "对",
  "把",
  "被",
  "给",
  "向",
  "与",
  "及",
  "并",
  "而",
  "又",
  "更",
  "最",
  "很",
  "太",
  "都",
  "还",
  "也",
  "就",
  "再",
  "已",
]);

const ABSTRACT_PREFIX = [
  "我",
  "你",
  "他",
  "她",
  "它",
  "们",
  "这",
  "那",
  "其",
  "该",
  "此",
  "本",
  "为",
  "将",
  "需",
  "要",
  "可",
  "能",
];

const NOUNISH_TAIL = new Set([
  "杯",
  "包",
  "笔",
  "伞",
  "帽",
  "鞋",
  "箱",
  "门",
  "灯",
  "桌",
  "椅",
  "锅",
  "碗",
  "盘",
  "镜",
  "炉",
  "袋",
  "机",
  "柜",
  "壶",
  "店",
  "馆",
  "园",
  "站",
  "区",
  "市",
  "路",
  "街",
  "桥",
  "河",
  "湾",
  "港",
  "村",
  "县",
  "山",
  "湖",
  "猫",
  "狗",
  "鱼",
  "鸟",
  "虎",
  "牛",
  "马",
  "羊",
  "兔",
  "狼",
  "鹅",
  "鸭",
  "蛇",
  "豹",
  "鹿",
]);

const ABSTRACT_PATTERNS = [
  "自己",
  "可以",
  "为了",
  "以及",
  "进行",
  "实现",
  "提高",
  "有关",
  "关于",
  "成为",
  "作为",
  "一种",
  "一些",
  "已经",
  "正在",
  "不会",
  "不能",
  "如果",
  "因为",
  "所以",
];

function concretenessBonus(word) {
  let score = 0;
  const last = word[word.length - 1];
  if (NOUNISH_TAIL.has(last)) score += 2;
  if (ABSTRACT_PREFIX.includes(word[0])) score -= 1;
  for (const ch of word) {
    if (FUNCTION_WORD_CHARS.has(ch)) score -= 1;
  }
  for (const p of ABSTRACT_PATTERNS) {
    if (word.includes(p)) score -= 2;
  }
  return score;
}

function isConcreteCandidate(item) {
  if (!item || !item.word || item.word.length !== 3) return false;
  return concretenessBonus(item.word) >= 1;
}

function isStrictNounItem(item) {
  if (!item || !item.word) return false;
  const word = item.word;
  if (word.length < 2) return false;

  for (const p of ABSTRACT_PATTERNS) {
    if (word.includes(p)) return false;
  }
  for (const ch of word) {
    if (FUNCTION_WORD_CHARS.has(ch)) return false;
  }
  if (ABSTRACT_PREFIX.includes(word[0])) return false;

  const tail = word[word.length - 1];
  const byTail = NOUNISH_TAIL.has(tail);
  const byCategory = item.category === "地点词" || item.category === "动物词";
  const byScore = concretenessBonus(word) >= 2;
  return byTail || byCategory || byScore;
}

function getImeDynamicScore(item, digits) {
  const tail = item.word[item.word.length - 1];
  let score = (item.score || 0) + Math.log10((item.weight || 0) + 10) * 0.35;
  if (tail === "市") score -= 2.2;
  if ((tail === "市" || tail === "区" || tail === "县") && (item.weight || 0) < 5000) score -= 2.8;
  if (/^[\p{Unified_Ideograph}]{2}区$/u.test(item.word) && (item.weight || 0) < 8000) score -= 1.8;
  if (/^[\p{Unified_Ideograph}]{2}县$/u.test(item.word) && (item.weight || 0) < 12000) score -= 2.1;
  if (/^[\p{Unified_Ideograph}]{2}市$/u.test(item.word) && (item.weight || 0) < 15000) score -= 1.9;
  if ((tail === "站" || tail === "河" || tail === "桥") && (item.weight || 0) < 5000) score -= 2.4;
  if (/^[\p{Unified_Ideograph}]{2}(站|河|桥)$/u.test(item.word) && (item.weight || 0) < 12000) score -= 1.7;
  if ((tail === "路" || tail === "山") && (item.weight || 0) < 5000) score -= 1.9;
  if (/^[\p{Unified_Ideograph}]{2}(路|山)$/u.test(item.word) && (item.weight || 0) < 15000) score -= 1.5;
  if (/^[\p{Unified_Ideograph}]{2}路$/u.test(item.word) && (item.weight || 0) < 12000) score -= 1.3;
  if (/^[\p{Unified_Ideograph}]{2}山$/u.test(item.word) && (item.weight || 0) < 18000) score -= 1.8;
  if (digits.endsWith("3") && tail === "市") score -= 4.2;
  if (/^[\p{Unified_Ideograph}]{2}市$/u.test(item.word)) score -= 1.2;
  return score;
}

function buildThreeDigitCandidates(digits, count = 9) {
  const items = [...(IME_3CHAR_MAP[digits] || [])].sort(
    (a, b) => getImeDynamicScore(b, digits) - getImeDynamicScore(a, digits),
  );
  const out = [];
  const usedWord = new Set();
  const usedInitials = new Set();
  const tailCounts = new Map();
  const cityCap = digits.endsWith("3") ? 1 : 2;
  const tailCap = 3;

  const canUseItem = (item, allowTailRelax = false) => {
    const tail = item.word[item.word.length - 1];
    const cityCount = tailCounts.get("市") || 0;
    const currentTailCount = tailCounts.get(tail) || 0;
    if (tail === "市" && cityCount >= cityCap) return false;
    if (!allowTailRelax && currentTailCount >= tailCap) return false;
    return true;
  };

  const pushItem = (item) => {
    const tail = item.word[item.word.length - 1];
    tailCounts.set(tail, (tailCounts.get(tail) || 0) + 1);
    usedWord.add(item.word);
    usedInitials.add(item.initials);
    out.push(item);
  };

  // 第一轮：具象名词优先 + initials 去重
  for (const item of items) {
    if (out.length >= count) break;
    if (!isConcreteCandidate(item)) continue;
    if (usedWord.has(item.word) || usedInitials.has(item.initials)) continue;
    if (!wordMatchesDigits(item.initials, digits)) continue;
    if (!canUseItem(item)) continue;
    pushItem(item);
  }

  // 第二轮：具象名词优先，放宽 initials 去重
  for (const item of items) {
    if (out.length >= count) break;
    if (!isConcreteCandidate(item)) continue;
    if (usedWord.has(item.word)) continue;
    if (!wordMatchesDigits(item.initials, digits)) continue;
    if (!canUseItem(item)) continue;
    pushItem(item);
  }

  // 第三轮：兜底，允许非具象词，避免无结果
  for (const item of items) {
    if (out.length >= count) break;
    if (usedWord.has(item.word) || usedInitials.has(item.initials)) continue;
    if (!wordMatchesDigits(item.initials, digits)) continue;
    if (!canUseItem(item)) continue;
    pushItem(item);
  }

  // 兜底补齐：放宽尾字多样性限制，但仍限制“市”出现频率
  for (const item of items) {
    if (out.length >= count) break;
    if (usedWord.has(item.word)) continue;
    if (!wordMatchesDigits(item.initials, digits)) continue;
    if (!canUseItem(item, true)) continue;
    const tail = item.word[item.word.length - 1];
    tailCounts.set(tail, (tailCounts.get(tail) || 0) + 1);
    usedWord.add(item.word);
    out.push(item);
  }

  return out;
}

function buildThreeDigitLexicon() {
  const out = [];
  for (const list of Object.values(IME_3CHAR_MAP)) {
    for (const item of list) {
      out.push(item);
    }
  }
  return out;
}

const THREE_DIGIT_WORDS = buildThreeDigitLexicon();
const WORDS = [...BASE_WORDS, ...THREE_DIGIT_WORDS];

const STORE_KEY = "vocab_collections_v1";
const categories = ["物品词", "地点词", "动物词"];

const dom = {
  digitInput: document.getElementById("digitInput"),
  categoryFilter: document.getElementById("categoryFilter"),
  strictNounOnly: document.getElementById("strictNounOnly"),
  generateBtn: document.getElementById("generateBtn"),
  generateSummary: document.getElementById("generateSummary"),
  generateList: document.getElementById("generateList"),

  initialInput: document.getElementById("initialInput"),
  convertInitialBtn: document.getElementById("convertInitialBtn"),
  initialOutput: document.getElementById("initialOutput"),

  wordInput: document.getElementById("wordInput"),
  lookupWordBtn: document.getElementById("lookupWordBtn"),
  wordOutput: document.getElementById("wordOutput"),

  collections: document.getElementById("collections"),
};

function validateDigits(value) {
  return /^\d+$/.test(value);
}

function normalizeDigitsInput(value) {
  return value
    .trim()
    .replace(/\s+/g, "")
    .replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 65248));
}

function countPatternTotal(digits) {
  let total = 1n;
  for (const d of digits) {
    total *= BigInt(DIGIT_TO_LETTERS[d].length);
  }
  return total;
}

function formatBigInt(n) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function wordMatchesDigits(initials, digits) {
  if (initials.length !== digits.length) return false;
  for (let i = 0; i < digits.length; i += 1) {
    const d = digits[i];
    const letter = initials[i];
    if (!DIGIT_TO_LETTERS[d].includes(letter)) return false;
  }
  return true;
}

function generateInitialPatternPreview(digits, limit = 18) {
  const out = [];
  const groups = digits.split("").map((d) => DIGIT_TO_LETTERS[d]);

  function dfs(i, path) {
    if (out.length >= limit) return;
    if (i === groups.length) {
      out.push(path);
      return;
    }
    for (const letter of groups[i]) {
      dfs(i + 1, path + letter);
      if (out.length >= limit) return;
    }
  }

  dfs(0, "");
  return out;
}

function rankWords(list) {
  return [...list].sort((a, b) => {
    if (b.concreteness !== a.concreteness) return b.concreteness - a.concreteness;
    if (b.word.length !== a.word.length) return b.word.length - a.word.length;
    return a.word.localeCompare(b.word, "zh-CN");
  });
}

function createStore() {
  const base = {};
  for (const c of categories) base[c] = [];
  return base;
}

function loadStore() {
  const raw = localStorage.getItem(STORE_KEY);
  if (!raw) return createStore();
  try {
    const parsed = JSON.parse(raw);
    const merged = createStore();
    for (const c of categories) {
      if (Array.isArray(parsed[c])) merged[c] = parsed[c];
    }
    return merged;
  } catch {
    return createStore();
  }
}

function saveStore(store) {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

function saveWordToCollection(item) {
  const store = loadStore();
  const targetCategory = categories.includes(item.category) ? item.category : "物品词";
  const exists = store[targetCategory].some((w) => w.word === item.word);
  if (!exists) {
    store[targetCategory].push({
      word: item.word,
      initials: item.initials,
      digit: initialsToDigits(item.initials),
    });
    saveStore(store);
    renderCollections();
  }
}

function removeSavedWord(category, word) {
  const store = loadStore();
  store[category] = store[category].filter((item) => item.word !== word);
  saveStore(store);
  renderCollections();
}

function renderCollections() {
  const store = loadStore();
  dom.collections.innerHTML = "";

  for (const c of categories) {
    const card = document.createElement("div");
    card.className = "collection-card";

    const title = document.createElement("h3");
    title.textContent = `${c}（${store[c].length}）`;
    card.appendChild(title);

    const ul = document.createElement("ul");
    if (!store[c].length) {
      const li = document.createElement("li");
      li.textContent = "暂无收藏";
      ul.appendChild(li);
    } else {
      for (const item of store[c]) {
        const li = document.createElement("li");
        const left = document.createElement("span");
        left.textContent = `${item.word} | ${item.initials} | ${item.digit}`;

        const btn = document.createElement("button");
        btn.className = "btn-small";
        btn.textContent = "删除";
        btn.addEventListener("click", () => removeSavedWord(c, item.word));

        li.appendChild(left);
        li.appendChild(btn);
        ul.appendChild(li);
      }
    }

    card.appendChild(ul);
    dom.collections.appendChild(card);
  }
}

function initialsToDigits(initials) {
  let out = "";
  for (const ch of initials.toLowerCase()) {
    if (!LETTER_TO_DIGIT[ch]) return "(包含未映射字母)";
    out += LETTER_TO_DIGIT[ch];
  }
  return out;
}

function generateWords() {
  const digits = normalizeDigitsInput(dom.digitInput.value);
  const filter = dom.categoryFilter.value;
  const strictNounOnly = dom.strictNounOnly.checked;
  dom.generateList.innerHTML = "";
  dom.digitInput.value = digits;

  if (!validateDigits(digits)) {
    dom.generateSummary.innerHTML = '<span class="text-danger">请输入纯数字（0-9）。</span>';
    return;
  }

  const totalPattern = countPatternTotal(digits);
  let matched = [];

  if (digits.length === 3) {
    const generated = buildThreeDigitCandidates(digits, 9);
    const generatedSet = new Set(generated.map((item) => item.word));
    const extras = rankWords(
      WORDS.filter((item) => wordMatchesDigits(item.initials, digits) && !generatedSet.has(item.word)),
    );
    matched = [...generated, ...extras];
  } else {
    matched = WORDS.filter((item) => wordMatchesDigits(item.initials, digits));
    matched = rankWords(matched);
  }

  if (filter !== "all") {
    matched = matched.filter((item) => item.category === filter);
  }

  if (strictNounOnly) {
    matched = matched.filter((item) => isStrictNounItem(item));
  }

  if (digits.length === 3 && filter === "all") {
    matched = matched.slice(0, 9);
  }

  const strictText = strictNounOnly ? "（严格名词模式）" : "";
  dom.generateSummary.textContent = `共可生成 ${formatBigInt(totalPattern)} 个首字母组合，匹配到 ${matched.length} 个高频词汇${strictText}。`;

  if (!matched.length) {
    const li = document.createElement("li");
    li.className = "result-item";
    const preview = generateInitialPatternPreview(digits).join("、");
    li.innerHTML = `<div><strong>当前词库未命中。</strong><div class="meta">首字母组合预览：${preview}</div></div>`;
    dom.generateList.appendChild(li);
    return;
  }

  for (const item of matched) {
    const li = document.createElement("li");
    li.className = "result-item";

    const left = document.createElement("div");
    left.innerHTML = `<strong>${item.word}</strong><div class="meta">${item.category} | 首字母:${item.initials} | 数字:${initialsToDigits(item.initials)} | 具象度:${item.concreteness}</div>`;

    const right = document.createElement("button");
    right.className = "btn-small";
    right.textContent = "收藏";
    right.addEventListener("click", () => saveWordToCollection(item));

    li.appendChild(left);
    li.appendChild(right);
    dom.generateList.appendChild(li);
  }
}

function convertInitials() {
  const initials = dom.initialInput.value.trim().toLowerCase();
  if (!/^[a-z]+$/.test(initials)) {
    dom.initialOutput.innerHTML = '<span class="text-danger">请输入字母（a-z）。</span>';
    return;
  }
  const digits = initialsToDigits(initials);
  if (digits.includes("未映射")) {
    dom.initialOutput.innerHTML = '<span class="text-danger">含未映射字母，无法完整转化。</span>';
    return;
  }

  const matched = rankWords(WORDS.filter((item) => item.initials === initials));
  const names = matched.length ? `；词库词汇：${matched.map((m) => m.word).join("、")}` : "";
  dom.initialOutput.textContent = `${initials} -> ${digits}${names}`;
}

function lookupWord() {
  const word = dom.wordInput.value.trim();
  if (!word) {
    dom.wordOutput.innerHTML = '<span class="text-danger">请输入词语。</span>';
    return;
  }

  const matched = WORDS.find((item) => item.word === word);
  if (!matched) {
    dom.wordOutput.innerHTML = '<span class="text-danger">词库中未找到该词。你可先扩充 WORDS 数据。</span>';
    return;
  }

  dom.wordOutput.textContent = `${matched.word} -> 首字母:${matched.initials} -> 数字:${initialsToDigits(matched.initials)} -> 分类:${matched.category}`;
}

function bindEvents() {
  dom.generateBtn.addEventListener("click", generateWords);
  dom.convertInitialBtn.addEventListener("click", convertInitials);
  dom.lookupWordBtn.addEventListener("click", lookupWord);
  dom.categoryFilter.addEventListener("change", generateWords);
  dom.strictNounOnly.addEventListener("change", generateWords);

  dom.digitInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") generateWords();
  });
  dom.initialInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") convertInitials();
  });
  dom.wordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") lookupWord();
  });
}

bindEvents();
renderCollections();
