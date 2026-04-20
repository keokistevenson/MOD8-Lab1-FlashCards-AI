## Reflections on AI-Assisted Development
 I think I frustrated because I felt like I shouldn’t have to be a developer and really pay close attention to what I’m doing to use these tools. I was under the impression that all I needed to do was provide it with instructions and steadily improve on it. But it keeps breaking. 
## 1. Where AI Saved Time
AI significantly accelerated the initial setup and full implementation of the Flashcards app. Subsequent changes if not precise often broke original working pieces. After doing this a couple times I really just wanted to start from scratch and see how far I could go.
## 2. At Least One AI Bug You Identified and How You Fixed It
After I changed the css, the card stopped flipping correctly.
.card.is-flipped {
transform: rotateY(180deg);
}

Needed
.card {
width: var(--card-width);
max-width: 100%;
height: var(--card-height);
position: relative;
perspective: 1400px;
transform-style: preserve-3d;
transition: transform 0.6s ease;
}

## 3. A Code Snippet You Refactored for Clarity
Before I reverted the code because copilot messed everything up it was preventing me from adding spaced to cards at one point. I have no idea why it did this. But the code was removing spaces from the input so that I couldn’t even type them. I found code trimming the input and removed the trim from the end .
newCardForm.addEventListener(change, (e) => {
  e.preventDefault();
  const front = cardFrontInput.value.trim();  
  const back = cardBackInput.value.trim();    
  if (front && back) {  
    const deck = decks.find(d => d.id === activeDeckId);
    if (deck) {
      if (editingCardId) {
        // Editing existing card
        const cardData = deck.cards.find(c => c.id === editingCardId);
        if (cardData) {
          cardData.front = front;
          cardData.back = back;
        }
      } else {
        // Creating new card
        deck.cards.push({ id: generateId(), front, back });
      }
      saveData();
      renderMain();
      hideModal(newCardModal);
    }
  }
  // If front or back is empty after trimming, the card is not added
});

## 4. One Accessibility Improvement You Added
 <label for="searchInput">Search cards</label>
        <input id="searchInput" type="search" placeholder="Search cards" />
## 5. What Prompt Changes Improved AI Output
I was casual in this project. The initial response was impressive. But additional responses to the project had to be very precise because it would completely wreck the code. I should have commited some of my bad code but I only commited what was working. I had to revert to the last commit many times. It seems to have difficulty refactoring code. I can only imagine what it would do to complex production code with thousands of lines of code.
It my opinion its best to really think about what you want first because if you start off on the wrong foot, reversing course is not that easy.  Only very simple and precise commands moved the code base forward. 
While this not biology, I can only imagine that using an analogy of a train wreck would be giving Darwinian evolution too much credit.
