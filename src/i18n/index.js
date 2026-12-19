import en from './en.json'
import es from './es.json'

export const defaultLocale = 'en'
export const locales = ['en', 'es']

const resources = { en, es }

const lookup = (messages, key) => key.split('.').reduce((value, part) => value?.[part], messages)

export const getLocale = locale => (locales.includes(locale) ? locale : defaultLocale)

export const localePath = locale => (locale === defaultLocale ? '/' : `/${locale}/`)

export const useTranslations = locale => {
    const messages = resources[getLocale(locale)]
    const fallback = resources[defaultLocale]

    return (key, values = {}) => {
        const message = lookup(messages, key) ?? lookup(fallback, key) ?? key
        if (typeof message !== 'string') return message
        return message.replace(/{{\s*(\w+)\s*}}/g, (match, name) => values[name] ?? match)
    }
}
