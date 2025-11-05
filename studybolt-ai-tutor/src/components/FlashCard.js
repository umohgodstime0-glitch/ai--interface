// FlashCard component
export function FlashCard({ question, answer, onFlip }) {
    let isFlipped = false;

    return {
        render: () => `
            <div class="w-full max-w-md mx-auto">
                <div id="flashcard" class="h-64 bg-gray-800 rounded-lg flex items-center justify-center cursor-pointer neon-glow hover:bg-gray-700 transition-colors">
                    <div class="text-center p-4">
                        <p id="card-content">${question}</p>
                    </div>
                </div>
                <button id="flip-btn" class="mt-4 px-4 py-2 bg-blue-500 rounded-lg neon-glow hover:bg-blue-600 transition-colors">Flip Card</button>
            </div>
        `,
        init: () => {
            const card = document.getElementById('flashcard');
            const content = document.getElementById('card-content');
            const flipBtn = document.getElementById('flip-btn');

            function flip() {
                isFlipped = !isFlipped;
                content.textContent = isFlipped ? answer : question;
                onFlip && onFlip(isFlipped);
            }

            card.addEventListener('click', flip);
            flipBtn.addEventListener('click', flip);
        }
    };
}
