// VoiceRecorder component
export function VoiceRecorder({ onRecording, onStop }) {
    let recognition = null;
    let isRecording = false;

    function startRecording() {
        if (!('webkitSpeechRecognition' in window)) {
            alert('Speech recognition not supported');
            return;
        }

        recognition = new webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            isRecording = true;
            onRecording && onRecording();
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            onStop && onStop(transcript);
        };

        recognition.onend = () => {
            isRecording = false;
        };

        recognition.start();
    }

    function stopRecording() {
        if (recognition && isRecording) {
            recognition.stop();
        }
    }

    return {
        start: startRecording,
        stop: stopRecording,
        render: () => `
            <div class="flex items-center space-x-4">
                <button id="record-btn" class="px-4 py-2 bg-red-500 rounded-lg neon-glow hover:bg-red-600 transition-colors">
                    Start Recording
                </button>
                <button id="stop-btn" class="px-4 py-2 bg-gray-500 rounded-lg hover:bg-gray-600 transition-colors">
                    Stop Recording
                </button>
                <div id="recording-status" class="text-sm">Not recording</div>
            </div>
        `,
        init: () => {
            document.getElementById('record-btn').addEventListener('click', startRecording);
            document.getElementById('stop-btn').addEventListener('click', stopRecording);
        }
    };
}
