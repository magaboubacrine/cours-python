const languageButton = document.querySelector(".language-toggle");
const header = document.querySelector(".site-header");
const main = document.querySelector("main");
const isHome = Boolean(document.querySelector(".hero#accueil"));
const courses = {
  beginner: {
    title: "Python fundamentals — Beginner",
    description: "An introduction to Python: variables, conditions, loops, functions and lists."
  },
  intermediate: {
    title: "Scientific computing and models — Intermediate",
    description: "Intermediate Python: matrices, graphs, simulations, interpolation and regression."
  }
};
const course = window.courseTranslations && Object.hasOwn(courses, document.body.dataset.course)
  ? courses[document.body.dataset.course] : null;
const practicePages = {
  exercises: {
    title: "Interactive exercises — Python",
    description: "Interactive Python exercises with answers and explanations.",
    translations: window.practiceTranslations
  },
  assessment: {
    title: "Selected assessment solutions — Python",
    description: "Reformulated problems and detailed solutions: Monte Carlo, dice, interpolation, regression, sequences and random walks.",
    translations: window.assessmentTranslations && window.solutionsTranslations
      ? { ...window.solutionsTranslations, ...window.assessmentTranslations } : null
  },
  numbers: {
    title: "Practice solutions: equations and numbers — Python",
    description: "Solutions to nine Python exercises on equations, sums, lists, greatest common divisors, primes and partitions.",
    translations: window.solutionsTranslations
  },
  matrices: {
    title: "Practice solutions: matrices and graphs — Python",
    description: "Python exercise solutions: matrices, graphs and linear algebra.",
    translations: window.solutionsTranslations
  }
};
const page = Object.hasOwn(practicePages, document.body.dataset.practice)
  ? practicePages[document.body.dataset.practice] : null;
const translatedPractice = page && page.translations ? page : null;
const isTranslatedPage = isHome || Boolean(course || translatedPractice);
let currentLanguage = "fr";

function updateQuizFeedback(quiz) {
  const feedback = quiz.querySelector(".quiz-feedback");
  if (!feedback || !quiz.dataset.feedback) return;
  const messages = {
    fr: {
      correct: "Bonne réponse ! Ouvrez l'explication pour revoir le raisonnement.",
      incorrect: "Pas tout à fait. Réessayez ou consultez l'explication."
    },
    en: {
      correct: "Correct! Open the explanation to review the reasoning.",
      incorrect: "Not quite. Try again or read the explanation."
    }
  };
  feedback.textContent = messages[currentLanguage][quiz.dataset.feedback];
}

