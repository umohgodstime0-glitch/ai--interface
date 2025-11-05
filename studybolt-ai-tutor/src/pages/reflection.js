// End-of-Day Reflection Page
export function render() {
    return `
        <h2 class="text-3xl font-bold mb-6 neon-glow">End-of-Day Reflection</h2>
        <div class="space-y-4">
            <div class="p-4 bg-gray-800 rounded-lg">
                <h3 class="text-xl font-bold mb-2">How was your day?</h3>
                <textarea id="reflection-input" placeholder="Tell me about your day, what you learned, challenges you faced..." class="w-full p-3 bg-gray-700 rounded-lg resize-none" rows="6"></textarea>
                <button id="reflect-btn" class="mt-2 px-4 py-2 bg-blue-500 rounded-lg neon-glow hover:bg-blue-600 transition-colors">Share Reflection</button>
            </div>
            <div id="ai-response" class="p-4 bg-gray-800 rounded-lg hidden">
                <h3 class="text-xl font-bold mb-2">AI Encouragement</h3>
                <p id="encouragement-text" class="text-gray-300"></p>
            </div>
            <div class="p-4 bg-gray-800 rounded-lg">
                <h3 class="text-xl font-bold mb-2">Previous Reflections</h3>
                <div id="reflection-list" class="space-y-2 max-h-64 overflow-y-auto">
                    <p class="text-gray-400">No reflections saved yet.</p>
                </div>
            </div>
        </div>
    `;
}

export function init() {
    const reflectionInput = document.getElementById('reflection-input');
    const reflectBtn = document.getElementById('reflect-btn');
    const aiResponse = document.getElementById('ai-response');
    const encouragementText = document.getElementById('encouragement-text');
    const reflectionList = document.getElementById('reflection-list');

    // Load saved reflections
    let reflections = window.utils.loadFromStorage('reflections') || [];
    renderReflections();

    reflectBtn.addEventListener('click', () => {
        const reflection = reflectionInput.value.trim();
        if (!reflection) return;

        const newReflection = {
            text: reflection,
            date: new Date().toLocaleDateString(),
            timestamp: Date.now()
        };

        reflections.unshift(newReflection); // Add to beginning
        window.utils.saveToStorage('reflections', reflections);
        reflectionInput.value = '';

        // Generate AI encouragement
        const encouragement = generateEncouragement(reflection);
        encouragementText.textContent = encouragement;
        aiResponse.classList.remove('hidden');

        renderReflections();
    });

    function renderReflections() {
        if (reflections.length === 0) {
            reflectionList.innerHTML = '<p class="text-gray-400">No reflections saved yet.</p>';
            return;
        }

        reflectionList.innerHTML = reflections.map(ref => `
            <div class="p-3 bg-gray-700 rounded-lg">
                <p class="text-sm text-gray-400 mb-1">${ref.date}</p>
                <p>${ref.text}</p>
            </div>
        `).join('');
    }

    function generateEncouragement(reflection) {
        const positiveWords = ['learned', 'achieved', 'improved', 'great', 'good', 'excellent', 'proud'];
        const negativeWords = ['struggled', 'difficult', 'hard', 'challenging', 'frustrated', 'tired'];

        const hasPositive = positiveWords.some(word => reflection.toLowerCase().includes(word));
        const hasNegative = negativeWords.some(word => reflection.toLowerCase().includes(word));

        if (hasPositive && !hasNegative) {
            return "That's fantastic! Keep up the great work. Every step forward is a victory. Tomorrow brings new opportunities to shine!";
        } else if (hasNegative && !hasPositive) {
            return "I hear you. Challenges make us stronger. Remember that every expert was once a beginner. You've got this - take it one step at a time!";
        } else {
            return "Thank you for sharing. Learning is a journey with ups and downs. Celebrate your progress, learn from challenges, and keep moving forward. You're doing amazing!";
        }
    }
}
