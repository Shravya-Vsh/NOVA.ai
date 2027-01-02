import {generateSuggestionsHTML, suggestions} from '../data/suggestions.js';

function loadPage() {
  document.querySelector('.js-suggestions-container').innerHTML = generateSuggestionsHTML();
  
  generateSuggestionsText();
  
  document.querySelector('.js-send-button').addEventListener('click', () => {
    sendMessage();
  });
  
  toggleDarkMode();
  
  document.querySelector('.js-type-box').addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.keyCode === 13) {
      sendMessage();
    }
  });
}
loadPage();

async function sendMessage() {
  let value = document.querySelector('.js-type-box').value.trim();
  
  if (value) {
    const messagesContainer = document.querySelector('.js-messages');
    
    const message = document.createElement('div');
    message.classList.add('your-message');
    message.textContent = value;
    messagesContainer.appendChild(message);
    
    const reply = document.createElement('div');
    reply.classList.add('ai-reply')
    reply.textContent = 'Thinking...';
    messagesContainer.appendChild(reply);
    
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    document.querySelector('.js-type-box').value = '';
    document.querySelector('.js-suggestions-container').classList.add('hide-container');
    document.querySelectorAll('.js-hide').forEach((element) => {
      element.classList.add('hide-container');
    });
    
    try {
      const request = await fetch('http://localhost:3000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: value
        })
      });
      
      const data = await request.json();
      
      if (!request.ok) {
        throw new Error(data.error || 'Server error');
      }
      
      reply.textContent = data.reply;
      
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
      
    } catch (error) {
      console.log(error);
      reply.textContent = '❌ Something went wrong. Please try again.';
    }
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

function toggleDarkMode() {
  const sleepButton = document.querySelector('.js-sleep-icon');
  
  if (localStorage.getItem('app-theme')) {
    if (JSON.parse(localStorage.getItem('app-theme')) === 'dark-mode') {
      document.body.classList.add('dark-mode');
    }
  }
  
  sleepButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
      localStorage.setItem('app-theme', JSON.stringify('dark-mode'));
    } else {
      localStorage.setItem('app-theme', JSON.stringify('normal-mode'));
    }
  });
}