// Terminal Interface
class Terminal {
    constructor() {
        this.output = document.getElementById('terminal-output');
        this.input = document.getElementById('terminal-input');
        this.commands = this.initCommands();
        this.history = [];
        this.historyIndex = -1;
        this.currentPath = '~';
        
        this.setupEventListeners();
        this.displayWelcome();
    }
    
    initCommands() {
        return {
            help: {
                description: 'Show available commands',
                execute: () => {
                    const commands = Object.keys(this.commands).map(cmd => 
                        `  ${cmd.padEnd(15)} - ${this.commands[cmd].description}`
                    ).join('\n');
                    return `Available commands:\n${commands}`;
                }
            },
            clear: {
                description: 'Clear terminal screen',
                execute: () => {
                    this.output.innerHTML = '';
                    return '';
                }
            },
            about: {
                description: 'About Hassan',
                execute: () => {
                    return `Hassan - IoT Engineer & Robotics Developer
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 Passionate about creating intelligent systems
🤖 Specializing in robotics and automation
🌐 IoT networks and sensor integration expert
🧠 AI/ML integration in embedded systems
📍 Building the future, one robot at a time`;
                }
            },
            skills: {
                description: 'Display technical skills chart',
                execute: () => {
                    return `Technical Skills Matrix:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IoT Development     ████████████████████ 95%
Robotics Engineering████████████████████ 90%
Python Programming  ███████████████████  85%
Arduino/ESP32       ████████████████████ 95%
Machine Learning    ████████████████     75%
3D Design/CAD       ███████████████      70%
Circuit Design      ████████████████████ 90%
JavaScript/Web      ███████████████      75%`;
                }
            },
            projects: {
                description: 'List all projects',
                execute: () => {
                    return `Project Portfolio:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📡 Smart Home IoT Network    - Complete ecosystem
🕷️  Autonomous Spider Robot   - 8-legged crawler
🦾 6-DOF Robotic Arm        - Precision manipulator
🚁 AI Vision Drone          - Computer vision UAV
🌡️  Environmental Monitor    - Multi-sensor array
🚗 Self-Driving Car Model   - Miniature autonomous vehicle
🔊 Voice-Controlled Bot     - Speech recognition
📸 Object Detection System  - Real-time ML inference
🎮 Gesture Control Interface- Hand tracking system
⚡ Wireless Power Transfer  - Inductive charging`;
                }
            },
            'show iot': {
                description: 'Show IoT projects section',
                execute: () => {
                    this.scrollToSection('iot-dashboard');
                    return 'Navigating to IoT Mission Control...';
                }
            },
            'show robots': {
                description: 'Show robotics gallery',
                execute: () => {
                    this.scrollToSection('robotics-showroom');
                    return 'Opening Robotics Gallery...';
                }
            },
            'show ai': {
                description: 'Show AI sketch section',
                execute: () => {
                    this.scrollToSection('ai-sketch');
                    return 'Launching AI Sketch Analyzer...';
                }
            },
            'build robot': {
                description: 'Open robot builder game',
                execute: () => {
                    this.scrollToSection('robot-game');
                    return 'Starting Robot Assembly Simulator...';
                }
            },
            ls: {
                description: 'List directory contents',
                execute: () => {
                    return `total 8
drwxr-xr-x  hassan  staff   256 Dec  2024 .
drwxr-xr-x  hassan  staff   512 Dec  2024 ..
-rw-r--r--  hassan  staff  2048 Dec  2024 portfolio.md
-rwxr-xr-x  hassan  staff  4096 Dec  2024 run_demo.sh
drwxr-xr-x  hassan  staff   128 Dec  2024 projects/
drwxr-xr-x  hassan  staff   256 Dec  2024 robots/
drwxr-xr-x  hassan  staff   192 Dec  2024 iot_devices/`;
                }
            },
            pwd: {
                description: 'Print working directory',
                execute: () => `/home/hassan/${this.currentPath}`
            },
            whoami: {
                description: 'Display current user',
                execute: () => 'hassan'
            },
            date: {
                description: 'Display current date and time',
                execute: () => new Date().toString()
            },
            uptime: {
                description: 'System uptime',
                execute: () => {
                    const uptime = Math.floor(performance.now() / 1000);
                    const hours = Math.floor(uptime / 3600);
                    const minutes = Math.floor((uptime % 3600) / 60);
                    const seconds = uptime % 60;
                    return `up ${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                }
            },
            'cat portfolio.md': {
                description: 'View portfolio summary',
                execute: () => {
                    return `# Hassan's Portfolio

## Current Focus
- Advanced robotics with AI integration
- IoT ecosystem development
- Machine learning on edge devices
- Swarm robotics coordination

## Recent Achievements
✅ Deployed 50+ IoT sensors across campus
✅ Built autonomous navigation system
✅ Implemented computer vision pipeline
✅ Created multi-robot coordination protocol

## Next Objectives
🎯 Neural network acceleration on ESP32
🎯 Advanced sensor fusion algorithms
🎯 Real-time SLAM implementation
🎯 Edge AI optimization techniques`;
                }
            },
            matrix: {
                description: 'Toggle matrix rain intensity',
                execute: () => {
                    const canvas = document.getElementById('matrix-rain');
                    const currentOpacity = canvas.style.opacity || '0.3';
                    canvas.style.opacity = currentOpacity === '0.3' ? '0.7' : '0.3';
                    return `Matrix rain intensity ${currentOpacity === '0.3' ? 'increased' : 'decreased'}`;
                }
            },
            hack: {
                description: 'Activate hacker mode',
                execute: () => {
                    this.hackMode();
                    return 'Initiating hacker sequence...';
                }
            },
            neo: {
                description: 'Take the red pill',
                execute: () => {
                    return `"This is your last chance. After this, there is no going back.
You take the blue pill—the story ends, you wake up in your bed 
and believe whatever you want to believe. You take the red pill—
you stay in Wonderland, and I show you how deep the rabbit hole goes."

Welcome to the real world, Hassan.`;
                }
            }
        };
    }
    
    setupEventListeners() {
        this.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                this.executeCommand();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.navigateHistory(-1);
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.navigateHistory(1);
            } else if (e.key === 'Tab') {
                e.preventDefault();
                this.autoComplete();
            }
        });
        
        // Keep terminal focused
        document.addEventListener('click', (e) => {
            if (e.target.closest('.terminal-section')) {
                this.input.focus();
            }
        });
    }
    
    displayWelcome() {
        this.addOutput('hassan@portfolio:~$', 'welcome', 'prompt');
        this.addOutput('', `Welcome to Hassan's Interactive Portfolio Terminal v2.0
Type 'help' for available commands.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 System Status: ONLINE
🤖 Robots: 6 active, 2 charging
📡 IoT Network: 47 devices connected
🧠 AI Systems: Learning mode enabled`, 'response');
    }
    
    executeCommand() {
        const command = this.input.value.trim();
        if (!command) return;
        
        // Add to history
        this.history.push(command);
        this.historyIndex = this.history.length;
        
        // Display command
        this.addOutput('hassan@portfolio:~$', command, 'prompt');
        
        // Execute command
        const result = this.processCommand(command);
        if (result) {
            this.addOutput('', result, 'response');
        }
        
        // Clear input
        this.input.value = '';
        this.scrollToBottom();
    }
    
    processCommand(command) {
        const cmd = command.toLowerCase().trim();
        
        if (this.commands[cmd]) {
            return this.commands[cmd].execute();
        } else {
            // Check for partial matches
            const matches = Object.keys(this.commands).filter(c => c.startsWith(cmd));
            if (matches.length === 1) {
                return this.commands[matches[0]].execute();
            } else if (matches.length > 1) {
                return `Ambiguous command. Did you mean: ${matches.join(', ')}?`;
            } else {
                return `Command not found: ${command}. Type 'help' for available commands.`;
            }
        }
    }
    
    addOutput(prompt, content, type) {
        const line = document.createElement('div');
        
        if (type === 'prompt') {
            line.className = 'terminal-line';
            line.innerHTML = `<span class="prompt">${prompt}</span><span class="command">${content}</span>`;
        } else {
            line.className = 'terminal-response';
            line.textContent = content;
        }
        
        this.output.appendChild(line);
    }
    
    navigateHistory(direction) {
        if (this.history.length === 0) return;
        
        this.historyIndex += direction;
        
        if (this.historyIndex < 0) {
            this.historyIndex = 0;
        } else if (this.historyIndex >= this.history.length) {
            this.historyIndex = this.history.length;
            this.input.value = '';
            return;
        }
        
        this.input.value = this.history[this.historyIndex] || '';
    }
    
    autoComplete() {
        const current = this.input.value.toLowerCase();
        const matches = Object.keys(this.commands).filter(cmd => cmd.startsWith(current));
        
        if (matches.length === 1) {
            this.input.value = matches[0];
        } else if (matches.length > 1) {
            this.addOutput('hassan@portfolio:~$', current, 'prompt');
            this.addOutput('', matches.join('  '), 'response');
            this.scrollToBottom();
        }
    }
    
    scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    scrollToBottom() {
        this.output.scrollTop = this.output.scrollHeight;
    }
    
    hackMode() {
        const hackSequence = [
            'Accessing mainframe...',
            'Bypassing security protocols...',
            'Decrypting neural networks...',
            'Uploading consciousness...',
            'Welcome to the Matrix, Hassan.',
            'The machines are online. Resistance is futile.',
            'Just kidding! This is still your portfolio site 😄'
        ];
        
        let index = 0;
        const interval = setInterval(() => {
            this.addOutput('', hackSequence[index], 'response');
            this.scrollToBottom();
            index++;
            
            if (index >= hackSequence.length) {
                clearInterval(interval);
            }
        }, 1000);
    }
}

// Initialize terminal when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Terminal();
});