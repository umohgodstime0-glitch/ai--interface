// Translation Page
import { TranslationBox } from '../components/TranslationBox.js';
import { VoiceRecorder } from '../components/VoiceRecorder.js';

export function render() {
    return `
        <h2 class="text-3xl font-bold mb-6 neon-glow">Translation Tool</h2>
        <p class="mb-6">Translate text or speech between languages.</p>
        <div id="translation-box"></div>
        <div class="mt-6">
            <button id="voice-translate-btn" class="px-4 py-2 bg-green-500 rounded-lg hover:bg-green-600 transition-colors">Voice Translate</button>
            <p class="text-sm text-gray-400 mt-2">Click to translate spoken input</p>
        </div>
    `;
}

export function init() {
    const boxContainer = document.getElementById('translation-box');
    const voiceBtn = document.getElementById('voice-translate-btn');

    const translationBox = TranslationBox({
        onTranslate: (result) => {
            console.log('Translation result:', result);
        }
    });

    boxContainer.innerHTML = translationBox.render();
    translationBox.init();

    let voiceRecorder = null;
    voiceBtn.addEventListener('click', () => {
        if (!voiceRecorder) {
            voiceRecorder = VoiceRecorder({
                onRecording: () => {
                    voiceBtn.textContent = 'Recording...';
                    voiceBtn.classList.add('bg-red-500');
                },
                onStop: (transcript) => {
                    voiceBtn.textContent = 'Voice Translate';
                    voiceBtn.classList.remove('bg-red-500');
                    // Set transcript as input and auto-translate
                    document.getElementById('input-text').value = transcript;
                    document.getElementById('translate-btn').click();
                }
            });
        }
        voiceRecorder.start();
    });
}
