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
});
