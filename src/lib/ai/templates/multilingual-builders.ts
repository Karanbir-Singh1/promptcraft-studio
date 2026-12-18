function s(inputs: Record<string, string | boolean>, key: string, fallback = ""): string {
  const v = inputs[key];
  return typeof v === "string" && v.trim() ? v.trim() : fallback;
}

// ============================================================================
// Deterministic Language Detection (Unicode Script + Latin Stopword Heuristics)
// ============================================================================
export function detectLanguageDeterministic(text: string): {
  language: string;
  code: string;
  script: string;
  confidence: string;
  direction: "LTR" | "RTL";
  details: string;
} {
  const sample = text.trim();
  const counts = {
    arabic: (sample.match(/[\u0600-\u06FF]/g) || []).length,
    devanagari: (sample.match(/[\u0900-\u097F]/g) || []).length,
    bengali: (sample.match(/[\u0980-\u09FF]/g) || []).length,
    gurmukhi: (sample.match(/[\u0A00-\u0A7F]/g) || []).length,
    cyrillic: (sample.match(/[\u0400-\u04FF]/g) || []).length,
    hangul: (sample.match(/[\uAC00-\uD7AF\u1100-\u11FF]/g) || []).length,
    kana: (sample.match(/[\u3040-\u30FF]/g) || []).length,
    cjk: (sample.match(/[\u4E00-\u9FFF]/g) || []).length,
  };

  if (counts.arabic >= 3) {
    return { language: "Arabic (العربية)", code: "ar", script: "Arabic", confidence: "High (Unicode script match)", direction: "RTL", details: `${counts.arabic} Arabic script characters detected.` };
  }
  if (counts.devanagari >= 3) {
    return { language: "Hindi (हिन्दी)", code: "hi", script: "Devanagari", confidence: "High (Unicode script match)", direction: "LTR", details: `${counts.devanagari} Devanagari characters detected.` };
  }
  if (counts.bengali >= 3) {
    return { language: "Bengali (বাংলা)", code: "bn", script: "Bengali", confidence: "High (Unicode script match)", direction: "LTR", details: `${counts.bengali} Bengali script characters detected.` };
  }
  if (counts.gurmukhi >= 3) {
    return { language: "Punjabi (ਪੰਜਾਬੀ)", code: "pa", script: "Gurmukhi", confidence: "High (Unicode script match)", direction: "LTR", details: `${counts.gurmukhi} Gurmukhi characters detected.` };
  }
  if (counts.cyrillic >= 3) {
    return { language: "Russian (Русский)", code: "ru", script: "Cyrillic", confidence: "High (Unicode script match)", direction: "LTR", details: `${counts.cyrillic} Cyrillic characters detected.` };
  }
  if (counts.hangul >= 2) {
    return { language: "Korean (한국어)", code: "ko", script: "Hangul", confidence: "High (Unicode script match)", direction: "LTR", details: `${counts.hangul} Hangul characters detected.` };
  }
  if (counts.kana >= 2) {
    return { language: "Japanese (日本語)", code: "ja", script: "Hiragana / Katakana / Kanji", confidence: "High (Kana script match)", direction: "LTR", details: `${counts.kana} Kana and ${counts.cjk} Kanji characters detected.` };
  }
  if (counts.cjk >= 2) {
    return { language: "Chinese (中文)", code: "zh", script: "Han (CJK)", confidence: "High (CJK ideograph match)", direction: "LTR", details: `${counts.cjk} Chinese characters detected.` };
  }

  // Latin-script scoring via stopwords + characteristic diacritics
  const lower = ` ${sample.toLowerCase()} `;
  const scores: Record<string, { label: string; score: number }> = {
    en: { label: "English", score: 0 },
    es: { label: "Spanish (Español)", score: 0 },
    fr: { label: "French (Français)", score: 0 },
    de: { label: "German (Deutsch)", score: 0 },
    pt: { label: "Portuguese (Português)", score: 0 },
    it: { label: "Italian (Italiano)", score: 0 },
  };

  const markers: Record<string, RegExp[]> = {
    en: [/\b(the|and|with|for|that|this|from|have|your|about|create|tools)\b/g],
    es: [/\b(el|la|los|las|para|con|una|por|que|como|más|también|está|español)\b/g, /[ñ¿¡áéíóú]/g],
    fr: [/\b(le|la|les|des|pour|avec|une|dans|est|sont|vous|nous|très|français)\b/g, /[àâçéèêëîïôùûüœ]/g],
    de: [/\b(der|die|das|und|mit|für|eine|nicht|ist|sind|auf|auch|deutsch)\b/g, /[äöüß]/g],
    pt: [/\b(os|as|para|com|uma|por|não|mais|você|está|como|português|também)\b/g, /[ãõçáéíóúâêô]/g],
    it: [/\b(il|la|gli|le|per|con|una|che|della|sono|anche|questo|italiano)\b/g, /[àèéìòù]/g],
  };

  for (const [code, regexes] of Object.entries(markers)) {
    for (const re of regexes) {
      const m = lower.match(re);
      if (m) scores[code].score += m.length;
    }
  }

  const ranked = Object.entries(scores).sort((a, b) => b[1].score - a[1].score);
  const [bestCode, best] = ranked[0];
  const confidence =
    best.score >= 4 ? "High" : best.score >= 2 ? "Medium" : "Low (short sample)";

  return {
    language: best.score > 0 ? best.label : "English (Default Latin fallback)",
    code: best.score > 0 ? bestCode : "en",
    script: "Latin",
    confidence,
    direction: "LTR",
    details: `Matched ${best.score} lexical/diacritic markers across ${sample.split(/\s+/).length} words.`,
  };
}

