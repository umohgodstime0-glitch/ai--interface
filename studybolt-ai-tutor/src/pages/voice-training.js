// Voice Training Page
import { VoiceRecorder } from '../components/VoiceRecorder.js';

let voiceRecorder = null;
let score = 0;

export function render() {
    return `
        <h2 class="text-3xl font-bold mb-6 neon-glow">Voice Recognition Training</h2>
        <div class="text-center mb-6">
            <p class="text-lg mb-4">Say the following phrase clearly:</p>
            <p id="target-phrase" class="text-xl font-bold neon-glow mb-4">"Hello, how are you today?"</p>
            <div id="voice-recorder"></div>
            <div class="mt-6">
                <p class="text-lg">Your pronunciation score: <span id="score" class="font-bold text-blue-400">${score}%</span></p>
                <div class="w-full bg-gray-700 rounded-full h-4 mt-2">
                    <div id="score-bar" class="bg-blue-500 h-4 rounded-full transition-all duration-500" style="width: ${score}%"></div>
                </div>
            </div>
            <div id="feedback" class="mt-4 text-sm"></div>
        </div>
    `;
}

export function init() {
    const recorderContainer = document.getElementById('voice-recorder');
    const scoreEl = document.getElementById('score');
    const scoreBar = document.getElementById('score-bar');
    const feedbackEl = document.getElementById('feedback');

    voiceRecorder = VoiceRecorder({
        onRecording: () => {
            feedbackEl.textContent = 'Recording... Speak clearly!';
        },
        onStop: (transcript) => {
            // Simple scoring based on similarity (placeholder)
            const target = "Hello, how are you today?";
            const similarity = calculateSimilarity(transcript.toLowerCase(), target.toLowerCase());
            score = Math.round(similarity * 100);
            scoreEl.textContent = `${score}%`;
            scoreBar.style.width = `${score}%`;
            feedbackEl.textContent = score > 80 ? 'Great job!' : 'Try again for better accuracy.';
        }
    });

    recorderContainer.innerHTML = voiceRecorder.render();
    voiceRecorder.init();
}

function calculateSimilarity(str1, str2) {
    // Simple Levenshtein distance approximation
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;
    if (longer.length === 0) return 1.0;
    return (longer.length - levenshteinDistance(longer, shorter)) / longer.length;
}

function levenshteinDistance(str1, str2) {
    const matrix = [];
    for (let i = 0; i <= str2.length; i++) {
        matrix[i] = [i];
    }
    for (let j = 0; j <= str1.length; j++) {
        matrix[0][j] = j;
    }
    for (let i = 1; i <= str2.length; i++) {
        for (let j = 1; j <= str1.length; j++) {
            if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                );
            }
        }
    }
    return matrix[str2.length][str1.length];
}
