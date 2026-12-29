import {generateSuggestionsHTML} from '../data/suggestions.js';

function loadPage() {
  document.querySelector('.js-suggestions-container').innerHTML = generateSuggestionsHTML();
}
loadPage();