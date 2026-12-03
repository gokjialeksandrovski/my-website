const SUPPORTED_LANGS = ['en', 'mk'] as const
export type SupportedLang = (typeof SUPPORTED_LANGS)[number]

const isSupported = (tag: string): tag is SupportedLang =>
  (SUPPORTED_LANGS as readonly string[]).includes(tag)

const primarySubtag = (entry: string) => entry.split(';')[0].trim().split('-')[0].toLowerCase()

// Browsers send languages in preference order, so the first supported one wins without weighing q-values.
export const langFromAcceptLanguage = (header: string | null): SupportedLang | undefined =>
  header?.split(',').map(primarySubtag).find(isSupported)
