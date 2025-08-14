// IoT Dashboard with Live Data Simulation
class IoTDashboard {
    constructor() {
        this.charts = {};
        this.sensors = this.initSensors();
        this.robots = this.initRobots();
        this.devices = this.initNetworkDevices();
        
        this.setupCharts();
        this.setupControls();
        this.startDataSimulation();
        this.setupEventListeners();
    }
    
    initSensors() {
        return {
            temperature: {
                value: 23.5,
                min: 18,
                max: 35,
                variance: 0.5,
                unit: '°C',
                element: document.getElementById('temp-value')
            },
            humidity: {
                value: 65,
                min: 40,
                max: 85,
                variance: 2,
                unit: '%',
                element: document.getElementById('humidity-value')
            },
            heartRate: {
                value: 72,
                min: 60,
                max: 100,
                variance: 5,
                unit: 'BPM',
                element: document.getElementById('heart-rate')
            },
            gps: {
                lat: 40.7128,
                lng: -74.0060,
                variance: 0.0001,
                element: document.getElementById('gps-coords')
            }
        };
    }
    
    initRobots() {
        return {
            motor: { active: false, toggle: document.getElementById('motor-toggle') },
            camera: { active: false, toggle: document.getElementById('camera-toggle') },
            ai: { active: false, toggle: document.getElementById('ai-toggle') }
        };
    }
    
    initNetworkDevices() {
        return [
            { name: 'ESP32-01', status: 'online', lastSeen: Date.now() },
            { name: 'Arduino-UNO', status: 'online', lastSeen: Date.now() },
            { name: 'RaspberryPi', status: 'offline', lastSeen: Date.now() - 300000 },
            { name: 'Robot-Alpha', status: 'online', lastSeen: Date.now() }
        ];
    }
    
    setupCharts() {
        this.setupTemperatureChart();
        this.setupHeartRateChart();
    }
    
