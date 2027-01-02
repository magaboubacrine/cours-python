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
  },
  advanced: {
    title: "Markov chains, renewal and ergodicity — Advanced",
    description: "Advanced Python course on Markov chains, first passage times, renewal, ergodicity and continuous-time simulations."
  }
};
const course = Object.hasOwn(courses, document.body.dataset.course)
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
    "Avancé": "Advanced",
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
    "Bien démarrer": "Getting started",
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
    "03 / AVANCÉ": "03 / ADVANCED",
    "Chaînes de Markov et renouvellement": "Markov chains and renewal",
    "Temps de passage, ergodicité, spectre, simulations continues et chaînes de renouvellement.": "Hitting times, ergodicity, spectra, continuous-time simulations and renewal chains.",
    "Explorer le niveau avancé": "Explore the advanced course",
    "04 / ENTRAÎNEMENT": "04 / PRACTICE",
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
    "À propos de l'auteur": "About the author",
    "J'ai conçu ce cours pour rendre Python accessible aux débutants comme aux étudiants qui souhaitent approfondir le calcul scientifique.": "I designed this course to make Python accessible to beginners and to students who want to go further in scientific computing.",
    "J'y partage une démarche progressive avec des notions expliquées, des exemples exécutables et des exercices corrigés, afin de relier la théorie à la pratique.": "I share a progressive approach with clear explanations, runnable examples and worked exercises that connect theory with practice.",
    "Découvrir mon portfolio complet": "Explore my full portfolio",
    "Cours de programmation Python": "Python programming courses",
    "Revenir en haut ↑": "Back to top ↑",
    "Profils scientifiques": "Academic profiles",
    "Autres profils": "Other profiles"
  };
  if (course) Object.assign(english, window.courseTranslations);
  if (course?.title === "Markov chains, renewal and ergodicity — Advanced" && window.advancedTranslations) {
    Object.assign(english, window.advancedTranslations);
  }
  if (translatedPractice) Object.assign(english, translatedPractice.translations);
  const codeComments = {
    "# proche de 1/3": "# close to 1/3",
    "# Aucune solution réelle : deux solutions complexes conjuguées.": "# No real solutions: two complex conjugate solutions.",
    "# Racine double : le seuil absorbe les erreurs d'arrondi.": "# Double root: the threshold accounts for rounding errors.",
    "# liste non ordonnée par ordre décroissant": "# list is not in descending order",
    "# Exemple reproductible :": "# Reproducible example:",
    "# argmax renvoie le premier maximum : en cas d'égalité,": "# argmax returns the first maximum: if there is a tie,",
    "# la plus petite face est retenue.": "# the smallest die face is chosen.",
    "# Estimation reproductible pour k=5 avec 10 000 parties :": "# Reproducible estimate for k=5 with 10,000 games:",
    "# Avec un seul point d'interpolation, y0 = s.": "# With a single interpolation point, y0 = s.",
    "# Intégrande et test (10 sous-intervalles, degré 2 sur chacun).": "# Integrand and test (10 subintervals, degree 2 on each).",
    "# proche de 0.33871": "# close to 0.33871",
    "# Ici 2 est l'écart-type, selon la convention de numpy.random.normal.": "# Here 2 is the standard deviation, as used by numpy.random.normal.",
    "# En arithmétique flottante, des tirages distincts sont obtenus": "# With floating-point arithmetic, distinct samples are obtained",
    "# presque sûrement ; on vérifie néanmoins la condition de rang.": "# almost surely; nevertheless, we check the rank condition.",
    "# Colonnes : 1, x, x², ..., x^d.": "# Columns: 1, x, x², ..., x^d.",
    "# Exemple : P(x) = 1 - 2x + 0.5x²": "# Example: P(x) = 1 - 2x + 0.5x²",
    "# Questions 4 et 5": "# Questions 4 and 5",
    "# Question 6 : calcul de alpha, beta, gamma": "# Question 6: calculate alpha, beta, gamma",
    "# On choisit la valeur propre non réelle sans supposer l'ordre renvoyé.": "# Select the non-real eigenvalue without assuming the returned order.",
    "# Questions 1 a-d": "# Questions 1 a-d",
    "# Les positions finales sont espacées de 2 : chaque classe en contient deux.": "# Final positions are spaced by 2: each bin contains two.",
    "# Question 2": "# Question 2",
    "# Question 3": "# Question 3",
    "# Mêmes pas aléatoires, dont on retire le drift.": "# Same random steps, with drift removed.",
    "# Pour animer dans une fenêtre interactive, remplacer False par True.": "# To animate in an interactive window, replace False with True."
  };
  const roots = [header, document.querySelector(".skip-link")];
  if (isTranslatedPage) roots.push(main, document.querySelector(".site-footer"));
  const textNodes = [];
  for (const root of roots.filter(Boolean)) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest(".language-toggle")) continue;
      const original = node.nodeValue;
      const translations = node.parentElement.closest("code")
        ? node.parentElement.closest(".tok-comment") ? codeComments : null
        : english;
      if (translations && Object.hasOwn(translations, original.trim())) {
        textNodes.push({ node, original, translation: translations[original.trim()] });
      }
    }
  }

  const notice = document.createElement("p");
  notice.className = "language-notice";
  notice.lang = "en";
  notice.textContent = course || translatedPractice
    ? "Some code identifiers, comments and messages remain in French. Text inside some graphics may also remain in French."
    : "The English translation is in progress. This page's lessons and solutions are currently in French.";
  notice.hidden = true;
  main.before(notice);

  const footer = document.querySelector(".site-footer");
  if (footer && !footer.querySelector(".footer-author")) {
    const author = document.createElement("div");
    author.className = "footer-author";
    author.innerHTML = `
      <strong class="author-name">Mohamed Alfaki ABOUBACRINE ASSADEK</strong>
      <nav class="profile-links" aria-label="Profils scientifiques">
        <a class="profile-link" href="https://github.com/magaboubacrine" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .7A11.3 11.3 0 0 0 8.42 22.72c.56.1.77-.24.77-.54v-2.08c-3.13.68-3.79-1.32-3.79-1.32-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.94.1-.73.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.31 3.11 1.15A10.8 10.8 0 0 1 12 6.24c.96 0 1.92.13 2.82.38 2.16-1.46 3.11-1.15 3.11-1.15.61 1.55.23 2.69.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.13 5.55.4.35.76 1.04.76 2.1v3.06c0 .3.2.65.78.54A11.3 11.3 0 0 0 12 .7Z"/></svg>
        </a>
        <a class="profile-link" href="https://www.linkedin.com/in/mohamed-alfaki-aboubacrine-assadek-ba402614b?utm_source=share_via&amp;utm_content=profile&amp;utm_medium=member_android" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.32 3.5A2.32 2.32 0 1 1 5.32 8.14 2.32 2.32 0 0 1 5.32 3.5ZM3.4 9.65h3.84V20H3.4V9.65ZM9.33 9.65h3.68v1.42h.05c.51-.97 1.76-1.99 3.63-1.99 3.88 0 4.59 2.55 4.59 5.87V20h-3.84v-4.47c0-1.07-.02-2.44-1.49-2.44-1.49 0-1.72 1.16-1.72 2.36V20H9.33V9.65Z"/></svg>
        </a>
        <a class="profile-link profile-hal profile-text" href="https://cv.hal.science/magaboubacrine" target="_blank" rel="noopener noreferrer" aria-label="HAL">HAL</a>
        <a class="profile-link profile-arxiv profile-text" href="https://arxiv.org/a/aboubacrineassadek_m_1.html" target="_blank" rel="noopener noreferrer" aria-label="arXiv">arXiv</a>
        <a class="profile-link profile-orcid profile-text" href="https://orcid.org/0000-0002-3281-1954" target="_blank" rel="noopener noreferrer" aria-label="ORCID">iD</a>
        <details class="profile-more">
          <summary aria-label="Autres profils">•••</summary>
          <div class="profile-more-links">
            <a class="profile-link" href="https://magaboubacrine.github.io/" target="_blank" rel="noopener noreferrer" aria-label="Site personnel">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.92 9H15.9a15.9 15.9 0 0 0-1.1-5.03A8.05 8.05 0 0 1 18.92 11ZM12 4c.9 1.25 1.78 3.58 2.13 7H9.87C10.22 7.58 11.1 5.25 12 4ZM5.08 11A8.05 8.05 0 0 1 9.2 5.97 15.9 15.9 0 0 0 8.1 11H5.08Zm3.02 2h3.26c.35 3.42 1.23 5.75 2.13 7a8.02 8.02 0 0 1-5.39-7Zm3.77 7.03A15.9 15.9 0 0 0 13.97 13h3.95a8.02 8.02 0 0 1-6.05 7.03Z"/></svg>
            </a>
            <a class="profile-link profile-idref profile-text" href="https://www.idref.fr/291702821" target="_blank" rel="noopener noreferrer" aria-label="IdRef">IdRef</a>
          </div>
        </details>
      </nav>`;
    const footerInner = footer.querySelector(".footer-inner");
    const existingParagraph = footerInner?.querySelector(":scope > p");
    if (footerInner && existingParagraph) footerInner.insertBefore(author, existingParagraph);
    else footerInner?.append(author);
  }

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
  if (translatedPractice || course) {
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
  document.querySelectorAll(".profile-links[aria-label]").forEach((element) => {
    attributes.push([element, "aria-label", "Academic profiles"]);
  });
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
    document.querySelectorAll(".profile-more summary").forEach((summary) => {
      summary.textContent = "•••";
      summary.setAttribute("aria-label", useEnglish ? "Other profiles" : "Autres profils");
    });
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
    const progressMeter = document.querySelector(".progress-meter");
    const progressCount = document.querySelector("#progress-count");
    if (progressMeter && progressCount) {
      const count = Number(progressMeter.getAttribute("aria-valuenow") || 0);
      const total = Number(progressMeter.getAttribute("aria-valuemax") || 0);
      progressCount.textContent = useEnglish
        ? `${count} / ${total} quizzes completed`
        : `${count} / ${total} quiz terminés`;
    }
    const playgroundStatus = document.querySelector(".playground-status");
    if (playgroundStatus && ["Prêt", "Ready", "Terminé", "Completed", "Chargement de Python...", "Loading Python...", "Exécution...", "Running...", "Erreur d'exécution", "Runtime error"].includes(playgroundStatus.textContent)) {
      const statusMap = useEnglish
        ? { "Prêt": "Ready", "Chargement de Python...": "Loading Python...", "Exécution...": "Running...", "Terminé": "Completed", "Erreur d'exécution": "Runtime error" }
        : { "Ready": "Ready", "Loading Python...": "Prêt", "Running...": "Prêt", "Completed": "Terminé", "Runtime error": "Erreur d'exécution" };
      playgroundStatus.textContent = statusMap[playgroundStatus.textContent] || playgroundStatus.textContent;
    }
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

const progressPanel = document.querySelector(".progress-panel");
if (progressPanel) {
  const progressMeter = progressPanel.querySelector(".progress-meter");
  const progressCount = progressPanel.querySelector("#progress-count");
  const progressBar = progressPanel.querySelector("#progress-bar");
  const resetProgress = progressPanel.querySelector(".progress-reset");
  const quizCards = [...document.querySelectorAll(".quiz-card")];

  function readCompleted() {
    try {
      const saved = JSON.parse(localStorage.getItem("python-course-progress") || "[]");
      return new Set(saved.filter((index) => Number.isInteger(index)));
    } catch (error) {
      return new Set();
    }
  }

  function saveCompleted(completed) {
    try {
      localStorage.setItem("python-course-progress", JSON.stringify([...completed]));
    } catch (error) {
      console.warn("Progress could not be saved:", error);
    }
  }

  const completed = readCompleted();

  function updateProgress() {
    const total = quizCards.length;
    const count = [...completed].filter((index) => index < total).length;
    const label = currentLanguage === "en"
      ? `${count} / ${total} quizzes completed`
      : `${count} / ${total} quiz terminés`;
    progressCount.textContent = label;
    progressBar.style.width = `${total ? (count / total) * 100 : 0}%`;
    progressMeter.setAttribute("aria-valuenow", String(count));
    progressMeter.setAttribute("aria-valuemax", String(total));
  }

  quizCards.forEach((quiz, index) => {
    quiz.dataset.progressIndex = String(index);
    if (completed.has(index)) quiz.classList.add("quiz-completed");
  });

  quizCards.forEach((quiz, index) => {
    quiz.querySelectorAll(".answer").forEach((answer) => {
      answer.addEventListener("click", () => {
        if (answer.dataset.correct === "true") {
          completed.add(index);
          quiz.classList.add("quiz-completed");
          saveCompleted(completed);
          updateProgress();
        }
      });
    });
  });

  resetProgress?.addEventListener("click", () => {
    completed.clear();
    saveCompleted(completed);
    quizCards.forEach((quiz) => quiz.classList.remove("quiz-completed"));
    updateProgress();
  });

  const exportProgress = progressPanel.querySelector(".progress-export");
  const importProgress = progressPanel.querySelector(".progress-import");
  const importFile = progressPanel.querySelector(".progress-file");

  exportProgress?.addEventListener("click", () => {
    const snapshot = {
      version: 1,
      language: currentLanguage,
      completedQuizIndexes: [...completed],
      pythonCode: (() => {
        try { return localStorage.getItem("python-course-code") || ""; }
        catch (error) { return ""; }
      })(),
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "python-course-progress.json";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  importProgress?.addEventListener("click", () => importFile?.click());
  importFile?.addEventListener("change", () => {
    const file = importFile.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const snapshot = JSON.parse(String(reader.result));
        if (snapshot.version !== 1 || !Array.isArray(snapshot.completedQuizIndexes)) {
          throw new Error("Invalid progress file");
        }
        completed.clear();
        snapshot.completedQuizIndexes
          .filter((index) => Number.isInteger(index) && index >= 0 && index < quizCards.length)
          .forEach((index) => completed.add(index));
        saveCompleted(completed);
        quizCards.forEach((quiz, index) => {
          quiz.classList.toggle("quiz-completed", completed.has(index));
        });
        if (typeof snapshot.pythonCode === "string") {
          localStorage.setItem("python-course-code", snapshot.pythonCode);
          const codeInput = document.querySelector("#python-code");
          if (codeInput) {
            codeInput.value = snapshot.pythonCode;
            codeInput.dispatchEvent(new Event("input"));
          }
        }
        updateProgress();
        if (snapshot.language === "en" && currentLanguage !== "en") languageButton.click();
        window.alert(currentLanguage === "en"
          ? "Progress imported successfully."
          : "Progression importée avec succès.");
      } catch (error) {
        window.alert(currentLanguage === "en"
          ? "This progress file is not valid."
          : "Ce fichier de progression n'est pas valide.");
      } finally {
        importFile.value = "";
      }
    };
    reader.readAsText(file);
  });

  updateProgress();
}

const playground = document.querySelector(".python-playground");
if (playground) {
  const codeInput = playground.querySelector("#python-code");
  const codeOutput = playground.querySelector("#python-output");
  const runButton = playground.querySelector(".playground-run");
  const resetButton = playground.querySelector(".playground-reset");
  const status = playground.querySelector(".playground-status");
  const initialCode = codeInput.value;
  let pyodidePromise = null;

  const editorFrame = codeInput.closest(".editor-frame");
  const editorHighlight = editorFrame?.querySelector(".editor-highlight");
  if (editorHighlight) {
    const tokenPattern = /("""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|#[^\n]*|\b(?:def|class|if|elif|else|for|while|in|return|import|from|as|try|except|raise|with|and|or|not|is|pass|break|continue|lambda|yield|True|False|None)\b|\b(?:print|len|sum|range|enumerate|abs|list|int|float|str|next|ValueError)\b|\b\d+(?:\.\d+)?\b)/g;
    function renderEditor() {
      const code = codeInput.value;
      const fragment = document.createDocumentFragment();
      let end = 0;
      for (const match of code.matchAll(tokenPattern)) {
        fragment.append(document.createTextNode(code.slice(end, match.index)));
        const token = document.createElement("span");
        const text = match[0];
        token.className = text.startsWith("#") ? "tok-comment"
          : /^['"]/.test(text) ? "tok-string"
          : /^\d/.test(text) ? "tok-number"
          : /^(print|len|sum|range|enumerate|abs|list|int|float|str|next|ValueError)$/.test(text)
            ? "tok-builtin" : "tok-keyword";
        token.textContent = text;
        fragment.append(token);
        end = match.index + text.length;
      }
      fragment.append(document.createTextNode(code.slice(end) + "\n"));
      editorHighlight.replaceChildren(fragment);
    }
    codeInput.addEventListener("input", renderEditor);
    codeInput.addEventListener("scroll", () => {
      editorHighlight.scrollTop = codeInput.scrollTop;
      editorHighlight.scrollLeft = codeInput.scrollLeft;
    });
    renderEditor();
    editorFrame.classList.add("highlight-ready");
  }

  try {
    const savedCode = localStorage.getItem("python-course-code");
    if (savedCode !== null) codeInput.value = savedCode;
  } catch (error) {
    console.warn("Code could not be restored:", error);
  }
  codeInput.dispatchEvent(new Event("input"));

  codeInput.addEventListener("input", () => {
    try {
      localStorage.setItem("python-course-code", codeInput.value);
    } catch (error) {
      console.warn("Code could not be saved:", error);
    }
  });

  resetButton?.addEventListener("click", () => {
    codeInput.value = initialCode;
    codeInput.dispatchEvent(new Event("input"));
    codeOutput.textContent = currentLanguage === "en"
      ? "Click Run to execute the program."
      : "Cliquez sur Exécuter pour lancer le programme.";
    try {
      localStorage.setItem("python-course-code", initialCode);
    } catch (error) {
      console.warn("Code could not be reset:", error);
    }
  });

  function loadPyodideRuntime() {
    if (pyodidePromise) return pyodidePromise;
    pyodidePromise = new Promise((resolve, reject) => {
      if (window.loadPyodide) {
        resolve(window.loadPyodide({
          indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/"
        }));
        return;
      }
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
      script.onload = () => resolve(window.loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/"
      }));
      script.onerror = () => reject(new Error("Python runtime could not be downloaded."));
      document.head.append(script);
    });
    pyodidePromise = pyodidePromise.catch((error) => {
      pyodidePromise = null;
      throw error;
    });
    return pyodidePromise;
  }

  runButton?.addEventListener("click", async () => {
    status.textContent = currentLanguage === "en" ? "Loading Python..." : "Chargement de Python...";
    runButton.disabled = true;
    try {
      const pyodide = await loadPyodideRuntime();
      status.textContent = currentLanguage === "en" ? "Running..." : "Exécution...";
      const code = JSON.stringify(codeInput.value);
      const output = await pyodide.runPythonAsync(`
import sys
import io
import traceback
_course_output = io.StringIO()
_course_stdout = sys.stdout
sys.stdout = _course_output
try:
    exec(${code}, {})
except BaseException:
    traceback.print_exc(file=_course_output)
finally:
    sys.stdout = _course_stdout
_course_output.getvalue()
`);
      codeOutput.textContent = output || (currentLanguage === "en"
        ? "Program completed with no output."
        : "Programme terminé sans résultat.");
      status.textContent = currentLanguage === "en" ? "Completed" : "Terminé";
    } catch (error) {
      const runtimeDownloadError = error?.message === "Python runtime could not be downloaded.";
      codeOutput.textContent = runtimeDownloadError
        ? (currentLanguage === "en"
          ? "The Python runtime could not be downloaded. Check your connection and try again."
          : "Le moteur Python n'a pas pu être téléchargé. Vérifiez votre connexion puis réessayez.")
        : (error?.message || String(error));
      status.textContent = currentLanguage === "en" ? "Runtime error" : "Erreur d'exécution";
    } finally {
      runButton.disabled = false;
    }
  });

  const challengeSelect = playground.querySelector("#challenge-select");
  const challengeCheck = playground.querySelector(".challenge-check");
  const challengeResult = playground.querySelector(".challenge-result");

  const challengeTests = {
    moyenne: `
def moyenne_test():
    assert moyenne([12, 15, 18]) == 15.0
    assert moyenne([-2, 2]) == 0.0
    try:
        moyenne([])
    except ValueError:
        return
    raise AssertionError("moyenne([]) doit lever ValueError")
moyenne_test()
`,
    pgcd: `
def pgcd_test():
    assert pgcd(84, 30) == 6
    assert pgcd(-12, -8) == 4
    assert pgcd(12, 0) == 12
pgcd_test()
`,
    premiers: `
def premiers_test():
    assert premiers_jusqua(10) == [2, 3, 5, 7]
    assert premiers_jusqua(1) == []
    assert premiers_jusqua(30) == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
premiers_test()
`,
    suite: `
def suite_test():
    assert termes_suite(0) == []
    assert termes_suite(1) == [0]
    assert termes_suite(6) == [0, 1, 0.5, 0.75, 0.625, 0.6875]
suite_test()
`,
    passage: `
def passage_test():
    assert premier_passage([0, 1, 1, 2], 2) == 3
    assert premier_passage([1, 0, 1], 1) == 2
    assert premier_passage([1, 0, 0], 1) is None
passage_test()
`
  };

  challengeCheck?.addEventListener("click", async () => {
    challengeResult.className = "challenge-result";
    challengeCheck.disabled = true;
    challengeResult.textContent = currentLanguage === "en"
      ? "Loading Python and running tests..."
      : "Chargement de Python et tests en cours...";
    try {
      const pyodide = await loadPyodideRuntime();
      const code = JSON.stringify(codeInput.value);
      const test = JSON.stringify(challengeTests[challengeSelect.value]);
      const result = await pyodide.runPythonAsync(`
import io
import traceback
_challenge_output = io.StringIO()
try:
    namespace = {}
    exec(${code}, namespace)
    exec(${test}, namespace)
except BaseException as exc:
    traceback.print_exc(file=_challenge_output)
    _challenge_result = "FAIL\\n" + _challenge_output.getvalue()
else:
    _challenge_result = "PASS"
_challenge_result
`);
      if (result === "PASS") {
        challengeResult.className = "challenge-result success";
        challengeResult.textContent = currentLanguage === "en"
          ? "All listed tests passed; other cases may still fail."
          : "Tous les tests indiqués ont réussi ; d'autres cas peuvent échouer.";
      } else {
        challengeResult.className = "challenge-result error";
        challengeResult.textContent = currentLanguage === "en"
          ? "Tests failed. Check the function name and edge cases."
          : "Tests échoués. Vérifiez le nom de la fonction et les cas limites.";
        codeOutput.textContent = String(result).replace(/^FAIL\n/, "");
      }
    } catch (error) {
      challengeResult.className = "challenge-result error";
      challengeResult.textContent = currentLanguage === "en"
        ? "The Python runtime could not be loaded."
        : "Le moteur Python n'a pas pu être chargé.";
    } finally {
      challengeCheck.disabled = false;
    }
  });
}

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
