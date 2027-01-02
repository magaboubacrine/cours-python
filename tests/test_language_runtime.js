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

function setup(initialLanguage, translationAvailable = true, isHome = false) {
  const button = element();
  const header = element();
  const main = element();
  const feedback = element();
  const quiz = element();
  const correct = element();
  const incorrect = element();
  const comment = {
    nodeValue: "# proche de 1/3",
    parentElement: { closest(selector) { return selector === "code" || selector === ".tok-comment"; } }
  };
  const codeIdentifier = {
    nodeValue: "valeur",
    parentElement: { closest(selector) { return selector === "code"; } }
  };
  const authorHeading = {
    nodeValue: "À propos de l'auteur",
    parentElement: { closest() { return false; } }
  };
  const authorLink = {
    nodeValue: "Découvrir mon portfolio complet",
    parentElement: { closest() { return false; } }
  };
  const authorDescription = {
    nodeValue: "J'ai conçu ce cours pour rendre Python accessible aux débutants comme aux étudiants qui souhaitent approfondir le calcul scientifique.",
    parentElement: { closest() { return false; } }
  };
  const authorMethod = {
    nodeValue: "J'y partage une démarche progressive avec des notions expliquées, des exemples exécutables et des exercices corrigés, afin de relier la théorie à la pratique.",
    parentElement: { closest() { return false; } }
  };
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
        "main": main,
        ".hero#accueil": isHome ? element() : null
      }[selector] || null;
    },
    querySelectorAll(selector) { return selector === ".quiz-card" ? [quiz] : []; },
    createElement: element,
    createTreeWalker(root) {
      const nodes = root === main ? [comment, codeIdentifier, ...(isHome ? [authorHeading, authorDescription, authorMethod, authorLink] : [])] : [];
      let index = 0;
      return {
        nextNode() {
          this.currentNode = nodes[index++];
          return Boolean(this.currentNode);
        }
      };
    }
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
  return { button, correct, incorrect, feedback, document, storage, comment, codeIdentifier, authorHeading, authorDescription, authorMethod, authorLink };
}

const page = setup("en");
assert.equal(page.document.documentElement.lang, "en");
assert.equal(page.comment.nodeValue, "# close to 1/3");
assert.equal(page.codeIdentifier.nodeValue, "valeur");
page.correct.click();
assert.match(page.feedback.textContent, /^Correct!/);
page.button.click();
assert.equal(page.document.documentElement.lang, "fr");
assert.equal(page.comment.nodeValue, "# proche de 1/3");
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

const home = setup("fr", true, true);
assert.equal(home.authorHeading.nodeValue, "À propos de l'auteur");
home.button.click();
assert.equal(home.authorHeading.nodeValue, "About the author");
assert.equal(home.authorDescription.nodeValue, "I designed this course to make Python accessible to beginners and to students who want to go further in scientific computing.");
assert.equal(home.authorMethod.nodeValue, "I share a progressive approach with clear explanations, runnable examples and worked exercises that connect theory with practice.");
assert.equal(home.authorLink.nodeValue, "Explore my full portfolio");
home.button.click();
assert.equal(home.authorHeading.nodeValue, "À propos de l'auteur");
assert.match(home.authorDescription.nodeValue, /^J'ai conçu ce cours/);
assert.match(home.authorMethod.nodeValue, /^J'y partage/);
assert.equal(home.authorLink.nodeValue, "Découvrir mon portfolio complet");
