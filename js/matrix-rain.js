// Matrix Rain Effect
class MatrixRain {
    constructor() {
        this.canvas = document.getElementById('matrix-rain');
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
        this.initMatrix();
        this.animate();
        
        window.addEventListener('resize', () => this.resizeCanvas());
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.columns = Math.floor(this.canvas.width / 20);
        this.drops = new Array(this.columns).fill(1);
    }
    
    initMatrix() {
        this.matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
        this.matrix = this.matrix.split("");
        this.fontSize = 16;
        this.ctx.font = this.fontSize + "px monospace";
    }
    
    animate() {
        // Create trail effect
        this.ctx.fillStyle = "rgba(10, 10, 15, 0.04)";
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Set text color with glow effect
        this.ctx.fillStyle = "#00ff00";
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = "#00ff00";
        
        // Draw matrix characters
        for (let i = 0; i < this.drops.length; i++) {
            const text = this.matrix[Math.floor(Math.random() * this.matrix.length)];
            const x = i * 20;
            const y = this.drops[i] * 20;
            
            this.ctx.fillText(text, x, y);
            
            // Reset drop randomly or when it reaches bottom
            if (y > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            
            this.drops[i]++;
        }
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MatrixRain();
});