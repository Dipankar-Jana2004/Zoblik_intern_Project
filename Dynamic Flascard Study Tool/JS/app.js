document.addEventListener("DOMContentLoaded", () => {
  const fm = new FlashcardManager();
  const sm = new StorageManager();
  const dm = new DOMManager();
  const logic = new FlashcardLogic(fm, dm, sm);
  const events = new EventManager(logic);

  logic.initializeApp();
  events.initializeEvents();
  console.log("✅ Flashcard Study Tool initialized");
});
