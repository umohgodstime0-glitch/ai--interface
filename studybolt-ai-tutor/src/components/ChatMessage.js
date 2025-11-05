// ChatMessage component
export function ChatMessage({ message, isUser }) {
    const messageClass = isUser ? 'bg-blue-600 self-end' : 'bg-gray-700 self-start';
    return `
        <div class="flex mb-4 ${isUser ? 'justify-end' : 'justify-start'}">
            <div class="max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${messageClass} neon-glow">
                ${message}
            </div>
        </div>
    `;
}
