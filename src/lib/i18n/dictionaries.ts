import type { AppLocale } from "./config";

export interface LocaleDictionary {
  nav: {
    home: string;
    allTools: string;
    promptTools: string;
    writingLanguage: string;
    videoTools: string;
    youtubeTools: string;
    guides: string;
    about: string;
    searchPlaceholder: string;
    searchButton: string;
    selectLanguage: string;
    searchLanguage: string;
  };
  hub: {
    badge: string;
    h1: string;
    subtitle: string;
    seoTitle: string;
    seoDescription: string;
    browseAllCta: string;
    tryTranslatorCta: string;
    writingSectionTitle: string;
    writingSectionSubtitle: string;
    languageSectionTitle: string;
    languageSectionSubtitle: string;
    promptSectionTitle: string;
    promptSectionSubtitle: string;
    contentSectionTitle: string;
    contentSectionSubtitle: string;
    guidesSectionTitle: string;
    allGuidesLink: string;
    whyTitle: string;
    whyBody: string;
    openWorkspace: string;
  };
  footer: {
    creatorTools: string;
    guidesWorkflows: string;
    companyPolicies: string;
    contactLabel: string;
  };
}

export const DICTIONARIES: Record<AppLocale, LocaleDictionary> = {
  en: {
    nav: {
      home: "Home",
      allTools: "All Tools",
      promptTools: "Prompt Tools",
      writingLanguage: "Writing & Language",
      videoTools: "Video Tools",
      youtubeTools: "YouTube Tools",
      guides: "Guides",
      about: "About",
      searchPlaceholder: "Search tools...",
      searchButton: "Search",
      selectLanguage: "Select language",
      searchLanguage: "Search language...",
    },
    hub: {
      badge: "Multilingual AI Creator Platform",
      h1: "Free AI Tools for Content Creators",
      subtitle:
        "Create better prompts, video scripts, writing drafts, translations, and YouTube content in 14 languages.",
      seoTitle: "Free AI Tools for Content Creators | PromptCraft Studio",
      seoDescription:
        "Create better prompts, video scripts, translations, writing drafts, and YouTube content with free multilingual AI creator tools.",
      browseAllCta: "Browse All Tools",
      tryTranslatorCta: "Open Language Translator",
      writingSectionTitle: "AI Writing Tools",
      writingSectionSubtitle:
        "Rewrite, summarize, expand, check grammar, and draft professional emails in any supported language.",
      languageSectionTitle: "Language & Translation Tools",
      languageSectionSubtitle:
        "Translate text and prompts, detect languages, transliterate scripts, and adjust formality with precision.",
      promptSectionTitle: "AI Prompt Engineering Tools",
      promptSectionSubtitle:
        "Structured prompt builders for ChatGPT, Gemini, Claude, Midjourney, Google Flow, and Veo 3.1.",
      contentSectionTitle: "Content & SEO Creation Tools",
      contentSectionSubtitle:
        "Generate YouTube titles, descriptions, social captions, blog titles, meta descriptions, and keyword ideas.",
      guidesSectionTitle: "Practical Creator Guides",
      allGuidesLink: "All Guides",
      whyTitle: "Built for Global Multilingual Creators",
      whyBody:
        "Every PromptCraft workspace runs instantly in structured Template Mode without registration and supports optional Gemini AI refinement across 14 international languages.",
      openWorkspace: "Open workspace",
    },
    footer: {
      creatorTools: "Creator Tools",
      guidesWorkflows: "Guides & Workflows",
      companyPolicies: "Company & Policies",
      contactLabel: "Contact:",
    },
  },
  hi: {
    nav: {
      home: "होम",
      allTools: "सभी टूल्स",
      promptTools: "प्रॉम्प्ट टूल्स",
      writingLanguage: "लेखन व भाषा",
      videoTools: "वीडियो टूल्स",
      youtubeTools: "YouTube टूल्स",
      guides: "गाइड्स",
      about: "हमारे बारे में",
      searchPlaceholder: "टूल खोजें...",
      searchButton: "खोजें",
      selectLanguage: "भाषा चुनें",
      searchLanguage: "भाषा खोजें...",
    },
    hub: {
      badge: "बहुभाषी AI क्रिएटर प्लेटफ़ॉर्म",
      h1: "हिंदी और हिंग्लिश क्रिएटर टूल्स",
      subtitle:
        "देवनागरी हिंदी, हिंग्लिश और 14 अंतर्राष्ट्रीय भाषाओं में YouTube स्क्रिप्ट, प्रॉम्प्ट, अनुवाद और लेखन टूल मुफ्त में उपयोग करें।",
      seoTitle: "हिंदी और हिंग्लिश AI क्रिएटर टूल्स | PromptCraft Studio",
      seoDescription:
        "हिंदी और हिंग्लिश में YouTube स्क्रिप्ट, वॉइस-ओवर, अनुवाद, व्याकरण सुधार और AI वीडियो प्रॉम्प्ट आसानी से बनाएं।",
      browseAllCta: "सभी टूल्स देखें",
      tryTranslatorCta: "भाषा अनुवादक खोलें",
      writingSectionTitle: "AI लेखन टूल्स",
      writingSectionSubtitle:
        "किसी भी भाषा में टेक्स्ट रीराइट, सारांश, व्याकरण सुधार और प्रोफेशनल ईमेल तैयार करें।",
      languageSectionTitle: "भाषा और अनुवाद टूल्स",
      languageSectionSubtitle:
        "टेक्स्ट और प्रॉम्प्ट का अनुवाद करें, भाषा पहचानें, लिप्यंतरण करें और औपचारिकता बदलें।",
      promptSectionTitle: "AI प्रॉम्प्ट इंजीनियरिंग टूल्स",
      promptSectionSubtitle:
        "ChatGPT, Gemini, Claude, Midjourney और Veo 3.1 के लिए संरचित प्रॉम्प्ट बनाएं।",
      contentSectionTitle: "कंटेंट और SEO टूल्स",
      contentSectionSubtitle:
        "YouTube टाइटल, डिस्क्रिप्शन, सोशल कैप्शन, ब्लॉग टाइटल और SEO मेटा डिस्क्रिप्शन बनाएं।",
      guidesSectionTitle: "संबंधित क्रिएटर गाइड्स",
      allGuidesLink: "सभी गाइड्स",
      whyTitle: "वैश्विक और भारतीय क्रिएटर्स के लिए निर्मित",
      whyBody:
        "हर टूल बिना लॉगिन के तुरंत टेम्पलेट मोड में काम करता है और 14 भाषाओं में वैकल्पिक AI सुधार प्रदान करता है।",
      openWorkspace: "टूल खोलें",
    },
    footer: {
      creatorTools: "क्रिएटर टूल्स",
      guidesWorkflows: "गाइड्स और वर्कफ़्लो",
      companyPolicies: "कंपनी और नीतियां",
      contactLabel: "संपर्क:",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      allTools: "Herramientas",
      promptTools: "Prompts IA",
      writingLanguage: "Escritura e Idiomas",
      videoTools: "Video IA",
      youtubeTools: "YouTube",
      guides: "Guías",
      about: "Acerca de",
      searchPlaceholder: "Buscar herramientas...",
      searchButton: "Buscar",
      selectLanguage: "Seleccionar idioma",
      searchLanguage: "Buscar idioma...",
    },
    hub: {
      badge: "Plataforma IA Multilingüe para Creadores",
      h1: "Herramientas de IA Gratuitas en Español",
      subtitle:
        "Crea prompts estructurados para ChatGPT, Gemini y Claude, reescribe textos, traduce prompts, genera guiones de YouTube y optimiza tu contenido SEO en español y 13 idiomas más.",
      seoTitle: "Herramientas de IA Gratuitas en Español | PromptCraft Studio",
      seoDescription:
        "Generadores de prompts para ChatGPT, Gemini, Claude y Veo, traductor multilingüe, corrector gramatical y herramientas gratuitas para creadores en español.",
      browseAllCta: "Ver Todas las Herramientas",
      tryTranslatorCta: "Abrir Traductor de Idiomas",
      writingSectionTitle: "Herramientas de Escritura con IA",
      writingSectionSubtitle:
        "Reescribe textos, resume artículos, corrige gramática, amplía frases y redacta correos profesionales en español.",
      languageSectionTitle: "Herramientas de Idioma y Traducción",
      languageSectionSubtitle:
        "Traduce textos y prompts manteniendo los parámetros técnicos, detecta idiomas y ajusta el tono formal o informal.",
      promptSectionTitle: "Ingeniería de Prompts para IA",
      promptSectionSubtitle:
        "Constructores especializados para ChatGPT, Gemini, Claude, prompts negativos y plantillas reutilizables.",
      contentSectionTitle: "Creación de Contenido y SEO",
      contentSectionSubtitle:
        "Genera títulos de blog, meta descripciones SEO, subtítulos para redes sociales e ideas de palabras clave.",
      guidesSectionTitle: "Guías Prácticas para Creadores",
      allGuidesLink: "Todas las guías",
      whyTitle: "Diseñado para Creadores en Español y Equipos Globales",
      whyBody:
        "Todas las herramientas funcionan al instante sin registro previo, ofrecen plantillas estructuradas gratuitas y permiten seleccionar español u otros 13 idiomas como salida.",
      openWorkspace: "Abrir herramienta",
    },
    footer: {
      creatorTools: "Herramientas",
      guidesWorkflows: "Guías y Flujos",
      companyPolicies: "Empresa y Políticas",
      contactLabel: "Contacto:",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      allTools: "Tous les Outils",
      promptTools: "Prompts IA",
      writingLanguage: "Rédaction & Langues",
      videoTools: "Vidéo IA",
      youtubeTools: "YouTube",
      guides: "Guides",
      about: "À propos",
      searchPlaceholder: "Rechercher un outil...",
      searchButton: "Rechercher",
      selectLanguage: "Choisir la langue",
      searchLanguage: "Rechercher une langue...",
    },
    hub: {
      badge: "Plateforme IA Multilingue pour Créateurs",
      h1: "Outils IA Gratuits en Français pour Créateurs",
      subtitle:
        "Concevez des prompts précis pour ChatGPT, Gemini et Claude, reformulez vos textes, traduisez des prompts et créez du contenu YouTube et SEO en français.",
      seoTitle: "Outils IA Gratuits en Français | PromptCraft Studio",
      seoDescription:
        "Générateurs de prompts ChatGPT, Gemini et Claude, outils de rédaction, traduction multilingue et utilitaires SEO gratuits en français.",
      browseAllCta: "Explorer Tous les Outils",
      tryTranslatorCta: "Ouvrir le Traducteur",
      writingSectionTitle: "Outils de Rédaction IA",
      writingSectionSubtitle:
        "Reformulez, résumez, corrigez la grammaire, développez des phrases et rédigez des e-mails professionnels.",
      languageSectionTitle: "Outils Linguistiques et Traduction",
      languageSectionSubtitle:
        "Traduisez des textes et des prompts, détectez la langue, translittérez et adaptez le registre formel ou familier.",
      promptSectionTitle: "Ingénierie de Prompts IA",
      promptSectionSubtitle:
        "Générateurs dédiés à ChatGPT, Gemini, Claude, prompts négatifs et modèles structurés.",
      contentSectionTitle: "Création de Contenu et SEO",
      contentSectionSubtitle:
        "Créez des titres de blog, méta-descriptions SEO, légendes sociales et idées de mots-clés.",
      guidesSectionTitle: "Guides Pratiques pour Créateurs",
      allGuidesLink: "Tous les guides",
      whyTitle: "Conçu pour les Créateurs Francophones",
      whyBody:
        "Chaque espace de travail fonctionne immédiatement sans inscription, avec un mode modèle instantané et un raffinement IA optionnel dans 14 langues.",
      openWorkspace: "Ouvrir l'outil",
    },
    footer: {
      creatorTools: "Outils Créateurs",
      guidesWorkflows: "Guides & Méthodes",
      companyPolicies: "Entreprise & Politiques",
      contactLabel: "Contact :",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      allTools: "Alle Tools",
      promptTools: "KI-Prompts",
      writingLanguage: "Schreiben & Sprache",
      videoTools: "Video-Tools",
      youtubeTools: "YouTube",
      guides: "Leitfäden",
      about: "Über uns",
      searchPlaceholder: "Tools durchsuchen...",
      searchButton: "Suchen",
      selectLanguage: "Sprache wählen",
      searchLanguage: "Sprache suchen...",
    },
    hub: {
      badge: "Mehrsprachige KI-Plattform für Creator",
      h1: "Kostenlose KI-Tools auf Deutsch",
      subtitle:
        "Erstellen Sie präzise Prompts für ChatGPT, Gemini und Claude, formulieren Sie Texte um, übersetzen Sie Prompts und optimieren Sie SEO- sowie YouTube-Inhalte auf Deutsch.",
      seoTitle: "Kostenlose KI-Tools auf Deutsch | PromptCraft Studio",
      seoDescription:
        "Strukturierte Prompt-Generatoren für ChatGPT, Gemini, Claude und Veo, Übersetzer, Grammatikprüfung und kostenlose Schreibtools auf Deutsch.",
      browseAllCta: "Alle Tools ansehen",
      tryTranslatorCta: "Sprachübersetzer öffnen",
      writingSectionTitle: "KI-Schreibtools",
      writingSectionSubtitle:
        "Texte umschreiben, zusammenfassen, Grammatik prüfen, Sätze erweitern und professionelle E-Mails verfassen.",
      languageSectionTitle: "Sprach- & Übersetzungstools",
      languageSectionSubtitle:
        "Texte und Prompts übersetzen, Sprachen erkennen, Skripte transliterieren und zwischen formell und informell wechseln.",
      promptSectionTitle: "KI-Prompt-Engineering",
      promptSectionSubtitle:
        "Spezialisierte Generatoren für ChatGPT, Gemini, Claude, Negative Prompts und wiederverwendbare Vorlagen.",
      contentSectionTitle: "Content- & SEO-Tools",
      contentSectionSubtitle:
        "Blog-Titel, SEO-Meta-Beschreibungen, Social-Media-Captions und Keyword-Ideen direkt erstellen.",
      guidesSectionTitle: "Praxisnahe Creator-Leitfäden",
      allGuidesLink: "Alle Leitfäden",
      whyTitle: "Entwickelt für deutschsprachige & internationale Creator",
      whyBody:
        "Alle Tools funktionieren sofort ohne Registrierung im deterministischen Vorlagenmodus und unterstützen 14 Ausgabesprachen.",
      openWorkspace: "Tool öffnen",
    },
    footer: {
      creatorTools: "Creator-Tools",
      guidesWorkflows: "Leitfäden & Workflows",
      companyPolicies: "Unternehmen & Richtlinien",
      contactLabel: "Kontakt:",
    },
  },
  pt: {
    nav: {
      home: "Início",
      allTools: "Ferramentas",
      promptTools: "Prompts IA",
      writingLanguage: "Escrita e Idiomas",
      videoTools: "Vídeo IA",
      youtubeTools: "YouTube",
      guides: "Guias",
      about: "Sobre",
      searchPlaceholder: "Buscar ferramentas...",
      searchButton: "Buscar",
      selectLanguage: "Selecionar idioma",
      searchLanguage: "Buscar idioma...",
    },
    hub: {
      badge: "Plataforma de IA Multilíngue para Criadores",
      h1: "Ferramentas de IA Gratuitas em Português",
      subtitle:
        "Crie prompts profissionais para ChatGPT, Gemini e Claude, reescreva textos, traduza prompts e produza roteiros de YouTube e conteúdo SEO em português.",
      seoTitle: "Ferramentas de IA Gratuitas em Português | PromptCraft Studio",
      seoDescription:
        "Geradores de prompts para ChatGPT, Gemini e Claude, tradutor multilíngue, reescrita de texto e ferramentas gratuitas para criadores em português.",
      browseAllCta: "Ver Todas as Ferramentas",
      tryTranslatorCta: "Abrir Tradutor de Idiomas",
      writingSectionTitle: "Ferramentas de Escrita com IA",
      writingSectionSubtitle:
        "Reescreva, resuma, corrija gramática, expanda frases e escreva e-mails profissionais com rapidez.",
      languageSectionTitle: "Ferramentas de Idioma e Tradução",
      languageSectionSubtitle:
        "Traduza textos e prompts, detecte idiomas, translitere alfabetos e ajuste o tom formal ou informal.",
      promptSectionTitle: "Engenharia de Prompts de IA",
      promptSectionSubtitle:
        "Construtores dedicados para ChatGPT, Gemini, Claude, prompts negativos e modelos reutilizáveis.",
      contentSectionTitle: "Criação de Conteúdo e SEO",
      contentSectionSubtitle:
        "Gere títulos de blog, meta descrições SEO, legendas para redes sociais e ideias de palavras-chave.",
      guidesSectionTitle: "Guias Práticos para Criadores",
      allGuidesLink: "Todos os guias",
      whyTitle: "Feito para Criadores em Português e Equipes Globais",
      whyBody:
        "Todas as ferramentas funcionam sem cadastro, com geração instantânea por modelos estruturados e suporte a 14 idiomas.",
      openWorkspace: "Abrir ferramenta",
    },
    footer: {
      creatorTools: "Ferramentas",
      guidesWorkflows: "Guias e Fluxos",
      companyPolicies: "Empresa e Políticas",
      contactLabel: "Contato:",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      allTools: "جميع الأدوات",
      promptTools: "أدوات الأوامر",
      writingLanguage: "الكتابة واللغة",
      videoTools: "أدوات الفيديو",
      youtubeTools: "أدوات يوتيوب",
      guides: "الأدلة",
      about: "حول الموقع",
      searchPlaceholder: "ابحث عن أداة...",
      searchButton: "بحث",
      selectLanguage: "اختر اللغة",
      searchLanguage: "ابحث عن لغة...",
    },
    hub: {
      badge: "منصة ذكاء اصطناعي متعددة اللغات لصناع المحتوى",
      h1: "أدوات ذكاء اصطناعي مجانية باللغة العربية",
      subtitle:
        "أنشئ أوامر احترافية لـ ChatGPT و Gemini و Claude، وأعد صياغة النصوص، وترجم الأوامر، وطوّر محتوى يوتيوب و SEO باللغة العربية و13 لغة عالمية أخرى.",
      seoTitle: "أدوات ذكاء اصطناعي مجانية بالعربية | PromptCraft Studio",
      seoDescription:
        "مولدات أوامر ChatGPT و Gemini و Claude، مترجم لغات، إعادة صياغة النصوص، وتصحيح القواعد مجاناً لصناع المحتوى العرب.",
      browseAllCta: "تصفح جميع الأدوات",
      tryTranslatorCta: "افتح مترجم اللغات",
      writingSectionTitle: "أدوات الكتابة بالذكاء الاصطناعي",
      writingSectionSubtitle:
        "إعادة صياغة النصوص، التلخيص، تصحيح القواعد، توسيع الجمل، وكتابة رسائل البريد الاحترافية.",
      languageSectionTitle: "أدوات اللغة والترجمة",
      languageSectionSubtitle:
        "ترجمة النصوص والأوامر، كشف اللغة تلقائياً، النقحرة الصوتية، والتحويل بين الأسلوب الرسمي وغير الرسمي.",
      promptSectionTitle: "أدوات هندسة الأوامر (Prompts)",
      promptSectionSubtitle:
        "أدوات متخصصة لبناء أوامر ChatGPT و Gemini و Claude والأوامر السلبية وقوالب الأوامر.",
      contentSectionTitle: "أدوات صناعة المحتوى و SEO",
      contentSectionSubtitle:
        "توليد عناوين المقالات، أوصاف الميتا، تعليقات الشبكات الاجتماعية، وأفكار الكلمات المفتاحية.",
      guidesSectionTitle: "أدلة عملية لصناع المحتوى",
      allGuidesLink: "جميع الأدلة",
      whyTitle: "مصمم لصناع المحتوى العرب مع دعم كامل للكتابة من اليمين إلى اليسار",
      whyBody:
        "تعمل جميع الأدوات فوراً دون تسجيل حساب، مع قوالب منظمة مجانية ودعم 14 لغة عالمية بما في ذلك العربية.",
      openWorkspace: "فتح الأداة",
    },
    footer: {
      creatorTools: "أدوات صناع المحتوى",
      guidesWorkflows: "الأدلة وسير العمل",
      companyPolicies: "الشركة والسياسات",
      contactLabel: "تواصل معنا:",
    },
  },
  zh: {
    nav: {
      home: "首页",
      allTools: "全部工具",
      promptTools: "提示词工具",
      writingLanguage: "写作与语言",
      videoTools: "视频工具",
      youtubeTools: "YouTube 工具",
      guides: "指南",
      about: "关于我们",
      searchPlaceholder: "搜索工具...",
      searchButton: "搜索",
      selectLanguage: "选择语言",
      searchLanguage: "搜索语言...",
    },
    hub: {
      badge: "多语言 AI 创作者平台",
      h1: "免费中文 AI 提示词与创作工具",
      subtitle:
        "为 ChatGPT、Gemini、Claude 和视频模型构建高质量提示词，支持文本改写、多语言翻译、语法润色与 SEO 内容生成。",
      seoTitle: "免费中文 AI 提示词与写作工具 | PromptCraft Studio",
      seoDescription:
        "免费在线 ChatGPT、Gemini、Claude 提示词生成器、多语言翻译、文本改写与 SEO 创作工具，支持 14 种语言。",
      browseAllCta: "浏览全部工具",
      tryTranslatorCta: "打开语言翻译器",
      writingSectionTitle: "AI 写作工具",
      writingSectionSubtitle:
        "支持文本改写、段落生成、语法纠错、内容摘要、句子扩展和专业邮件撰写。",
      languageSectionTitle: "语言与翻译工具",
      languageSectionSubtitle:
        "支持多语言翻译、语言检测、音译转换、词汇拓展和正式/非正式语气切换。",
      promptSectionTitle: "AI 提示词工程工具",
      promptSectionSubtitle:
        "面向 ChatGPT、Gemini、Claude、反向提示词与结构化提示词模板的专业生成器。",
      contentSectionTitle: "内容与 SEO 创作工具",
      contentSectionSubtitle:
        "快速生成博客标题、SEO 元描述、社交媒体文案和关键词创意。",
      guidesSectionTitle: "实用创作者指南",
      allGuidesLink: "查看全部指南",
      whyTitle: "专为全球多语言创作者打造",
      whyBody:
        "所有工具免注册即可使用，内置即时结构化模板模式，并支持 14 种国际语言输出。",
      openWorkspace: "打开工具",
    },
    footer: {
      creatorTools: "创作者工具",
      guidesWorkflows: "指南与工作流",
      companyPolicies: "关于与政策",
      contactLabel: "联系我们：",
    },
  },
  ja: {
    nav: {
      home: "ホーム",
      allTools: "すべてのツール",
      promptTools: "プロンプト",
      writingLanguage: "文章・言語",
      videoTools: "動画ツール",
      youtubeTools: "YouTube",
      guides: "ガイド",
      about: "概要",
      searchPlaceholder: "ツールを検索...",
      searchButton: "検索",
      selectLanguage: "言語を選択",
      searchLanguage: "言語を検索...",
    },
    hub: {
      badge: "多言語 AI クリエイタープラットフォーム",
      h1: "日本語対応の無料 AI クリエイターツール",
      subtitle:
        "ChatGPT・Gemini・Claude 向けプロンプト作成、文章リライト、翻訳、SEO・YouTube コンテンツ制作を14言語でサポートします。",
      seoTitle: "日本語対応の無料 AI ツール | PromptCraft Studio",
      seoDescription:
        "ChatGPT・Gemini・Claude プロンプト生成、多言語翻訳、文章要約、SEO メタ説明作成など日本語対応の無料 AI ツール集。",
      browseAllCta: "すべてのツールを見る",
      tryTranslatorCta: "言語翻訳ツールを開く",
      writingSectionTitle: "AI ライティングツール",
      writingSectionSubtitle:
        "文章のリライト、要約、文法チェック、文章拡張、ビジネスメール作成を効率化します。",
      languageSectionTitle: "言語・翻訳ツール",
      languageSectionSubtitle:
        "テキストやプロンプトの翻訳、言語判定、文字変換、敬語・カジュアル表現の切り替えに対応。",
      promptSectionTitle: "AI プロンプト設計ツール",
      promptSectionSubtitle:
        "ChatGPT、Gemini、Claude、ネガティブプロンプト、テンプレート構築ツールを提供。",
      contentSectionTitle: "コンテンツ・SEO ツール",
      contentSectionSubtitle:
        "ブログタイトル、SEO メタディスクリプション、SNS キャプション、キーワード案を生成。",
      guidesSectionTitle: "実践クリエイターガイド",
      allGuidesLink: "すべてのガイド",
      whyTitle: "グローバルに発信するクリエイターのために",
      whyBody:
        "アカウント登録不要で即座に利用できるテンプレートモードと、14言語での出力選択に対応しています。",
      openWorkspace: "ツールを開く",
    },
    footer: {
      creatorTools: "クリエイターツール",
      guidesWorkflows: "ガイド・ワークフロー",
      companyPolicies: "運営・ポリシー",
      contactLabel: "お問い合わせ：",
    },
  },
  ko: {
    nav: {
      home: "홈",
      allTools: "모든 도구",
      promptTools: "프롬프트",
      writingLanguage: "글쓰기 및 언어",
      videoTools: "비디오 도구",
      youtubeTools: "유튜브",
      guides: "가이드",
      about: "소개",
      searchPlaceholder: "도구 검색...",
      searchButton: "검색",
      selectLanguage: "언어 선택",
      searchLanguage: "언어 검색...",
    },
    hub: {
      badge: "다국어 AI 크리에이터 플랫폼",
      h1: "한국어 지원 무료 AI 크리에이터 도구",
      subtitle:
        "ChatGPT, Gemini, Claude 프롬프트 작성부터 텍스트 재작성, 다국어 번역, 유튜브 및 SEO 콘텐츠 제작까지 14개 언어로 지원합니다.",
      seoTitle: "한국어 무료 AI 프롬프트 및 글쓰기 도구 | PromptCraft Studio",
      seoDescription:
        "ChatGPT·Gemini·Claude 프롬프트 생성기, 언어 번역기, 텍스트 요약, SEO 메타 설명 생성 등 무료 다국어 AI 도구.",
      browseAllCta: "모든 도구 보기",
      tryTranslatorCta: "언어 번역기 열기",
      writingSectionTitle: "AI 글쓰기 도구",
      writingSectionSubtitle:
        "텍스트 재작성, 문단 생성, 문법 교정, 요약, 문장 확장 및 비즈니스 이메일 작성.",
      languageSectionTitle: "언어 및 번역 도구",
      languageSectionSubtitle:
        "텍스트·프롬프트 번역, 언어 감지, 음역 변환, 격식/비격식 어조 변환을 지원합니다.",
      promptSectionTitle: "AI 프롬프트 엔지니어링",
      promptSectionSubtitle:
        "ChatGPT, Gemini, Claude, 네거티브 프롬프트 및 재사용 템플릿 빌더.",
      contentSectionTitle: "콘텐츠 및 SEO 도구",
      contentSectionSubtitle:
        "블로그 제목, SEO 메타 설명, 소셜 미디어 캡션 및 키워드 아이디어를 생성하세요.",
      guidesSectionTitle: "실전 크리에이터 가이드",
      allGuidesLink: "모든 가이드",
      whyTitle: "글로벌 다국어 크리에이터를 위한 설계",
      whyBody:
        "회원가입 없이 즉시 실행되는 구조화 템플릿 모드와 14개 출력 언어를 지원합니다.",
      openWorkspace: "도구 열기",
    },
    footer: {
      creatorTools: "크리에이터 도구",
      guidesWorkflows: "가이드 및 워크플로우",
      companyPolicies: "회사 및 정책",
      contactLabel: "문의:",
    },
  },
  ru: {
    nav: {
      home: "Главная",
      allTools: "Все инструменты",
      promptTools: "Промпты ИИ",
      writingLanguage: "Текст и Языки",
      videoTools: "Видео ИИ",
      youtubeTools: "YouTube",
      guides: "Руководства",
      about: "О проекте",
      searchPlaceholder: "Поиск инструментов...",
      searchButton: "Найти",
      selectLanguage: "Выбрать язык",
      searchLanguage: "Поиск языка...",
    },
    hub: {
      badge: "Мультиязычная ИИ-платформа для авторов",
      h1: "Бесплатные ИИ-инструменты на русском языке",
      subtitle:
        "Создавайте точные промпты для ChatGPT, Gemini и Claude, переписывайте и переводите тексты, готовьте сценарии YouTube и SEO-контент на 14 языках.",
      seoTitle: "Бесплатные ИИ-инструменты на русском | PromptCraft Studio",
      seoDescription:
        "Генераторы промптов ChatGPT, Gemini и Claude, переводчик, проверка грамматики, рерайтер текста и SEO-инструменты бесплатно.",
      browseAllCta: "Все инструменты",
      tryTranslatorCta: "Открыть переводчик",
      writingSectionTitle: "Инструменты для работы с текстом",
      writingSectionSubtitle:
        "Рерайт, суммаризация, проверка грамматики, расширение предложений и деловые письма.",
      languageSectionTitle: "Языковые и переводческие инструменты",
      languageSectionSubtitle:
        "Перевод текстов и промптов, определение языка, транслитерация и смена стиля речи.",
      promptSectionTitle: "Инженерия ИИ-промптов",
      promptSectionSubtitle:
        "Конструкторы промптов для ChatGPT, Gemini, Claude, негативных промптов и шаблонов.",
      contentSectionTitle: "Контент и SEO-инструменты",
      contentSectionSubtitle:
        "Заголовки для блогов, SEO meta-описания, подписи для соцсетей и идеи ключевых слов.",
      guidesSectionTitle: "Практические руководства",
      allGuidesLink: "Все руководства",
      whyTitle: "Создано для международных авторов",
      whyBody:
        "Все инструменты работают мгновенно без регистрации и поддерживают выбор вывода на 14 языках.",
      openWorkspace: "Открыть",
    },
    footer: {
      creatorTools: "Инструменты",
      guidesWorkflows: "Руководства",
      companyPolicies: "О компании и правила",
      contactLabel: "Контакт:",
    },
  },
  it: {
    nav: {
      home: "Home",
      allTools: "Strumenti",
      promptTools: "Prompt IA",
      writingLanguage: "Scrittura e Lingue",
      videoTools: "Video IA",
      youtubeTools: "YouTube",
      guides: "Guide",
      about: "Chi siamo",
      searchPlaceholder: "Cerca strumenti...",
      searchButton: "Cerca",
      selectLanguage: "Seleziona lingua",
      searchLanguage: "Cerca lingua...",
    },
    hub: {
      badge: "Piattaforma IA Multilingua per Creator",
      h1: "Strumenti IA Gratuiti in Italiano",
      subtitle:
        "Crea prompt strutturati per ChatGPT, Gemini e Claude, riscrivi testi, traduci prompt e genera contenuti YouTube e SEO in italiano e altre 13 lingue.",
      seoTitle: "Strumenti IA Gratuiti in Italiano | PromptCraft Studio",
      seoDescription:
        "Generatori di prompt ChatGPT, Gemini e Claude, traduttore multilingua, riscrittura testi e strumenti SEO gratuiti in italiano.",
      browseAllCta: "Esplora Tutti gli Strumenti",
      tryTranslatorCta: "Apri Traduttore",
      writingSectionTitle: "Strumenti di Scrittura IA",
      writingSectionSubtitle:
        "Riscrivi testi, riassumi, correggi la grammatica, espandi frasi e scrivi email professionali.",
      languageSectionTitle: "Strumenti Linguistici e Traduzione",
      languageSectionSubtitle:
        "Traduci testi e prompt, rileva la lingua, traslittera caratteri e cambia registro formale o informale.",
      promptSectionTitle: "Ingegneria dei Prompt IA",
      promptSectionSubtitle:
        "Builder dedicati per ChatGPT, Gemini, Claude, prompt negativi e template riutilizzabili.",
      contentSectionTitle: "Creazione Contenuti e SEO",
      contentSectionSubtitle:
        "Genera titoli per blog, meta descrizioni SEO, didascalie social e idee per parole chiave.",
      guidesSectionTitle: "Guide Pratiche per Creator",
      allGuidesLink: "Tutte le guide",
      whyTitle: "Progettato per Creator Italiani e Team Internazionali",
      whyBody:
        "Ogni strumento funziona subito senza registrazione, con modelli strutturati istantanei e supporto a 14 lingue.",
      openWorkspace: "Apri strumento",
    },
    footer: {
      creatorTools: "Strumenti",
      guidesWorkflows: "Guide e Flussi",
      companyPolicies: "Azienda e Policy",
      contactLabel: "Contatto:",
    },
  },
  bn: {
    nav: {
      home: "হোম",
      allTools: "সব টুলস",
      promptTools: "প্রম্পট টুলস",
      writingLanguage: "লেখা ও ভাষা",
      videoTools: "ভিডিও টুলস",
      youtubeTools: "YouTube",
      guides: "গাইড",
      about: "আমাদের সম্পর্কে",
      searchPlaceholder: "টুল খুঁজুন...",
      searchButton: "খুঁজুন",
      selectLanguage: "ভাষা নির্বাচন করুন",
      searchLanguage: "ভাষা খুঁজুন...",
    },
    hub: {
      badge: "বহুভাষিক AI ক্রিয়েটর প্ল্যাটফর্ম",
      h1: "বাংলায় ফ্রি AI ক্রিয়েটর ও প্রম্পট টুলস",
      subtitle:
        "ChatGPT, Gemini ও Claude-এর জন্য প্রম্পট তৈরি, লেখা পুনর্লিখন, অনুবাদ, ব্যাকরণ সংশোধন এবং YouTube ও SEO কনটেন্ট তৈরি করুন বাংলাসহ ১৪টি ভাষায়।",
      seoTitle: "বাংলায় ফ্রি AI প্রম্পট ও রাইটিং টুলস | PromptCraft Studio",
      seoDescription:
        "বাংলায় ফ্রি AI প্রম্পট জেনারেটর, অনুবাদক, টেক্সট রিরাইটার, ব্যাকরণ পরীক্ষক এবং SEO ক্রিয়েটর টুলস।",
      browseAllCta: "সব টুলস দেখুন",
      tryTranslatorCta: "ভাষা অনুবাদক খুলুন",
      writingSectionTitle: "AI রাইটিং টুলস",
      writingSectionSubtitle:
        "টেক্সট রিরাইট, সারাংশ, ব্যাকরণ সংশোধন, বাক্য সম্প্রসারণ এবং পেশাদার ইমেইল লিখুন।",
      languageSectionTitle: "ভাষা ও অনুবাদ টুলস",
      languageSectionSubtitle:
        "টেক্সট ও প্রম্পট অনুবাদ, ভাষা শনাক্তকরণ, লিপ্যন্তর এবং আনুষ্ঠানিক/অনানুষ্ঠানিক রূপান্তর।",
      promptSectionTitle: "AI প্রম্পট ইঞ্জিনিয়ারিং টুলস",
      promptSectionSubtitle:
        "ChatGPT, Gemini, Claude, নেগেটিভ প্রম্পট এবং প্রম্পট টেমপ্লেট বিল্ডার।",
      contentSectionTitle: "কনটেন্ট ও SEO টুলস",
      contentSectionSubtitle:
        "ব্লগ শিরোনাম, SEO মেটা বিবরণ, সোশ্যাল মিডিয়া ক্যাপশন এবং কিওয়ার্ড আইডিয়া তৈরি করুন।",
      guidesSectionTitle: "ক্রিয়েটর গাইডস",
      allGuidesLink: "সব গাইড",
      whyTitle: "বাংলা ও আন্তর্জাতিক ক্রিয়েটরদের জন্য তৈরি",
      whyBody:
        "কোনো অ্যাকাউন্ট ছাড়াই তাৎক্ষণিক টেমপ্লেট মোডে কাজ করে এবং ১৪টি ভাষায় আউটপুট সমর্থন করে।",
      openWorkspace: "টুল খুলুন",
    },
    footer: {
      creatorTools: "ক্রিয়েটর টুলস",
      guidesWorkflows: "গাইড ও ওয়ার্কফ্লো",
      companyPolicies: "কোম্পানি ও নীতিমালা",
      contactLabel: "যোগাযোগ:",
    },
  },
  pa: {
    nav: {
      home: "ਹੋਮ",
      allTools: "ਸਾਰੇ ਟੂਲ",
      promptTools: "ਪ੍ਰੌਮਪਟ ਟੂਲ",
      writingLanguage: "ਲਿਖਤ ਅਤੇ ਭਾਸ਼ਾ",
      videoTools: "ਵੀਡੀਓ ਟੂਲ",
      youtubeTools: "YouTube",
      guides: "ਗਾਈਡ",
      about: "ਸਾਡੇ ਬਾਰੇ",
      searchPlaceholder: "ਟੂਲ ਲੱਭੋ...",
      searchButton: "ਖੋਜੋ",
      selectLanguage: "ਭਾਸ਼ਾ ਚੁਣੋ",
      searchLanguage: "ਭਾਸ਼ਾ ਖੋਜੋ...",
    },
    hub: {
      badge: "ਬਹੁ-ਭਾਸ਼ਾਈ AI ਕ੍ਰਿਏਟਰ ਪਲੇਟਫਾਰਮ",
      h1: "ਪੰਜਾਬੀ ਵਿੱਚ ਮੁਫ਼ਤ AI ਕ੍ਰਿਏਟਰ ਅਤੇ ਪ੍ਰੌਮਪਟ ਟੂਲ",
      subtitle:
        "ChatGPT, Gemini ਅਤੇ Claude ਲਈ ਪ੍ਰੌਮਪਟ ਬਣਾਓ, ਟੈਕਸਟ ਰੀਰਾਈਟ ਕਰੋ, ਅਨੁਵਾਦ ਕਰੋ ਅਤੇ ਪੰਜਾਬੀ ਸਮੇਤ 14 ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ YouTube ਤੇ SEO ਸਮੱਗਰੀ ਤਿਆਰ ਕਰੋ।",
      seoTitle: "ਪੰਜਾਬੀ ਵਿੱਚ ਮੁਫ਼ਤ AI ਟੂਲ | PromptCraft Studio",
      seoDescription:
        "ਪੰਜਾਬੀ ਅਤੇ 14 ਅੰਤਰਰਾਸ਼ਟਰੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਮੁਫ਼ਤ AI ਪ੍ਰੌਮਪਟ ਜਨਰੇਟਰ, ਅਨੁਵਾਦਕ, ਲਿਖਤ ਸੁਧਾਰ ਅਤੇ SEO ਟੂਲ।",
      browseAllCta: "ਸਾਰੇ ਟੂਲ ਵੇਖੋ",
      tryTranslatorCta: "ਭਾਸ਼ਾ ਅਨੁਵਾਦਕ ਖੋਲ੍ਹੋ",
      writingSectionTitle: "AI ਲਿਖਤ ਟੂਲ",
      writingSectionSubtitle:
        "ਟੈਕਸਟ ਰੀਰਾਈਟ, ਸਾਰ, ਵਿਆਕਰਣ ਸੁਧਾਰ, ਵਾਕ ਵਿਸਤਾਰ ਅਤੇ ਪੇਸ਼ੇਵਰ ਈਮੇਲ ਤਿਆਰ ਕਰੋ।",
      languageSectionTitle: "ਭਾਸ਼ਾ ਅਤੇ ਅਨੁਵਾਦ ਟੂਲ",
      languageSectionSubtitle:
        "ਟੈਕਸਟ ਤੇ ਪ੍ਰੌਮਪਟ ਅਨੁਵਾਦ, ਭਾਸ਼ਾ ਪਛਾਣ, ਲਿਪੀਅੰਤਰਨ ਅਤੇ ਰਸਮੀ/ਗੈਰ-ਰਸਮੀ ਸ਼ੈਲੀ ਬਦਲੋ।",
      promptSectionTitle: "AI ਪ੍ਰੌਮਪਟ ਇੰਜੀਨੀਅਰਿੰਗ ਟੂਲ",
      promptSectionSubtitle:
        "ChatGPT, Gemini, Claude, ਨੈਗੇਟਿਵ ਪ੍ਰੌਮਪਟ ਅਤੇ ਪ੍ਰੌਮਪਟ ਟੈਂਪਲੇਟ ਬਿਲਡਰ।",
      contentSectionTitle: "ਸਮੱਗਰੀ ਅਤੇ SEO ਟੂਲ",
      contentSectionSubtitle:
        "ਬਲੌਗ ਸਿਰਲੇਖ, SEO ਮੈਟਾ ਵੇਰਵੇ, ਸੋਸ਼ਲ ਮੀਡੀਆ ਕੈਪਸ਼ਨ ਅਤੇ ਕੀਵਰਡ ਆਈਡੀਆ ਬਣਾਓ।",
      guidesSectionTitle: "ਕ੍ਰਿਏਟਰ ਗਾਈਡ",
      allGuidesLink: "ਸਾਰੇ ਗਾਈਡ",
      whyTitle: "ਪੰਜਾਬੀ ਅਤੇ ਗਲੋਬਲ ਕ੍ਰਿਏਟਰਾਂ ਲਈ ਬਣਾਇਆ ਗਿਆ",
      whyBody:
        "ਬਿਨਾਂ ਕਿਸੇ ਲੌਗਇਨ ਦੇ ਤੁਰੰਤ ਟੈਂਪਲੇਟ ਮੋਡ ਵਿੱਚ ਕੰਮ ਕਰਦਾ ਹੈ ਅਤੇ 14 ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਆਊਟਪੁੱਟ ਸਪੋਰਟ ਕਰਦਾ ਹੈ।",
      openWorkspace: "ਟੂਲ ਖੋਲ੍ਹੋ",
    },
    footer: {
      creatorTools: "ਕ੍ਰਿਏਟਰ ਟੂਲ",
      guidesWorkflows: "ਗਾਈਡ ਅਤੇ ਵਰਕਫਲੋ",
      companyPolicies: "ਕੰਪਨੀ ਅਤੇ ਨੀਤੀਆਂ",
      contactLabel: "ਸੰਪਰਕ:",
    },
  },
};

export function getDictionary(locale: AppLocale): LocaleDictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.en;
}
