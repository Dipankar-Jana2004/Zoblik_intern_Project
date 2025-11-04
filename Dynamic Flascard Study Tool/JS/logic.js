class FlashcardLogic {
  constructor(flashcardManager, domManager, storageManager) {
    this.fm = flashcardManager;
    this.dom = domManager;
    this.storage = storageManager;
  }

  initializeApp() {
    const saved = this.storage.loadData();
    this.fm.initialize(saved.flashcards || initialFlashcards);
    this.fm.knownCards = saved.knownCards || [];
    this.updateUI();
  }

  updateUI() {
    const current = this.fm.getCurrentCard();
    if (!current) {
      this.dom.showEmptyState();
    } else {
      this.dom.displayCard(current.term, current.definition, this.fm.isFlipped);
    }
    this.dom.updateCounters(this.fm.flashcards.length, this.fm.flashcards.length + this.fm.knownCards.length, this.fm.knownCards.length);
    this.dom.updateCompletedList(this.fm.knownCards);
  }

  flipCard() {
    this.fm.flipCard();
    this.updateUI();
  }

  markAsKnown() {
    this.fm.markAsKnown();
    this.updateUI();
    this.saveData();
  }

  nextCard() {
    if (this.fm.currentIndex < this.fm.flashcards.length - 1) {
      this.fm.currentIndex++;
      this.fm.isFlipped = false;
      this.updateUI();
    }
  }

  resetProgress() {
    this.storage.clearData();
    this.fm.initialize(initialFlashcards);
    this.updateUI();
  }

  saveData() {
    this.storage.saveData(this.fm.flashcards, this.fm.knownCards);
  }

  showStudyScreen() { this.dom.toggleScreen("flashcard"); }
  showProgressScreen() { this.dom.toggleScreen("progress"); }
}
