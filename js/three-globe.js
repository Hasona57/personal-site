// Interactive 3D Globe with Project Markers
class ThreeGlobe {
    constructor() {
        this.container = document.getElementById('three-container');
        this.modal = document.getElementById('project-modal');
        this.modalBody = document.getElementById('modal-body');
        this.projects = this.initProjects();
        
        this.init();
        this.createGlobe();
        this.addProjects();
        this.addStars();
        this.setupLighting();
        this.setupControls();
        this.setupEventListeners();
        this.animate();
    }
    
    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, this.container.clientWidth / this.container.clientHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.setClearColor(0x000000, 0);
        
        this.container.appendChild(this.renderer.domElement);
        
        // Groups for organization
        this.globeGroup = new THREE.Group();
        this.projectsGroup = new THREE.Group();
        this.starsGroup = new THREE.Group();
        
        this.scene.add(this.globeGroup);
        this.scene.add(this.projectsGroup);
        this.scene.add(this.starsGroup);
        
        // Raycaster for interactions
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.hoveredMarker = null;
        
        // Camera position
        this.camera.position.z = 5;
    }
    
    initProjects() {
        return [
            {
                name: "Smart Campus IoT Network",
                description: "Deployed 50+ sensors across university campus for environmental monitoring, energy optimization, and predictive maintenance.",
                tech: ["ESP32", "LoRaWAN", "MQTT", "Python", "MongoDB"],
                lat: 40.7128,
                lng: -74.0060,
                color: 0x00ffff
            },
            {
                name: "Autonomous Spider Robot",
                description: "8-legged robotic crawler with obstacle avoidance, path planning, and swarm coordination capabilities.",
                tech: ["Arduino", "Computer Vision", "Machine Learning", "3D Printing"],
                lat: 51.5074,
                lng: -0.1278,
                color: 0xff00ff
            },
            {
                name: "6-DOF Robotic Arm",
                description: "Precision manipulator with AI vision system for object recognition and autonomous grasping.",
                tech: ["ROS", "OpenCV", "TensorFlow", "Servo Control"],
                lat: 35.6762,
                lng: 139.6503,
                color: 0x39ff14
            },
            {
                name: "AI Vision Drone",
                description: "Autonomous quadcopter with real-time object detection and tracking for search and rescue operations.",
                tech: ["Raspberry Pi", "YOLOv5", "GPS Navigation", "Computer Vision"],
                lat: 48.8566,
                lng: 2.3522,
                color: 0xff6600
            },
            {
                name: "Gesture Control Interface",
                description: "Hand tracking system using MediaPipe for controlling robots and IoT devices through natural gestures.",
                tech: ["MediaPipe", "OpenCV", "Python", "WebRTC"],
                lat: 37.7749,
                lng: -122.4194,
                color: 0x8a2be2
            },
            {
                name: "Wireless Power Transfer",
                description: "Inductive charging system for autonomous robots with efficiency optimization algorithms.",
                tech: ["Power Electronics", "Electromagnetic Design", "Arduino"],
                lat: 55.7558,
                lng: 37.6176,
                color: 0x00ff80
            },
            {
                name: "Environmental Monitor Array",
                description: "Multi-sensor network measuring air quality, noise levels, and weather patterns with ML predictions.",
                tech: ["LoRa", "Environmental Sensors", "Time Series Analysis"],
                lat: -33.8688,
                lng: 151.2093,
                color: 0xff0080
            },
            {
                name: "Voice-Controlled Robot",
                description: "Natural language processing system enabling voice commands for robot control and task planning.",
                tech: ["Speech Recognition", "NLP", "ROS", "Python"],
                lat: 52.5200,
                lng: 13.4050,
                color: 0x80ff00
            }
        ];
    }
    
    createGlobe() {
        // Globe geometry and material
        const geometry = new THREE.SphereGeometry(2, 64, 64);
        
        // Create wireframe globe
        const wireframeMaterial = new THREE.MeshBasicMaterial({
            color: 0x00ffff,
            wireframe: true,
            transparent: true,
            opacity: 0.3
        });
        
        this.wireframeGlobe = new THREE.Mesh(geometry, wireframeMaterial);
        this.globeGroup.add(this.wireframeGlobe);
        
        // Create glow effect
        const glowGeometry = new THREE.SphereGeometry(2.1, 32, 32);
        const glowMaterial = new THREE.ShaderMaterial({
            uniforms: {
                c: { value: 1.0 },
                p: { value: 1.4 },
                glowColor: { value: new THREE.Color(0x00ffff) }
            },
            vertexShader: `
                varying vec3 vNormal;
                void main() {
                    vNormal = normalize(normalMatrix * normal);
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform float c;
                uniform float p;
                uniform vec3 glowColor;
                varying vec3 vNormal;
                void main() {
                    float intensity = pow(c - dot(vNormal, vec3(0.0, 0.0, 1.0)), p);
                    gl_FragColor = vec4(glowColor, intensity);
                }
            `,
            side: THREE.BackSide,
            blending: THREE.AdditiveBlending,
            transparent: true
        });
        
        this.glowGlobe = new THREE.Mesh(glowGeometry, glowMaterial);
        this.globeGroup.add(this.glowGlobe);
        
        // Add continent outlines
        this.addContinents();
    }
    
    addContinents() {
        // Simplified continent paths (you could load actual geographic data)
        const continentPaths = [
            // North America outline
            { points: [[50, -100], [60, -120], [70, -140], [60, -60], [30, -80], [25, -120]], color: 0x00ffff },
            // Europe outline
            { points: [[70, 10], [60, -10], [50, 0], [45, 30], [65, 40]], color: 0x00ffff },
            // Asia outline
            { points: [[70, 100], [60, 60], [40, 80], [30, 140], [50, 160], [70, 140]], color: 0x00ffff },
            // Africa outline
            { points: [[35, 10], [5, 20], [-35, 20], [-30, 50], [0, 40], [30, 30]], color: 0x00ffff }
        ];
        
        continentPaths.forEach(continent => {
            const points = continent.points.map(([lat, lng]) => {
                const phi = (90 - lat) * (Math.PI / 180);
                const theta = (lng + 180) * (Math.PI / 180);
                
                const x = 2.01 * Math.sin(phi) * Math.cos(theta);
                const y = 2.01 * Math.cos(phi);
                const z = 2.01 * Math.sin(phi) * Math.sin(theta);
                
                return new THREE.Vector3(x, y, z);
            });
            
            const geometry = new THREE.BufferGeometry().setFromPoints(points);
            const material = new THREE.LineBasicMaterial({ 
                color: continent.color,
                transparent: true,
                opacity: 0.6
            });
            
            const line = new THREE.Line(geometry, material);
            this.globeGroup.add(line);
        });
    }
    
    addProjects() {
        this.projectMarkers = [];
        
        this.projects.forEach((project, index) => {
            // Convert lat/lng to 3D coordinates
            const phi = (90 - project.lat) * (Math.PI / 180);
            const theta = (project.lng + 180) * (Math.PI / 180);
            
            const x = 2.1 * Math.sin(phi) * Math.cos(theta);
            const y = 2.1 * Math.cos(phi);
            const z = 2.1 * Math.sin(phi) * Math.sin(theta);
            
            // Create marker geometry
            const markerGeometry = new THREE.SphereGeometry(0.05, 16, 16);
            const markerMaterial = new THREE.MeshBasicMaterial({
                color: project.color,
                transparent: true,
                opacity: 0.8
            });
            
            const marker = new THREE.Mesh(markerGeometry, markerMaterial);
            marker.position.set(x, y, z);
            marker.userData = { project, index };
            
            // Add pulsing animation
            marker.scale.setScalar(1 + Math.sin(Date.now() * 0.005 + index) * 0.3);
            
            // Create glow effect for marker
            const glowGeometry = new THREE.SphereGeometry(0.08, 16, 16);
            const glowMaterial = new THREE.MeshBasicMaterial({
                color: project.color,
                transparent: true,
                opacity: 0.3,
                blending: THREE.AdditiveBlending
            });
            
            const glow = new THREE.Mesh(glowGeometry, glowMaterial);
            glow.position.copy(marker.position);
            
            // Add connection line
            const lineGeometry = new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(0, 0, 0),
                new THREE.Vector3(x, y, z)
            ]);
            const lineMaterial = new THREE.LineBasicMaterial({
                color: project.color,
                transparent: true,
                opacity: 0.2
            });
            
            const line = new THREE.Line(lineGeometry, lineMaterial);
            
            this.projectsGroup.add(marker);
            this.projectsGroup.add(glow);
            this.projectsGroup.add(line);
            this.projectMarkers.push(marker);
        });
    }
    
    addStars() {
        const starGeometry = new THREE.BufferGeometry();
        const starMaterial = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 2,
            transparent: true,
            opacity: 0.8
        });
        
        const starVertices = [];
        for (let i = 0; i < 1000; i++) {
            const x = (Math.random() - 0.5) * 2000;
            const y = (Math.random() - 0.5) * 2000;
            const z = (Math.random() - 0.5) * 2000;
            starVertices.push(x, y, z);
        }
        
        starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
        this.stars = new THREE.Points(starGeometry, starMaterial);
        this.starsGroup.add(this.stars);
    }
    
    setupLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
        this.scene.add(ambientLight);
        
        // Point light
        const pointLight = new THREE.PointLight(0x00ffff, 1, 100);
        pointLight.position.set(10, 10, 10);
        this.scene.add(pointLight);
        
        // Additional colored lights
        const light1 = new THREE.PointLight(0xff00ff, 0.5, 50);
        light1.position.set(-10, 5, 5);
        this.scene.add(light1);
        
        const light2 = new THREE.PointLight(0x39ff14, 0.5, 50);
        light2.position.set(5, -10, 5);
        this.scene.add(light2);
    }
    
    setupControls() {
        // Manual controls (mouse/touch)
        this.mouseDown = false;
        this.mouseX = 0;
        this.mouseY = 0;
        
        // Auto-rotation
        this.autoRotate = true;
        this.rotationSpeed = 0.002;
    }
    
    setupEventListeners() {
        // Mouse events
        this.container.addEventListener('mousedown', (e) => this.onMouseDown(e));
        this.container.addEventListener('mousemove', (e) => this.onMouseMove(e));
        this.container.addEventListener('mouseup', () => this.onMouseUp());
        this.container.addEventListener('click', (e) => this.onMouseClick(e));
        
        // Touch events
        this.container.addEventListener('touchstart', (e) => this.onTouchStart(e));
        this.container.addEventListener('touchmove', (e) => this.onTouchMove(e));
        this.container.addEventListener('touchend', () => this.onTouchEnd());
        
        // Resize
        window.addEventListener('resize', () => this.onWindowResize());
        
        // Modal close
        document.querySelector('.modal-close').addEventListener('click', () => this.closeModal());
        window.addEventListener('click', (e) => {
            if (e.target === this.modal) this.closeModal();
        });
    }
    
    onMouseDown(event) {
        this.mouseDown = true;
        this.mouseX = event.clientX;
        this.mouseY = event.clientY;
        this.autoRotate = false;
    }
    
    onMouseMove(event) {
        this.mouse.x = (event.clientX / this.container.clientWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / this.container.clientHeight) * 2 + 1;
        
        if (this.mouseDown) {
            const deltaX = event.clientX - this.mouseX;
            const deltaY = event.clientY - this.mouseY;
            
            this.globeGroup.rotation.y += deltaX * 0.01;
            this.globeGroup.rotation.x += deltaY * 0.01;
            this.projectsGroup.rotation.y += deltaX * 0.01;
            this.projectsGroup.rotation.x += deltaY * 0.01;
            
            this.mouseX = event.clientX;
            this.mouseY = event.clientY;
        } else {
            // Handle hover effects
            this.handleHover();
        }
    }
    
    onMouseUp() {
        this.mouseDown = false;
        setTimeout(() => {
            this.autoRotate = true;
        }, 2000);
    }
    
    onMouseClick(event) {
        this.mouse.x = (event.clientX / this.container.clientWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / this.container.clientHeight) * 2 + 1;
        
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.projectMarkers);
        
        if (intersects.length > 0) {
            const project = intersects[0].object.userData.project;
            this.showProjectModal(project);
        }
    }
    
    onTouchStart(event) {
        if (event.touches.length === 1) {
            this.mouseDown = true;
            this.mouseX = event.touches[0].clientX;
            this.mouseY = event.touches[0].clientY;
            this.autoRotate = false;
        }
    }
    
    onTouchMove(event) {
        event.preventDefault();
        if (event.touches.length === 1 && this.mouseDown) {
            const deltaX = event.touches[0].clientX - this.mouseX;
            const deltaY = event.touches[0].clientY - this.mouseY;
            
            this.globeGroup.rotation.y += deltaX * 0.01;
            this.globeGroup.rotation.x += deltaY * 0.01;
            this.projectsGroup.rotation.y += deltaX * 0.01;
            this.projectsGroup.rotation.x += deltaY * 0.01;
            
            this.mouseX = event.touches[0].clientX;
            this.mouseY = event.touches[0].clientY;
        }
    }
    
    onTouchEnd() {
        this.mouseDown = false;
        setTimeout(() => {
            this.autoRotate = true;
        }, 2000);
    }
    
    handleHover() {
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.projectMarkers);
        
        // Reset previous hover
        if (this.hoveredMarker) {
            this.hoveredMarker.scale.setScalar(1);
            this.hoveredMarker = null;
            this.container.style.cursor = 'default';
        }
        
        // Handle new hover
        if (intersects.length > 0) {
            this.hoveredMarker = intersects[0].object;
            this.hoveredMarker.scale.setScalar(1.5);
            this.container.style.cursor = 'pointer';
        }
    }
    
    showProjectModal(project) {
        this.modalBody.innerHTML = `
            <h2 style="color: #00ffff; margin-bottom: 20px;">${project.name}</h2>
            <p style="color: #b0b0b0; margin-bottom: 20px; line-height: 1.6;">${project.description}</p>
            <div style="margin-bottom: 20px;">
                <h3 style="color: #ff00ff; margin-bottom: 10px;">Technologies Used:</h3>
                <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                    ${project.tech.map(tech => 
                        `<span style="background: linear-gradient(45deg, rgba(0,255,255,0.2), rgba(138,43,226,0.2)); 
                         border: 1px solid rgba(0,255,255,0.3); border-radius: 15px; padding: 5px 15px; 
                         font-size: 0.9rem;">${tech}</span>`
                    ).join('')}
                </div>
            </div>
            <div style="text-align: center; margin-top: 30px;">
                <button style="background: linear-gradient(45deg, #00ffff, #8a2be2); border: none; 
                        border-radius: 25px; padding: 12px 30px; color: white; font-weight: 700; 
                        cursor: pointer; transition: all 0.3s ease;" 
                        onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 10px 25px rgba(0,255,255,0.4)'" 
                        onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none'">
                    VIEW PROJECT DETAILS
                </button>
            </div>
        `;
        this.modal.style.display = 'block';
    }
    
    closeModal() {
        this.modal.style.display = 'none';
    }
    
    onWindowResize() {
        this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const time = Date.now() * 0.001;
        
        // Auto-rotation
        if (this.autoRotate) {
            this.globeGroup.rotation.y += this.rotationSpeed;
            this.projectsGroup.rotation.y += this.rotationSpeed;
        }
        
        // Animate project markers
        this.projectMarkers.forEach((marker, index) => {
            const scale = 1 + Math.sin(time * 2 + index) * 0.2;
            if (marker !== this.hoveredMarker) {
                marker.scale.setScalar(scale);
            }
        });
        
        // Rotate stars slowly
        this.starsGroup.rotation.x += 0.0005;
        this.starsGroup.rotation.y += 0.0003;
        
        // Pulse glow effect
        if (this.glowGlobe) {
            this.glowGlobe.material.uniforms.c.value = 1.0 + Math.sin(time * 2) * 0.1;
        }
        
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for Three.js to load
    setTimeout(() => {
        new ThreeGlobe();
    }, 100);
});