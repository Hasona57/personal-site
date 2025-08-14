// Augmented Reality Portfolio using WebXR
class ARPortfolio {
    constructor() {
        this.arButton = document.getElementById('start-ar');
        this.arViewer = document.getElementById('ar-viewer');
        this.isARSupported = false;
        this.isARActive = false;
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.arSession = null;
        
        this.models = this.initModels();
        this.placedModels = [];
        this.hitTestSource = null;
        this.hitTestResults = [];
        
        this.checkARSupport();
        this.setupEventListeners();
        this.createFallbackExperience();
    }
    
    initModels() {
        return {
            spider: {
                name: 'Spider Robot',
                description: 'Autonomous 8-legged crawler',
                scale: 0.1,
                position: { x: 0, y: 0, z: -1 }
            },
            arm: {
                name: 'Robotic Arm',
                description: '6-DOF precision manipulator',
                scale: 0.15,
                position: { x: 0.5, y: 0, z: -1 }
            },
            drone: {
                name: 'AI Drone',
                description: 'Autonomous quadcopter',
                scale: 0.12,
                position: { x: -0.5, y: 0, z: -1 }
            }
        };
    }
    
    async checkARSupport() {
        if ('xr' in navigator) {
            try {
                const isSupported = await navigator.xr.isSessionSupported('immersive-ar');
                this.isARSupported = isSupported;
                
                if (isSupported) {
                    this.arButton.textContent = 'START AR EXPERIENCE';
                    this.arButton.style.background = 'linear-gradient(45deg, #39ff14, #00ffff)';
                } else {
                    this.setupFallbackButton();
                }
            } catch (error) {
                console.log('WebXR not supported:', error);
                this.setupFallbackButton();
            }
        } else {
            this.setupFallbackButton();
        }
    }
    
    setupFallbackButton() {
        this.arButton.textContent = 'VIEW 3D MODELS (AR Not Supported)';
        this.arButton.style.background = 'linear-gradient(45deg, #ff6600, #ff00ff)';
    }
    
    setupEventListeners() {
        this.arButton.addEventListener('click', () => {
            if (this.isARSupported && !this.isARActive) {
                this.startARSession();
            } else {
                this.startFallbackExperience();
            }
        });
    }
    
    async startARSession() {
        try {
            // Request AR session
            this.arSession = await navigator.xr.requestSession('immersive-ar', {
                requiredFeatures: ['local', 'hit-test']
            });
            
            // Setup WebGL context for WebXR
            this.setupARRenderer();
            
            // Setup AR scene
            this.setupARScene();
            
            // Start AR session
            this.arSession.addEventListener('end', () => this.onARSessionEnd());
            this.renderer.xr.setSession(this.arSession);
            
            this.isARActive = true;
            this.arButton.textContent = 'TAP TO PLACE ROBOTS';
            
            // Setup hit testing
            this.setupHitTesting();
            
            // Start render loop
            this.renderer.setAnimationLoop(() => this.renderAR());
            
        } catch (error) {
            console.error('Error starting AR session:', error);
            this.showARError('Failed to start AR session. Please try again.');
            this.startFallbackExperience();
        }
    }
    
