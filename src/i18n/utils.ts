import { ui, defaultLang, type Lang, type UIKey } from './ui';

/** Ambil bahasa dari URL: `/` → id, `/en/...` → en. */
export function getLangFromUrl(url: URL): Lang {
  const [, segment] = url.pathname.split('/');
  if (segment && segment in ui) return segment as Lang;
  return defaultLang;
}

/** Kamus penerjemah untuk bahasa tertentu. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Bahasa alternatif untuk tombol switch. */
export function otherLang(lang: Lang): Lang {
  return lang === 'id' ? 'en' : 'id';
}

/** Path beranda untuk bahasa tertentu, opsional dengan anchor. */
export function localizedPath(lang: Lang, hash = ''): string {
  const base = lang === defaultLang ? '/' : `/${lang}/`;
  return hash ? `${base}${hash}` : base;
}

/** Label singkat bahasa untuk tombol switch. */
export function langLabel(lang: Lang): string {
  return lang.toUpperCase();
}
