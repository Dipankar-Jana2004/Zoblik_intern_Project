class StorageManager {
  saveData(flashcards, knownCards) {
    localStorage.setItem("flashcards", JSON.stringify(flashcards));
    localStorage.setItem("knownCards", JSON.stringify(knownCards));
  }

  loadData() {
    try {
      const flashcards = JSON.parse(localStorage.getItem("flashcards")) || null;
      const knownCards = JSON.parse(localStorage.getItem("knownCards")) || [];
      return { flashcards, knownCards };
    } catch (e) {
      console.error("Error reading storage:", e);
      return { flashcards: null, knownCards: [] };
    }
  }

  clearData() {
    localStorage.removeItem("flashcards");
    localStorage.removeItem("knownCards");
  }
}
