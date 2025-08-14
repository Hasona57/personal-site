// AI-Powered Chatbot with Speech Capabilities
class AIChatbot {
    constructor() {
        this.chatContainer = document.getElementById('ai-chatbot');
        this.messagesContainer = document.getElementById('chatbot-messages');
        this.inputElement = document.getElementById('chatbot-input');
        this.sendButton = document.getElementById('chatbot-send');
        this.voiceToggle = document.getElementById('voice-toggle');
        this.minimizeButton = document.getElementById('chatbot-minimize');
        
        this.isListening = false;
        this.isMinimized = false;
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        
        this.knowledgeBase = this.initKnowledgeBase();
        this.conversationHistory = [];
        
        this.setupEventListeners();
        this.initSpeechRecognition();
        this.startWelcomeSequence();
    }
    
    initKnowledgeBase() {
        return {
            about: {
                patterns: ['who are you', 'about hassan', 'tell me about', 'introduce'],
                responses: [
                    "I'm Hassan, an IoT Engineer and Robotics Developer passionate about creating intelligent systems that bridge the physical and digital worlds.",
                    "Hassan specializes in building autonomous robots, IoT networks, and AI-powered systems. He's currently working on advanced robotics projects and smart city solutions.",
                    "As an IoT engineer, Hassan has deployed over 50 connected devices and built multiple autonomous robots with AI capabilities."
                ]
            },
            skills: {
                patterns: ['skills', 'what can you do', 'technologies', 'programming'],
                responses: [
                    "Hassan's expertise includes: IoT Development (95%), Robotics Engineering (90%), Python Programming (85%), Arduino/ESP32 (95%), Machine Learning (75%), and Circuit Design (90%).",
                    "He's proficient in Python, C++, JavaScript, ROS, OpenCV, TensorFlow, and various embedded systems platforms.",
                    "Hassan specializes in sensor integration, wireless communication protocols, computer vision, and autonomous navigation systems."
                ]
            },
            projects: {
                patterns: ['projects', 'what have you built', 'portfolio', 'work'],
                responses: [
                    "Hassan has built amazing projects including: Smart Campus IoT Network, Autonomous Spider Robot, 6-DOF Robotic Arm, AI Vision Drone, and Gesture Control Interface.",
                    "Some standout projects: Environmental monitoring with 50+ sensors, voice-controlled robots, wireless power transfer systems, and real-time object detection drones.",
                    "His project portfolio spans from simple Arduino sensors to complex multi-robot coordination systems with AI integration."
                ]
            },
            iot: {
                patterns: ['iot', 'internet of things', 'sensors', 'smart devices'],
                responses: [
                    "Hassan has deployed extensive IoT networks including environmental sensors, smart building systems, and industrial monitoring solutions.",
                    "His IoT expertise covers LoRaWAN, MQTT, sensor fusion, edge computing, and predictive maintenance systems.",
                    "The smart campus project alone includes 50+ connected devices monitoring everything from air quality to energy consumption."
                ]
            },
            robotics: {
                patterns: ['robot', 'robotics', 'autonomous', 'mechanical'],
                responses: [
                    "Hassan's robotics work includes autonomous navigation, computer vision, manipulator control, and swarm coordination.",
                    "He's built everything from 8-legged spider robots to precision robotic arms with AI vision systems.",
                    "His robots feature advanced capabilities like obstacle avoidance, object recognition, voice control, and autonomous task planning."
                ]
            },
            ai: {
                patterns: ['ai', 'artificial intelligence', 'machine learning', 'computer vision'],
                responses: [
                    "Hassan integrates AI into his robotics projects using computer vision, natural language processing, and predictive algorithms.",
                    "His AI work includes real-time object detection, gesture recognition, voice control systems, and autonomous decision-making.",
                    "He's implemented TensorFlow models on edge devices, created vision pipelines for robots, and built intelligent sensor networks."
                ]
            },
            contact: {
                patterns: ['contact', 'reach', 'email', 'connect'],
                responses: [
                    "You can connect with Hassan through this portfolio site! Check out his projects and use the interactive sections to explore his work.",
                    "Hassan is always interested in collaboration opportunities in IoT, robotics, and AI. Feel free to explore the 3D project showcase!",
                    "The best way to see Hassan's work is through this interactive portfolio - try the robot builder, IoT dashboard, or AR showcase!"
                ]
            },
            commands: {
                patterns: ['show', 'navigate', 'go to', 'open'],
                responses: [
                    "I can help you navigate! Try commands like 'show iot projects', 'show robots', 'show ai sketch', or 'build robot'.",
                    "Available sections: IoT Dashboard, Robotics Gallery, AI Sketch Analyzer, Robot Builder, and AR Showcase.",
                    "Just say where you want to go and I'll take you there! For example: 'show me the robots' or 'go to IoT dashboard'."
                ]
            }
        };
    }
    