if (languageButton && header && main) {
  const english = {
    "Aller au contenu": "Skip to content",
    "Python, à votre rythme": "Python, at your own pace",
    "Ouvrir le menu": "Open menu",
    "Débutant": "Beginner",
    "Intermédiaire": "Intermediate",
    "Solutions TP": "Practice solutions",
    "Solutions CC": "Assessment solutions",
    "Exercices": "Exercises",
    "Cours de programmation · Tous niveaux": "Programming courses · All levels",
    "Comprendre le code.": "Understand code.",
    "Construire des projets.": "Build projects.",
    "Des premiers programmes aux simulations numériques et à la modélisation, progressez avec des notions expliquées simplement et des exercices pour pratiquer.": "From your first programs to numerical simulations and modelling, learn with clear explanations and practical exercises.",
    "Algorithmique": "Algorithms",
    "Calcul scientifique": "Scientific computing",
    "Explorer les parcours": "Explore courses",
    "Faire des exercices": "Try exercises",
    "Parcours débutant · intermédiaire · avancé": "Beginner · intermediate · advanced courses",
    "n : ℕ → expérience": "n : ℕ → experiment",
    "Syntaxe & logique": "Syntax & logic",
    "De la théorie aux applications": "From theory to practice",
    "Choisir un parcours": "Choose a course",
    "De l’écriture du premier script": "From your first script",
    "à la modélisation.": "to modelling.",
    "Vous pouvez commencer par les bases, puis approfondir les outils de calcul scientifique à votre rythme.": "Start with the basics, then explore scientific computing tools at your own pace.",
    "01 / FONDAMENTAUX": "01 / FUNDAMENTALS",
    "Les fondamentaux de Python": "Python fundamentals",
    "Variables, conditions, boucles, fonctions et listes : les outils pour écrire vos premiers programmes.": "Variables, conditions, loops, functions and lists: the tools to write your first programs.",
    "Syntaxe": "Syntax",
    "Logique": "Logic",
    "Commencer le cours": "Start learning",
    "02 / MODÉLISATION": "02 / MODELLING",
    "Calcul scientifique et modèles": "Scientific computing and models",
    "Explorez les simulations, les approximations numériques et l'ajustement de modèles aux données.": "Explore simulations, numerical approximations and fitting models to data.",
    "Découvrir le parcours": "Explore the course",
    "03 / ENTRAÎNEMENT": "03 / PRACTICE",
    "Exercices avec correction": "Exercises with solutions",
    "Testez votre compréhension avec des questions immédiates, des indices et des solutions expliquées.": "Test your understanding with quick questions, hints and explained solutions.",
    "Pratique": "Practice",
    "S'entraîner": "Start practising",
    "La méthode": "The method",
    "Comprendre, pratiquer,": "Understand, practise,",
    "progresser.": "make progress.",
    "Découvrir": "Discover",
    "Une notion expliquée à la fois.": "One concept explained at a time.",
    "Pratiquer": "Practise",
    "Des exercices pour réutiliser le code.": "Exercises to put code into practice.",
    "Appliquer": "Apply",
    "Un mini-projet pour consolider.": "A mini-project to reinforce your skills.",
    "Cours de programmation Python": "Python programming courses",
    "Revenir en haut ↑": "Back to top ↑"
  };
  if (course) Object.assign(english, window.courseTranslations);
  if (translatedPractice) Object.assign(english, translatedPractice.translations);
  const roots = [header, document.querySelector(".skip-link")];
  if (isTranslatedPage) roots.push(main, document.querySelector(".site-footer"));
  const textNodes = [];
  for (const root of roots.filter(Boolean)) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest("code, .language-toggle")) continue;
      const original = node.nodeValue;
      if (Object.hasOwn(english, original.trim())) {
        textNodes.push({ node, original, translation: english[original.trim()] });
      }
    }
  }

  const notice = document.createElement("p");
  notice.className = "language-notice";
  notice.lang = "en";
  notice.textContent = course || translatedPractice
    ? "Code examples retain their French identifiers, comments and messages. Text inside graphics may also remain in French."
    : "The English translation is in progress. This page's lessons and solutions are currently in French.";
  notice.hidden = true;
  main.before(notice);

  const attributes = [
    [header.querySelector(".wordmark[aria-label]"), "aria-label", "Python, at your own pace — home"],
    [header.querySelector(".site-nav"), "aria-label", "Main navigation"]
  ];
  if (isHome) {
    attributes.push(
      [document.querySelector(".hero-tags"), "aria-label", "Course topics"],
      [document.querySelector(".code-window"), "aria-label", "Python code example"],
      [document.querySelector('meta[name="description"]'), "content", "Progressive courses and exercises for learning Python programming."]
    );
  }
  if (course || translatedPractice) {
    attributes.push([document.querySelector('meta[name="description"]'), "content", (course || translatedPractice).description]);
  }
  if (translatedPractice) {
    document.querySelectorAll(".answers[aria-label]").forEach((element) => {
      attributes.push([element, "aria-label", "Choose an answer"]);
    });
    document.querySelectorAll(".exercise-index[aria-label]").forEach((element) => {
      attributes.push([element, "aria-label", "Exercise contents"]);
    });
    document.querySelectorAll("main img[alt]").forEach((element) => {
      const translation = window.solutionImageTranslations?.[element.getAttribute("alt")];
      if (translation) attributes.push([element, "alt", translation]);
    });
  }
  const translatedAttributes = attributes.filter(([element]) => element)
    .map(([element, name, translation]) => ({ element, name, original: element.getAttribute(name), translation }));
  const originalTitle = document.title;

  function applyLanguage(language) {
    const useEnglish = language === "en";
    currentLanguage = useEnglish && isTranslatedPage ? "en" : "fr";
    for (const { node, original, translation } of textNodes) {
      node.nodeValue = useEnglish ? original.replace(original.trim(), translation) : original;
    }
    for (const { element, name, original, translation } of translatedAttributes) {
      element.setAttribute(name, useEnglish ? translation : original);
    }
    document.querySelectorAll(".quiz-card").forEach(updateQuizFeedback);
    document.documentElement.lang = useEnglish && isTranslatedPage ? "en" : "fr";
    header.lang = useEnglish ? "en" : "fr";
    const skipLink = document.querySelector(".skip-link");
    if (skipLink) skipLink.lang = useEnglish ? "en" : "fr";
    notice.hidden = !useEnglish || isHome;
    languageButton.textContent = useEnglish ? "FR" : "EN";
    languageButton.setAttribute("aria-label", useEnglish ? "Passer en français" : "Switch to English");
    languageButton.lang = useEnglish ? "fr" : "en";
    document.title = useEnglish && isHome ? "Python, at your own pace — Courses"
      : useEnglish && (course || translatedPractice) ? (course || translatedPractice).title : originalTitle;
  }

  let language = "fr";
  try {
    if (localStorage.getItem("site-language") === "en") language = "en";
  } catch (error) {
    console.warn("Language preference could not be read:", error);
  }
  applyLanguage(language);
  languageButton.hidden = false;
  languageButton.addEventListener("click", () => {
    language = language === "fr" ? "en" : "fr";
    applyLanguage(language);
    try {
      localStorage.setItem("site-language", language);
    } catch (error) {
      console.warn("Language preference could not be saved:", error);
    }
  });
}

document.querySelectorAll(".quiz-card").forEach((quiz) => {
  const feedback = quiz.querySelector(".quiz-feedback");

  quiz.querySelectorAll(".answer").forEach((answer) => {
    answer.addEventListener("click", () => {
      quiz.querySelectorAll(".answer").forEach((choice) => {
        choice.classList.remove("correct", "incorrect");
      });

      const isCorrect = answer.dataset.correct === "true";
      answer.classList.add(isCorrect ? "correct" : "incorrect");
      quiz.dataset.feedback = isCorrect ? "correct" : "incorrect";
      updateQuizFeedback(quiz);
      feedback.className = `quiz-feedback ${isCorrect ? "success" : "try-again"}`;
    });
  });

});

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    });
  });
}
