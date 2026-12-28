/**
 * The words HAX Lab's own elements show, in every language HAX is in.
 *
 * English is here; custom/locales/<namespace>.<language>.json holds the
 * rest. An element shows the language of the page (<html lang>), like every
 * other HAX element, so the words match the lessons around them. The HAX
 * build's list of translations only knows its own elements, so LOCALES says
 * which languages these files are in.
 */
import { I18NManagerStore } from "@haxtheweb/i18n-manager/lib/I18NMixin.js";

export const LOCALES = `af am ar az be bg bn bs ca co cs cy da de el eo es et eu fa fi fo fr fy ga gl gn gu ha haw he hi hr
    hu hy id ig is it ja jv ka kk km kn ko ku ky lb lo lt lv mi mk ml mn mr ms mt my nb ne nl no ny om
    pa pl pnb ps pt qu ro ru sd si sk sl sn so sq sr sv sw ta te tg th tk tl tr tt uk ur uz vi wuu xh yi
    yo zh zu`.split(/\s+/);
// custom/locales/, seen from custom/src/ and from custom/build/ alike. The
// address is kept in a variable so the build leaves it alone.
const here = import.meta.url;
export const localesPath = new URL("../locales", here).href;

/** a sentence with its values: fill("{n} chapters", { n: 3 }) */
export const fill = (text, values) =>
  text.replace(/\{(\w+)\}/g, (whole, name) => (name in values ? String(values[name]) : whole));

/**
 * Words used outside an element (the lens's own entries in Merlin and the
 * goggles): `.t` is the page's language once it has loaded.
 */
export function lensWords(namespace, english) {
  const words = { t: { ...english } };
  I18NManagerStore.registerLocalization({ context: words, namespace, localesPath, locales: LOCALES });
  return words;
}

/** The same words in a goggles panel, which draws itself again when they load. */
export function translatePanel(panel, namespace, english) {
  panel.t = { ...panel.t, ...english };
  I18NManagerStore.registerLocalization({ context: panel, namespace, localesPath, locales: LOCALES });
}
