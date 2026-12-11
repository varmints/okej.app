import { fallbackLocale, localeByTimeZone, locales } from './locales';

/** Cookie that keeps the language a visitor chose with a language link. */
export const languageCookie = 'lang';

const oneYear = 60 * 60 * 24 * 365;

/**
 * Inline script for every page. A click on a link with data-lang (the language switches and the
 * links of okej.app/) stores that language, so that okej.app/ opens it next time.
 */
export const rememberLanguageScript = [
  "document.addEventListener('click',function(e){",
  "var a=e.target instanceof Element&&e.target.closest('a[data-lang]');",
  `if(a)document.cookie='${languageCookie}='+a.getAttribute('data-lang')+`,
  `'; path=/; max-age=${oneYear}; samesite=lax'+(location.protocol==='https:'?'; secure':'')`,
  '});',
].join('');

/**
 * Inline script of okej.app/. It opens the language the visitor chose before; otherwise Polish
 * for the Polish time zone and English for everyone else. The query and hash go along.
 */
export const gatewayScript = [
  '(function(){',
  `var l=${JSON.stringify(locales)},z=${JSON.stringify(localeByTimeZone)},t;`,
  `var m=document.cookie.match(/(?:^|; )${languageCookie}=([^;]*)/),c=m&&m[1];`,
  'try{t=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}',
  `var p=l.indexOf(c)>=0?c:t&&Object.prototype.hasOwnProperty.call(z,t)?z[t]:'${fallbackLocale}';`,
  "location.replace('/'+p+location.search+location.hash)",
  '})();',
].join('');
