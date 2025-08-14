// Interactive Robot Building Game
class RobotBuilder {
    constructor() {
        this.partsLibrary = document.querySelector('.parts-library');
        this.builderCanvas = document.getElementById('robot-builder');
        this.simulationArea = document.getElementById('robot-simulation');
        this.testButton = document.getElementById('test-robot');
        
        this.robotParts = [];
        this.availableParts = this.initAvailableParts();
        this.simulationRunning = false;
        
        this.setupEventListeners();
        this.initDragAndDrop();
        this.createPartTemplates();
    }
    
    initAvailableParts() {
        return {
            chassis: {
                name: 'Chassis',
                icon: '🔧',
                description: 'Main robot body structure',
                required: true,
                maxCount: 1,
                size: { width: 100, height: 60 },
                connections: ['motor', 'sensor', 'camera', 'arm']
            },
            motor: {
                name: 'Motor',
                icon: '⚙️',
                description: 'Provides movement and rotation',
                required: false,
                maxCount: 4,
                size: { width: 40, height: 40 },
                connections: ['chassis', 'wheels']
            },
            sensor: {
                name: 'Sensor',
                icon: '📡',
                description: 'Detects environment and obstacles',
                required: false,
                maxCount: 3,
                size: { width: 30, height: 30 },
                connections: ['chassis']
            },
            camera: {
                name: 'Camera',
                icon: '📷',
                description: 'Computer vision and object recognition',
                required: false,
                maxCount: 2,
                size: { width: 35, height: 25 },
                connections: ['chassis', 'arm']
            },
            arm: {
                name: 'Robot Arm',
                icon: '🦾',
                description: 'Manipulation and grasping capability',
                required: false,
                maxCount: 2,
                size: { width: 80, height: 100 },
                connections: ['chassis']
            },
            wheels: {
                name: 'Wheels',
                icon: '🛞',
                description: 'Ground locomotion system',
                required: false,
                maxCount: 6,
                size: { width: 35, height: 35 },
                connections: ['motor', 'chassis']
            }
        };
    }
    
    createPartTemplates() {
        const partsGrid = document.querySelector('.parts-grid');
        partsGrid.innerHTML = '';
        
        Object.keys(this.availableParts).forEach(partType => {
            const part = this.availableParts[partType];
            const partElement = document.createElement('div');
            partElement.className = 'part';
            partElement.draggable = true;
            partElement.dataset.part = partType;
            partElement.innerHTML = `${part.icon} ${part.name}`;
            partElement.title = part.description;
            
            partsGrid.appendChild(partElement);
        });
    }
    
