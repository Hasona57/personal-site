// 3D Robotics Showroom
class RoboticsShowroom {
    constructor() {
        this.viewers = {};
        this.robots = this.initRobotData();
        this.simulations = {};
        
        this.initViewers();
        this.setupEventListeners();
        this.createRobotModels();
    }
    
    initRobotData() {
        return {
            spider: {
                name: 'Spider Bot',
                description: '8-legged autonomous crawler with obstacle avoidance',
                specs: {
                    'Legs': '8 servo-controlled',
                    'Sensors': 'Ultrasonic, IMU, Camera',
                    'Power': 'Li-Po 7.4V',
                    'Controller': 'Arduino Mega',
                    'Speed': '0.5 m/s max',
                    'Range': '100m wireless'
                },
                color: 0xff00ff,
                animation: 'walking'
            },
            arm: {
                name: 'Robotic Arm',
                description: '6-DOF precision manipulator with AI vision',
                specs: {
                    'DOF': '6 degrees of freedom',
                    'Payload': '2kg maximum',
                    'Reach': '800mm radius',
                    'Precision': '±0.1mm',
                    'Vision': 'Intel RealSense',
                    'Control': 'ROS + MoveIt'
                },
                color: 0x00ffff,
                animation: 'manipulation'
            },
            drone: {
                name: 'AI Drone',
                description: 'Autonomous quadcopter with computer vision',
                specs: {
                    'Flight Time': '25 minutes',
                    'Camera': '4K stabilized gimbal',
                    'Navigation': 'GPS + Visual SLAM',
                    'AI': 'YOLOv5 object detection',
                    'Range': '2km control distance',
                    'Speed': '15 m/s maximum'
                },
                color: 0x39ff14,
                animation: 'flying'
            }
        };
    }
    
    initViewers() {
        Object.keys(this.robots).forEach(robotType => {
            const viewerElement = document.getElementById(`${robotType}-viewer`);
            if (viewerElement) {
                this.createViewer(robotType, viewerElement);
            }
        });
    }
    
    createViewer(robotType, container) {
        // Initialize Three.js scene for each robot
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setClearColor(0x000000, 0);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        container.appendChild(renderer.domElement);
        
        // Store viewer data
        this.viewers[robotType] = {
            scene,
            camera,
            renderer,
            container,
            robot: null,
            animationMixer: null,
            clock: new THREE.Clock()
        };
        
        // Setup camera position
        camera.position.set(3, 2, 3);
        camera.lookAt(0, 0, 0);
        
        // Add lights
        this.setupLighting(scene);
        
        // Add orbit controls (manual implementation since we're not loading the full OrbitControls)
        this.setupManualControls(robotType);
        
        // Start render loop
        this.animateViewer(robotType);
    }
    
    setupLighting(scene) {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        scene.add(ambientLight);
        
        // Main directional light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 5, 5);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        scene.add(directionalLight);
        
        // Colored accent lights
        const light1 = new THREE.PointLight(0x00ffff, 0.5, 10);
        light1.position.set(-3, 2, 2);
        scene.add(light1);
        
        const light2 = new THREE.PointLight(0xff00ff, 0.5, 10);
        light2.position.set(3, 2, -2);
        scene.add(light2);
        
        // Ground plane for shadows
        const groundGeometry = new THREE.PlaneGeometry(10, 10);
        const groundMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x333333, 
            transparent: true, 
            opacity: 0.3 
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -1;
        ground.receiveShadow = true;
        scene.add(ground);
    }
    