    setupARRenderer() {
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true, 
            alpha: true,
            preserveDrawingBuffer: true,
            powerPreference: "high-performance"
        });
        
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.xr.enabled = true;
        
        // Add to AR viewer
        this.arViewer.innerHTML = '';
        this.arViewer.appendChild(this.renderer.domElement);
    }
    
    setupARScene() {
        this.scene = new THREE.Scene();
        
        // Camera (will be controlled by AR)
        this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.01, 20);
        
        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(0, 1, 1);
        this.scene.add(directionalLight);
    }
    
    async setupHitTesting() {
        this.arSession.requestReferenceSpace('viewer').then((referenceSpace) => {
            this.arSession.requestHitTestSource({ space: referenceSpace }).then((source) => {
                this.hitTestSource = source;
            });
        });
    }
    
    renderAR() {
        if (this.hitTestSource) {
            const frame = this.renderer.xr.getFrame();
            const hitTestResults = frame.getHitTestResults(this.hitTestSource);
            
            if (hitTestResults.length > 0) {
                this.hitTestResults = hitTestResults;
                this.showPlacementIndicator();
            }
        }
        
        this.renderer.render(this.scene, this.camera);
    }
    
    showPlacementIndicator() {
        // Visual indicator for where robots can be placed
        if (!this.placementIndicator) {
            const geometry = new THREE.RingGeometry(0.1, 0.12, 32);
            const material = new THREE.MeshBasicMaterial({
                color: 0x00ffff,
                transparent: true,
                opacity: 0.7,
                side: THREE.DoubleSide
            });
            this.placementIndicator = new THREE.Mesh(geometry, material);
            this.scene.add(this.placementIndicator);
        }
        
        if (this.hitTestResults.length > 0) {
            const hit = this.hitTestResults[0];
            const pose = hit.getPose(this.renderer.xr.getReferenceSpace());
            
            this.placementIndicator.position.set(
                pose.transform.position.x,
                pose.transform.position.y,
                pose.transform.position.z
            );
            this.placementIndicator.visible = true;
        }
    }
    
    placeRobot() {
        if (this.hitTestResults.length === 0) return;
        
        const hit = this.hitTestResults[0];
        const pose = hit.getPose(this.renderer.xr.getReferenceSpace());
        
        // Cycle through robot models
        const modelKeys = Object.keys(this.models);
        const modelKey = modelKeys[this.placedModels.length % modelKeys.length];
        const modelData = this.models[modelKey];
        
        // Create robot model
        const robot = this.createARRobotModel(modelKey);
        robot.position.set(
            pose.transform.position.x,
            pose.transform.position.y,
            pose.transform.position.z
        );
        robot.scale.setScalar(modelData.scale);
        
        this.scene.add(robot);
        this.placedModels.push({
            model: robot,
            type: modelKey,
            data: modelData
        });
        
        // Add interaction info
        this.showRobotInfo(modelData, robot.position);
        
        // Hide placement indicator temporarily
        if (this.placementIndicator) {
            this.placementIndicator.visible = false;
            setTimeout(() => {
                if (this.placementIndicator) this.placementIndicator.visible = true;
            }, 2000);
        }
    }
    
    createARRobotModel(robotType) {
        const group = new THREE.Group();
        
        switch(robotType) {
            case 'spider':
                return this.createSimpleSpider(group);
            case 'arm':
                return this.createSimpleArm(group);
            case 'drone':
                return this.createSimpleDrone(group);
            default:
                return this.createGenericRobot(group);
        }
    }
    
    createSimpleSpider(group) {
        // Simplified spider for AR
        const bodyGeometry = new THREE.BoxGeometry(0.5, 0.15, 0.3);
        const bodyMaterial = new THREE.MeshPhongMaterial({ color: 0xff00ff });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        group.add(body);
        
        // 8 simple legs
        for (let i = 0; i < 8; i++) {
            const legGeometry = new THREE.CylinderGeometry(0.01, 0.02, 0.2);
            const leg = new THREE.Mesh(legGeometry, bodyMaterial);
            
            const angle = (i / 8) * Math.PI * 2;
            leg.position.x = Math.cos(angle) * 0.3;
            leg.position.z = Math.sin(angle) * 0.2;
            leg.position.y = -0.1;
            leg.rotation.z = Math.cos(angle) * Math.PI / 6;
            
            group.add(leg);
        }
        
        // Add simple animation
        gsap.to(group.rotation, {
            y: Math.PI * 2,
            duration: 10,
            repeat: -1,
            ease: "none"
        });
        
        return group;
    }
    
    createSimpleArm(group) {
        // Simplified robotic arm for AR
        const baseGeometry = new THREE.CylinderGeometry(0.2, 0.25, 0.1);
        const baseMaterial = new THREE.MeshPhongMaterial({ color: 0x00ffff });
        const base = new THREE.Mesh(baseGeometry, baseMaterial);
        base.position.y = -0.4;
        group.add(base);
        
        const armGeometry = new THREE.CylinderGeometry(0.04, 0.04, 0.3);
        const arm1 = new THREE.Mesh(armGeometry, baseMaterial);
        arm1.position.y = -0.2;
        group.add(arm1);
        
        const arm2 = new THREE.Mesh(armGeometry, baseMaterial);
        arm2.position.y = 0.1;
        arm2.scale.setScalar(0.8);
        group.add(arm2);
        
        const gripperGeometry = new THREE.BoxGeometry(0.05, 0.05, 0.1);
        const gripper = new THREE.Mesh(gripperGeometry, baseMaterial);
        gripper.position.y = 0.3;
        group.add(gripper);
        
        // Add animation
        gsap.to(arm1.rotation, {
            x: Math.PI / 4,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
        
        return group;
    }
    
    createSimpleDrone(group) {
        // Simplified drone for AR
        const bodyGeometry = new THREE.BoxGeometry(0.3, 0.1, 0.3);
        const bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x39ff14 });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        group.add(body);
        
        // 4 propellers
        for (let i = 0; i < 4; i++) {
            const propGroup = new THREE.Group();
            
            const motorGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.02);
            const motor = new THREE.Mesh(motorGeometry, bodyMaterial);
            propGroup.add(motor);
            
            const bladeGeometry = new THREE.BoxGeometry(0.15, 0.005, 0.01);
            const blade1 = new THREE.Mesh(bladeGeometry, bodyMaterial);
            const blade2 = new THREE.Mesh(bladeGeometry, bodyMaterial);
            blade2.rotation.z = Math.PI / 2;
            propGroup.add(blade1);
            propGroup.add(blade2);
            
            const angle = (i / 4) * Math.PI * 2;
            propGroup.position.x = Math.cos(angle) * 0.2;
            propGroup.position.z = Math.sin(angle) * 0.2;
            propGroup.position.y = 0.06;
            
            group.add(propGroup);
            
            // Spinning animation
            gsap.to(propGroup.rotation, {
                y: Math.PI * 2,
                duration: 0.1,
                repeat: -1,
                ease: "none"
            });
        }
        
        // Hovering animation
        gsap.to(group.position, {
            y: 0.1,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
        
        return group;
    }
    
    createGenericRobot(group) {
        const geometry = new THREE.BoxGeometry(0.2, 0.3, 0.2);
        const material = new THREE.MeshPhongMaterial({ color: 0x00ffff });
        const robot = new THREE.Mesh(geometry, material);
        group.add(robot);
        
        return group;
    }
    
    showRobotInfo(modelData, position) {
        const info = document.createElement('div');
        info.className = 'ar-robot-info';
        info.style.cssText = `
            position: fixed;
            top: 20px;
            left: 20px;
            background: rgba(0,0,0,0.8);
            color: #00ffff;
            padding: 15px;
            border-radius: 10px;
            border: 1px solid #00ffff;
            font-family: 'Orbitron', monospace;
            font-size: 0.9rem;
            z-index: 9999;
            animation: slideInLeft 0.3s ease-out;
        `;
        
        info.innerHTML = `
            <div style="color: #ff00ff; font-weight: bold; margin-bottom: 5px;">${modelData.name}</div>
            <div>${modelData.description}</div>
            <div style="color: #39ff14; margin-top: 10px; font-size: 0.8rem;">
                Tap screen to place more robots!
            </div>
        `;
        
        document.body.appendChild(info);
        
        setTimeout(() => {
            info.style.animation = 'slideOutLeft 0.3s ease-in';
            setTimeout(() => info.remove(), 300);
        }, 3000);
    }
    
    onARSessionEnd() {
        this.isARActive = false;
        this.arButton.textContent = 'START AR EXPERIENCE';
        this.placedModels = [];
        this.hitTestSource = null;
        
        // Clean up scene
        if (this.scene) {
            while(this.scene.children.length > 0) {
                this.scene.remove(this.scene.children[0]);
            }
        }
        
        // Reset AR viewer
        this.arViewer.innerHTML = '<div class="ar-instructions">AR session ended. Click to start again!</div>';
    }
    
    startFallbackExperience() {
        // Create 3D viewer for non-AR devices
        this.createFallback3DViewer();
    }
    
    createFallback3DViewer() {
        this.arViewer.innerHTML = '';
        this.arViewer.style.height = '400px';
        this.arViewer.style.border = '1px solid #00ffff';
        this.arViewer.style.borderRadius = '10px';
        
        // Create Three.js scene
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, this.arViewer.clientWidth / this.arViewer.clientHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        
        renderer.setSize(this.arViewer.clientWidth, this.arViewer.clientHeight);
        renderer.setClearColor(0x000000, 0.1);
        this.arViewer.appendChild(renderer.domElement);
        
        // Add lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);
        
        // Add robot models
        Object.keys(this.models).forEach((robotType, index) => {
            const robot = this.createARRobotModel(robotType);
            const modelData = this.models[robotType];
            
            robot.position.x = (index - 1) * 1.5;
            robot.position.z = -3;
            robot.scale.setScalar(modelData.scale * 5); // Larger for better visibility
            
            scene.add(robot);
        });
        
        // Camera position
        camera.position.z = 2;
        
        // Add manual controls
        let mouseDown = false;
        let mouseX = 0;
        let mouseY = 0;
        
        renderer.domElement.addEventListener('mousedown', (e) => {
            mouseDown = true;
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        renderer.domElement.addEventListener('mousemove', (e) => {
            if (mouseDown) {
                const deltaX = e.clientX - mouseX;
                const deltaY = e.clientY - mouseY;
                
                scene.rotation.y += deltaX * 0.01;
                scene.rotation.x += deltaY * 0.01;
                
                mouseX = e.clientX;
                mouseY = e.clientY;
            }
        });
        
        renderer.domElement.addEventListener('mouseup', () => {
            mouseDown = false;
        });
        
        // Render loop
        const animate = () => {
            requestAnimationFrame(animate);
            renderer.render(scene, camera);
        };
        animate();
        
        // Add instructions
        const instructions = document.createElement('div');
        instructions.style.cssText = `
            position: absolute;
            top: 10px;
            left: 10px;
            background: rgba(0,0,0,0.8);
            color: #00ffff;
            padding: 10px;
            border-radius: 5px;
            font-family: 'Orbitron', monospace;
            font-size: 0.8rem;
        `;
        instructions.textContent = 'Drag to rotate • AR not supported on this device';
        this.arViewer.style.position = 'relative';
        this.arViewer.appendChild(instructions);
    }
    
    createFallbackExperience() {
        // Show fallback 3D models in a carousel or grid
        this.arViewer.innerHTML = `
            <div style="text-align: center; padding: 50px; color: #00ffff;">
                <h3>3D Robot Models</h3>
                <p>AR is not supported on this device, but you can still explore the 3D models!</p>
                <div style="margin-top: 30px;">
                    <button id="view-3d-models" style="
                        background: linear-gradient(45deg, #00ffff, #ff00ff);
                        border: none;
                        padding: 15px 30px;
                        border-radius: 25px;
                        color: white;
                        font-family: 'Orbitron', monospace;
                        font-weight: 700;
                        cursor: pointer;
                    ">VIEW 3D MODELS</button>
                </div>
            </div>
        `;
        
        document.getElementById('view-3d-models').addEventListener('click', () => {
            this.createFallback3DViewer();
        });
    }
    
    showARError(message) {
        const error = document.createElement('div');
        error.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255,0,0,0.9);
            color: white;
            padding: 20px;
            border-radius: 10px;
            font-family: 'Orbitron', monospace;
            z-index: 9999;
            text-align: center;
        `;
        error.textContent = message;
        
        document.body.appendChild(error);
        
        setTimeout(() => error.remove(), 3000);
    }
}

// Initialize AR portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ARPortfolio();
});