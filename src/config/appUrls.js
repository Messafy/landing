import { getLocale } from '../i18n/index.js'

const defaultAppUrl = import.meta.env.PROD ? 'https://app.messafy.org' : 'http://localhost:5173'
const appBaseUrl = import.meta.env.PUBLIC_APP_URL?.trim() || defaultAppUrl

const appUrl = (path, locale) => {
    const url = new URL(path, appBaseUrl)
    url.searchParams.set('lang', getLocale(locale))
    return url.toString()
}

export const getAppUrls = locale => ({
    login: appUrl('/login', locale),
    register: appUrl('/register', locale),
})
