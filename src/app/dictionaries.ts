export const dictionaries = {
  en: {
    meta: {
      title: "AI Text Humanizer & Bypass Checker",
      description: "Analyze and humanize your AI-generated text to bypass detectors.",
    },
    nav: {
      home: "Home",
      features: "Features",
      pricing: "Pricing",
      humanizeBtn: "Humanize Now",
      themeToggle: "Toggle Theme",
    },
    editor: {
      placeholder: "Paste your AI-generated text here...",
      wordCount: "words",
      charCount: "chars",
      clearBtn: "Clear",
    },
    analyzer: {
      aiLikelihood: "AI Likelihood",
      humanLikelihood: "Human",
      statusAnalyzing: "Analyzing...",
      statusHumanizing: "Humanizing...",
      statusReady: "Ready",
      humanizeBtn: "Humanize Text",
      copyBtn: "Copy",
      copiedToast: "Copied!",
      errorEmpty: "Please enter text first.",
    }
  },
  id: {
    meta: {
      title: "AI Text Humanizer & Pengecek Bypass",
      description: "Analisis dan manusiakan teks hasil AI Anda untuk lolos pelacak.",
    },
    nav: {
      home: "Beranda",
      features: "Fitur",
      pricing: "Harga",
      humanizeBtn: "Manusiakan",
      themeToggle: "Ganti Tema",
    },
    editor: {
      placeholder: "Tempelkan teks hasil AI Anda di sini...",
      wordCount: "kata",
      charCount: "karakter",
      clearBtn: "Hapus",
    },
    analyzer: {
      aiLikelihood: "Terdeteksi AI",
      humanLikelihood: "Manusia",
      statusAnalyzing: "Menganalisis...",
      statusHumanizing: "Memanusiakan...",
      statusReady: "Siap",
      humanizeBtn: "Manusiakan Teks",
      copyBtn: "Salin",
      copiedToast: "Disalin!",
      errorEmpty: "Silakan masukkan teks.",
    }
  }
};

export type Locale = keyof typeof dictionaries;

export const getDictionary = (locale: Locale) => {
  return dictionaries[locale] ?? dictionaries.en;
};
