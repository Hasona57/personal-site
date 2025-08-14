// Scroll-Triggered Storytelling and Animations
class ScrollAnimations {
    constructor() {
        this.sections = document.querySelectorAll('section');
        this.storyItems = document.querySelectorAll('.story-item');
        this.dashboardCards = document.querySelectorAll('.dashboard-card');
        this.robotDisplays = document.querySelectorAll('.robot-display');
        
        this.animatedElements = new Set();
        this.storyProgress = 0;
        
        this.initGSAP();
        this.setupScrollTriggers();
        this.createFloatingElements();
        this.initParallaxEffects();
        this.setupHoverAnimations();
    }
    
    initGSAP() {
        gsap.registerPlugin(ScrollTrigger);
        
        // Set default animation properties
        gsap.defaults({
            duration: 1,
            ease: "power2.out"
        });
    }
    
    setupScrollTriggers() {
        // Hero section animations
        this.animateHeroSection();
        
        // Dashboard cards animation
        this.animateDashboardCards();
        
        // Robotics showroom animation
        this.animateRoboticsShowroom();
        
        // Story timeline animation
        this.animateStoryTimeline();
        
        // Terminal section animation
        this.animateTerminalSection();
        
        // AI Sketch section animation
        this.animateAISketchSection();
        
        // Robot game section animation
        this.animateRobotGameSection();
        
        // General section entrance animations
        this.animateGeneralSections();
        
        // Background elements
        this.animateBackgroundElements();
    }
    