    setupManualControls(robotType) {
        const viewer = this.viewers[robotType];
        const container = viewer.container;
        
        let isMouseDown = false;
        let mouseX = 0;
        let mouseY = 0;
        let targetRotationX = 0;
        let targetRotationY = 0;
        let currentRotationX = 0;
        let currentRotationY = 0;
        
        container.addEventListener('mousedown', (e) => {
            isMouseDown = true;
            mouseX = e.clientX;
            mouseY = e.clientY;
            container.style.cursor = 'grabbing';
        });
        
        container.addEventListener('mousemove', (e) => {
            if (isMouseDown) {
                const deltaX = e.clientX - mouseX;
                const deltaY = e.clientY - mouseY;
                
                targetRotationY += deltaX * 0.01;
                targetRotationX += deltaY * 0.01;
                
                targetRotationX = Math.max(-Math.PI/3, Math.min(Math.PI/3, targetRotationX));
                
                mouseX = e.clientX;
                mouseY = e.clientY;
            }
        });
        
        container.addEventListener('mouseup', () => {
            isMouseDown = false;
            container.style.cursor = 'grab';
        });
        
        container.addEventListener('mouseleave', () => {
            isMouseDown = false;
            container.style.cursor = 'default';
        });
        
        // Touch support
        container.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {
                isMouseDown = true;
                mouseX = e.touches[0].clientX;
                mouseY = e.touches[0].clientY;
            }
        });
        
        container.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (e.touches.length === 1 && isMouseDown) {
                const deltaX = e.touches[0].clientX - mouseX;
                const deltaY = e.touches[0].clientY - mouseY;
                
                targetRotationY += deltaX * 0.01;
                targetRotationX += deltaY * 0.01;
                
                targetRotationX = Math.max(-Math.PI/3, Math.min(Math.PI/3, targetRotationX));
                
                mouseX = e.touches[0].clientX;
                mouseY = e.touches[0].clientY;
            }
        });
        
        container.addEventListener('touchend', () => {
            isMouseDown = false;
        });
        
        // Wheel zoom
        container.addEventListener('wheel', (e) => {
            e.preventDefault();
            const camera = viewer.camera;
            const scale = e.deltaY > 0 ? 1.1 : 0.9;
            
            camera.position.multiplyScalar(scale);
            camera.position.clampLength(2, 10);
        });
        
        // Store rotation values
        viewer.targetRotationX = targetRotationX;
        viewer.targetRotationY = targetRotationY;
        viewer.currentRotationX = currentRotationX;
        viewer.currentRotationY = currentRotationY;
        
        // Update function for smooth rotation
        viewer.updateControls = () => {
            viewer.currentRotationX += (viewer.targetRotationX - viewer.currentRotationX) * 0.05;
            viewer.currentRotationY += (viewer.targetRotationY - viewer.currentRotationY) * 0.05;
            
            if (viewer.robot) {
                viewer.robot.rotation.x = viewer.currentRotationX;
                viewer.robot.rotation.y = viewer.currentRotationY;
            }
        };
    }
    
    createRobotModels() {
        Object.keys(this.robots).forEach(robotType => {
            this.createRobotModel(robotType);
        });
    }
    
    createRobotModel(robotType) {
        const viewer = this.viewers[robotType];
        const robotData = this.robots[robotType];
        
        if (!viewer) return;
        
        // Create robot group
        const robotGroup = new THREE.Group();
        
        // Create different robot models based on type
        switch(robotType) {
            case 'spider':
                this.createSpiderBot(robotGroup, robotData.color);
                break;
            case 'arm':
                this.createRoboticArm(robotGroup, robotData.color);
                break;
            case 'drone':
                this.createDrone(robotGroup, robotData.color);
                break;
        }
        
        // Add to scene
        viewer.scene.add(robotGroup);
        viewer.robot = robotGroup;
        
        // Add glow effect
        this.addGlowEffect(robotGroup, robotData.color);
        
        // Add floating animation
        this.addFloatingAnimation(robotGroup);
    }
    
    createSpiderBot(group, color) {
        // Main body
        const bodyGeometry = new THREE.BoxGeometry(1, 0.3, 0.6);
        const bodyMaterial = new THREE.MeshPhongMaterial({ color });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.castShadow = true;
        group.add(body);
        
        // Create 8 legs
        for (let i = 0; i < 8; i++) {
            const legGroup = new THREE.Group();
            
            // Upper leg segment
            const upperLegGeometry = new THREE.CylinderGeometry(0.02, 0.04, 0.4);
            const legMaterial = new THREE.MeshPhongMaterial({ color });
            const upperLeg = new THREE.Mesh(upperLegGeometry, legMaterial);
            upperLeg.position.y = 0.2;
            upperLeg.castShadow = true;
            
            // Lower leg segment
            const lowerLegGeometry = new THREE.CylinderGeometry(0.01, 0.02, 0.3);
            const lowerLeg = new THREE.Mesh(lowerLegGeometry, legMaterial);
            lowerLeg.position.y = 0.55;
            lowerLeg.castShadow = true;
            
            // Foot
            const footGeometry = new THREE.SphereGeometry(0.03);
            const foot = new THREE.Mesh(footGeometry, legMaterial);
            foot.position.y = 0.7;
            foot.castShadow = true;
            
            legGroup.add(upperLeg);
            legGroup.add(lowerLeg);
            legGroup.add(foot);
            
            // Position legs around body
            const angle = (i / 8) * Math.PI * 2;
            const side = i < 4 ? 1 : -1;
            const legIndex = i % 4;
            
            legGroup.position.x = Math.cos(angle) * 0.6;
            legGroup.position.z = Math.sin(angle) * 0.4;
            legGroup.position.y = -0.15;
            
            // Rotate legs outward
            legGroup.rotation.z = side * (Math.PI / 6 + legIndex * Math.PI / 12);
            
            group.add(legGroup);
            
            // Store for animation
            legGroup.userData = { type: 'leg', index: i };
        }
        
        // Head with camera
        const headGeometry = new THREE.SphereGeometry(0.15);
        const headMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.position.y = 0.3;
        head.position.z = 0.4;
        head.castShadow = true;
        group.add(head);
        
        // Camera lens
        const lensGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.1);
        const lensMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
        const lens = new THREE.Mesh(lensGeometry, lensMaterial);
        lens.position.y = 0.3;
        lens.position.z = 0.5;
        lens.rotation.x = Math.PI / 2;
        group.add(lens);
    }
    
    createRoboticArm(group, color) {
        // Base
        const baseGeometry = new THREE.CylinderGeometry(0.3, 0.4, 0.2);
        const baseMaterial = new THREE.MeshPhongMaterial({ color });
        const base = new THREE.Mesh(baseGeometry, baseMaterial);
        base.position.y = -0.9;
        base.castShadow = true;
        group.add(base);
        
        // Joint 1 (shoulder)
        const joint1Geometry = new THREE.SphereGeometry(0.1);
        const jointMaterial = new THREE.MeshPhongMaterial({ color: 0x666666 });
        const joint1 = new THREE.Mesh(joint1Geometry, jointMaterial);
        joint1.position.y = -0.7;
        joint1.castShadow = true;
        group.add(joint1);
        
        // Arm segment 1
        const arm1Geometry = new THREE.CylinderGeometry(0.08, 0.08, 0.6);
        const armMaterial = new THREE.MeshPhongMaterial({ color });
        const arm1 = new THREE.Mesh(arm1Geometry, armMaterial);
        arm1.position.y = -0.4;
        arm1.castShadow = true;
        group.add(arm1);
        
        // Joint 2 (elbow)
        const joint2 = new THREE.Mesh(joint1Geometry, jointMaterial);
        joint2.position.y = -0.1;
        joint2.castShadow = true;
        group.add(joint2);
        
        // Arm segment 2
        const arm2Geometry = new THREE.CylinderGeometry(0.06, 0.06, 0.5);
        const arm2 = new THREE.Mesh(arm2Geometry, armMaterial);
        arm2.position.y = 0.15;
        arm2.castShadow = true;
        group.add(arm2);
        
        // Wrist
        const wristGeometry = new THREE.SphereGeometry(0.08);
        const wrist = new THREE.Mesh(wristGeometry, jointMaterial);
        wrist.position.y = 0.4;
        wrist.castShadow = true;
        group.add(wrist);
        
        // End effector (gripper)
        const gripperBase = new THREE.CylinderGeometry(0.04, 0.04, 0.1);
        const gripper = new THREE.Mesh(gripperBase, armMaterial);
        gripper.position.y = 0.5;
        gripper.castShadow = true;
        group.add(gripper);
        
        // Gripper fingers
        const fingerGeometry = new THREE.BoxGeometry(0.02, 0.08, 0.03);
        const finger1 = new THREE.Mesh(fingerGeometry, jointMaterial);
        finger1.position.set(0.03, 0.54, 0);
        finger1.castShadow = true;
        group.add(finger1);
        
        const finger2 = new THREE.Mesh(fingerGeometry, jointMaterial);
        finger2.position.set(-0.03, 0.54, 0);
        finger2.castShadow = true;
        group.add(finger2);
        
        // Store joints for animation
        joint1.userData = { type: 'joint', index: 1 };
        arm1.userData = { type: 'arm', index: 1 };
        joint2.userData = { type: 'joint', index: 2 };
        arm2.userData = { type: 'arm', index: 2 };
    }
    
    createDrone(group, color) {
        // Main body
        const bodyGeometry = new THREE.BoxGeometry(0.6, 0.2, 0.6);
        const bodyMaterial = new THREE.MeshPhongMaterial({ color });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.castShadow = true;
        group.add(body);
        
        // Camera gimbal
        const gimbalGeometry = new THREE.SphereGeometry(0.1);
        const gimbalMaterial = new THREE.MeshPhongMaterial({ color: 0x333333 });
        const gimbal = new THREE.Mesh(gimbalGeometry, gimbalMaterial);
        gimbal.position.y = -0.2;
        gimbal.castShadow = true;
        group.add(gimbal);
        
        // Create 4 arms and propellers
        for (let i = 0; i < 4; i++) {
            // Arm
            const armGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.4);
            const armMaterial = new THREE.MeshPhongMaterial({ color: 0x666666 });
            const arm = new THREE.Mesh(armGeometry, armMaterial);
            
            // Motor
            const motorGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.04);
            const motorMaterial = new THREE.MeshPhongMaterial({ color: 0x333333 });
            const motor = new THREE.Mesh(motorGeometry, motorMaterial);
            
            // Propeller
            const propellerGroup = new THREE.Group();
            const bladeGeometry = new THREE.BoxGeometry(0.3, 0.01, 0.03);
            const bladeMaterial = new THREE.MeshPhongMaterial({ color: 0x222222 });
            
            for (let j = 0; j < 2; j++) {
                const blade = new THREE.Mesh(bladeGeometry, bladeMaterial);
                blade.rotation.z = j * Math.PI;
                propellerGroup.add(blade);
            }
            
            // Position arm
            const angle = (i / 4) * Math.PI * 2;
            const x = Math.cos(angle) * 0.4;
            const z = Math.sin(angle) * 0.4;
            
            arm.position.set(x, 0, z);
            arm.rotation.z = angle;
            motor.position.set(x, 0.12, z);
            propellerGroup.position.set(x, 0.15, z);
            
            arm.castShadow = true;
            motor.castShadow = true;
            
            group.add(arm);
            group.add(motor);
            group.add(propellerGroup);
            
            // Store for animation
            propellerGroup.userData = { type: 'propeller', index: i };
        }
        
        // LED indicators
        for (let i = 0; i < 4; i++) {
            const ledGeometry = new THREE.SphereGeometry(0.02);
            const ledMaterial = new THREE.MeshPhongMaterial({ 
                color: i < 2 ? 0xff0000 : 0x00ff00,
                emissive: i < 2 ? 0x330000 : 0x003300
            });
            const led = new THREE.Mesh(ledGeometry, ledMaterial);
            
            const angle = (i / 4) * Math.PI * 2;
            led.position.set(Math.cos(angle) * 0.25, 0.05, Math.sin(angle) * 0.25);
            
            group.add(led);
        }
    }
    
    addGlowEffect(robotGroup, color) {
        // Create glow outline
        robotGroup.traverse((child) => {
            if (child.isMesh) {
                const glowMaterial = new THREE.MeshBasicMaterial({
                    color,
                    transparent: true,
                    opacity: 0.1,
                    side: THREE.BackSide
                });
                
                const glowMesh = new THREE.Mesh(child.geometry, glowMaterial);
                glowMesh.scale.multiplyScalar(1.05);
                child.parent.add(glowMesh);
            }
        });
    }
    
    addFloatingAnimation(robotGroup) {
        // Gentle floating animation
        gsap.to(robotGroup.position, {
            y: 0.1,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
        
        gsap.to(robotGroup.rotation, {
            y: Math.PI * 2,
            duration: 20,
            repeat: -1,
            ease: "none"
        });
    }
    
    setupEventListeners() {
        // Simulation button events
        const simulateButtons = document.querySelectorAll('.simulate-btn');
        simulateButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const robotType = e.target.dataset.robot;
                this.runSimulation(robotType);
            });
        });
        
        // Window resize
        window.addEventListener('resize', () => {
            Object.values(this.viewers).forEach(viewer => {
                const container = viewer.container;
                const camera = viewer.camera;
                const renderer = viewer.renderer;
                
                camera.aspect = container.clientWidth / container.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(container.clientWidth, container.clientHeight);
            });
        });
    }
    
    runSimulation(robotType) {
        const button = document.querySelector(`[data-robot="${robotType}"]`);
        const originalText = button.textContent;
        
        button.textContent = 'RUNNING...';
        button.disabled = true;
        
        // Start robot-specific animation
        this.startRobotAnimation(robotType);
        
        // Show simulation info
        this.showSimulationInfo(robotType);
        
        // Stop simulation after 5 seconds
        setTimeout(() => {
            this.stopRobotAnimation(robotType);
            button.textContent = originalText;
            button.disabled = false;
        }, 5000);
    }
    
    startRobotAnimation(robotType) {
        const viewer = this.viewers[robotType];
        if (!viewer || !viewer.robot) return;
        
        switch(robotType) {
            case 'spider':
                this.animateSpiderWalk(viewer.robot);
                break;
            case 'arm':
                this.animateArmMovement(viewer.robot);
                break;
            case 'drone':
                this.animateDroneFlight(viewer.robot);
                break;
        }
    }
    
    animateSpiderWalk(robotGroup) {
        // Animate spider legs in walking pattern
        robotGroup.traverse((child) => {
            if (child.userData.type === 'leg') {
                const legIndex = child.userData.index;
                const walkCycle = gsap.timeline({ repeat: -1 });
                
                walkCycle.to(child.rotation, {
                    z: child.rotation.z + (Math.PI / 6),
                    duration: 0.3,
                    delay: legIndex * 0.1
                }).to(child.rotation, {
                    z: child.rotation.z,
                    duration: 0.3
                });
                
                // Store animation for cleanup
                child.userData.animation = walkCycle;
            }
        });
        
        // Body movement
        const bodyBob = gsap.to(robotGroup.position, {
            y: robotGroup.position.y + 0.05,
            duration: 0.4,
            repeat: -1,
            yoyo: true
        });
        
        robotGroup.userData.bodyAnimation = bodyBob;
    }
    
    animateArmMovement(robotGroup) {
        // Animate robotic arm joints
        robotGroup.traverse((child) => {
            if (child.userData.type === 'joint') {
                const jointIndex = child.userData.index;
                const movement = gsap.timeline({ repeat: -1, yoyo: true });
                
                movement.to(child.rotation, {
                    x: Math.sin(jointIndex) * Math.PI / 4,
                    y: Math.cos(jointIndex) * Math.PI / 4,
                    duration: 1.5,
                    ease: "sine.inOut"
                });
                
                child.userData.animation = movement;
            }
        });
    }
    
    animateDroneFlight(robotGroup) {
        // Animate propellers
        robotGroup.traverse((child) => {
            if (child.userData.type === 'propeller') {
                const spin = gsap.to(child.rotation, {
                    y: Math.PI * 2,
                    duration: 0.1,
                    repeat: -1,
                    ease: "none"
                });
                
                child.userData.animation = spin;
            }
        });
        
        // Flight movement
        const flight = gsap.timeline({ repeat: -1 });
        flight.to(robotGroup.position, {
            y: robotGroup.position.y + 0.3,
            x: robotGroup.position.x + 0.2,
            duration: 2,
            ease: "sine.inOut"
        }).to(robotGroup.position, {
            y: robotGroup.position.y,
            x: robotGroup.position.x,
            duration: 2,
            ease: "sine.inOut"
        });
        
        robotGroup.userData.flightAnimation = flight;
    }
    
    stopRobotAnimation(robotType) {
        const viewer = this.viewers[robotType];
        if (!viewer || !viewer.robot) return;
        
        // Kill all animations
        viewer.robot.traverse((child) => {
            if (child.userData.animation) {
                child.userData.animation.kill();
                delete child.userData.animation;
            }
        });
        
        if (viewer.robot.userData.bodyAnimation) {
            viewer.robot.userData.bodyAnimation.kill();
            delete viewer.robot.userData.bodyAnimation;
        }
        
        if (viewer.robot.userData.flightAnimation) {
            viewer.robot.userData.flightAnimation.kill();
            delete viewer.robot.userData.flightAnimation;
        }
    }
    
    showSimulationInfo(robotType) {
        const robotData = this.robots[robotType];
        const info = document.createElement('div');
        info.className = 'simulation-info';
        info.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0,0,0,0.9);
            color: #00ffff;
            padding: 30px;
            border-radius: 15px;
            border: 1px solid #00ffff;
            box-shadow: 0 0 30px rgba(0,255,255,0.5);
            font-family: 'Orbitron', monospace;
            z-index: 9999;
            max-width: 400px;
            animation: fadeIn 0.3s ease-out;
        `;
        
        const specsHTML = Object.entries(robotData.specs)
            .map(([key, value]) => `<div style="margin: 5px 0;"><strong>${key}:</strong> ${value}</div>`)
            .join('');
        
        info.innerHTML = `
            <h3 style="color: #ff00ff; margin-bottom: 15px;">${robotData.name} Simulation</h3>
            <p style="margin-bottom: 15px;">${robotData.description}</p>
            <div style="border-top: 1px solid #333; padding-top: 15px;">
                <h4 style="color: #39ff14; margin-bottom: 10px;">Specifications:</h4>
                ${specsHTML}
            </div>
            <div style="text-align: center; margin-top: 20px;">
                <div style="color: #ff6600;">🔄 Simulation running...</div>
            </div>
        `;
        
        document.body.appendChild(info);
        
        setTimeout(() => {
            info.style.animation = 'fadeOut 0.3s ease-in';
            setTimeout(() => info.remove(), 300);
        }, 4000);
    }
    
    animateViewer(robotType) {
        const viewer = this.viewers[robotType];
        if (!viewer) return;
        
        const animate = () => {
            requestAnimationFrame(() => this.animateViewer(robotType));
            
            // Update controls
            if (viewer.updateControls) {
                viewer.updateControls();
            }
            
            // Render scene
            viewer.renderer.render(viewer.scene, viewer.camera);
        };
        
        animate();
    }
}

// Initialize robotics showroom when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for Three.js to load
    setTimeout(() => {
        new RoboticsShowroom();
    }, 500);
});