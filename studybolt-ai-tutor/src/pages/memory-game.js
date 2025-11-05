// Memory Game Page
import { FlashCard } from '../components/FlashCard.js';

let flashcards = [];
let currentIndex = 0;
let score = 0;

export function render() {
    return `
        <h2 class="text-3xl font-bold mb-6 neon-glow">Memory Game</h2>
        <div class="text-center mb-6">
            <p class="text-lg mb-4">Test your memory with flashcards!</p>
            <div id="flashcard-container"></div>
            <div class="mt-6 flex justify-center space-x-4">
                <button id="prev-btn" class="px-4 py-2 bg-gray-600 rounded-lg hover:bg-gray-700 transition-colors">Previous</button>
                <span id="progress" class="text-lg">1 / ${flashcards.length}</span>
                <button id="next-btn" class="px-4 py-2 bg-gray-600 rounded-lg hover:bg-gray-700 transition-colors">Next</button>
            </div>
            <div class="mt-4">
                <p class="text-lg">Score: <span id="score" class="font-bold text-blue-400">${score}</span></p>
                <button id="reset-btn" class="mt-2 px-4 py-2 bg-red-500 rounded-lg hover:bg-red-600 transition-colors">Reset Game</button>
            </div>
        </div>
    `;
}

export function init() {
    const container = document.getElementById('flashcard-container');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progressEl = document.getElementById('progress');
    const scoreEl = document.getElementById('score');
    const resetBtn = document.getElementById('reset-btn');

    // Load or initialize flashcards
    flashcards = window.utils.loadFromStorage('flashcards') || [
        { question: 'What is the capital of France?', answer: 'Paris' },
        { question: 'What is 2 + 2?', answer: '4' },
        { question: 'What is the largest planet?', answer: 'Jupiter' },
        { question: 'What is H2O?', answer: 'Water' },
        { question: 'What year was the first moon landing?', answer: '1969' }
    ];

    let flashcardComponent = null;

    function loadCard(index) {
        if (flashcardComponent) {
            // Clean up previous component if needed
        }
        const card = flashcards[index];
        flashcardComponent = FlashCard({
            question: card.question,
            answer: card.answer,
            onFlip: (isFlipped) => {
                if (isFlipped) {
                    score += 10; // Award points for flipping
                    scoreEl.textContent = score;
                    window.utils.saveToStorage('memory-score', score);
                }
            }
        });
        container.innerHTML = flashcardComponent.render();
        flashcardComponent.init();
        updateProgress();
    }

    function updateProgress() {
        progressEl.textContent = `${currentIndex + 1} / ${flashcards.length}`;
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === flashcards.length - 1;
    }

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            loadCard(currentIndex);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < flashcards.length - 1) {
            currentIndex++;
            loadCard(currentIndex);
        }
    });

    resetBtn.addEventListener('click', () => {
        score = 0;
        currentIndex = 0;
        scoreEl.textContent = score;
        window.utils.saveToStorage('memory-score', score);
        loadCard(currentIndex);
    });

    // Load saved score
    const savedScore = window.utils.loadFromStorage('memory-score');
    if (savedScore) score = savedScore;
    scoreEl.textContent = score;

    loadCard(currentIndex);
}
