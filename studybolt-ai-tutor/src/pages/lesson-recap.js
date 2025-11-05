// Lesson Recap Page
export function render() {
    return `
        <h2 class="text-3xl font-bold mb-6 neon-glow">Lesson Recap</h2>
        <div class="space-y-4">
            <div class="p-4 bg-gray-800 rounded-lg">
                <h3 class="text-xl font-bold mb-2">Today's Learning Summary</h3>
                <textarea id="recap-input" placeholder="What did you learn today? Summarize your lessons..." class="w-full p-3 bg-gray-700 rounded-lg resize-none" rows="6"></textarea>
                <button id="save-recap-btn" class="mt-2 px-4 py-2 bg-blue-500 rounded-lg neon-glow hover:bg-blue-600 transition-colors">Save Recap</button>
            </div>
            <div class="p-4 bg-gray-800 rounded-lg">
                <h3 class="text-xl font-bold mb-2">Previous Recaps</h3>
                <div id="recap-list" class="space-y-2 max-h-64 overflow-y-auto">
                    <p class="text-gray-400">No recaps saved yet.</p>
                </div>
            </div>
        </div>
    `;
}

export function init() {
    const recapInput = document.getElementById('recap-input');
    const saveBtn = document.getElementById('save-recap-btn');
    const recapList = document.getElementById('recap-list');

    // Load saved recaps
    let recaps = window.utils.loadFromStorage('lesson-recaps') || [];
    renderRecaps();

    saveBtn.addEventListener('click', () => {
        const recap = recapInput.value.trim();
        if (!recap) return;

        const newRecap = {
            text: recap,
            date: new Date().toLocaleDateString(),
            timestamp: Date.now()
        };

        recaps.unshift(newRecap); // Add to beginning
        window.utils.saveToStorage('lesson-recaps', recaps);
        recapInput.value = '';
        renderRecaps();
    });

    function renderRecaps() {
        if (recaps.length === 0) {
            recapList.innerHTML = '<p class="text-gray-400">No recaps saved yet.</p>';
            return;
        }

        recapList.innerHTML = recaps.map(recap => `
            <div class="p-3 bg-gray-700 rounded-lg">
                <p class="text-sm text-gray-400 mb-1">${recap.date}</p>
                <p>${recap.text}</p>
            </div>
        `).join('');
    }
}
