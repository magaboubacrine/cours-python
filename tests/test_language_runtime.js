const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function element() {
  return {
    attributes: {},
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {} },
    addEventListener(type, handler) { this[type] = handler; },
    setAttribute(name, value) { this.attributes[name] = value; },
    getAttribute(name) { return this.attributes[name] ?? null; },
    before() {}
  };
}

function setup(initialLanguage, translationAvailable = true) {
  const button = element();
  const header = element();
  const main = element();
  const feedback = element();
  const quiz = element();
  const correct = element();
  const incorrect = element();
  correct.dataset.correct = "true";
  incorrect.dataset.correct = "false";
  quiz.querySelector = (selector) => selector === ".quiz-feedback" ? feedback : null;
  quiz.querySelectorAll = () => [correct, incorrect];
  header.querySelector = () => null;
  const storage = { "site-language": initialLanguage };
  const document = {
    body: { dataset: { practice: "exercises" } },
    documentElement: {},
    title: "Exercices",
    querySelector(selector) {
      return {
        ".language-toggle": button,
        ".site-header": header,
        "main": main
      }[selector] || null;
    },
    querySelectorAll(selector) { return selector === ".quiz-card" ? [quiz] : []; },
    createElement: element,
    createTreeWalker() { return { nextNode() { return false; } }; }
  };
  const context = {
    document,
    window: translationAvailable ? { practiceTranslations: {} } : {},
    NodeFilter: { SHOW_TEXT: 4 },
    localStorage: {
      getItem(key) { return storage[key]; },
      setItem(key, value) { storage[key] = value; }
    },
    console
  };
  const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  vm.runInNewContext(app, context);
  return { button, correct, incorrect, feedback, document, storage };
}

const page = setup("en");
assert.equal(page.document.documentElement.lang, "en");
page.correct.click();
assert.match(page.feedback.textContent, /^Correct!/);
page.button.click();
assert.equal(page.document.documentElement.lang, "fr");
assert.match(page.feedback.textContent, /^Bonne réponse/);
assert.equal(page.storage["site-language"], "fr");
page.incorrect.click();
assert.match(page.feedback.textContent, /^Pas tout à fait/);
page.button.click();
assert.match(page.feedback.textContent, /^Not quite/);
assert.equal(page.storage["site-language"], "en");

const unavailable = setup("en", false);
assert.equal(unavailable.document.documentElement.lang, "fr");
unavailable.correct.click();
assert.match(unavailable.feedback.textContent, /^Bonne réponse/);