    setupEventListeners() {
        // Send message events
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.inputElement.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        
        // Voice toggle
        this.voiceToggle.addEventListener('click', () => this.toggleVoiceRecognition());
        
        // Minimize toggle
        this.minimizeButton.addEventListener('click', () => this.toggleMinimize());
        
        // Auto-focus input
        this.inputElement.addEventListener('focus', () => {
            this.stopListening();
        });
    }
    
    initSpeechRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';
            
            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                this.inputElement.value = transcript;
                this.sendMessage();
                this.stopListening();
            };
            
            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.stopListening();
            };
            
            this.recognition.onend = () => {
                this.stopListening();
            };
        } else {
            this.voiceToggle.style.display = 'none';
        }
    }
    
    toggleVoiceRecognition() {
        if (this.isListening) {
            this.stopListening();
        } else {
            this.startListening();
        }
    }
    
    startListening() {
        if (this.recognition) {
            this.isListening = true;
            this.voiceToggle.textContent = '🔴';
            this.voiceToggle.style.animation = 'pulse 1s infinite';
            this.inputElement.placeholder = 'Listening...';
            this.recognition.start();
        }
    }
    
    stopListening() {
        if (this.recognition) {
            this.isListening = false;
            this.voiceToggle.textContent = '🎤';
            this.voiceToggle.style.animation = 'none';
            this.inputElement.placeholder = 'Type a message or voice command...';
            this.recognition.stop();
        }
    }
    
    toggleMinimize() {
        this.isMinimized = !this.isMinimized;
        if (this.isMinimized) {
            this.chatContainer.style.height = '60px';
            this.messagesContainer.style.display = 'none';
            this.inputElement.parentElement.style.display = 'none';
            this.minimizeButton.textContent = '□';
        } else {
            this.chatContainer.style.height = '500px';
            this.messagesContainer.style.display = 'flex';
            this.inputElement.parentElement.style.display = 'flex';
            this.minimizeButton.textContent = '_';
        }
    }
    
    startWelcomeSequence() {
        setTimeout(() => {
            this.typeMessage("Hello! I'm Hassan's AI assistant. I can tell you about his projects, skills, and navigate you around this portfolio.", 'ai');
        }, 1000);
        
        setTimeout(() => {
            this.typeMessage("Try asking me about IoT projects, robotics, or just say 'show me the robots'! 🤖", 'ai');
        }, 3000);
    }
    
    sendMessage() {
        const message = this.inputElement.value.trim();
        if (!message) return;
        
        // Add user message
        this.addMessage(message, 'user');
        this.inputElement.value = '';
        
        // Process and respond
        setTimeout(() => {
            const response = this.processMessage(message);
            this.typeMessage(response, 'ai');
            
            // Handle navigation commands
            this.handleNavigationCommands(message);
        }, 500);
    }
    
    processMessage(message) {
        const lowerMessage = message.toLowerCase();
        
        // Check for navigation commands first
        if (this.isNavigationCommand(lowerMessage)) {
            return this.getNavigationResponse(lowerMessage);
        }
        
        // Find best matching knowledge base entry
        let bestMatch = null;
        let bestScore = 0;
        
        for (const [category, data] of Object.entries(this.knowledgeBase)) {
            const score = this.calculateRelevanceScore(lowerMessage, data.patterns);
            if (score > bestScore) {
                bestScore = score;
                bestMatch = data;
            }
        }
        
        if (bestMatch && bestScore > 0.3) {
            return bestMatch.responses[Math.floor(Math.random() * bestMatch.responses.length)];
        }
        
        // Fallback responses
        const fallbacks = [
            "That's an interesting question! Hassan's portfolio covers IoT, robotics, and AI. What specific area would you like to explore?",
            "I'd love to help you learn more about Hassan's work! Try asking about his projects, skills, or say 'show me something cool'.",
            "Hassan has worked on some amazing projects! Would you like to see his robots, IoT dashboard, or maybe try the AI sketch analyzer?",
            "I can help you navigate this portfolio! Try commands like 'show robots' or ask me about Hassan's technical expertise."
        ];
        
        return fallbacks[Math.floor(Math.random() * fallbacks.length)];
    }
    
    calculateRelevanceScore(message, patterns) {
        let score = 0;
        const words = message.split(' ');
        
        patterns.forEach(pattern => {
            const patternWords = pattern.split(' ');
            patternWords.forEach(patternWord => {
                words.forEach(word => {
                    if (word.includes(patternWord) || patternWord.includes(word)) {
                        score += 1;
                    }
                });
            });
        });
        
        return score / Math.max(words.length, patterns.join(' ').split(' ').length);
    }
    
    isNavigationCommand(message) {
        const navKeywords = ['show', 'go', 'navigate', 'open', 'take me', 'display'];
        const sectionKeywords = ['iot', 'robot', 'ai', 'sketch', 'terminal', 'dashboard', 'game', 'build'];
        
        const hasNavKeyword = navKeywords.some(keyword => message.includes(keyword));
        const hasSectionKeyword = sectionKeywords.some(keyword => message.includes(keyword));
        
        return hasNavKeyword && hasSectionKeyword;
    }
    
    getNavigationResponse(message) {
        if (message.includes('iot') || message.includes('dashboard') || message.includes('sensor')) {
            return "Taking you to the IoT Mission Control dashboard! 🚀";
        } else if (message.includes('robot') && !message.includes('build')) {
            return "Opening the Robotics Gallery! Check out Hassan's autonomous creations! 🤖";
        } else if (message.includes('sketch') || message.includes('ai') || message.includes('draw')) {
            return "Launching the AI Sketch Analyzer! Draw something and I'll guess what it is! 🎨";
        } else if (message.includes('build') || message.includes('game') || message.includes('create')) {
            return "Starting the Robot Builder game! Drag and drop parts to build your own robot! 🔧";
        } else if (message.includes('terminal') || message.includes('command')) {
            return "Opening the Command Center terminal! Type 'help' for available commands! 💻";
        } else {
            return "I can show you: IoT Dashboard, Robotics Gallery, AI Sketch, Robot Builder, or Terminal. What interests you?";
        }
    }
    
    handleNavigationCommands(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('iot') || lowerMessage.includes('dashboard')) {
            this.scrollToSection('iot-dashboard');
        } else if (lowerMessage.includes('robot') && !lowerMessage.includes('build')) {
            this.scrollToSection('robotics-showroom');
        } else if (lowerMessage.includes('sketch') || (lowerMessage.includes('ai') && lowerMessage.includes('draw'))) {
            this.scrollToSection('ai-sketch');
        } else if (lowerMessage.includes('build') || lowerMessage.includes('game')) {
            this.scrollToSection('robot-game');
        } else if (lowerMessage.includes('terminal') || lowerMessage.includes('command')) {
            this.scrollToSection('terminal-section');
        }
    }
    
    scrollToSection(sectionId) {
        setTimeout(() => {
            const section = document.getElementById(sectionId);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        }, 1000);
    }
    
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.innerHTML = `<span>${text}</span>`;
        
        this.messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
        
        // Speak AI messages
        if (sender === 'ai' && this.synthesis) {
            this.speakMessage(text);
        }
    }
    
    typeMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.innerHTML = '<span></span>';
        
        this.messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
        
        const span = messageDiv.querySelector('span');
        let i = 0;
        
        const typeWriter = () => {
            if (i < text.length) {
                span.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 30);
            } else if (sender === 'ai' && this.synthesis) {
                this.speakMessage(text);
            }
        };
        
        typeWriter();
    }
    
    speakMessage(text) {
        if (this.synthesis && this.synthesis.speaking) {
            this.synthesis.cancel();
        }
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1.1;
        utterance.volume = 0.8;
        
        // Try to use a more robotic voice if available
        const voices = this.synthesis.getVoices();
        const roboticVoice = voices.find(voice => 
            voice.name.includes('Alex') || 
            voice.name.includes('Daniel') || 
            voice.name.includes('Computer')
        );
        
        if (roboticVoice) {
            utterance.voice = roboticVoice;
        }
        
        this.synthesis.speak(utterance);
    }
    
    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AIChatbot();
});