// EmotionDetector component
export function EmotionDetector({ onEmotionDetected }) {
    const emotions = ['happy', 'confused', 'bored', 'excited'];
    let currentEmotion = 'neutral';

    // Placeholder emotion detection (could be based on input or random for demo)
    function detectEmotion(input) {
        // Simple placeholder: detect based on keywords
        if (input.includes('?') || input.includes('confused')) return 'confused';
        if (input.includes('bored') || input.includes('tired')) return 'bored';
        if (input.includes('happy') || input.includes('great')) return 'happy';
        return 'excited';
    }

    return {
        detect: detectEmotion,
        render: () => `
            <div class="text-center">
                <h3 class="text-xl mb-4">Current Emotion: <span id="current-emotion" class="font-bold">${currentEmotion}</span></h3>
                <div class="flex justify-center space-x-4">
                    ${emotions.map(emotion => `
                        <button class="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors" data-emotion="${emotion}">
                            ${emotion.charAt(0).toUpperCase() + emotion.slice(1)}
                        </button>
                    `).join('')}
                </div>
                <p class="mt-4 text-sm text-gray-400">Click to simulate emotion detection</p>
            </div>
        `,
        init: () => {
            document.querySelectorAll('[data-emotion]').forEach(btn => {
                btn.addEventListener('click', () => {
                    currentEmotion = btn.getAttribute('data-emotion');
                    document.getElementById('current-emotion').textContent = currentEmotion;
                    onEmotionDetected && onEmotionDetected(currentEmotion);
                });
            });
        }
    };
}
