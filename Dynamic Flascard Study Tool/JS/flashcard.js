const initialFlashcards = [
  { term: "HTML Structure", definition: "Skeleton of web page" },
  { term: "CSS Styling", definition: "Visual presentation of web page" },
  { term: "JavaScript Logic", definition: "Programming functionality of web page" },
  { term: "DOM Manipulation", definition: "Changing webpage content dynamically" },
  { term: "Event Handling", definition: "Responding to user interactions" },
  { term: "Arrays", definition: "Ordered collection of values" },
  { term: "Objects", definition: "Collection of key-value pairs" },
  { term: "Loops", definition: "Repeating code execution" },
  { term: "Conditionals", definition: "Making decisions in code" },
  { term: "localStorage", definition: "Browser-based persistent storage" },
  { term: "JSON", definition: "Data interchange format" },
  { term: "Debugging", definition: "Finding and fixing errors in code" }
];

class FlashcardManager {
  constructor() {
    this.flashcards = [];
    this.knownCards = [];
    this.currentIndex = 0;
    this.isFlipped = false;
  }

  initialize(flashcards) {
    this.flashcards = [...flashcards];
    this.knownCards = [];
    this.currentIndex = 0;
    this.isFlipped = false;
  }

  getCurrentCard() {
    return this.flashcards.length > 0 ? this.flashcards[this.currentIndex] : null;
  }

  flipCard() {
    this.isFlipped = !this.isFlipped;
    return this.isFlipped;
  }

  markAsKnown() {
    if (this.flashcards.length === 0) return null;
    const knownCard = this.flashcards.splice(this.currentIndex, 1)[0];
    this.knownCards.push(knownCard);

    if (this.currentIndex >= this.flashcards.length && this.flashcards.length > 0) {
      this.currentIndex = this.flashcards.length - 1;
    }
    this.isFlipped = false;
    return knownCard;
  }
}
