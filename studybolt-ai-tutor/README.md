# StudyBolt AI Tutor

A futuristic AI Tutor & Interaction System built with vanilla HTML, CSS, and JavaScript.

## Features

- **AI Chat Interface**: Chat with AI tutor with text and voice input
- **Voice Recognition Training**: Practice pronunciation with scoring
- **Personality Selector**: Choose from different AI personalities
- **Translation Tool**: Translate text and speech between languages
- **Question Answer**: Ask any question and get detailed answers
- **3D Demonstration**: Interactive 3D models with explanations
- **Homework Help**: Get step-by-step guidance (no cheating)
- **Memory Game**: Flashcard-based memory training with scoring
- **Lesson Recap**: Save and review daily learning summaries
- **End-of-Day Reflection**: Share your day and receive encouragement

## Technologies Used

- HTML5
- CSS3 (Tailwind CSS via CDN)
- JavaScript (ES6+)
- Three.js for 3D graphics
- Web Speech API for voice recognition
- Local Storage for data persistence

## Getting Started

1. Clone or download the project
2. Open `index.html` in a modern web browser
3. Start exploring the features!

## Browser Requirements

- Modern browser with ES6 support
- Web Speech API support (Chrome recommended for voice features)
- WebGL support for 3D features

## Project Structure

```
studybolt-ai-tutor/
├── index.html          # Main HTML file
├── package.json        # Project metadata
├── README.md           # This file
├── public/             # Static assets
└── src/
    ├── script.js       # Main application logic
    ├── components/     # Reusable UI components
    │   ├── ChatMessage.js
    │   ├── VoiceRecorder.js
    │   ├── PersonalitySelector.js
    │   ├── TranslationBox.js
    │   ├── EmotionDetector.js
    │   └── FlashCard.js
    └── pages/          # Page-specific logic
        ├── ai-chat.js
        ├── voice-training.js
        ├── personality.js
        ├── translation.js
        ├── question-answer.js
        ├── 3d-model.js
        ├── homework-help.js
        ├── memory-game.js
        ├── lesson-recap.js
        └── reflection.js
```

## Development

To run locally with a server (recommended for full functionality):

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

## Features Overview

### Dark Futuristic Theme
- Neon blue and purple glow effects
- Glassmorphism design elements
- Responsive layout for mobile and desktop

### Voice Integration
- Web Speech API for recognition and synthesis
- Pronunciation scoring
- Voice-to-text translation

### 3D Learning
- Three.js powered 3D models
- Interactive demonstrations
- Educational explanations

### Data Persistence
- Local storage for chat history, scores, and progress
- Saved reflections and lesson recaps

## Contributing

This is a frontend-only demo application. For backend integration or additional features, consider extending with:

- Real AI API integration
- User authentication
- Database storage
- Advanced analytics

## License

MIT License
