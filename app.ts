interface Flashcard {
  question: string;
  answer: string;
}

const flashcards: Flashcard[] = [
  {
    question: "What is TypeScript and how does it relate to JavaScript?",
    answer: "TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds optional static types and tooling support while preserving JS compatibility.",
  },
  {
    question: "What are the primary benefits of using TypeScript?",
    answer: "Benefits include early error detection, improved editor integration, better refactoring support, and clearer contracts through static types.",
  },
  {
    question: "What is type inference in TypeScript?",
    answer: "Type inference is when the compiler automatically determines the type of a variable or expression from its value or usage.",
  },
  {
    question: "How does TypeScript's structural typing system work?",
    answer: "TypeScript uses structural typing, meaning type compatibility is based on member shape rather than explicit declarations or names.",
  },
  {
    question: "What is the difference between an interface and a type alias?",
    answer: "Interfaces can be extended and merged, while type aliases can describe unions, intersections, tuples and more complex types.",
  },
  {
    question: "What is a union type?",
    answer: "A union type allows a value to be one of several types, expressed with a vertical bar, like string | number.",
  },
  {
    question: "What is an intersection type?",
    answer: "An intersection type combines multiple types into one so a value must satisfy all included type requirements.",
  },
  {
    question: "What is the any type and when should you avoid it?",
    answer: "any disables type checking for a value. It should be avoided when safer, narrower types are available.",
  },
  {
    question: "What is the unknown type?",
    answer: "unknown is a safer alternative to any; you must narrow it before using it because the compiler can't assume its shape.",
  },
  {
    question: "What is the never type used for?",
    answer: "never represents values that never occur, such as a function that always throws or an exhaustive switch branch.",
  },
  {
    question: "What does strictNullChecks do?",
    answer: "strictNullChecks makes null and undefined separate from other types, preventing them from being assigned unless explicitly allowed.",
  },
  {
    question: "What are generics in TypeScript?",
    answer: "Generics let you write reusable components that work with a variety of types while preserving type safety.",
  },
  {
    question: "How do you declare a tuple type?",
    answer: "A tuple is an array with fixed element types and order, like [string, number] for a two-element tuple.",
  },
  {
    question: "What is type assertion?",
    answer: "Type assertion tells the compiler to treat a value as a specific type when you know more about it than the compiler does.",
  },
  {
    question: "What is the purpose of readonly in TypeScript?",
    answer: "readonly marks properties or arrays as immutable so they cannot be reassigned after their initial creation.",
  },
  {
    question: "How do enums work in TypeScript?",
    answer: "Enums provide named constants. Numeric and string enums are supported and compile to JavaScript objects.",
  },
  {
    question: "What are decorators in TypeScript?",
    answer: "Decorators are experimental annotations for classes, methods, or properties that let you add metadata or wrap behavior.",
  },
  {
    question: "What is optional chaining?",
    answer: "Optional chaining (?.) allows safe property access when a value may be null or undefined without throwing an error.",
  },
  {
    question: "What is nullish coalescing?",
    answer: "Nullish coalescing (??) returns the right-hand value only when the left-hand value is null or undefined.",
  },
  {
    question: "How does TypeScript handle this in functions?",
    answer: "TypeScript can type the this parameter explicitly in functions and methods to avoid runtime confusion and improve safety.",
  },
  {
    question: "What is a discriminated union?",
    answer: "A discriminated union uses a common literal property to distinguish between union members and enables safer exhaustive checks.",
  },
  {
    question: "What are ambient declarations?",
    answer: "Ambient declarations (declare) describe types for existing JavaScript code or external libraries without emitting runtime code.",
  },
  {
    question: "What is the difference between modules and namespaces?",
    answer: "Modules are file-based and use import/export, while namespaces are legacy internal modules for organizing code in the global scope.",
  },
  {
    question: "How can you prevent excess property checks?",
    answer: "Use type assertions, index signatures, or an intermediate variable to bypass excess property checking when needed.",
  },
  {
    question: "Why should you prefer explicit types for public APIs?",
    answer: "Explicit APIs improve readability, reduce ambiguity, and make it easier for consumers to use your code safely.",
  },
];

const card = document.getElementById("card") as HTMLDivElement;
const questionElement = document.getElementById("question") as HTMLParagraphElement;
const answerElement = document.getElementById("answer") as HTMLParagraphElement;
const counterElement = document.getElementById("counter") as HTMLSpanElement;
const sideLabel = document.getElementById("sideLabel") as HTMLSpanElement;
const prevButton = document.getElementById("prevButton") as HTMLButtonElement;
const nextButton = document.getElementById("nextButton") as HTMLButtonElement;
const flipButton = document.getElementById("flipButton") as HTMLButtonElement;
const shuffleButton = document.getElementById("shuffleButton") as HTMLButtonElement;

let currentIndex = 0;
let isFlipped = false;
const totalCards = flashcards.length;

function updateStatus(): void {
  counterElement.textContent = `Card ${currentIndex + 1} of ${totalCards}`;
  sideLabel.textContent = isFlipped ? "Answer side" : "Question side";
}

function renderCard(): void {
  const cardData = flashcards[currentIndex];
  questionElement.textContent = cardData.question;
  answerElement.textContent = cardData.answer;
  card.classList.toggle("is-flipped", isFlipped);
  updateStatus();
}

function flipCard(): void {
  isFlipped = !isFlipped;
  renderCard();
}

function navigate(delta: number): void {
  currentIndex = (currentIndex + delta + totalCards) % totalCards;
  isFlipped = false;
  renderCard();
}

function shuffleDeck(): void {
  for (let i = totalCards - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [flashcards[i], flashcards[j]] = [flashcards[j], flashcards[i]];
  }

  currentIndex = 0;
  isFlipped = false;
  renderCard();
}

function attachEvents(): void {
  card.addEventListener("click", flipCard);
  prevButton.addEventListener("click", () => navigate(-1));
  nextButton.addEventListener("click", () => navigate(1));
  flipButton.addEventListener("click", flipCard);
  shuffleButton.addEventListener("click", shuffleDeck);
}

document.addEventListener("DOMContentLoaded", () => {
  attachEvents();
  renderCard();
});
