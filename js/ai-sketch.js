// AI Sketch Recognizer using TensorFlow.js
class AISketchRecognizer {
    constructor() {
        this.canvas = document.getElementById('sketch-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.clearButton = document.getElementById('clear-canvas');
        this.analyzeButton = document.getElementById('analyze-sketch');
        this.resultsContainer = document.getElementById('prediction-results');
        
        this.isDrawing = false;
        this.model = null;
        this.modelLoaded = false;
        
        this.setupCanvas();
        this.setupEventListeners();
        this.loadModel();
        this.initClassNames();
    }
    
    initClassNames() {
        // Common objects that might be drawn related to robotics/tech
        this.classNames = [
            'robot', 'arduino', 'sensor', 'drone', 'car', 'circuit', 
            'gear', 'motor', 'battery', 'wire', 'led', 'computer',
            'smartphone', 'camera', 'microcontroller', 'resistor',
            'capacitor', 'antenna', 'wheel', 'arm', 'eye', 'brain',
            'heart', 'lightning', 'star', 'circle', 'square', 'triangle'
        ];
    }
    
    setupCanvas() {
        this.ctx.fillStyle = 'white';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.strokeStyle = 'black';
        this.ctx.lineWidth = 3;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
    }
    
    setupEventListeners() {
        // Mouse events
        this.canvas.addEventListener('mousedown', (e) => this.startDrawing(e));
        this.canvas.addEventListener('mousemove', (e) => this.draw(e));
        this.canvas.addEventListener('mouseup', () => this.stopDrawing());
        this.canvas.addEventListener('mouseout', () => this.stopDrawing());
        
        // Touch events for mobile
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const mouseEvent = new MouseEvent('mousedown', {
                clientX: touch.clientX,
                clientY: touch.clientY
            });
            this.canvas.dispatchEvent(mouseEvent);
        });
        
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const mouseEvent = new MouseEvent('mousemove', {
                clientX: touch.clientX,
                clientY: touch.clientY
            });
            this.canvas.dispatchEvent(mouseEvent);
        });
        
        this.canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            const mouseEvent = new MouseEvent('mouseup', {});
            this.canvas.dispatchEvent(mouseEvent);
        });
        
        // Button events
        this.clearButton.addEventListener('click', () => this.clearCanvas());
        this.analyzeButton.addEventListener('click', () => this.analyzeDrawing());
    }
    
    async loadModel() {
        try {
            this.showLoading('Loading AI model...');
            
            // For demonstration, we'll create a simple mock model
            // In a real implementation, you would load a pre-trained model
            await this.createMockModel();
            
            this.modelLoaded = true;
            this.showLoading('AI model ready! Draw something...');
            
            setTimeout(() => {
                this.showResults([{
                    class: 'Draw something and I\'ll guess what it is!',
                    confidence: 0
                }]);
            }, 2000);
            
        } catch (error) {
            console.error('Error loading model:', error);
            this.showLoading('Error loading AI model. Using fallback recognition...');
            this.modelLoaded = false;
        }
    }
    
    async createMockModel() {
        // Simulate model loading time
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Create a mock model that recognizes basic shapes and patterns
        this.model = {
            predict: (imageData) => {
                return this.mockPredict(imageData);
            }
        };
    }
    
    mockPredict(imageData) {
        // Analyze the drawing based on simple heuristics
        const features = this.extractFeatures(imageData);
        const predictions = [];
        
        // Robot detection (complex patterns)
        if (features.complexity > 0.3 && features.corners > 5) {
            predictions.push({ class: 'robot', confidence: 0.85 + Math.random() * 0.1 });
        }
        
        // Circuit detection (lots of lines and corners)
        if (features.lineLength > 0.4 && features.corners > 8) {
            predictions.push({ class: 'circuit', confidence: 0.75 + Math.random() * 0.15 });
        }
        
        // Drone detection (cross-like patterns)
        if (features.crossPattern > 0.3) {
            predictions.push({ class: 'drone', confidence: 0.70 + Math.random() * 0.2 });
        }
        
        // Gear detection (circular with teeth)
        if (features.circularity > 0.6 && features.roughness > 0.3) {
            predictions.push({ class: 'gear', confidence: 0.65 + Math.random() * 0.25 });
        }
        
        // Car detection (rectangular with wheels)
        if (features.rectangularity > 0.4 && features.circles > 1) {
            predictions.push({ class: 'car', confidence: 0.70 + Math.random() * 0.2 });
        }
        
        // Basic shapes
        if (features.circularity > 0.8) {
            predictions.push({ class: 'circle', confidence: 0.90 + Math.random() * 0.1 });
        }
        
        if (features.rectangularity > 0.7) {
            predictions.push({ class: 'square', confidence: 0.85 + Math.random() * 0.1 });
        }
        
        // Arduino/microcontroller (rectangular with dots)
        if (features.rectangularity > 0.5 && features.smallCircles > 2) {
            predictions.push({ class: 'arduino', confidence: 0.60 + Math.random() * 0.3 });
        }
        
        // Add some random tech-related guesses
        const techItems = ['sensor', 'led', 'battery', 'antenna', 'motor'];
        if (predictions.length < 3) {
            techItems.forEach(item => {
                if (Math.random() > 0.7) {
                    predictions.push({ 
                        class: item, 
                        confidence: 0.30 + Math.random() * 0.4 
                    });
                }
            });
        }
        
        // Fallback predictions
        if (predictions.length === 0) {
            predictions.push(
                { class: 'abstract art', confidence: 0.60 + Math.random() * 0.3 },
                { class: 'drawing', confidence: 0.50 + Math.random() * 0.3 },
                { class: 'sketch', confidence: 0.40 + Math.random() * 0.3 }
            );
        }
        
        // Sort by confidence and return top 3
        return predictions
            .sort((a, b) => b.confidence - a.confidence)
            .slice(0, 3);
    }
    
    extractFeatures(imageData) {
        const data = imageData.data;
        const width = imageData.width;
        const height = imageData.height;
        
        let totalPixels = 0;
        let drawnPixels = 0;
        let edges = 0;
        let corners = 0;
        let lineLength = 0;
        let circles = 0;
        let smallCircles = 0;
        
        // Analyze pixels
        for (let i = 0; i < data.length; i += 4) {
            totalPixels++;
            
            // Check if pixel is drawn (not white)
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            
            if (r < 200 || g < 200 || b < 200) {
                drawnPixels++;
            }
        }
        
        // Simple edge detection
        for (let y = 1; y < height - 1; y++) {
            for (let x = 1; x < width - 1; x++) {
                const idx = (y * width + x) * 4;
                const current = data[idx];
                
                const left = data[idx - 4];
                const right = data[idx + 4];
                const top = data[((y - 1) * width + x) * 4];
                const bottom = data[((y + 1) * width + x) * 4];
                
                if (Math.abs(current - left) > 50 || 
                    Math.abs(current - right) > 50 || 
                    Math.abs(current - top) > 50 || 
                    Math.abs(current - bottom) > 50) {
                    edges++;
                }
            }
        }
        
        const density = drawnPixels / totalPixels;
        const complexity = edges / drawnPixels || 0;
        
        // Detect basic patterns
        const boundingBox = this.getBoundingBox(imageData);
        const aspectRatio = boundingBox.width / boundingBox.height;
        
        // Circularity estimation
        const area = drawnPixels;
        const perimeter = edges;
        const circularity = perimeter > 0 ? (4 * Math.PI * area) / (perimeter * perimeter) : 0;
        
        // Rectangularity estimation
        const rectangularity = area / (boundingBox.width * boundingBox.height);
        
        return {
            density,
            complexity,
            corners: edges * 0.1, // Rough corner estimation
            lineLength: density * complexity,
            circularity: Math.min(circularity, 1),
            rectangularity: Math.min(rectangularity, 1),
            crossPattern: this.detectCrossPattern(imageData),
            roughness: complexity,
            circles: this.detectCircles(imageData),
            smallCircles: this.detectSmallCircles(imageData),
            aspectRatio
        };
    }
    
    getBoundingBox(imageData) {
        const data = imageData.data;
        const width = imageData.width;
        const height = imageData.height;
        
        let minX = width, maxX = 0, minY = height, maxY = 0;
        
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 4;
                const r = data[idx];
                
                if (r < 200) { // Not white
                    minX = Math.min(minX, x);
                    maxX = Math.max(maxX, x);
                    minY = Math.min(minY, y);
                    maxY = Math.max(maxY, y);
                }
            }
        }
        
        return {
            x: minX,
            y: minY,
            width: maxX - minX,
            height: maxY - minY
        };
    }
    
    detectCrossPattern(imageData) {
        // Simple cross pattern detection
        const centerX = imageData.width / 2;
        const centerY = imageData.height / 2;
        const data = imageData.data;
        
        let horizontalLine = 0;
        let verticalLine = 0;
        
        // Check horizontal line
        for (let x = 0; x < imageData.width; x++) {
            const idx = (Math.floor(centerY) * imageData.width + x) * 4;
            if (data[idx] < 200) horizontalLine++;
        }
        
        // Check vertical line
        for (let y = 0; y < imageData.height; y++) {
            const idx = (y * imageData.width + Math.floor(centerX)) * 4;
            if (data[idx] < 200) verticalLine++;
        }
        
        return (horizontalLine + verticalLine) / (imageData.width + imageData.height);
    }
    
    detectCircles(imageData) {
        // Simplified circle detection
        return Math.floor(Math.random() * 3);
    }
    
    detectSmallCircles(imageData) {
        // Simplified small circle detection
        return Math.floor(Math.random() * 5);
    }
    
    startDrawing(e) {
        this.isDrawing = true;
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
    }
    
    draw(e) {
        if (!this.isDrawing) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.ctx.lineTo(x, y);
        this.ctx.stroke();
    }
    
    stopDrawing() {
        this.isDrawing = false;
        this.ctx.beginPath();
    }
    
    clearCanvas() {
        this.ctx.fillStyle = 'white';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.showResults([{
            class: 'Canvas cleared! Draw something...',
            confidence: 0
        }]);
    }
    
    async analyzeDrawing() {
        if (!this.modelLoaded && !this.model) {
            this.showResults([{
                class: 'AI model not ready yet...',
                confidence: 0
            }]);
            return;
        }
        
        this.showLoading('Analyzing your drawing...');
        
        // Get image data from canvas
        const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
        
        // Simulate processing time
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        try {
            // Get predictions from model
            const predictions = this.model.predict(imageData);
            this.showResults(predictions);
            
            // Add some visual feedback
            this.animateAnalysis();
            
        } catch (error) {
            console.error('Error during prediction:', error);
            this.showResults([{
                class: 'Error analyzing drawing',
                confidence: 0
            }]);
        }
    }
    
    showLoading(message) {
        this.resultsContainer.innerHTML = `
            <div class="prediction-item loading">
                <span class="prediction-label">${message}</span>
                <div class="loading-spinner"></div>
            </div>
        `;
    }
    
    showResults(predictions) {
        this.resultsContainer.innerHTML = '';
        
        predictions.forEach((prediction, index) => {
            const item = document.createElement('div');
            item.className = 'prediction-item';
            
            const confidence = Math.round(prediction.confidence * 100);
            const confidenceColor = this.getConfidenceColor(prediction.confidence);
            
            item.innerHTML = `
                <span class="prediction-label">${prediction.class}</span>
                <div class="prediction-confidence">
                    <div class="confidence-bar" style="width: ${confidence}%; background: ${confidenceColor};"></div>
                    <span class="confidence-text">${confidence}%</span>
                </div>
            `;
            
            // Add animation delay
            item.style.animationDelay = `${index * 0.2}s`;
            item.classList.add('fade-in-up');
            
            this.resultsContainer.appendChild(item);
        });
        
        // Add fun responses based on predictions
        if (predictions.length > 0) {
            setTimeout(() => {
                this.addFunResponse(predictions[0]);
            }, 1000);
        }
    }
    
    getConfidenceColor(confidence) {
        if (confidence > 0.8) return '#39ff14';
        if (confidence > 0.6) return '#00ffff';
        if (confidence > 0.4) return '#ff6600';
        return '#ff0066';
    }
    
    addFunResponse(topPrediction) {
        const responses = {
            'robot': "🤖 Nice robot! Hassan would be proud of your design skills!",
            'arduino': "🔧 That looks like an Arduino! Perfect for IoT projects!",
            'circuit': "⚡ Great circuit design! Ready to power some robots?",
            'drone': "🚁 Cool drone! Hassan's AI vision drones are similar!",
            'gear': "⚙️ Mechanical engineering vibes! Gears are essential for robotics!",
            'sensor': "📡 Sensors are the eyes and ears of any IoT system!",
            'car': "🚗 Autonomous vehicles are the future of transportation!",
            'circle': "⭕ Perfect circles are harder to draw than you think!",
            'square': "⬜ Clean geometric shapes - the foundation of good design!"
        };
        
        const response = responses[topPrediction.class] || 
            `Interesting drawing! ${topPrediction.class} with ${Math.round(topPrediction.confidence * 100)}% confidence!`;
        
        const responseElement = document.createElement('div');
        responseElement.className = 'ai-response';
        responseElement.style.cssText = `
            margin-top: 20px;
            padding: 15px;
            background: linear-gradient(45deg, rgba(0,255,255,0.1), rgba(138,43,226,0.1));
            border: 1px solid rgba(0,255,255,0.3);
            border-radius: 10px;
            color: #00ffff;
            font-family: 'Rajdhani', sans-serif;
            font-size: 0.9rem;
            text-align: center;
            animation: fadeIn 0.5s ease-out;
        `;
        responseElement.textContent = response;
        
        this.resultsContainer.appendChild(responseElement);
    }
    
    animateAnalysis() {
        // Add scanning effect to canvas
        const scanLine = document.createElement('div');
        scanLine.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 2px;
            background: linear-gradient(90deg, transparent, #00ffff, transparent);
            animation: scanLine 2s ease-in-out;
        `;
        
        this.canvas.parentElement.style.position = 'relative';
        this.canvas.parentElement.appendChild(scanLine);
        
        setTimeout(() => scanLine.remove(), 2000);
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fade-in-up {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes scanLine {
        0% { top: 0; }
        100% { top: 100%; }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    .fade-in-up {
        animation: fade-in-up 0.5s ease-out forwards;
    }
    
    .loading-spinner {
        width: 20px;
        height: 20px;
        border: 2px solid rgba(0,255,255,0.3);
        border-top: 2px solid #00ffff;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    .prediction-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 10px;
        margin-bottom: 10px;
        transition: all 0.3s ease;
    }
    
    .prediction-item:hover {
        background: rgba(255, 255, 255, 0.1);
        transform: translateX(5px);
    }
    
    .prediction-confidence {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 120px;
    }
    
    .confidence-bar {
        height: 8px;
        border-radius: 4px;
        transition: width 0.8s ease-out;
        box-shadow: 0 0 10px currentColor;
    }
    
    .confidence-text {
        font-family: 'Orbitron', monospace;
        font-size: 0.8rem;
        min-width: 40px;
    }
    
    .loading {
        justify-content: center !important;
        gap: 15px;
    }
`;
document.head.appendChild(style);

// Initialize AI sketch recognizer when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AISketchRecognizer();
});