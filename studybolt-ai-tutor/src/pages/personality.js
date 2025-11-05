// Personality Page
import { PersonalitySelector } from '../components/PersonalitySelector.js';

let selectedPersonality = 'friendly';

export function render() {
    return `
        <h2 class="text-3xl font-bold mb-6 neon-glow">Personality Selector</h2>
        <p class="mb-6">Choose your AI tutor's personality to customize your learning experience.</p>
        <div id="personality-selector"></div>
        <div class="mt-6 p-4 bg-gray-800 rounded-lg">
            <h3 class="text-xl font-bold mb-2">Current Personality: <span id="current-personality" class="text-blue-400">${selectedPersonality}</span></h3>
            <p id="personality-desc" class="text-gray-300">Description will appear here.</p>
        </div>
    `;
}

export function init() {
    const selectorContainer = document.getElementById('personality-selector');
    const currentEl = document.getElementById('current-personality');
    const descEl = document.getElementById('personality-desc');

    const descriptions = {
        friendly: 'Encouraging and supportive, perfect for building confidence.',
        strict: 'Disciplined and focused, ideal for structured learning.',
        cartoon: 'Fun and animated, great for engaging younger learners.',
        motivational: 'Inspiring and energetic, boosts motivation and drive.'
    };

    const selector = PersonalitySelector({
        onSelect: (personality) => {
            selectedPersonality = personality;
            currentEl.textContent = personality;
            descEl.textContent = descriptions[personality];
            window.utils.saveToStorage('selected-personality', personality);
        }
    });

    selectorContainer.innerHTML = selector.render();
    selector.init();

    // Load saved personality
    const saved = window.utils.loadFromStorage('selected-personality');
    if (saved) {
        selectedPersonality = saved;
        currentEl.textContent = saved;
        descEl.textContent = descriptions[saved];
    }
}
