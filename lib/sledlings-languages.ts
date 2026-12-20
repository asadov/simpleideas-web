export const LANGUAGES = {
  en: ["English", "en", "Language"],
  tr: ["Türkçe", "tr", "Dil"],
  de: ["Deutsch", "de-DE", "Sprache"],
  es: ["Español", "es-MX", "Idioma"],
  pt: ["Português", "pt-BR", "Idioma"],
} as const;

export type PolicyLang = keyof typeof LANGUAGES;
export const codes = Object.keys(LANGUAGES) as PolicyLang[];

export function address(path: string, lang: PolicyLang) {
  const [base, hash] = path.split("#");
  return base + (lang === "en" ? "" : "?lang=" + lang) + (hash ? "#" + hash : "");
}

export function language(value: string | string[] | undefined, fallback: PolicyLang = "en"): PolicyLang {
  const code = (Array.isArray(value) ? value[0] : value)?.toLowerCase().split("-")[0];
  return codes.find((key) => key === code) ?? fallback;
}

export const navigation = {
  en: { home: "Home", studio: "Studio", press: "Press kit", privacy: "Privacy", terms: "Terms", support: "Support", notice: "KVKK data notice", cookies: "Cookies" },
  tr: { home: "Ana sayfa", studio: "Stüdyo", press: "Basın kiti", privacy: "Gizlilik", terms: "Kullanım şartları", support: "Destek", notice: "KVKK aydınlatma metni", cookies: "Çerezler" },
  de: { home: "Startseite", studio: "Studio", press: "Pressemappe", privacy: "Datenschutz", terms: "Nutzungsbedingungen", support: "Hilfe", notice: "Datenschutzhinweis (KVKK)", cookies: "Cookies" },
  es: { home: "Inicio", studio: "Estudio", press: "Kit de prensa", privacy: "Privacidad", terms: "Términos de uso", support: "Ayuda", notice: "Aviso de privacidad (KVKK)", cookies: "Cookies" },
  pt: { home: "Início", studio: "Estúdio", press: "Kit de imprensa", privacy: "Privacidade", terms: "Termos de uso", support: "Suporte", notice: "Aviso de privacidade (KVKK)", cookies: "Cookies" },
};

// Studio-wide notices are maintained separately in Turkish and English.
export function studioLanguage(lang: PolicyLang) {
  return lang === "tr" ? "tr" : "en";
}