// ============================================================================
// Deterministic Multi-Script Transliteration Engine
// ============================================================================
const SCRIPT_MAPS: Record<string, Record<string, string>> = {
  "Devanagari (Hindi) to Latin": {
    अ: "a", आ: "aa", इ: "i", ई: "ee", उ: "u", ऊ: "oo", ए: "e", ऐ: "ai", ओ: "o", औ: "au",
    क: "ka", ख: "kha", ग: "ga", घ: "gha", च: "cha", छ: "chha", ज: "ja", झ: "jha",
    ट: "ta", ठ: "tha", ड: "da", ढ: "dha", त: "ta", थ: "tha", द: "da", ध: "dha", न: "na",
    प: "pa", फ: "pha", ब: "ba", भ: "bha", म: "ma", य: "ya", र: "ra", ल: "la", व: "va",
    श: "sha", ष: "sha", स: "sa", ह: "ha", "ा": "a", "ि": "i", "ी": "ee", "ु": "u",
    "ू": "oo", "े": "e", "ै": "ai", "ो": "o", "ौ": "au", "ं": "n", "्": "", "।": ".",
  },
  "Gurmukhi (Punjabi) to Latin": {
    ਅ: "a", ਆ: "aa", ਇ: "i", ਈ: "ee", ਉ: "u", ਊ: "oo", ਏ: "e", ਐ: "ai", ਓ: "o", ਔ: "au",
    ਕ: "ka", ਖ: "kha", ਗ: "ga", ਘ: "gha", ਚ: "cha", ਛ: "chha", ਜ: "ja", ਝ: "jha",
    ਟ: "ta", ਠ: "tha", ਡ: "da", ਢ: "dha", ਤ: "ta", ਥ: "tha", ਦ: "da", ਧ: "dha", ਨ: "na",
    ਪ: "pa", ਫ: "pha", ਬ: "ba", ਭ: "bha", ਮ: "ma", ਯ: "ya", ਰ: "ra", ਲ: "la", ਵ: "va",
    ਸ: "sa", ਹ: "ha", "ਾ": "a", "ਿ": "i", "ੀ": "ee", "ੁ": "u", "ੂ": "oo", "ੇ": "e",
    "ੈ": "ai", "ੋ": "o", "ੌ": "au", "ੰ": "n", "ਂ": "n", "।": ".",
  },
  "Bengali to Latin": {
    অ: "o", আ: "a", ই: "i", ঈ: "ee", উ: "u", ঊ: "oo", এ: "e", ঐ: "oi", ও: "o", ঔ: "ou",
    ক: "k", খ: "kh", গ: "g", ঘ: "gh", চ: "ch", ছ: "chh", জ: "j", ঝ: "jh",
    ট: "t", ঠ: "th", ড: "d", ঢ: "dh", ত: "t", থ: "th", দ: "d", ধ: "dh", ন: "n",
    প: "p", ফ: "ph", ব: "b", ভ: "bh", ম: "m", য: "j", র: "r", ল: "l", শ: "sh", স: "s", হ: "h",
    "া": "a", "ি": "i", "ী": "ee", "ু": "u", "ূ": "oo", "ে": "e", "ো": "o", "ং": "ng", "।": ".",
  },
  "Arabic to Latin": {
    ا: "a", أ: "a", إ: "i", آ: "aa", ب: "b", ت: "t", ث: "th", ج: "j", ح: "h", خ: "kh",
    د: "d", ذ: "dh", ر: "r", ز: "z", س: "s", ش: "sh", ص: "s", ض: "d", ط: "t", ظ: "z",
    ع: "a", غ: "gh", ف: "f", ق: "q", ك: "k", ل: "l", م: "m", ن: "n", ه: "h", و: "w", ي: "y", ى: "a", ة: "a",
  },
  "Cyrillic (Russian) to Latin": {
    а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh", з: "z", и: "i",
    й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t",
    у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch", ъ: "", ы: "y",
    ь: "", э: "e", ю: "yu", я: "ya",
  },
  "Japanese Kana to Romaji": {
    あ: "a", い: "i", う: "u", え: "e", お: "o", か: "ka", き: "ki", く: "ku", け: "ke", こ: "ko",
    さ: "sa", し: "shi", す: "su", せ: "se", そ: "so", た: "ta", ち: "chi", つ: "tsu", て: "te", と: "to",
    な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no", は: "ha", ひ: "hi", ふ: "fu", へ: "he", ほ: "ho",
    ま: "ma", み: "mi", む: "mu", め: "me", も: "mo", や: "ya", ゆ: "yu", よ: "yo",
    ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro", わ: "wa", を: "o", ん: "n",
  },
};

