import test from "node:test";
import assert from "node:assert/strict";
import de from "../src/locales/de.js";
import en from "../src/locales/en.js";
import es from "../src/locales/es.js";
import fr from "../src/locales/fr.js";
import pt from "../src/locales/pt.js";
import ru from "../src/locales/ru.js";

const getKeys = (value, prefix = "") => Object.entries(value).flatMap(([key, child]) => {
  const path = prefix ? `${prefix}.${key}` : key;
  return child && typeof child === "object" ? getKeys(child, path) : path;
});

test("los seis idiomas contienen las mismas claves", () => {
  const expectedKeys = getKeys(es).sort();
  const locales = { en, pt, fr, de, ru };

  Object.entries(locales).forEach(([language, locale]) => {
    assert.deepEqual(getKeys(locale).sort(), expectedKeys, `Faltan traducciones en ${language}`);
  });
});

