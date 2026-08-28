import test from "node:test";
import assert from "node:assert/strict";
import { stripGutenbergBoilerplate } from "../src/services/sourceService.js";

test("elimina las cabeceras y cierres de Project Gutenberg", () => {
  const raw = [
    "Información editorial",
    "*** START OF THE PROJECT GUTENBERG EBOOK DEMO ***",
    "Capítulo uno\r\n\r\nContenido del libro.",
    "*** END OF THE PROJECT GUTENBERG EBOOK DEMO ***",
    "Licencia",
  ].join("\n");

  assert.equal(stripGutenbergBoilerplate(raw), "Capítulo uno\n\nContenido del libro.");
});

test("conserva texto sin marcadores", () => {
  assert.equal(stripGutenbergBoilerplate("Texto de estudio"), "Texto de estudio");
});