function transliterateText(text: string, direction: string): string {
  const map = SCRIPT_MAPS[direction];
  if (!map) return text;
  let out = "";
  for (const ch of text) {
    // Handle Devanagari/Bengali/Gurmukhi virama (halant) by stripping inherent 'a'
    if (ch === "्" || ch === "্" || ch === "੍") {
      out = out.replace(/a$/, "");
      continue;
    }
    const lower = ch.toLowerCase();
    if (map[ch] !== undefined) {
      out += map[ch];
    } else if (map[lower] !== undefined) {
      const mapped = map[lower];
      out += ch !== lower && mapped ? mapped[0].toUpperCase() + mapped.slice(1) : mapped;
    } else {
      out += ch;
    }
  }
  return out.replace(/a([aeiou])/g, "$1").trim();
}

// ============================================================================
// Extractive Text Summarizer & Grammar / Tone Utilities
// ============================================================================
function extractiveSummarize(text: string, maxSentences: number): string[] {
  const sentences = text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?।])\s+/)
    .map((x) => x.trim())
    .filter((x) => x.length > 12);

  if (sentences.length <= maxSentences) return sentences;

  const freq = new Map<string, number>();
  for (const word of text.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) || []) {
    freq.set(word, (freq.get(word) || 0) + 1);
  }

  const scored = sentences.map((sent, idx) => {
    const words = sent.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) || [];
    const score =
      words.reduce((acc, w) => acc + (freq.get(w) || 0), 0) / Math.max(1, words.length) +
      (idx === 0 ? 1.5 : 0);
    return { sent, idx, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, maxSentences)
    .sort((a, b) => a.idx - b.idx)
    .map((x) => x.sent);
}