    initDragAndDrop() {
        // Parts library drag events
        this.partsLibrary.addEventListener('dragstart', (e) => {
            if (e.target.classList.contains('part')) {
                e.dataTransfer.setData('text/plain', e.target.dataset.part);
                e.target.style.opacity = '0.5';
            }
        });
        
        this.partsLibrary.addEventListener('dragend', (e) => {
            if (e.target.classList.contains('part')) {
                e.target.style.opacity = '1';
            }
        });
        
        // Builder canvas drop events
        this.builderCanvas.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.builderCanvas.classList.add('drag-over');
        });
        
        this.builderCanvas.addEventListener('dragleave', (e) => {
            if (!this.builderCanvas.contains(e.relatedTarget)) {
                this.builderCanvas.classList.remove('drag-over');
            }
        });
        
        this.builderCanvas.addEventListener('drop', (e) => {
            e.preventDefault();
            this.builderCanvas.classList.remove('drag-over');
            
            const partType = e.dataTransfer.getData('text/plain');
            if (partType) {
                this.addPartToRobot(partType, e.clientX, e.clientY);
            }
        });
        
        // Make dropped parts draggable within canvas
        this.builderCanvas.addEventListener('dragstart', (e) => {
            if (e.target.classList.contains('robot-part')) {
                e.dataTransfer.setData('text/plain', 'move-part');
                e.dataTransfer.setData('part-id', e.target.dataset.partId);
                e.target.style.opacity = '0.7';
            }
        });
        
        this.builderCanvas.addEventListener('dragend', (e) => {
            if (e.target.classList.contains('robot-part')) {
                e.target.style.opacity = '1';
            }
        });
    }
    
    addPartToRobot(partType, clientX, clientY) {
        const part = this.availableParts[partType];
        if (!part) return;
        
        // Check if we've reached the maximum count for this part type
        const existingParts = this.robotParts.filter(p => p.type === partType);
        if (existingParts.length >= part.maxCount) {
            this.showMessage(`Maximum ${part.maxCount} ${part.name}(s) allowed`, 'warning');
            return;
        }
        
        // Get canvas position
        const canvasRect = this.builderCanvas.getBoundingClientRect();
        const x = clientX - canvasRect.left - part.size.width / 2;
        const y = clientY - canvasRect.top - part.size.height / 2;
        
        // Create part element
        const partElement = document.createElement('div');
        partElement.className = 'robot-part';
        partElement.draggable = true;
        partElement.dataset.partType = partType;
        partElement.dataset.partId = Date.now().toString();
        
        partElement.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${part.size.width}px;
            height: ${part.size.height}px;
            background: linear-gradient(45deg, rgba(0,255,255,0.3), rgba(138,43,226,0.3));
            border: 2px solid rgba(0,255,255,0.6);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: move;
            font-size: 1.5rem;
            color: white;
            font-family: 'Orbitron', monospace;
            font-weight: 700;
            transition: all 0.3s ease;
            box-shadow: 0 0 15px rgba(0,255,255,0.4);
            z-index: 10;
        `;
        
        partElement.innerHTML = `
            <div style="text-align: center;">
                <div style="font-size: 2rem; margin-bottom: 5px;">${part.icon}</div>
                <div style="font-size: 0.7rem;">${part.name}</div>
            </div>
        `;
        
        // Add hover effects
        partElement.addEventListener('mouseenter', () => {
            partElement.style.transform = 'scale(1.05)';
            partElement.style.boxShadow = '0 0 25px rgba(0,255,255,0.7)';
        });
        
        partElement.addEventListener('mouseleave', () => {
            partElement.style.transform = 'scale(1)';
            partElement.style.boxShadow = '0 0 15px rgba(0,255,255,0.4)';
        });
        
        // Add double-click to remove
        partElement.addEventListener('dblclick', () => {
            this.removePartFromRobot(partElement.dataset.partId);
        });
        
        // Add to canvas and parts array
        this.builderCanvas.appendChild(partElement);
        this.robotParts.push({
            id: partElement.dataset.partId,
            type: partType,
            element: partElement,
            x: x,
            y: y
        });
        
        // Remove drop hint if this is the first part
        if (this.robotParts.length === 1) {
            const dropHint = this.builderCanvas.querySelector('.drop-hint');
            if (dropHint) dropHint.style.display = 'none';
        }
        
        // Check if robot can be tested
        this.updateTestButton();
        
        // Show success message
        this.showMessage(`${part.name} added to robot!`, 'success');
        
        // Add connection animations
        this.animateConnections();
    }
    
    removePartFromRobot(partId) {
        const partIndex = this.robotParts.findIndex(p => p.id === partId);
        if (partIndex === -1) return;
        
        const part = this.robotParts[partIndex];
        part.element.style.animation = 'fadeOut 0.3s ease-in';
        
        setTimeout(() => {
            part.element.remove();
            this.robotParts.splice(partIndex, 1);
            
            // Show drop hint if no parts left
            if (this.robotParts.length === 0) {
                const dropHint = this.builderCanvas.querySelector('.drop-hint');
                if (dropHint) dropHint.style.display = 'flex';
            }
            
            this.updateTestButton();
            this.showMessage(`${this.availableParts[part.type].name} removed`, 'info');
        }, 300);
    }
    
    updateTestButton() {
        const hasChassis = this.robotParts.some(p => p.type === 'chassis');
        const hasMotorOrWheels = this.robotParts.some(p => p.type === 'motor' || p.type === 'wheels');
        
        if (hasChassis && hasMotorOrWheels) {
            this.testButton.disabled = false;
            this.testButton.textContent = 'TEST ROBOT';
            this.testButton.style.background = 'linear-gradient(45deg, #39ff14, #00ffff)';
        } else {
            this.testButton.disabled = true;
            this.testButton.textContent = 'NEED CHASSIS + MOTOR/WHEELS';
            this.testButton.style.background = 'rgba(255, 255, 255, 0.2)';
        }
    }
    
    animateConnections() {
        // Remove existing connection lines
        const existingLines = this.builderCanvas.querySelectorAll('.connection-line');
        existingLines.forEach(line => line.remove());
        
        // Draw connections between compatible parts
        this.robotParts.forEach(part1 => {
            this.robotParts.forEach(part2 => {
                if (part1.id !== part2.id && this.arePartsCompatible(part1.type, part2.type)) {
                    this.drawConnectionLine(part1, part2);
                }
            });
        });
    }
    
    arePartsCompatible(type1, type2) {
        const part1 = this.availableParts[type1];
        const part2 = this.availableParts[type2];
        
        return part1.connections.includes(type2) || part2.connections.includes(type1);
    }
    
    drawConnectionLine(part1, part2) {
        const line = document.createElement('div');
        line.className = 'connection-line';
        
        const x1 = part1.x + this.availableParts[part1.type].size.width / 2;
        const y1 = part1.y + this.availableParts[part1.type].size.height / 2;
        const x2 = part2.x + this.availableParts[part2.type].size.width / 2;
        const y2 = part2.y + this.availableParts[part2.type].size.height / 2;
        
        const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
        const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
        
        line.style.cssText = `
            position: absolute;
            left: ${x1}px;
            top: ${y1}px;
            width: ${length}px;
            height: 2px;
            background: linear-gradient(90deg, #00ffff, #ff00ff);
            transform-origin: 0 0;
            transform: rotate(${angle}deg);
            opacity: 0.6;
            z-index: 5;
            box-shadow: 0 0 10px rgba(0,255,255,0.5);
            animation: connectionPulse 2s infinite;
        `;
        
        this.builderCanvas.appendChild(line);
    }
    
    setupEventListeners() {
        this.testButton.addEventListener('click', () => {
            if (!this.testButton.disabled) {
                this.runSimulation();
            }
        });
        
        // Handle part movement within canvas
        this.builderCanvas.addEventListener('drop', (e) => {
            const action = e.dataTransfer.getData('text/plain');
            if (action === 'move-part') {
                const partId = e.dataTransfer.getData('part-id');
                this.movePartInCanvas(partId, e.clientX, e.clientY);
            }
        });
        
        // Add CSS animations
        this.addDynamicStyles();
    }
    
    movePartInCanvas(partId, clientX, clientY) {
        const part = this.robotParts.find(p => p.id === partId);
        if (!part) return;
        
        const canvasRect = this.builderCanvas.getBoundingClientRect();
        const newX = clientX - canvasRect.left - this.availableParts[part.type].size.width / 2;
        const newY = clientY - canvasRect.top - this.availableParts[part.type].size.height / 2;
        
        // Keep parts within canvas bounds
        const maxX = this.builderCanvas.clientWidth - this.availableParts[part.type].size.width;
        const maxY = this.builderCanvas.clientHeight - this.availableParts[part.type].size.height;
        
        part.x = Math.max(0, Math.min(maxX, newX));
        part.y = Math.max(0, Math.min(maxY, newY));
        
        part.element.style.left = part.x + 'px';
        part.element.style.top = part.y + 'px';
        
        // Update connections
        this.animateConnections();
    }
    
    runSimulation() {
        if (this.simulationRunning) return;
        
        this.simulationRunning = true;
        this.testButton.textContent = 'SIMULATION RUNNING...';
        this.testButton.disabled = true;
        
        // Clear simulation area
        this.simulationArea.innerHTML = '';
        
        // Create robot representation in simulation
        const simRobot = this.createSimulationRobot();
        this.simulationArea.appendChild(simRobot);
        
        // Run simulation sequence
        this.runSimulationSequence(simRobot);
    }
    
    createSimulationRobot() {
        const robot = document.createElement('div');
        robot.className = 'sim-robot';
        robot.style.cssText = `
            position: absolute;
            left: 50px;
            top: 50px;
            width: 60px;
            height: 60px;
            background: linear-gradient(45deg, #00ffff, #ff00ff);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2rem;
            transition: all 0.5s ease;
            box-shadow: 0 0 20px rgba(0,255,255,0.6);
        `;
        
        // Add robot icon based on parts
        const hasChassis = this.robotParts.some(p => p.type === 'chassis');
        const hasArm = this.robotParts.some(p => p.type === 'arm');
        const hasCamera = this.robotParts.some(p => p.type === 'camera');
        
        if (hasArm && hasCamera) {
            robot.textContent = '🤖';
        } else if (hasCamera) {
            robot.textContent = '📷';
        } else {
            robot.textContent = '⚙️';
        }
        
        return robot;
    }
    
    runSimulationSequence(robot) {
        const tasks = this.generateSimulationTasks();
        let taskIndex = 0;
        
        const runNextTask = () => {
            if (taskIndex >= tasks.length) {
                this.completeSimulation();
                return;
            }
            
            const task = tasks[taskIndex];
            this.showSimulationMessage(task.message);
            task.action(robot, () => {
                taskIndex++;
                setTimeout(runNextTask, 1000);
            });
        };
        
        runNextTask();
    }
    
    generateSimulationTasks() {
        const tasks = [];
        
        // Basic movement test
        tasks.push({
            message: "🚀 Initializing robot systems...",
            action: (robot, next) => {
                robot.style.boxShadow = '0 0 30px rgba(57,255,20,0.8)';
                setTimeout(next, 1500);
            }
        });
        
        if (this.robotParts.some(p => p.type === 'motor' || p.type === 'wheels')) {
            tasks.push({
                message: "🏃 Testing locomotion systems...",
                action: (robot, next) => {
                    robot.style.left = '200px';
                    robot.style.top = '100px';
                    setTimeout(next, 2000);
                }
            });
        }
        
        if (this.robotParts.some(p => p.type === 'sensor')) {
            tasks.push({
                message: "📡 Scanning environment...",
                action: (robot, next) => {
                    robot.style.transform = 'rotate(360deg)';
                    setTimeout(() => {
                        robot.style.transform = 'rotate(0deg)';
                        next();
                    }, 2000);
                }
            });
        }
        
        if (this.robotParts.some(p => p.type === 'camera')) {
            tasks.push({
                message: "👁️ Activating computer vision...",
                action: (robot, next) => {
                    robot.style.boxShadow = '0 0 40px rgba(255,0,255,0.8)';
                    setTimeout(next, 1500);
                }
            });
        }
        
        if (this.robotParts.some(p => p.type === 'arm')) {
            tasks.push({
                message: "🦾 Testing manipulation capabilities...",
                action: (robot, next) => {
                    robot.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        robot.style.transform = 'scale(1)';
                        next();
                    }, 1500);
                }
            });
        }
        
        tasks.push({
            message: "✅ Simulation complete! Robot is functional.",
            action: (robot, next) => {
                robot.style.background = 'linear-gradient(45deg, #39ff14, #00ffff)';
                robot.style.animation = 'bounce 0.5s ease-in-out 3';
                setTimeout(next, 2000);
            }
        });
        
        return tasks;
    }
    
    showSimulationMessage(message) {
        const messageElement = document.createElement('div');
        messageElement.style.cssText = `
            position: absolute;
            bottom: 20px;
            left: 20px;
            right: 20px;
            background: rgba(0,0,0,0.8);
            color: #00ffff;
            padding: 15px;
            border-radius: 10px;
            border: 1px solid #00ffff;
            font-family: 'Orbitron', monospace;
            font-size: 0.9rem;
            text-align: center;
            animation: fadeIn 0.3s ease-out;
        `;
        messageElement.textContent = message;
        
        // Remove previous message
        const existingMessage = this.simulationArea.querySelector('.sim-message');
        if (existingMessage) existingMessage.remove();
        
        messageElement.className = 'sim-message';
        this.simulationArea.appendChild(messageElement);
    }
    
    completeSimulation() {
        this.simulationRunning = false;
        this.testButton.textContent = 'TEST ROBOT';
        this.testButton.disabled = false;
        
        this.showMessage('🎉 Robot simulation successful!', 'success');
        
        // Calculate robot score
        const score = this.calculateRobotScore();
        this.showRobotScore(score);
    }
    
    calculateRobotScore() {
        let score = 0;
        const partTypes = [...new Set(this.robotParts.map(p => p.type))];
        
        // Base score for having essential parts
        if (partTypes.includes('chassis')) score += 30;
        if (partTypes.includes('motor') || partTypes.includes('wheels')) score += 25;
        
        // Bonus for advanced features
        if (partTypes.includes('sensor')) score += 15;
        if (partTypes.includes('camera')) score += 15;
        if (partTypes.includes('arm')) score += 10;
        
        // Complexity bonus
        score += Math.min(partTypes.length * 5, 20);
        
        return Math.min(score, 100);
    }
    
    showRobotScore(score) {
        setTimeout(() => {
            const scoreMessage = `Robot Performance Score: ${score}/100`;
            let grade = 'Needs Improvement';
            
            if (score >= 90) grade = 'Excellent!';
            else if (score >= 75) grade = 'Great!';
            else if (score >= 60) grade = 'Good';
            else if (score >= 40) grade = 'Fair';
            
            this.showMessage(`${scoreMessage} - ${grade}`, 'info');
        }, 1000);
    }
    
    showMessage(text, type) {
        const colors = {
            success: '#39ff14',
            warning: '#ff6600',
            error: '#ff0066',
            info: '#00ffff'
        };
        
        const message = document.createElement('div');
        message.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: rgba(0,0,0,0.9);
            color: ${colors[type] || '#ffffff'};
            padding: 12px 20px;
            border-radius: 8px;
            border: 1px solid ${colors[type] || '#ffffff'};
            box-shadow: 0 0 15px ${colors[type] || '#ffffff'}40;
            font-family: 'Orbitron', monospace;
            font-size: 0.9rem;
            z-index: 9999;
            animation: slideInRight 0.3s ease-out;
        `;
        message.textContent = text;
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => message.remove(), 300);
        }, 4000);
    }
    
    addDynamicStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeOut {
                from { opacity: 1; transform: scale(1); }
                to { opacity: 0; transform: scale(0.8); }
            }
            
            @keyframes connectionPulse {
                0%, 100% { opacity: 0.6; }
                50% { opacity: 1; box-shadow: 0 0 20px rgba(0,255,255,0.8); }
            }
            
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            @keyframes bounce {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
            }
            
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            
            .robot-part:hover {
                z-index: 20 !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize robot builder when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new RobotBuilder();
});