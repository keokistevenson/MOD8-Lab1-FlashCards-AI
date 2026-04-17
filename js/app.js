const flashcards = [
    {
        question: "What is TypeScript and how does it relate to JavaScript?",
        answer: "TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds optional static types and tooling support while preserving JS compatibility."
    },
    {
        question: "What are the primary benefits of using TypeScript?",
        answer: "Benefits include early error detection, improved editor integration, better refactoring support, and clearer application contracts via types."
    },
    {
        question: "What is type inference in TypeScript?",
        answer: "Type inference is when the compiler automatically determines the type of a variable or expression based on its value or usage."
    },
    {
        question: "How does TypeScript's structural typing system work?",
        answer: "TypeScript uses structural typing, meaning compatibility is based on object shape rather than explicit declarations or names."
    },
    {
        question: "What is the difference between an interface and a type alias?",
        answer: "Interfaces can be extended and merged, while type aliases can describe unions, intersections, tuples, and more complex types."
    },
    {
        question: "What is a union type?",
        answer: "A union type allows a value to be one of several types, expressed with a vertical bar, like string | number."
    },
    {
        question: "What is an intersection type?",
        answer: "An intersection type combines multiple types into one, so a value must satisfy all included type requirements."
    },
    {
        question: "What is the any type and when should you avoid it?",
        answer: "any disables type checking for a value. It should be avoided when safer, narrower types are available."
    },
    {
        question: "What is the unknown type?",
        answer: "unknown is a safer alternative to any; you must narrow it before using it because the compiler can't assume its shape."
    },
    {
        question: "What is the never type used for?",
        answer: "never represents values that never occur, such as a function that always throws or an exhaustive switch branch."
    },
    {
        question: "What does strictNullChecks do?",
        answer: "strictNullChecks makes null and undefined separate from other types, preventing them from being assigned unless explicitly allowed."
    },
    {
        question: "What are generics in TypeScript?",
        answer: "Generics let you write reusable components that work with a variety of types while preserving type safety."
    },
    {
        question: "How do you declare a tuple type?",
        answer: "A tuple is an array with fixed element types and order, like [string, number] for a two-element tuple."
    },
    {
        question: "What is type assertion?",
        answer: "Type assertion tells the compiler to treat a value as a specific type when you know more about it than the compiler does."
    },
    {
        question: "What is the purpose of readonly in TypeScript?",
        answer: "readonly marks properties or arrays as immutable so they cannot be reassigned after initial creation."
    },
    {
        question: "How do enums work in TypeScript?",
        answer: "Enums provide named constants. Numeric and string enums are supported; they compile to JavaScript objects."
    },
    {
        question: "What are decorators in TypeScript?",
        answer: "Decorators are experimental annotations for classes, methods, or properties that let you add metadata or wrap behavior."
    },
    {
        question: "What is optional chaining?",
        answer: "Optional chaining (?.) allows safe property access when a value may be null or undefined without throwing an error."
    },
    {
        question: "What is nullish coalescing?",
        answer: "Nullish coalescing (??) returns the right-hand value only when the left-hand value is null or undefined."
    },
    {
        question: "How does TypeScript handle this in functions?",
        answer: "TypeScript can type the this parameter explicitly in functions and methods to avoid runtime confusion and improve safety."
    },
    {
        question: "What is a discriminated union?",
        answer: "A discriminated union uses a common literal property to distinguish between union members and enables safer exhaustive checks."
    },
    {
        question: "What are ambient declarations?",
        answer: "Ambient declarations (declare) describe types for existing JavaScript code or external libraries without emitting runtime code."
    },
    {
        question: "What is the difference between modules and namespaces?",
        answer: "Modules are file-based and use import/export, while namespaces are legacy internal modules for organizing code in the global scope."
    },
    {
        question: "How can you prevent excess property checks?",
        answer: "You can use type assertions, index signatures, or create an intermediate variable to bypass excess property checking."
    },
    {
        question: "Why should you prefer explicit types for public APIs?",
        answer: "Explicit APIs improve readability, reduce ambiguity, and make it easier for consumers to use your code safely."
    }
];
const card = document.getElementById("card");
const questionElement = document.getElementById("question");
const answerElement = document.getElementById("answer");
const counterElement = document.getElementById("counter");
const sideLabel = document.getElementById("sideLabel");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const flipButton = document.getElementById("flipButton");
const shuffleButton = document.getElementById("shuffleButton");
let currentIndex = 0;
let isFlipped = false;
const totalCards = flashcards.length;
function updateStatus() {
    if (counterElement) {
        counterElement.textContent = `Card ${currentIndex + 1} of ${totalCards}`;
    }
    if (sideLabel) {
        sideLabel.textContent = isFlipped ? "Answer side" : "Question side";
    }
}
function renderCard() {
    const cardData = flashcards[currentIndex];
    if (questionElement) {
        questionElement.textContent = cardData.question;
    }
    if (answerElement) {
        answerElement.textContent = cardData.answer;
    }
    if (card) {
        card.classList.toggle("is-flipped", isFlipped);
    }
    updateStatus();
}
function flipCard() {
    isFlipped = !isFlipped;
    renderCard();
}
function navigate(delta) {
    currentIndex = (currentIndex + delta + totalCards) % totalCards;
    isFlipped = false;
    renderCard();
}
function shuffleDeck() {
    for (let i = totalCards - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [flashcards[i], flashcards[j]] = [flashcards[j], flashcards[i]];
    }
    currentIndex = 0;
    isFlipped = false;
    renderCard();
}
function attachEvents() {
    if (card) {
        card.addEventListener("click", flipCard);
    }
    if (prevButton) {
        prevButton.addEventListener("click", () => navigate(-1));
    }
    if (nextButton) {
        nextButton.addEventListener("click", () => navigate(1));
    }
    if (flipButton) {
        flipButton.addEventListener("click", flipCard);
    }
    if (shuffleButton) {
        shuffleButton.addEventListener("click", shuffleDeck);
    }
}
document.addEventListener("DOMContentLoaded", () => {
    attachEvents();
    renderCard();
});