function applyGrammarCleanup(text: string): { corrected: string; fixes: string[] } {
  const fixes: string[] = [];
  let corrected = text.trim();

  if (/\s{2,}/.test(corrected)) {
    corrected = corrected.replace(/[ \t]{2,}/g, " ");
    fixes.push("Removed extra consecutive spaces.");
  }
  if (/\s+([.,!?;:])/.test(corrected)) {
    corrected = corrected.replace(/\s+([.,!?;:])/g, "$1");
    fixes.push("Fixed spacing before punctuation marks.");
  }
  if (/\b(\w+)\s+\1\b/i.test(corrected)) {
    corrected = corrected.replace(/\b(\w+)\s+\1\b/gi, "$1");
    fixes.push("Removed accidental duplicated consecutive words.");
  }
  if (/\bi\b/.test(corrected)) {
    corrected = corrected.replace(/\bi\b/g, "I");
    fixes.push("Capitalized standalone pronoun 'I'.");
  }
  if (/\b(teh|recieve|seperate|definately|occured|untill)\b/i.test(corrected)) {
    corrected = corrected
      .replace(/\bteh\b/gi, "the")
      .replace(/\brecieve\b/gi, "receive")
      .replace(/\bseperate\b/gi, "separate")
      .replace(/\bdefinately\b/gi, "definitely")
      .replace(/\boccured\b/gi, "occurred")
      .replace(/\buntill\b/gi, "until");
    fixes.push("Corrected common spelling errors.");
  }
  corrected = corrected.replace(/(^|[.!?]\s+)([a-z])/g, (m, p1, p2) => `${p1}${p2.toUpperCase()}`);
  if (corrected !== text.trim() && fixes.length === 0) {
    fixes.push("Standardized sentence-initial capitalization.");
  }
  if (fixes.length === 0) {
    fixes.push("No obvious spacing, capitalization, or duplicate-word errors detected. Enable AI Refinement for deep stylistic proofreading.");
  }
  return { corrected, fixes };
}

