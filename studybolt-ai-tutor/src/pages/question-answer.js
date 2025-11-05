// Question Answer Page
export function render() {
    return `
        <h2 class="text-3xl font-bold mb-6 neon-glow">Question Answer</h2>
        <div class="space-y-4">
            <textarea id="question-input" placeholder="Ask any question..." class="w-full p-3 bg-gray-800 rounded-lg resize-none" rows="4"></textarea>
            <button id="ask-btn" class="px-4 py-2 bg-blue-500 rounded-lg neon-glow hover:bg-blue-600 transition-colors">Ask AI</button>
            <div id="answer-container" class="p-4 bg-gray-700 rounded-lg min-h-[200px]">
                <p class="text-gray-400">Your answer will appear here...</p>
            </div>
        </div>
    `;
}

export function init() {
    const questionInput = document.getElementById('question-input');
    const askBtn = document.getElementById('ask-btn');
    const answerContainer = document.getElementById('answer-container');

    askBtn.addEventListener('click', () => {
        const question = questionInput.value.trim();
        if (!question) return;

        answerContainer.innerHTML = '<p class="text-blue-400">Thinking...</p>';

        // Simulate AI response with steps and examples
        setTimeout(() => {
            const answer = generateAnswer(question);
            answerContainer.innerHTML = `
                <h3 class="font-bold mb-2">Answer:</h3>
                <p class="mb-4">${answer.explanation}</p>
                <h4 class="font-bold mb-2">Steps:</h4>
                <ol class="list-decimal list-inside mb-4 space-y-1">
                    ${answer.steps.map(step => `<li>${step}</li>`).join('')}
                </ol>
                <h4 class="font-bold mb-2">Example:</h4>
                <p>${answer.example}</p>
            `;
        }, 1500);
    });
}

function generateAnswer(question) {
    // Placeholder answers based on question keywords
    if (question.toLowerCase().includes('math') || question.toLowerCase().includes('calculate')) {
        return {
            explanation: 'This is a basic arithmetic problem.',
            steps: [
                'Identify the operation needed.',
                'Perform the calculation.',
                'Check your work.'
            ],
            example: '2 + 2 = 4'
        };
    } else if (question.toLowerCase().includes('science') || question.toLowerCase().includes('physics')) {
        return {
            explanation: 'This involves scientific principles.',
            steps: [
                'Recall the relevant law or theory.',
                'Apply it to the situation.',
                'Analyze the results.'
            ],
            example: 'Newton\'s First Law: An object at rest stays at rest.'
        };
    } else {
        return {
            explanation: 'This is a general knowledge question.',
            steps: [
                'Research the topic.',
                'Gather information.',
                'Formulate a response.'
            ],
            example: 'The capital of France is Paris.'
        };
    }
}
