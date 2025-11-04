class EventManager {
  constructor(logic) {
    this.logic = logic;
    this.dom = logic.dom;
  }

  initializeEvents() {
    document.getElementById("flip-btn").addEventListener("click", () => this.logic.flipCard());
    document.getElementById("mark-known-btn").addEventListener("click", () => this.logic.markAsKnown());
    document.getElementById("reset-btn").addEventListener("click", () => {
      if (confirm("Reset all progress?")) this.logic.resetProgress();
    });
    document.getElementById("study-btn").addEventListener("click", () => this.logic.showStudyScreen());
    document.getElementById("progress-btn").addEventListener("click", () => this.logic.showProgressScreen());

    document.querySelector(".flashcard").addEventListener("click", () => this.logic.flipCard());

    document.addEventListener("keydown", e => {
      if (e.key === " " || e.key === "Spacebar") { e.preventDefault(); this.logic.flipCard(); }
      if (e.key === "Enter") { e.preventDefault(); this.logic.markAsKnown(); }
      if (e.key === "ArrowRight") { e.preventDefault(); this.logic.nextCard(); }
    });

    window.addEventListener("beforeunload", () => this.logic.saveData());
  }
}