    animateHeroSection() {
        const heroContent = document.querySelector('.hero-content');
        const heroStats = document.querySelectorAll('.stat');
        
        // Hero content entrance
        gsap.fromTo(heroContent.querySelector('h1'), 
            { 
                y: 100, 
                opacity: 0,
                scale: 0.8 
            },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 1.5,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: heroContent,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
        
        // Subtitle animation
        gsap.fromTo(heroContent.querySelector('.hero-subtitle'),
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                delay: 0.5,
                scrollTrigger: {
                    trigger: heroContent,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
        
        // Stats animation
        heroStats.forEach((stat, index) => {
            gsap.fromTo(stat,
                { 
                    y: 80,
                    opacity: 0,
                    rotationY: 45 
                },
                {
                    y: 0,
                    opacity: 1,
                    rotationY: 0,
                    duration: 0.8,
                    delay: 0.8 + (index * 0.2),
                    scrollTrigger: {
                        trigger: stat,
                        start: "top 90%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
            
            // Number counter animation
            const numberElement = stat.querySelector('.stat-number');
            const finalNumber = numberElement.textContent;
            
            if (finalNumber !== '∞') {
                gsap.fromTo({ number: 0 },
                    { number: parseInt(finalNumber) },
                    {
                        duration: 2,
                        delay: 1.2 + (index * 0.2),
                        onUpdate: function() {
                            numberElement.textContent = Math.round(this.targets()[0].number);
                        },
                        scrollTrigger: {
                            trigger: stat,
                            start: "top 90%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            }
        });
    }
    
    animateDashboardCards() {
        this.dashboardCards.forEach((card, index) => {
            // Card entrance
            gsap.fromTo(card,
                { 
                    y: 100,
                    opacity: 0,
                    rotationX: 45,
                    scale: 0.8
                },
                {
                    y: 0,
                    opacity: 1,
                    rotationX: 0,
                    scale: 1,
                    duration: 1,
                    delay: index * 0.2,
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
            
            // Chart animation
            const chart = card.querySelector('canvas');
            if (chart) {
                gsap.fromTo(chart,
                    { scale: 0, rotation: 180 },
                    {
                        scale: 1,
                        rotation: 0,
                        duration: 1.2,
                        delay: 0.5 + (index * 0.2),
                        ease: "elastic.out(1, 0.5)",
                        scrollTrigger: {
                            trigger: chart,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            }
            
            // Toggle switches animation
            const toggles = card.querySelectorAll('.toggle-switch');
            toggles.forEach((toggle, toggleIndex) => {
                gsap.fromTo(toggle,
                    { x: -50, opacity: 0 },
                    {
                        x: 0,
                        opacity: 1,
                        duration: 0.8,
                        delay: 0.8 + (toggleIndex * 0.1),
                        scrollTrigger: {
                            trigger: toggle,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            });
        });
    }
    
    animateRoboticsShowroom() {
        this.robotDisplays.forEach((display, index) => {
            // Robot display entrance
            gsap.fromTo(display,
                { 
                    y: 120,
                    opacity: 0,
                    rotationY: 45,
                    scale: 0.7
                },
                {
                    y: 0,
                    opacity: 1,
                    rotationY: 0,
                    scale: 1,
                    duration: 1.2,
                    delay: index * 0.3,
                    ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: display,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
            
            // Robot viewer (3D area) animation
            const robotViewer = display.querySelector('.robot-viewer');
            gsap.fromTo(robotViewer,
                { 
                    rotationX: 90,
                    transformOrigin: "bottom center"
                },
                {
                    rotationX: 0,
                    duration: 1.5,
                    delay: 0.5 + (index * 0.3),
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: robotViewer,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
            
            // Simulate button animation
            const button = display.querySelector('.simulate-btn');
            gsap.fromTo(button,
                { scale: 0, rotation: 360 },
                {
                    scale: 1,
                    rotation: 0,
                    duration: 0.8,
                    delay: 1 + (index * 0.3),
                    ease: "elastic.out(1, 0.5)",
                    scrollTrigger: {
                        trigger: button,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });
    }
    
    animateStoryTimeline() {
        this.storyItems.forEach((item, index) => {
            // Story item entrance
            gsap.fromTo(item,
                { 
                    opacity: 0,
                    y: 100,
                    scale: 0.8
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 1,
                    scrollTrigger: {
                        trigger: item,
                        start: "top 85%",
                        toggleActions: "play none none reverse",
                        onEnter: () => this.animateStoryContent(item),
                        onLeave: () => this.resetStoryContent(item)
                    }
                }
            );
            
            // Story visual (icon) animation
            const visual = item.querySelector('.story-visual');
            gsap.fromTo(visual,
                { 
                    scale: 0,
                    rotation: -180
                },
                {
                    scale: 1,
                    rotation: 0,
                    duration: 1.2,
                    delay: 0.3,
                    ease: "elastic.out(1, 0.5)",
                    scrollTrigger: {
                        trigger: visual,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
            
            // Continuous floating animation for story visuals
            gsap.to(visual, {
                y: -10,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: index * 0.5
            });
        });
        
        // Timeline line animation
        const timeline = document.querySelector('.story-timeline');
        if (timeline) {
            gsap.fromTo(timeline.querySelector('::before') || timeline,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    duration: 2,
                    transformOrigin: "top center",
                    scrollTrigger: {
                        trigger: timeline,
                        start: "top 80%",
                        end: "bottom 20%",
                        scrub: 1
                    }
                }
            );
        }
    }
    
    animateStoryContent(item) {
        const content = item.querySelector('.story-content');
        const h3 = content.querySelector('h3');
        const p = content.querySelector('p');
        
        gsap.fromTo([h3, p],
            { x: -50, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out"
            }
        );
    }
    
    resetStoryContent(item) {
        const content = item.querySelector('.story-content');
        const h3 = content.querySelector('h3');
        const p = content.querySelector('p');
        
        gsap.to([h3, p], {
            x: -50,
            opacity: 0,
            duration: 0.5
        });
    }
    
    animateTerminalSection() {
        const terminal = document.querySelector('.terminal-container');
        if (!terminal) return;
        
        // Terminal entrance
        gsap.fromTo(terminal,
            { 
                y: 150,
                opacity: 0,
                rotationX: 45
            },
            {
                y: 0,
                opacity: 1,
                rotationX: 0,
                duration: 1.5,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: terminal,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
        
        // Terminal typing animation
        const terminalBody = terminal.querySelector('.terminal-body');
        gsap.fromTo(terminalBody,
            { opacity: 0 },
            {
                opacity: 1,
                duration: 1,
                delay: 0.5,
                scrollTrigger: {
                    trigger: terminalBody,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                    onEnter: () => this.animateTerminalTyping(terminalBody)
                }
            }
        );
    }
    
    animateTerminalTyping(terminalBody) {
        const lines = terminalBody.querySelectorAll('.terminal-line, .terminal-response');
        
        lines.forEach((line, index) => {
            gsap.fromTo(line,
                { opacity: 0, x: -20 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.5,
                    delay: index * 0.3,
                    ease: "power2.out"
                }
            );
        });
    }
    
    animateAISketchSection() {
        const sketchContainer = document.querySelector('.sketch-container');
        if (!sketchContainer) return;
        
        const canvasContainer = sketchContainer.querySelector('.sketch-canvas-container');
        const resultsContainer = sketchContainer.querySelector('.sketch-results');
        
        // Canvas container animation
        gsap.fromTo(canvasContainer,
            { 
                x: -100,
                opacity: 0,
                rotationY: 45
            },
            {
                x: 0,
                opacity: 1,
                rotationY: 0,
                duration: 1.2,
                scrollTrigger: {
                    trigger: canvasContainer,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
        
        // Results container animation
        gsap.fromTo(resultsContainer,
            { 
                x: 100,
                opacity: 0,
                rotationY: -45
            },
            {
                x: 0,
                opacity: 1,
                rotationY: 0,
                duration: 1.2,
                delay: 0.3,
                scrollTrigger: {
                    trigger: resultsContainer,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
        
        // Canvas animation
        const canvas = document.getElementById('sketch-canvas');
        gsap.fromTo(canvas,
            { scale: 0, rotation: 180 },
            {
                scale: 1,
                rotation: 0,
                duration: 1.5,
                delay: 0.5,
                ease: "elastic.out(1, 0.5)",
                scrollTrigger: {
                    trigger: canvas,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }
    
    animateRobotGameSection() {
        const gameContainer = document.querySelector('.game-container');
        if (!gameContainer) return;
        
        const partsLibrary = gameContainer.querySelector('.parts-library');
        const workbench = gameContainer.querySelector('.workbench');
        const simulationArea = gameContainer.querySelector('.simulation-area');
        
        // Parts library animation
        gsap.fromTo(partsLibrary,
            { 
                x: -150,
                opacity: 0,
                rotationY: 45
            },
            {
                x: 0,
                opacity: 1,
                rotationY: 0,
                duration: 1.2,
                scrollTrigger: {
                    trigger: partsLibrary,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
        
        // Workbench animation
        gsap.fromTo(workbench,
            { 
                y: 100,
                opacity: 0,
                scale: 0.8
            },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 1.2,
                delay: 0.2,
                scrollTrigger: {
                    trigger: workbench,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
        
        // Simulation area animation
        gsap.fromTo(simulationArea,
            { 
                x: 150,
                opacity: 0,
                rotationY: -45
            },
            {
                x: 0,
                opacity: 1,
                rotationY: 0,
                duration: 1.2,
                delay: 0.4,
                scrollTrigger: {
                    trigger: simulationArea,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
        
        // Parts animation
        const parts = partsLibrary.querySelectorAll('.part');
        parts.forEach((part, index) => {
            gsap.fromTo(part,
                { 
                    y: 50,
                    opacity: 0,
                    scale: 0.7
                },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    delay: 0.6 + (index * 0.1),
                    ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: part,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });
    }
    
    animateGeneralSections() {
        this.sections.forEach(section => {
            const sectionTitle = section.querySelector('.section-title');
            if (sectionTitle) {
                gsap.fromTo(sectionTitle,
                    { 
                        y: 80,
                        opacity: 0,
                        scale: 0.8
                    },
                    {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 1.2,
                        ease: "back.out(1.7)",
                        scrollTrigger: {
                            trigger: sectionTitle,
                            start: "top 90%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            }
        });
    }
    
    animateBackgroundElements() {
        // Parallax effect for background elements
        gsap.to("body::before", {
            yPercent: -50,
            ease: "none",
            scrollTrigger: {
                trigger: "body",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    }
    
    createFloatingElements() {
        // Create floating circuit elements
        for (let i = 0; i < 10; i++) {
            this.createFloatingCircuit();
        }
        
        // Create floating code snippets
        for (let i = 0; i < 5; i++) {
            this.createFloatingCode();
        }
    }
    
    createFloatingCircuit() {
        const circuit = document.createElement('div');
        circuit.className = 'floating-circuit';
        circuit.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: #00ffff;
            border-radius: 2px;
            opacity: 0.1;
            pointer-events: none;
            z-index: -1;
            font-size: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #00ffff;
        `;
        circuit.textContent = ['⚡', '🔧', '⚙️', '📡', '💡'][Math.floor(Math.random() * 5)];
        
        document.body.appendChild(circuit);
        
        // Random position
        gsap.set(circuit, {
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            rotation: Math.random() * 360
        });
        
        // Floating animation
        gsap.to(circuit, {
            y: "-=100",
            rotation: "+=360",
            duration: 10 + Math.random() * 10,
            repeat: -1,
            ease: "none"
        });
        
        // Fade in/out
        gsap.to(circuit, {
            opacity: 0.3,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }
    
    createFloatingCode() {
        const codeSnippets = [
            'digitalWrite(13, HIGH);',
            'sensor.read()',
            'robot.move(forward)',
            'AI.predict()',
            'IoT.connect()'
        ];
        
        const code = document.createElement('div');
        code.className = 'floating-code';
        code.style.cssText = `
            position: fixed;
            background: rgba(0, 255, 255, 0.1);
            border: 1px solid rgba(0, 255, 255, 0.2);
            border-radius: 5px;
            padding: 5px 10px;
            font-family: 'Courier New', monospace;
            font-size: 10px;
            color: #00ffff;
            opacity: 0.05;
            pointer-events: none;
            z-index: -1;
            white-space: nowrap;
        `;
        code.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
        
        document.body.appendChild(code);
        
        // Random position
        gsap.set(code, {
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 100
        });
        
        // Floating animation
        gsap.to(code, {
            y: -100,
            duration: 15 + Math.random() * 10,
            ease: "none",
            onComplete: () => {
                code.remove();
                this.createFloatingCode(); // Create new one
            }
        });
    }
    
    initParallaxEffects() {
        // Parallax effect for section backgrounds
        this.sections.forEach(section => {
            gsap.to(section, {
                yPercent: -20,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        });
    }
    
    setupHoverAnimations() {
        // Enhanced hover effects for interactive elements
        const interactiveElements = document.querySelectorAll(
            '.dashboard-card, .robot-display, .part, .nav-item, .stat'
        );
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                gsap.to(element, {
                    scale: 1.05,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
            
            element.addEventListener('mouseleave', () => {
                gsap.to(element, {
                    scale: 1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
        });
    }
}

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ScrollAnimations();
});