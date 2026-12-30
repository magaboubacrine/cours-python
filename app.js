document.querySelectorAll(".quiz-card").forEach((quiz) => {
  const feedback = quiz.querySelector(".quiz-feedback");

  quiz.querySelectorAll(".answer").forEach((answer) => {
    answer.addEventListener("click", () => {
      quiz.querySelectorAll(".answer").forEach((choice) => {
        choice.classList.remove("correct", "incorrect");
      });

      const isCorrect = answer.dataset.correct === "true";
      answer.classList.add(isCorrect ? "correct" : "incorrect");
      feedback.textContent = isCorrect
        ? "Bonne réponse ! Ouvrez l'explication pour revoir le raisonnement."
        : "Pas tout à fait. Réessayez ou consultez l'explication.";
      feedback.className = `quiz-feedback ${isCorrect ? "success" : "try-again"}`;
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
});