    setupTemperatureChart() {
        const ctx = document.getElementById('temp-chart').getContext('2d');
        
        this.charts.temperature = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.generateTimeLabels(20),
                datasets: [{
                    label: 'Temperature (°C)',
                    data: this.generateInitialData(20, 23.5, 2),
                    borderColor: '#00ffff',
                    backgroundColor: 'rgba(0, 255, 255, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#00ffff',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 4
                }, {
                    label: 'Humidity (%)',
                    data: this.generateInitialData(20, 65, 5),
                    borderColor: '#ff00ff',
                    backgroundColor: 'rgba(255, 0, 255, 0.1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointBackgroundColor: '#ff00ff',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#ffffff',
                            font: {
                                family: 'Orbitron',
                                size: 12
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: '#b0b0b0',
                            font: {
                                family: 'Rajdhani',
                                size: 10
                            }
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    y: {
                        ticks: {
                            color: '#b0b0b0',
                            font: {
                                family: 'Rajdhani',
                                size: 10
                            }
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                },
                animation: {
                    duration: 750,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }
    
    setupHeartRateChart() {
        const ctx = document.getElementById('heart-chart').getContext('2d');
        
        this.charts.heartRate = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.generateTimeLabels(30),
                datasets: [{
                    label: 'Heart Rate (BPM)',
                    data: this.generateHeartRateData(30),
                    borderColor: '#ff6600',
                    backgroundColor: 'rgba(255, 102, 0, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.1,
                    pointBackgroundColor: '#ff6600',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        display: false
                    },
                    y: {
                        min: 50,
                        max: 120,
                        ticks: {
                            color: '#b0b0b0',
                            font: {
                                family: 'Rajdhani',
                                size: 10
                            }
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                },
                animation: {
                    duration: 500
                }
            }
        });
    }
    
    setupControls() {
        Object.keys(this.robots).forEach(robotType => {
            const robot = this.robots[robotType];
            robot.toggle.addEventListener('change', (e) => {
                robot.active = e.target.checked;
                this.animateToggle(e.target.closest('.toggle-switch'), robot.active);
                this.handleRobotControl(robotType, robot.active);
            });
        });
    }
    
    animateToggle(toggleElement, isActive) {
        if (isActive) {
            toggleElement.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.6)';
            toggleElement.style.animation = 'pulse 2s infinite';
        } else {
            toggleElement.style.boxShadow = 'none';
            toggleElement.style.animation = 'none';
        }
    }
    
    handleRobotControl(robotType, isActive) {
        const actions = {
            motor: () => {
                console.log(`Motor ${isActive ? 'started' : 'stopped'}`);
                this.showNotification(`🔧 Motor ${isActive ? 'ONLINE' : 'OFFLINE'}`, isActive ? '#39ff14' : '#ff6600');
            },
            camera: () => {
                console.log(`Camera ${isActive ? 'activated' : 'deactivated'}`);
                this.showNotification(`📷 Camera Feed ${isActive ? 'ACTIVE' : 'INACTIVE'}`, isActive ? '#39ff14' : '#ff6600');
            },
            ai: () => {
                console.log(`AI Navigation ${isActive ? 'enabled' : 'disabled'}`);
                this.showNotification(`🧠 AI Navigation ${isActive ? 'ENABLED' : 'DISABLED'}`, isActive ? '#39ff14' : '#ff6600');
            }
        };
        
        if (actions[robotType]) {
            actions[robotType]();
        }
    }
    
    showNotification(message, color) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(0, 0, 0, 0.9);
            color: ${color};
            padding: 15px 25px;
            border-radius: 10px;
            border: 1px solid ${color};
            box-shadow: 0 0 20px ${color}40;
            font-family: 'Orbitron', monospace;
            font-weight: 700;
            z-index: 9999;
            animation: slideIn 0.3s ease-out;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
    startDataSimulation() {
        // Update sensor data every 2 seconds
        setInterval(() => {
            this.updateSensorData();
            this.updateCharts();
            this.updateNetworkStatus();
        }, 2000);
        
        // Update heart rate more frequently for realistic beat
        setInterval(() => {
            this.updateHeartRate();
        }, 800);
        
        // GPS coordinates update every 5 seconds
        setInterval(() => {
            this.updateGPS();
        }, 5000);
    }
    
    updateSensorData() {
        Object.keys(this.sensors).forEach(sensorType => {
            if (sensorType === 'gps') return; // Handle GPS separately
            
            const sensor = this.sensors[sensorType];
            const change = (Math.random() - 0.5) * sensor.variance * 2;
            sensor.value = Math.max(sensor.min, Math.min(sensor.max, sensor.value + change));
            
            if (sensor.element) {
                sensor.element.textContent = sensor.value.toFixed(1) + sensor.unit;
                this.animateValueChange(sensor.element);
            }
        });
    }
    
    updateHeartRate() {
        const heartRate = this.sensors.heartRate;
        const beat = Math.sin(Date.now() * 0.01) * 5;
        const newValue = heartRate.value + beat + (Math.random() - 0.5) * 2;
        
        if (heartRate.element) {
            heartRate.element.textContent = Math.round(newValue);
            
            // Add heartbeat animation
            heartRate.element.style.transform = 'scale(1.1)';
            setTimeout(() => {
                heartRate.element.style.transform = 'scale(1)';
            }, 100);
        }
    }
    
    updateGPS() {
        const gps = this.sensors.gps;
        gps.lat += (Math.random() - 0.5) * gps.variance * 2;
        gps.lng += (Math.random() - 0.5) * gps.variance * 2;
        
        if (gps.element) {
            gps.element.textContent = `${gps.lat.toFixed(4)}, ${gps.lng.toFixed(4)}`;
            this.animateValueChange(gps.element);
        }
    }
    
    animateValueChange(element) {
        element.style.color = '#39ff14';
        element.style.textShadow = '0 0 10px #39ff14';
        
        setTimeout(() => {
            element.style.color = '';
            element.style.textShadow = '';
        }, 500);
    }
    
    updateCharts() {
        // Update temperature chart
        if (this.charts.temperature) {
            const tempChart = this.charts.temperature;
            const now = new Date().toLocaleTimeString();
            
            // Add new data point
            tempChart.data.labels.push(now);
            tempChart.data.datasets[0].data.push(this.sensors.temperature.value);
            tempChart.data.datasets[1].data.push(this.sensors.humidity.value);
            
            // Remove old data (keep last 20 points)
            if (tempChart.data.labels.length > 20) {
                tempChart.data.labels.shift();
                tempChart.data.datasets[0].data.shift();
                tempChart.data.datasets[1].data.shift();
            }
            
            tempChart.update('none');
        }
        
        // Update heart rate chart
        if (this.charts.heartRate) {
            const heartChart = this.charts.heartRate;
            const heartValue = parseInt(this.sensors.heartRate.element.textContent);
            
            heartChart.data.datasets[0].data.push(heartValue);
            
            // Keep rolling window of 30 points
            if (heartChart.data.datasets[0].data.length > 30) {
                heartChart.data.datasets[0].data.shift();
            }
            
            heartChart.update('none');
        }
    }
    
    updateNetworkStatus() {
        this.devices.forEach((device, index) => {
            const deviceElement = document.querySelectorAll('.network-device')[index];
            if (!deviceElement) return;
            
            // Randomly change device status
            if (Math.random() < 0.05) { // 5% chance to change status
                device.status = device.status === 'online' ? 'offline' : 'online';
                device.lastSeen = Date.now();
                
                deviceElement.className = `network-device ${device.status}`;
                this.animateDeviceStatusChange(deviceElement, device.status);
            }
        });
    }
    
    animateDeviceStatusChange(element, status) {
        element.style.transform = 'scale(1.05)';
        element.style.boxShadow = status === 'online' 
            ? '0 0 15px rgba(57, 255, 20, 0.6)' 
            : '0 0 15px rgba(255, 102, 0, 0.6)';
        
        setTimeout(() => {
            element.style.transform = 'scale(1)';
            element.style.boxShadow = 'none';
        }, 500);
    }
    
    setupEventListeners() {
        // Add click effects to dashboard cards
        const cards = document.querySelectorAll('.dashboard-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
                card.style.boxShadow = '0 25px 50px rgba(0, 255, 255, 0.3)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(-10px)';
                card.style.boxShadow = '0 20px 40px rgba(0, 255, 255, 0.2)';
            });
        });
        
        // Add CSS animations
        this.addDynamicStyles();
    }
    
    addDynamicStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            
            @keyframes dataGlow {
                0%, 100% { text-shadow: 0 0 5px currentColor; }
                50% { text-shadow: 0 0 20px currentColor, 0 0 30px currentColor; }
            }
            
            .dashboard-card:hover .reading-value {
                animation: dataGlow 2s infinite;
            }
        `;
        document.head.appendChild(style);
    }
    
    generateTimeLabels(count) {
        const labels = [];
        const now = new Date();
        
        for (let i = count - 1; i >= 0; i--) {
            const time = new Date(now.getTime() - i * 10000); // 10 second intervals
            labels.push(time.toLocaleTimeString());
        }
        
        return labels;
    }
    
    generateInitialData(count, baseValue, variance) {
        const data = [];
        let value = baseValue;
        
        for (let i = 0; i < count; i++) {
            value += (Math.random() - 0.5) * variance;
            data.push(Number(value.toFixed(1)));
        }
        
        return data;
    }
    
    generateHeartRateData(count) {
        const data = [];
        let baseRate = 72;
        
        for (let i = 0; i < count; i++) {
            const beat = Math.sin(i * 0.5) * 5;
            const variation = (Math.random() - 0.5) * 10;
            data.push(Math.round(baseRate + beat + variation));
        }
        
        return data;
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new IoTDashboard();
});