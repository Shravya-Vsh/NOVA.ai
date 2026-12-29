import {generateSuggestionsHTML, suggestions} from '../data/suggestions.js';

function loadPage() {
  document.querySelector('.js-suggestions-container').innerHTML = generateSuggestionsHTML();
  
  generateSuggestionsText();
  
  document.querySelector('.js-send-button').addEventListener('click', () => {
    sendMessage();
  });
  
  document.querySelector('.js-type-box').addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.keyCode === 13) {
      sendMessage();
    }
  });
}
loadPage();

function sendMessage() {
  let value = document.querySelector('.js-type-box').value.trim();
  
  if (value) {
    const carrier = document.createElement('div');
    carrier.classList.add('message-carrier');
    
    const message = document.createElement('div');
    message.classList.add('your-message');
    message.textContent = value;
    carrier.appendChild(message);
    
    const aiReply = 'Hello, Legend!';
    
    const reply = document.createElement('div');
    reply.classList.add('ai-reply')
    reply.textContent = aiReply;
    carrier.appendChild(reply);
    
    document.querySelector('.js-messages').appendChild(carrier);
  
    document.querySelector('.js-type-box').value = '';
    document.querySelector('.js-suggestions-container').classList.add('hide-container');
    document.querySelectorAll('.js-hide').forEach((element) => {
      element.classList.add('hide-container');
    });
  }
}

function generateSuggestionsText() {
  document.querySelectorAll('.js-suggestion').forEach((card) => {
    card.addEventListener('click', () => {
      const match = suggestions.find((s) => s.id === card.dataset.suggestionId);
      
      if (match) {
        document.querySelector('.js-type-box').value = match.text;
        sendMessage();
      }
    });
  });
}