class DOMManager {
  constructor() {
    this.cardTermElement = document.getElementById("card-term");
    this.cardDefinitionElement = document.getElementById("card-definition");
    this.flashcardElement = document.querySelector(".flashcard");
    this.cardsRemainingElement = document.getElementById("cards-remaining");
    this.totalCardsElement = document.getElementById("total-cards");
    this.knownCountElement = document.getElementById("known-count");
    this.remainingCountElement = document.getElementById("remaining-count");
    this.completedListElement = document.getElementById("completed-list");
    this.flashcardScreen = document.getElementById("flashcard-screen");
    this.progressScreen = document.getElementById("progress-screen");
    this.studyBtn = document.getElementById("study-btn");
    this.progressBtn = document.getElementById("progress-btn");
  }

  displayCard(term, definition, isFlipped) {
    this.cardTermElement.textContent = term || "No term available";
    this.cardDefinitionElement.textContent = definition || "No definition available";
    this.flashcardElement.classList.toggle("flipped", isFlipped);
  }

  updateCounters(remaining, total, known) {
    this.cardsRemainingElement.textContent = remaining;
    this.totalCardsElement.textContent = total;
    this.knownCountElement.textContent = known;
    this.remainingCountElement.textContent = remaining;
  }

  updateCompletedList(knownCards) {
    this.completedListElement.innerHTML = "";
    if (knownCards.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "No terms mastered yet. Start studying!";
      this.completedListElement.appendChild(empty);
      return;
    }
    knownCards.forEach(card => {
      const termDiv = document.createElement("div");
      termDiv.className = "completed-term";
      termDiv.textContent = card.term;
      this.completedListElement.appendChild(termDiv);
    });
  }

  showEmptyState() {
    this.cardTermElement.textContent = "No flashcards available";
    this.cardDefinitionElement.textContent = "Add some flashcards to get started";
  }

  toggleScreen(screen) {
    this.flashcardScreen.classList.toggle("active", screen === "flashcard");
    this.progressScreen.classList.toggle("active", screen === "progress");
    this.studyBtn.classList.toggle("active", screen === "flashcard");
    this.progressBtn.classList.toggle("active", screen === "progress");
  }
}
