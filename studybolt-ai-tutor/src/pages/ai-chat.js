// AI Chat Page
import { ChatMessage } from '../components/ChatMessage.js';
import { VoiceRecorder } from '../components/VoiceRecorder.js';

let messages = [];
let chatContainer = null;
let inputField = null;
let voiceRecorder = null;

export function render() {
    return `
        <h2 class="text-3xl font-bold mb-6 neon-glow">AI Chat Interface</h2>
        <div id="chat-container" class="h-96 overflow-y-auto bg-gray-800 rounded-lg p-4 mb-4"></div>
        <div class="flex space-x-2">
            <input id="chat-input" type="text" placeholder="Type your message..." class="flex-1 p-3 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <button id="send-btn" class="px-4 py-3 bg-blue-500 rounded-lg neon-glow hover:bg-blue-600 transition-colors">Send</button>
            <button id="voice-btn" class="px-4 py-3 bg-green-500 rounded-lg hover:bg-green-600 transition-colors">Voice</button>
        </div>
    `;
}

export function init() {
    chatContainer = document.getElementById('chat-container');
    inputField = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const voiceBtn = document.getElementById('voice-btn');

    // Load saved messages
    messages = window.utils.loadFromStorage('chat-messages') || [];
    renderMessages();

    sendBtn.addEventListener('click', sendMessage);
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    voiceBtn.addEventListener('click', () => {
        if (!voiceRecorder) {
            voiceRecorder = VoiceRecorder({
                onRecording: () => {
                    voiceBtn.textContent = 'Recording...';
                    voiceBtn.classList.add('bg-red-500');
                },
                onStop: (transcript) => {
                    voiceBtn.textContent = 'Voice';
                    voiceBtn.classList.remove('bg-red-500');
                    inputField.value = transcript;
                    sendMessage();
                }
            });
        }
        voiceRecorder.start();
    });

    // Typewriter effect for AI responses
    function typeWriter(text, element, speed = 50) {
        let i = 0;
        element.textContent = '';
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    function sendMessage() {
        const text = inputField.value.trim();
        if (!text) return;

        addMessage(text, true);
        inputField.value = '';

        // Simulate AI response
        setTimeout(() => {
            const aiResponse = window.utils.aiResponse(text);
            addMessage(aiResponse, false, true);
        }, 1000);
    }

    function addMessage(text, isUser, typewriter = false) {
        messages.push({ text, isUser, timestamp: Date.now() });
        window.utils.saveToStorage('chat-messages', messages);
        renderMessages();
        if (typewriter && !isUser) {
            const lastMessage = chatContainer.lastElementChild.querySelector('.px-4');
            typeWriter(text, lastMessage);
        }
    }

    function renderMessages() {
        chatContainer.innerHTML = messages.map(msg => ChatMessage(msg)).join('');
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
}
