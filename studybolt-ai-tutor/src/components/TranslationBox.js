// TranslationBox component
export function TranslationBox({ onTranslate }) {
    return {
        render: () => `
            <div class="space-y-4">
                <div class="flex space-x-4">
                    <select id="input-lang" class="p-2 bg-gray-800 rounded-lg">
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                    </select>
                    <select id="output-lang" class="p-2 bg-gray-800 rounded-lg">
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="en">English</option>
                    </select>
                </div>
                <textarea id="input-text" placeholder="Enter text to translate" class="w-full p-3 bg-gray-800 rounded-lg resize-none" rows="4"></textarea>
                <button id="translate-btn" class="px-4 py-2 bg-blue-500 rounded-lg neon-glow hover:bg-blue-600 transition-colors">Translate</button>
                <div id="output-text" class="p-3 bg-gray-700 rounded-lg min-h-[100px]"></div>
            </div>
        `,
        init: () => {
            document.getElementById('translate-btn').addEventListener('click', () => {
                const inputText = document.getElementById('input-text').value;
                const inputLang = document.getElementById('input-lang').value;
                const outputLang = document.getElementById('output-lang').value;
                // Placeholder translation
                const translated = `Translated "${inputText}" from ${inputLang} to ${outputLang}`;
                document.getElementById('output-text').textContent = translated;
                onTranslate && onTranslate(translated);
            });
        }
    };
}