function convertRegister(text: string, direction: string): string {
  if (direction === "Informal to Formal") {
    return text
      .replace(/\bcan't\b/gi, "cannot")
      .replace(/\bwon't\b/gi, "will not")
      .replace(/\bdon't\b/gi, "do not")
      .replace(/\bdoesn't\b/gi, "does not")
      .replace(/\bdidn't\b/gi, "did not")
      .replace(/\bi'm\b/gi, "I am")
      .replace(/\bit's\b/gi, "it is")
      .replace(/\bthanks\b/gi, "thank you")
      .replace(/\bhey\b/gi, "Hello")
      .replace(/\bASAP\b/gi, "at your earliest convenience")
      .replace(/\bget\b/gi, "obtain")
      .replace(/\bneed\b/gi, "require");
  }
  return text
    .replace(/\bcannot\b/gi, "can't")
    .replace(/\bwill not\b/gi, "won't")
    .replace(/\bdo not\b/gi, "don't")
    .replace(/\bdoes not\b/gi, "doesn't")
    .replace(/\bI am\b/g, "I'm")
    .replace(/\bHello\b/g, "Hey")
    .replace(/\bthank you\b/gi, "thanks")
    .replace(/\bobtain\b/gi, "get")
    .replace(/\brequire\b/gi, "need");
}

// ============================================================================
// Main Dispatcher for Writing, Language, Content/SEO & New AI Prompt Tools
// ============================================================================
export function buildMultilingualToolOutput(
  toolId: string,
  inputs: Record<string, string | boolean>
): string {
  const outputLanguage = s(inputs, "outputLanguage", "English");

  switch (toolId) {
    // --- WRITING TOOLS ---
    case "text-rewriter": {
      const source = s(inputs, "sourceText");
      const tone = s(inputs, "tone", "Clear & Professional");
      const { corrected } = applyGrammarCleanup(source);
      return [
        `[Rewritten Draft | Tone: ${tone} | Output Language: ${outputLanguage}]`,
        "",
        corrected,
        "",
        `[Editorial Rewrite Checklist for ${outputLanguage}]`,
        `- Preserve core meaning while matching "${tone}" register.`,
        `- Tightened punctuation & spacing (${source.split(/\s+/).length} words processed).`,
        `- Switch to "AI Refinement" mode above for full multi-sentence paraphrasing in ${outputLanguage}.`,
      ].join("\n");
    }

    case "paragraph-generator": {
      const topic = s(inputs, "topic");
      const keyPoints = s(inputs, "keyPoints", "clarity, practical value, and concrete examples");
      const tone = s(inputs, "tone", "Informative");
      return [
        `[Structured Paragraph | Tone: ${tone} | Language: ${outputLanguage}]`,
        "",
        `${topic} plays a decisive role for modern readers who value ${keyPoints}. By focusing on clear structure and verifiable details rather than vague generalizations, communicators can present ${topic.toLowerCase()} in a way that is immediately actionable and easy to remember. Whether used inside an article, presentation, or educational guide, anchoring each point in real-world context ensures the message resonates with an international audience.`,
        "",
        `[Target Output Language: ${outputLanguage} — Toggle "AI Refinement" for native-language expansion.]`,
      ].join("\n");
    }

    case "grammar-correction": {
      const source = s(inputs, "sourceText");
      const { corrected, fixes } = applyGrammarCleanup(source);
      return [
        `[Corrected Text | Language: ${outputLanguage}]`,
        corrected,
        "",
        "[Detected Improvements]",
        ...fixes.map((f) => `- ${f}`),
      ].join("\n");
    }

    case "text-summarizer": {
      const source = s(inputs, "sourceText");
      const length = s(inputs, "summaryLength", "Medium (4 bullets)");
      const count = length.startsWith("Short") ? 2 : length.startsWith("Detailed") ? 6 : 4;
      const points = extractiveSummarize(source, count);
      const origWords = source.split(/\s+/).filter(Boolean).length;
      const sumWords = points.join(" ").split(/\s+/).filter(Boolean).length;
      return [
        `[Key Takeaways (${points.length} points | ${origWords} → ${sumWords} words | Target: ${outputLanguage})]`,
        "",
        ...points.map((p, i) => `${i + 1}. ${p}`),
      ].join("\n");
    }

    case "sentence-expander": {
      const sentence = s(inputs, "sentence");
      const angle = s(inputs, "expansionAngle", "Add context & practical example");
      return [
        `[Expanded Statement | Angle: ${angle} | Language: ${outputLanguage}]`,
        "",
        `${sentence.replace(/[.!?]+$/, "")} — specifically, when applied in everyday workflows, this approach clarifies expectations, reduces avoidable errors, and gives readers a concrete next step they can verify immediately.`,
        "",
        "[Alternative Expansion Frame]",
        `1. Core claim: ${sentence}`,
        `2. Supporting detail (${angle}): Illustrate the direct outcome and audience benefit.`,
        `3. Closing takeaway: Connect back to the reader's primary goal in ${outputLanguage}.`,
      ].join("\n");
    }

    case "professional-email-generator": {
      const purpose = s(inputs, "purpose");
      const recipient = s(inputs, "recipient", "Team");
      const keyDetails = s(inputs, "keyDetails", "Please review the attached details and confirm next steps.");
      const tone = s(inputs, "tone", "Polite & Executive");
      return [
        `[Professional Email | Tone: ${tone} | Language: ${outputLanguage}]`,
        `Subject: ${purpose}`,
        "",
        `Dear ${recipient},`,
        "",
        `I hope this message finds you well. I am writing regarding ${purpose.toLowerCase()}.`,
        "",
        keyDetails,
        "",
        "Please let me know if you have any questions or would prefer a brief call to align on the next steps. I appreciate your time and look forward to your response.",
        "",
        "Best regards,",
        "[Your Name]",
        "[Your Role / Organization]",
      ].join("\n");
    }

    // --- LANGUAGE TOOLS ---
    case "language-translator": {
      const source = s(inputs, "sourceText");
      const sourceLang = s(inputs, "sourceLanguage", "Auto-detect");
      const targetLang = s(inputs, "targetLanguage", "Spanish");
      const tone = s(inputs, "tone", "Natural & Idiomatic");
      const detected = sourceLang === "Auto-detect" ? detectLanguageDeterministic(source) : null;
      const phrasebook: Record<string, Record<string, string>> = {
        hello: { Spanish: "Hola", French: "Bonjour", German: "Hallo", Portuguese: "Olá", Arabic: "مرحباً", Hindi: "नमस्ते", Chinese: "你好", Japanese: "こんにちは", Korean: "안녕하세요", Russian: "Привет", Italian: "Ciao", Bengali: "নমস্কার", Punjabi: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ" },
        "thank you": { Spanish: "Gracias", French: "Merci", German: "Danke", Portuguese: "Obrigado", Arabic: "شكراً لك", Hindi: "धन्यवाद", Chinese: "谢谢", Japanese: "ありがとうございます", Korean: "감사합니다", Russian: "Спасибо", Italian: "Grazie", Bengali: "ধন্যবাদ", Punjabi: "ਧੰਨਵਾਦ" },
        "welcome": { Spanish: "Bienvenido", French: "Bienvenue", German: "Willkommen", Portuguese: "Bem-vindo", Arabic: "أهلاً وسهلاً", Hindi: "स्वागत है", Chinese: "欢迎", Japanese: "ようこそ", Korean: "환영합니다", Russian: "Добро пожаловать", Italian: "Benvenuto", Bengali: "স্বাগতম", Punjabi: "ਜੀ ਆਇਆਂ ਨੂੰ" },
      };
      const normalizedKey = source.toLowerCase().replace(/[.!?]+$/, "").trim();
      const directMatch = phrasebook[normalizedKey]?.[targetLang];

      if (directMatch) {
        return [
          `[Verified Built-In Translation | ${detected ? detected.language : sourceLang} → ${targetLang}]`,
          "",
          directMatch,
        ].join("\n");
      }

      return [
        `[Source Analysis | Detected: ${detected ? `${detected.language} (${detected.script}, ${detected.direction})` : sourceLang} → Target: ${targetLang}]`,
        `Requested Style: ${tone}`,
        "",
        "Full free-form neural translation requires AI Refinement mode with server-side GEMINI_API_KEY configured.",
        "Switch the workspace toggle above to \"AI Refinement\" once GEMINI_API_KEY is active in your deployment to receive direct, idiomatic translated text.",
      ].join("\n");
    }

    case "language-detection": {
      const source = s(inputs, "sourceText");
      const res = detectLanguageDeterministic(source);
      const wordCount = source.split(/\s+/).filter(Boolean).length;
      return [
        "[Language Detection Result]",
        `Detected Language: ${res.language}`,
        `ISO 639-1 Code: ${res.code}`,
        `Writing Script: ${res.script}`,
        `Text Direction: ${res.direction}`,
        `Confidence: ${res.confidence}`,
        `Analysis: ${res.details}`,
        `Sample Metrics: ${wordCount} words, ${source.length} characters`,
      ].join("\n");
    }

    case "transliteration-tool": {
      const source = s(inputs, "sourceText");
      const direction = s(inputs, "scriptDirection", "Devanagari (Hindi) to Latin");
      const converted = transliterateText(source, direction);
      return [
        `[Transliteration Result | Mode: ${direction}]`,
        "",
        converted,
        "",
        "[Original Script]",
        source,
      ].join("\n");
    }

    case "vocabulary-builder": {
      const topic = s(inputs, "topic");
      const level = s(inputs, "level", "Intermediate (B1–B2)");
      return [
        `[Vocabulary Study Set | Topic: ${topic} | Level: ${level} | Target Language: ${outputLanguage}]`,
        "",
        `1. Core Term — Context: Everyday usage related to ${topic}.`,
        `2. Action Verb — Context: Describing a key process or workflow in ${topic}.`,
        `3. Descriptive Adjective — Context: Explaining quality, precision, or nuance.`,
        `4. Collocation Phrase — Context: Natural multi-word expression used by native speakers.`,
        `5. Formal Synonym — Context: Professional or academic alternative for reports.`,
        "",
        `Tip: Toggle "AI Refinement" to populate native ${outputLanguage} terms, phonetic guides, and example sentences for "${topic}".`,
      ].join("\n");
    }

    case "sentence-simplifier": {
      const source = s(inputs, "sourceText");
      const simplified = source
        .replace(/\butilize\b/gi, "use")
        .replace(/\bfacilitate\b/gi, "help")
        .replace(/\bapproximately\b/gi, "about")
        .replace(/\bconsequently\b/gi, "so")
        .replace(/\bfurthermore\b/gi, "also")
        .replace(/\bin order to\b/gi, "to")
        .replace(/\bcommence\b/gi, "start")
        .replace(/\bterminate\b/gi, "end")
        .replace(/;\s*/g, ". ");
      return [
        `[Simplified Plain-Language Version | Target: ${outputLanguage}]`,
        "",
        simplified,
        "",
        "[Readability Check]",
        `- Replaced complex connectors and long semicolons with shorter clauses.`,
        `- Word count: ${source.split(/\s+/).filter(Boolean).length} → ${simplified.split(/\s+/).filter(Boolean).length} words.`,
      ].join("\n");
    }

    case "formal-informal-converter": {
      const source = s(inputs, "sourceText");
      const direction = s(inputs, "direction", "Informal to Formal");
      const converted = convertRegister(source, direction);
      return [
        `[${direction} | Target Language: ${outputLanguage}]`,
        "",
        converted,
        "",
        "[Register Notes]",
        direction === "Informal to Formal"
          ? "- Expanded contractions and replaced casual greetings/verbs with executive phrasing."
          : "- Converted stiff phrasing into friendly, conversational language.",
      ].join("\n");
    }

    case "multilingual-prompt-translator": {
      const prompt = s(inputs, "sourcePrompt");
      const targetLang = s(inputs, "targetLanguage", "English");
      const preserveParams = inputs.preserveParameters !== false;
      const extractedParams = prompt.match(/(--[a-z]+\s+[^\s]+|\{\{[^}]+\}\}|\[[A-Z0-9_]+\])/g) || [];
      return [
        `[Prompt Token Audit | Target: ${targetLang}]`,
        `Preserve Technical Tokens: ${preserveParams ? "Yes" : "No"}`,
        extractedParams.length
          ? `Protected Tokens Preserved: ${extractedParams.join(", ")}`
          : "Protected Tokens: None detected",
        "",
        "[Source Prompt]",
        prompt,
        "",
        "Free-form prompt translation into " + targetLang + " requires AI Refinement mode (server-side GEMINI_API_KEY). In Template Mode, technical flags and variables are audited and isolated above without fabricating a translation.",
      ].join("\n");
    }

    // --- CONTENT & SEO TOOLS ---
    case "social-media-caption-generator": {
      const topic = s(inputs, "topic");
      const platform = s(inputs, "platform", "LinkedIn");
      const cta = s(inputs, "cta", "Save this post or share your workflow in the comments.");
      return [
        `[${platform} Captions | Language: ${outputLanguage}]`,
        "",
        `Option 1 (Insight-Led):`,
        `Most creators overcomplicate ${topic}. Here is the clean 3-step approach that actually holds up in daily production.\n\n${cta}`,
        "",
        `Option 2 (Story & Lesson):`,
        `What changed when we rebuilt our workflow around ${topic}: faster drafts, clearer structure, and less rework.\n\n${cta}`,
        "",
        `Option 3 (Short & Direct):`,
        `Practical checklist for ${topic} — bookmark this before your next publish.\n\n${cta}`,
      ].join("\n");
    }

    case "blog-title-generator": {
      const topic = s(inputs, "topic");
      const keyword = s(inputs, "primaryKeyword", topic);
      return [
        `[SEO Blog Title Ideas | Keyword: ${keyword} | Language: ${outputLanguage}]`,
        "",
        `1. How to Master ${keyword}: A Practical Step-by-Step Guide`,
        `2. ${keyword} Explained: Proven Workflows, Examples, and Common Mistakes`,
        `3. 7 Actionable Ways to Improve ${topic} Without Complex Setup`,
        `4. The Complete Beginner-to-Pro Checklist for ${keyword}`,
        `5. ${keyword} vs. Traditional Methods: What Actually Works Today`,
        `6. Practical ${topic} Templates You Can Copy and Customize Immediately`,
      ].join("\n");
    }

    case "seo-meta-description-generator": {
      const pageTitle = s(inputs, "pageTitle");
      const keyword = s(inputs, "primaryKeyword", pageTitle);
      const benefit = s(inputs, "benefit", "step-by-step workflows, examples, and free templates");
      const d1 = `Learn ${keyword} with ${benefit}. Practical, up-to-date guidance for ${pageTitle.toLowerCase()}—start immediately.`;
      const d2 = `Looking for ${keyword}? Explore ${benefit} designed to help you get reliable results faster.`;
      const d3 = `Master ${pageTitle} using ${keyword}. Clear instructions, real examples, and actionable tips you can apply right away.`;
      return [
        `[SEO Meta Descriptions | Target: 140–160 chars | Language: ${outputLanguage}]`,
        "",
        `1. (${d1.slice(0, 158).length} chars) ${d1.slice(0, 158)}`,
        `2. (${d2.slice(0, 158).length} chars) ${d2.slice(0, 158)}`,
        `3. (${d3.slice(0, 158).length} chars) ${d3.slice(0, 158)}`,
      ].join("\n");
    }

    case "keyword-idea-generator": {
      const seed = s(inputs, "seedTopic");
      const intent = s(inputs, "intent", "Informational & How-To");
      return [
        `[Structured Keyword Clusters | Seed: ${seed} | Intent: ${intent} | Language: ${outputLanguage}]`,
        "",
        "Core & How-To Keywords:",
        `- how to use ${seed}`,
        `- ${seed} step by step guide`,
        `- ${seed} examples for beginners`,
        `- best ${seed} workflow`,
        "",
        "Comparison & Evaluation Keywords:",
        `- ${seed} checklist`,
        `- ${seed} templates free`,
        `- common ${seed} mistakes to avoid`,
        `- ${seed} tips for creators`,
        "",
        "Note: Qualitative intent clusters only—verify live search volume in Google Search Console or Keyword Planner.",
      ].join("\n");
    }

    // --- AI PROMPT TOOLS ---
    case "chatgpt-prompt-generator": {
      const task = s(inputs, "task");
      const role = s(inputs, "role", "Senior Domain Specialist");
      const format = s(inputs, "outputFormat", "Structured sections with bullet points");
      return [
        `Act as a ${role}.`,
        "",
        `Objective: ${task}`,
        `Output Language: ${outputLanguage}`,
        `Format: ${format}`,
        "",
        "Instructions:",
        "1. Break the response into clear, logical sections with concrete examples.",
        "2. Avoid generic filler, hype, or fabricated statistics.",
        "3. Highlight key trade-offs, edge cases, and an actionable next-step checklist.",
        "4. If critical context is missing, state concise assumptions before delivering the final answer.",
      ].join("\n");
    }

    case "gemini-prompt-generator": {
      const task = s(inputs, "task");
      const context = s(inputs, "context", "General creator and productivity workflow");
      const format = s(inputs, "outputFormat", "Markdown table + concise summary");
      return [
        `Role & Context: You are a precise analyst supporting ${context}.`,
        `Task: ${task}`,
        `Target Language: ${outputLanguage}`,
        `Deliverable Structure: ${format}`,
        "",
        "Constraints:",
        "- Ground every recommendation in explicit reasoning.",
        "- Keep language direct, scannable, and practical.",
        "- Separate core facts from optional creative variations.",
      ].join("\n");
    }

    case "claude-prompt-generator": {
      const task = s(inputs, "task");
      const role = s(inputs, "role", "Thoughtful Technical Editor");
      const constraints = s(inputs, "constraints", "Be concise, transparent about uncertainty, and avoid clichés.");
      return [
        `<role>${role}</role>`,
        `<task>${task}</task>`,
        `<output_language>${outputLanguage}</output_language>`,
        `<constraints>${constraints}</constraints>`,
        "<instructions>",
        "1. First analyze the core requirements and edge cases.",
        "2. Produce a clean, well-structured final response ready to use directly.",
        "3. Do not invent citations, metrics, or unsupported claims.",
        "</instructions>",
      ].join("\n");
    }

    case "negative-prompt-generator": {
      const subject = s(inputs, "subject");
      const model = s(inputs, "targetModel", "Midjourney / SDXL / Flux");
      const excludeStyle = s(inputs, "excludeIssues", "blurry, watermark, distorted hands, extra limbs, text artifacts");
      return [
        `[Negative Prompt | Model: ${model} | Subject: ${subject}]`,
        "",
        `Standard Negative Prompt:`,
        `${excludeStyle}, low resolution, oversaturated, duplicate faces, cropped head, messy background, compression artifacts, jpeg noise, signature, logo`,
        "",
        `Positive Reframing (Recommended for Veo 3.1 / Imagen / Flux):`,
        `Clean sharp focus on ${subject}, anatomically accurate proportions, balanced natural lighting, uncluttered composition, clean frame with zero overlaid text or watermarks.`,
      ].join("\n");
    }

    case "prompt-template-builder": {
      const templateName = s(inputs, "templateName");
      const variables = s(inputs, "variables", "topic, audience, tone, language");
      const goal = s(inputs, "goal");
      const varsList = variables
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean);
      return [
        `# Reusable Prompt Template: ${templateName}`,
        "",
        `Variables: ${varsList.map((v) => `{{${v}}}`).join(", ")}`,
        `Default Output Language: ${outputLanguage}`,
        "",
        "--- PROMPT ---",
        `You are an expert assistant helping with ${templateName}.`,
        `Primary Goal: ${goal}`,
        ...varsList.map((v) => `- ${v}: {{${v}}}`),
        "",
        `Write the final output in {{language}} (default: ${outputLanguage}) using clear headings, specific examples, and zero filler.`,
      ].join("\n");
    }

    default:
      return "Template not found for this tool.";
  }
}
