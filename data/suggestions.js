export const suggestions = [
  {
    id: '1',
    image: 'images/bulb.png',
    alt: 'Glowing bulb sticker',
    text: 'Explain something simple'
  },
  {
    id: '2',
    image: 'images/coding-brackets.png',
    alt: 'Coding brackets sticker',
    text: 'Help with coding'
  },
  {
    id: '3',
    image: 'images/rocket.png',
    alt: 'Rocket sticker',
    text: 'Give me ideas'
  },
  {
    id: '4',
    image: 'images/chat-bubble.png',
    alt: 'Chat bubble sticker',
    text: 'Just chat!'
  }
];

export function generateSuggestionsHTML() {
  let suggestionsHTML = '';
  
  suggestions.forEach((suggestion) => {
    suggestionsHTML += `
      <div class="suggestion js-suggestion">
        <img src="${suggestion.image}" alt="${suggestion.alt}">
        <div class="text-suggestion">${suggestion.text}</div>
        <button class="js-suggestion-button-${suggestion.id}">⟩</button>
      </div>
    `;
  });
  
  return suggestionsHTML;
}