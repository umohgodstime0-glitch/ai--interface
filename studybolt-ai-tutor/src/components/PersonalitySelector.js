// PersonalitySelector component
export function PersonalitySelector({ onSelect }) {
    const personalities = [
        { id: 'friendly', name: 'Friendly Mode', desc: 'Encouraging and supportive' },
        { id: 'strict', name: 'Strict Mode', desc: 'Disciplined and focused' },
        { id: 'cartoon', name: 'Cartoon Mode', desc: 'Fun and animated' },
        { id: 'motivational', name: 'Motivational Mode', desc: 'Inspiring and energetic' }
    ];

    return {
        render: () => `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${personalities.map(p => `
                    <div class="p-4 bg-gray-800 rounded-lg neon-glow cursor-pointer hover:bg-gray-700 transition-colors" data-personality="${p.id}">
                        <h3 class="text-lg font-bold">${p.name}</h3>
                        <p class="text-sm text-gray-300">${p.desc}</p>
                    </div>
                `).join('')}
            </div>
        `,
        init: () => {
            document.querySelectorAll('[data-personality]').forEach(el => {
                el.addEventListener('click', () => {
                    const personality = el.getAttribute('data-personality');
                    onSelect && onSelect(personality);
                    // Highlight selected
                    document.querySelectorAll('[data-personality]').forEach(e => e.classList.remove('ring-2', 'ring-blue-500'));
                    el.classList.add('ring-2', 'ring-blue-500');
                });
            });
        }
    };
}
