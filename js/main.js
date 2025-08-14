// Simple Portfolio Application
class Portfolio {
    constructor() {
        this.showLoadingScreen();
    }

    showLoadingScreen() {
        // Add loading class to body to prevent scrolling
        document.body.classList.add('loading');
        
        const loadingScreen = document.getElementById('loading-screen');
        const progressFill = document.querySelector('.progress-fill');
        const percentage = document.querySelector('.loading-percentage');
        const status = document.querySelector('.loading-status');
        
        const stages = [
            { progress: 20, status: 'Initializing neural networks...' },
            { progress: 40, status: 'Loading 3D environments...' },
            { progress: 60, status: 'Calibrating sensors...' },
            { progress: 80, status: 'Establishing connections...' },
            { progress: 100, status: 'System ready!' }
        ];

        let currentStage = 0;
        
        const updateProgress = () => {
            if (currentStage < stages.length) {
                const stage = stages[currentStage];
                progressFill.style.width = stage.progress + '%';
                percentage.textContent = stage.progress + '%';
                status.textContent = stage.status;
                currentStage++;
                setTimeout(updateProgress, 800);
            } else {
                setTimeout(() => {
                    loadingScreen.style.opacity = '0';
                    setTimeout(() => {
                        loadingScreen.style.display = 'none';
                        // Remove loading class and ensure page is at top
                        document.body.classList.remove('loading');
                        window.scrollTo(0, 0);
                        this.init();
                    }, 1000);
                }, 500);
            }
        };

        setTimeout(updateProgress, 500);
    }

    init() {
        // Initialize AOS
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: false,
            mirror: true
        });

        this.setupNavigation();
        this.initCustomCursor();
        this.initTypingEffect();
        this.initCircuitBackground();
        this.initScrollAnimations();
        this.initSkillGauges();
        this.initCounterAnimation();
        this.initIoTDashboard();
        this.initTerminal();
        this.initContactForm();
        this.initProjectCards();
        this.createParticles();
        this.initAudioVisualizer();
        this.initThemeSwitcher();
        this.initScrollProgress();
        this.initBackToTop();
        this.addAdvancedAnimations();
        this.initNeuralNetwork();
        this.initParticleSystem();
        this.initFloatingTech();
        this.initEnergyField();
        this.initHolographicGrid();
        this.initDataStreams();
        this.initQuantumField();
        this.initDNAHelix();
        this.initMatrixRain();
        this.initOrbitalSystem();
        this.initHolographicInterface();
        this.initTimeWarp();
        this.initNeuralSynapses();
        this.initQuantumEntanglement();
        this.initCyberGrid();
        this.initRealityDistortion();
        this.initHeroInteractions();
    }

    setupNavigation() {
        document.querySelector('.nav-toggle').addEventListener('click', () => {
            document.querySelector('.nav-links').classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                this.scrollToSection(targetId);
                document.querySelector('.nav-links').classList.remove('active');
            });
        });
    }

    initTypingEffect() {
        const texts = ['Web Developer', 'IoT Enthusiast', 'Robotics Creator', 'AI Innovator'];
        let textIndex = 0, charIndex = 0, isDeleting = false;
        const typingElement = document.querySelector('.typing-text');

        const type = () => {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
            }

            setTimeout(type, typeSpeed);
        };
        type();
    }

    initCircuitBackground() {
        const canvas = document.getElementById('circuit-background');
        const ctx = canvas.getContext('2d');
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const nodes = [];
        for (let i = 0; i < 50; i++) {
            nodes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 3 + 1
            });
        }

        const animate = () => {
            ctx.fillStyle = 'rgba(10, 10, 15, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            nodes.forEach(node => {
                node.x += node.vx;
                node.y += node.vy;

                if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
                if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

                ctx.shadowBlur = 10;
                ctx.shadowColor = '#00ffff';
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0, 255, 255, 0.7)';
                ctx.fill();
            });

            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 100) {
                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.lineTo(nodes[j].x, nodes[j].y);
                        ctx.strokeStyle = `rgba(0, 255, 255, ${(100 - distance) / 300})`;
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(animate);
        };
        animate();

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    if (entry.target.classList.contains('skills')) {
                        this.animateSkillGauges();
                    }
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('section, .timeline-item').forEach(el => {
            observer.observe(el);
        });
    }

    initSkillGauges() {
        this.skillsAnimated = false;
    }

    animateSkillGauges() {
        if (this.skillsAnimated) return;
        this.skillsAnimated = true;

        document.querySelectorAll('.skill-item').forEach((item, index) => {
            setTimeout(() => {
                const gauge = item.querySelector('.gauge-fill');
                const percentage = gauge.dataset.percentage;
                gauge.style.width = percentage + '%';
            }, index * 200);
        });
    }

    initIoTDashboard() {
        this.updateDashboard();
        setInterval(() => this.updateDashboard(), 3000);
    }

    updateDashboard() {
        const temp = (Math.random() * 17 + 18).toFixed(1);
        document.getElementById('temp-value').textContent = temp + '°C';
        
        const humidity = Math.floor(Math.random() * 50 + 40);
        document.getElementById('humidity-value').textContent = humidity + '%';
        
        const lat = (40.7128 + (Math.random() - 0.5) * 0.001).toFixed(4);
        const lng = (-74.0060 + (Math.random() - 0.5) * 0.001).toFixed(4);
        document.getElementById('gps-coords').textContent = `${lat}, ${lng}`;

        this.updateCircularMeter('temp-meter', temp, 18, 35);
        this.updateCircularMeter('humidity-meter', humidity, 40, 90);
        this.updateMiniChart();
    }

    updateCircularMeter(meterId, value, min, max) {
        const meter = document.getElementById(meterId);
        const percentage = ((value - min) / (max - min)) * 100;
        const angle = (percentage / 100) * 360;
        meter.style.background = `conic-gradient(#00ffff 0deg, #39ff14 ${angle}deg, transparent ${angle}deg)`;
    }

    updateMiniChart() {
        const canvas = document.getElementById('mini-chart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const data = Array.from({length: 20}, () => Math.random() * 80 + 10);
        
        ctx.strokeStyle = '#00ffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        data.forEach((point, index) => {
            const x = (index / 19) * canvas.width;
            const y = canvas.height - point;
            
            if (index === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        
        ctx.stroke();
    }

    initTerminal() {
        const input = document.getElementById('terminal-input');
        const output = document.getElementById('terminal-output');
        
        const commands = {
            help: 'Available commands: help, about, skills, projects, contact, clear, robot',
            about: 'Hassan - IoT Engineer & Robotics Developer\nBuilding the future with code and circuits!',
            skills: 'HTML/CSS: 95% | JavaScript: 90% | Python: 85% | Arduino: 95%',
            projects: 'Smart Home, Robot Arm, AI Drone, IoT Monitor, Voice Assistant',
            contact: 'Email: hmmmma78@gmail.com | LinkedIn: linkedin.com/in/hassan-mohamed-649922311 | GitHub: github.com/hasona57',
            clear: 'CLEAR',
            robot: 'EASTER_EGG'
        };

        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const command = input.value.trim().toLowerCase();
                
                const commandLine = document.createElement('div');
                commandLine.innerHTML = `<span class="prompt">hassan@portfolio:~$</span> <span class="command">${command}</span>`;
                output.appendChild(commandLine);

                const response = document.createElement('div');
                response.className = 'terminal-response';
                
                if (command === 'clear') {
                    output.innerHTML = '';
                } else if (command === 'robot') {
                    this.triggerRobotEasterEgg();
                    response.textContent = 'Robot activated! 🤖';
                    output.appendChild(response);
                } else if (commands[command]) {
                    response.textContent = commands[command];
                    output.appendChild(response);
                } else {
                    response.textContent = `Command not found: ${command}`;
                    output.appendChild(response);
                }
                
                input.value = '';
                output.scrollTop = output.scrollHeight;
            }
        });
    }

    initProjectCards() {
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
            
            card.addEventListener('click', () => {
                this.showProjectModal(card.dataset.project);
            });
        });
    }

    showProjectModal(projectId) {
        const modal = document.getElementById('project-modal');
        const modalBody = document.getElementById('modal-body');
        
        modalBody.innerHTML = `
            <h2 style="color: #00ffff;">Project: ${projectId}</h2>
            <p>This is a detailed view of the ${projectId} project.</p>
            <p>Features include advanced IoT integration, real-time monitoring, and AI capabilities.</p>
        `;
        
        modal.style.display = 'block';
    }

    initContactForm() {
        document.getElementById('contact-form').addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = document.querySelector('.submit-btn');
            submitBtn.classList.add('loading');
            
            setTimeout(() => {
                submitBtn.classList.remove('loading');
                document.getElementById('success-message').classList.add('show');
                document.getElementById('contact-form').reset();
                
                setTimeout(() => {
                    document.getElementById('success-message').classList.remove('show');
                }, 3000);
            }, 2000);
        });

        document.querySelector('.modal-close').addEventListener('click', () => {
            document.getElementById('project-modal').style.display = 'none';
        });
    }

    createParticles() {
        const container = document.querySelector('.hero-particles');
        
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: #00ffff;
                border-radius: 50%;
                opacity: ${Math.random() * 0.5 + 0.2};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float ${Math.random() * 10 + 10}s infinite linear;
            `;
            container.appendChild(particle);
        }
    }

    triggerRobotEasterEgg() {
        const robot = document.getElementById('easter-robot');
        robot.classList.add('walking');
        setTimeout(() => robot.classList.remove('walking'), 3000);
    }

    initCustomCursor() {
        const cursor = document.getElementById('custom-cursor');
        const cursorDot = cursor.querySelector('.cursor-dot');
        const cursorRing = cursor.querySelector('.cursor-ring');

        // Use throttled mousemove for better performance
        let ticking = false;
        document.addEventListener('mousemove', (e) => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    // Immediate cursor positioning for responsive mouse feel
                    cursorDot.style.left = e.clientX + 'px';
                    cursorDot.style.top = e.clientY + 'px';
                    cursorRing.style.left = e.clientX + 'px';
                    cursorRing.style.top = e.clientY + 'px';
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });

        // Cache interactive elements for better performance
        const interactiveElements = document.querySelectorAll('button, a, .project-card, .skill-item');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
        });
    }

    initHeroInteractions() {
        const heroName = document.querySelector('.hero-name');
        
        if (heroName) {
            heroName.addEventListener('click', () => {
                this.activateHeroName();
            });
        }
    }

    activateHeroName() {
        const heroName = document.querySelector('.hero-name');
        
        // Create spectacular activation effect
        heroName.style.animation = 'none';
        heroName.style.transform = 'scale(1.2) rotate(5deg)';
        heroName.style.textShadow = '0 0 50px var(--primary-color), 0 0 80px var(--secondary-color), 0 0 100px var(--accent-color)';
        heroName.style.filter = 'brightness(1.5) contrast(1.3) saturate(1.5)';
        
        // Create particle explosion effect
        this.createHeroParticleExplosion();
        
        setTimeout(() => {
            heroName.style.animation = 'glowPulse 2s ease-in-out infinite';
            heroName.style.transform = 'scale(1) rotate(0deg)';
            heroName.style.textShadow = '0 0 20px var(--primary-color)';
            heroName.style.filter = 'brightness(1) contrast(1) saturate(1)';
        }, 1500);
        
        // Show activation message
        this.showNotification('🚀 HASSAN system fully activated - All systems operational!', 'success');
    }

    createHeroParticleExplosion() {
        const heroName = document.querySelector('.hero-name');
        const rect = heroName.getBoundingClientRect();
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: var(--primary-color);
                border-radius: 50%;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
                pointer-events: none;
                z-index: 1000;
                animation: particleExplosion 1s ease-out forwards;
            `;
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
    }

    initCounterAnimation() {
        const counters = document.querySelectorAll('.stat-number');
        
        const startCounter = (counter) => {
            const target = parseInt(counter.dataset.count);
            const duration = 2000;
            const start = performance.now();

            const updateCounter = (timestamp) => {
                const elapsed = timestamp - start;
                const progress = Math.min(elapsed / duration, 1);
                const current = Math.floor(progress * target);
                
                counter.textContent = current;
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            };

            requestAnimationFrame(updateCounter);
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });

        counters.forEach(counter => observer.observe(counter));
    }

    initAudioVisualizer() {
        const musicToggle = document.getElementById('music-toggle');
        const audio = document.getElementById('background-music');
        const bars = document.querySelectorAll('.bar');
        
        let isPlaying = false;
        let animationInterval;
        let audioContext;
        let analyser;
        let dataArray;
        let source;

        // Initialize Web Audio API for real-time visualization
        const initAudioContext = async () => {
            try {
                audioContext = new (window.AudioContext || window.webkitAudioContext)();
                analyser = audioContext.createAnalyser();
                analyser.fftSize = 256;
                
                if (!source) {
                    source = audioContext.createMediaElementSource(audio);
                    source.connect(analyser);
                    analyser.connect(audioContext.destination);
                }
                
                const bufferLength = analyser.frequencyBinCount;
                dataArray = new Uint8Array(bufferLength);
                
                return true;
            } catch (error) {
                console.log('Web Audio API not available, using fake visualizer');
                return false;
            }
        };

        // Real-time audio visualization using Web Audio API
        const realTimeVisualization = () => {
            if (!isPlaying || !analyser) return;
            
            analyser.getByteFrequencyData(dataArray);
            
            bars.forEach((bar, index) => {
                // Use actual audio frequency data
                const value = dataArray[index * 8] || 0;
                const height = Math.max(5, (value / 255) * 35);
                
                bar.style.height = height + 'px';
                
                // Dynamic glow based on audio intensity
                const intensity = height / 35;
                bar.style.boxShadow = `0 0 ${5 + intensity * 20}px var(--primary-color)`;
                
                // Color changes based on frequency ranges
                if (value > 180) {
                    bar.style.background = `linear-gradient(to top, var(--accent-color), #ff0080)`;
                } else if (value > 120) {
                    bar.style.background = `linear-gradient(to top, var(--secondary-color), var(--accent-color))`;
                } else if (value > 60) {
                    bar.style.background = `linear-gradient(to top, var(--primary-color), var(--secondary-color))`;
                } else {
                    bar.style.background = `linear-gradient(to top, var(--primary-color), var(--primary-color))`;
                }
            });
            
            requestAnimationFrame(realTimeVisualization);
        };

        // Fallback fake visualization when no music file
        const fakeVisualization = () => {
            bars.forEach((bar, index) => {
                const baseHeight = 8 + Math.random() * 25;
                const frequency = 0.5 + (index * 0.3);
                const time = Date.now() * 0.001;
                const wave = Math.sin(time * frequency) * 10;
                const finalHeight = Math.max(5, baseHeight + wave);
                
                bar.style.height = finalHeight + 'px';
                
                const intensity = finalHeight / 35;
                bar.style.boxShadow = `0 0 ${5 + intensity * 15}px var(--primary-color)`;
                
                if (Math.random() > 0.9) {
                    bar.style.background = `linear-gradient(to top, var(--secondary-color), var(--accent-color))`;
                } else {
                    bar.style.background = `linear-gradient(to top, var(--primary-color), var(--secondary-color))`;
                }
            });
        };

        const startVisualizer = async () => {
            if (animationInterval) clearInterval(animationInterval);
            
            // Try to use real audio visualization first
            const hasAudioContext = await initAudioContext();
            
            if (hasAudioContext && !audio.error && audio.readyState >= 2) {
                realTimeVisualization();
            } else {
                // Fallback to fake visualization
                animationInterval = setInterval(fakeVisualization, 100);
            }
            
            bars.forEach(bar => bar.classList.add('dancing'));
        };

        const stopVisualizer = () => {
            if (animationInterval) clearInterval(animationInterval);
            
            bars.forEach(bar => {
                bar.classList.remove('dancing');
                bar.style.height = '5px';
                bar.style.boxShadow = '0 0 5px var(--primary-color)';
                bar.style.background = 'linear-gradient(to top, var(--primary-color), var(--secondary-color))';
            });
        };

        // Music toggle functionality
        musicToggle.addEventListener('click', async () => {
            if (!isPlaying) {
                try {
                    // Resume audio context if suspended
                    if (audioContext && audioContext.state === 'suspended') {
                        await audioContext.resume();
                    }
                    
                    await audio.play();
                    isPlaying = true;
                    musicToggle.textContent = '⏸️';
                    musicToggle.style.transform = 'scale(1.3)';
                    
                    await startVisualizer();
                    this.showMusicNotification('🎵 Playing background music with real-time visualization!');
                } catch (error) {
                    // Fallback to fake visualization if no audio file
                    isPlaying = true;
                    musicToggle.textContent = '⏸️';
                    musicToggle.style.transform = 'scale(1.3)';
                    await startVisualizer();
                    this.showMusicNotification('🎵 Visualizer started! Add background.mp3 to music folder for real music.');
                }
            } else {
                audio.pause();
                isPlaying = false;
                musicToggle.textContent = '🎵';
                musicToggle.style.transform = 'scale(1)';
                stopVisualizer();
                this.showMusicNotification('⏸️ Music paused');
            }
        });

        // Audio event listeners
        audio.addEventListener('canplay', () => {
            console.log('Audio file loaded successfully');
        });

        audio.addEventListener('error', () => {
            console.log('No audio file found - visualizer will use fake animation');
        });

        // Start with a subtle preview animation
        this.createPreviewAnimation(bars);
    }

    createPreviewAnimation(bars) {
        // Gentle preview animation when page loads
        bars.forEach((bar, index) => {
            setTimeout(() => {
                bar.style.height = '15px';
                bar.style.boxShadow = '0 0 8px var(--primary-color)';
                setTimeout(() => {
                    bar.style.height = '5px';
                    bar.style.boxShadow = '0 0 5px var(--primary-color)';
                }, 200);
            }, index * 100);
        });
    }

    showMusicNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            bottom: 150px;
            left: 20px;
            background: var(--glass-bg);
            backdrop-filter: blur(10px);
            border: 1px solid var(--border-glow);
            border-radius: 15px;
            padding: 10px 15px;
            color: var(--primary-color);
            font-size: 0.9rem;
            z-index: 1002;
            animation: slideUpFade 3s ease forwards;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }

    initThemeSwitcher() {
        const themeButtons = document.querySelectorAll('.theme-btn');
        
        themeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const theme = btn.dataset.theme;
                this.switchTheme(theme);
            });
        });
    }

    switchTheme(theme) {
        const root = document.documentElement;
        
        switch(theme) {
            case 'matrix':
                root.style.setProperty('--primary-color', '#00ff00');
                root.style.setProperty('--secondary-color', '#008000');
                root.style.setProperty('--accent-color', '#90EE90');
                break;
            case 'neon':
                root.style.setProperty('--primary-color', '#ff0080');
                root.style.setProperty('--secondary-color', '#8000ff');
                root.style.setProperty('--accent-color', '#ff4080');
                break;
            default: // cyber
                root.style.setProperty('--primary-color', '#00ffff');
                root.style.setProperty('--secondary-color', '#ff00ff');
                root.style.setProperty('--accent-color', '#39ff14');
        }
    }

    initScrollProgress() {
        const progressBar = document.getElementById('scroll-progress');
        
        window.addEventListener('scroll', () => {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.pageYOffset;
            const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
            
            progressBar.style.width = scrollPercent + '%';
        });
    }

    initBackToTop() {
        const backToTop = document.getElementById('back-to-top');
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    addAdvancedAnimations() {
        // Parallax effect for floating elements
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.floating-icon');
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.1);
                element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
            });
        });

        // Enhanced button particles
        document.querySelectorAll('.btn-glow').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const particles = btn.querySelector('.btn-particles');
                this.createButtonParticles(particles, e);
            });
        });
    }

    createButtonParticles(container, event) {
        const rect = container.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                left: ${x}px;
                top: ${y}px;
                width: 4px;
                height: 4px;
                background: #00ffff;
                border-radius: 50%;
                pointer-events: none;
                animation: particleExplosion 0.6s ease-out forwards;
            `;
            
            container.appendChild(particle);
            setTimeout(() => particle.remove(), 600);
        }
    }



    initNeuralNetwork() {
        const canvas = document.getElementById('neural-network-bg');
        const ctx = canvas.getContext('2d');
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const nodes = [];
        const connections = [];
        const dataPackets = [];
        
        // Create enhanced neural network nodes
        for (let i = 0; i < 60; i++) {
            nodes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.6,
                vy: (Math.random() - 0.5) * 0.6,
                size: Math.random() * 6 + 4,
                activity: Math.random(),
                pulse: 0,
                color: Math.random() > 0.5 ? 'primary' : 'secondary',
                energy: Math.random(),
                type: Math.random() > 0.7 ? 'quantum' : 'classical'
            });
        }
        
        // Create enhanced connections
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const distance = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
                if (distance < 180 && Math.random() > 0.8) {
                    connections.push({ 
                        from: i, 
                        to: j, 
                        strength: Math.random(),
                        pulse: 0,
                        active: Math.random() > 0.6,
                        dataFlow: Math.random() > 0.7
                    });
                }
            }
        }
        
        // Create data packets
        for (let i = 0; i < 15; i++) {
            dataPackets.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                size: Math.random() * 3 + 1,
                color: Math.random() > 0.5 ? '#00ff00' : '#ff00ff',
                life: 0
            });
        }
        
        const animateNetwork = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw enhanced connections with pulses and data flow
            connections.forEach(conn => {
                const fromNode = nodes[conn.from];
                const toNode = nodes[conn.to];
                
                if (conn.active) {
                    conn.pulse += 0.03;
                    const pulseIntensity = Math.sin(conn.pulse) * 0.5 + 0.5;
                    
                    // Create gradient effect
                    const gradient = ctx.createLinearGradient(fromNode.x, fromNode.y, toNode.x, toNode.y);
                    gradient.addColorStop(0, `rgba(0, 255, 255, ${conn.strength * 0.4 * pulseIntensity})`);
                    gradient.addColorStop(0.5, `rgba(255, 0, 255, ${conn.strength * 0.6 * pulseIntensity})`);
                    gradient.addColorStop(1, `rgba(0, 255, 255, ${conn.strength * 0.4 * pulseIntensity})`);
                    
                    ctx.strokeStyle = gradient;
                    ctx.lineWidth = conn.strength * 3 + 2;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    ctx.moveTo(fromNode.x, fromNode.y);
                    ctx.lineTo(toNode.x, toNode.y);
                    ctx.stroke();
                    
                    // Add connection glow
                    ctx.shadowColor = '#00ffff';
                    ctx.shadowBlur = 15;
                    ctx.stroke();
                    ctx.shadowBlur = 0;
                    
                    // Data flow effect
                    if (conn.dataFlow) {
                        const flowPos = (Date.now() * 0.001 + conn.pulse) % 1;
                        const x = fromNode.x + (toNode.x - fromNode.x) * flowPos;
                        const y = fromNode.y + (toNode.y - fromNode.y) * flowPos;
                        
                        ctx.fillStyle = '#39ff14';
                        ctx.shadowColor = '#39ff14';
                        ctx.shadowBlur = 20;
                        ctx.beginPath();
                        ctx.arc(x, y, 4, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.shadowBlur = 0;
                    }
                }
            });
            
            // Update and draw enhanced nodes
            nodes.forEach(node => {
                node.x += node.vx;
                node.y += node.vy;
                node.activity = Math.sin(Date.now() * 0.001 + node.x * 0.01) * 0.5 + 0.5;
                node.pulse += 0.04;
                node.energy = Math.sin(Date.now() * 0.002 + node.y * 0.01) * 0.5 + 0.5;
                
                // Bounce off edges with enhanced physics
                if (node.x < 0 || node.x > canvas.width) {
                    node.vx *= -1;
                    node.x = Math.max(0, Math.min(canvas.width, node.x));
                }
                if (node.y < 0 || node.y > canvas.height) {
                    node.vy *= -1;
                    node.y = Math.max(0, Math.min(canvas.height, node.y));
                }
                
                const alpha = 0.4 + node.activity * 0.5;
                const pulseScale = Math.sin(node.pulse) * 0.4 + 1;
                const energyScale = node.energy * 0.3 + 0.7;
                
                // Node glow effect
                ctx.shadowColor = node.color === 'primary' ? '#00ffff' : '#ff00ff';
                ctx.shadowBlur = 25;
                
                // Quantum effects for special nodes
                if (node.type === 'quantum') {
                    // Quantum superposition effect
                    const quantumAlpha = Math.sin(Date.now() * 0.002 + node.x * 0.01) * 0.3 + 0.7;
                    ctx.fillStyle = `rgba(255, 0, 255, ${quantumAlpha * alpha})`;
                    ctx.beginPath();
                    ctx.arc(node.x, node.y, node.size * 3 * pulseScale, 0, Math.PI * 2);
                    ctx.fill();
                }
                
                // Outer aura
                ctx.fillStyle = `rgba(0, 255, 255, ${alpha * 0.4})`;
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.size * 2.5 * pulseScale, 0, Math.PI * 2);
                ctx.fill();
                
                // Main node
                ctx.fillStyle = `rgba(0, 255, 255, ${alpha})`;
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.size * pulseScale, 0, Math.PI * 2);
                ctx.fill();
                
                // Inner core with energy
                ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.size * 0.5 * energyScale, 0, Math.PI * 2);
                ctx.fill();
                
                // Energy pulse effect
                if (node.energy > 0.8) {
                    ctx.fillStyle = `rgba(255, 255, 0, ${alpha * 0.6})`;
                    ctx.beginPath();
                    ctx.arc(node.x, node.y, node.size * 1.5 * pulseScale, 0, Math.PI * 2);
                    ctx.fill();
                }
                
                ctx.shadowBlur = 0;
            });
            
            // Update and draw data packets
            dataPackets.forEach(packet => {
                packet.x += packet.vx;
                packet.y += packet.vy;
                packet.life += 0.01;
                
                if (packet.x < 0 || packet.x > canvas.width) packet.vx *= -1;
                if (packet.y < 0 || packet.y > canvas.height) packet.vy *= -1;
                
                const alpha = Math.sin(packet.life) * 0.5 + 0.5;
                ctx.fillStyle = packet.color;
                ctx.shadowColor = packet.color;
                ctx.shadowBlur = 15;
                ctx.beginPath();
                ctx.arc(packet.x, packet.y, packet.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;
            });
            
            // Optimize animation frame rate for better performance
            setTimeout(() => requestAnimationFrame(animateNetwork), 16); // ~60fps
        };
        
        animateNetwork();
        
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }



    initParticleSystem() {
        const particles = document.querySelectorAll('.particle');
        
        particles.forEach((particle, index) => {
            // Enhanced particle behavior
            let phase = 0;
            const speed = 0.5 + (index * 0.1);
            
            const animateParticle = () => {
                phase += speed * 0.01;
                
                // Create wave-like movement
                const x = (Math.sin(phase) * 100) + (window.innerWidth * 0.5);
                const y = (Math.cos(phase * 0.7) * 80) + (window.innerHeight * 0.5);
                
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                
                // Add rotation and scale effects
                const rotation = (phase * 50) % 360;
                const scale = 0.8 + Math.sin(phase * 2) * 0.3;
                
                particle.style.transform = `rotate(${rotation}deg) scale(${scale})`;
                
                requestAnimationFrame(animateParticle);
            };
            
            animateParticle();
            
            // Add interactive effects
            particle.addEventListener('mouseenter', () => {
                particle.style.filter = 'brightness(2) contrast(1.5)';
                particle.style.zIndex = '100';
            });
            
            particle.addEventListener('mouseleave', () => {
                particle.style.filter = 'brightness(1) contrast(1)';
                particle.style.zIndex = '-3';
            });
        });
    }

    initFloatingTech() {
        const techElements = document.querySelectorAll('.tech-element');
        
        techElements.forEach((element, index) => {
            // Enhanced hover effects
            element.addEventListener('mouseenter', () => {
                element.style.transform = 'scale(2) rotate(360deg)';
                element.style.filter = 'brightness(2) contrast(1.3) saturate(1.5)';
                element.style.zIndex = '100';
                
                // Create ripple effect
                this.createTechRipple(element);
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = 'scale(1) rotate(0deg)';
                element.style.filter = 'brightness(1) contrast(1) saturate(1)';
                element.style.zIndex = '-1';
            });
            
            // Add click effects
            element.addEventListener('click', () => {
                this.activateTechElement(element, index);
            });
            
            // Add subtle breathing animation
            element.style.animation = `techFloat${element.dataset.tech.charAt(0).toUpperCase() + element.dataset.tech.slice(1)} 15s ease-in-out infinite`;
        });
    }
    
    createTechRipple(element) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 100%;
            height: 100%;
            border: 2px solid var(--primary-color);
            border-radius: 50%;
            transform: translate(-50%, -50%) scale(0);
            animation: techRipple 1s ease-out forwards;
            pointer-events: none;
        `;
        
        element.appendChild(ripple);
        setTimeout(() => ripple.remove(), 1000);
    }
    
    activateTechElement(element, index) {
        const techType = element.dataset.tech;
        const messages = {
            ai: '🤖 AI systems activated - Neural networks processing...',
            iot: '📡 IoT network online - Sensors collecting data...',
            quantum: '⚛️ Quantum state initialized - Superposition active...',
            blockchain: '🔗 Blockchain verified - Decentralized network secure...'
        };
        
        // Create activation effect
        element.style.animation = 'none';
        element.style.transform = 'scale(2.5) rotate(720deg)';
        element.style.filter = 'brightness(3) contrast(2) saturate(2)';
        
        setTimeout(() => {
            element.style.animation = `techFloat${techType.charAt(0).toUpperCase() + techType.slice(1)} 15s ease-in-out infinite`;
            element.style.transform = 'scale(1) rotate(0deg)';
            element.style.filter = 'brightness(1) contrast(1) saturate(1)';
        }, 1000);
        
        // Show tech message
        this.showNotification(messages[techType] || 'Tech system activated!', 'info');
    }

    initEnergyField() {
        const energyWaves = document.querySelectorAll('.energy-wave');
        
        energyWaves.forEach((wave, index) => {
            // Add interactive effects
            wave.addEventListener('mouseenter', () => {
                wave.style.opacity = '0.8';
                wave.style.borderWidth = '3px';
            });
            
            wave.addEventListener('mouseleave', () => {
                wave.style.opacity = '0.3';
                wave.style.borderWidth = '1px';
            });
        });
    }

    initHolographicGrid() {
        const gridLines = document.querySelectorAll('.grid-line');
        
        gridLines.forEach((line, index) => {
            // Add subtle interaction
            setInterval(() => {
                const randomOpacity = 0.05 + Math.random() * 0.2;
                line.style.opacity = randomOpacity;
            }, 3000 + Math.random() * 2000);
        });
    }

    initDataStreams() {
        const dataStreams = document.querySelectorAll('.data-stream');
        
        dataStreams.forEach((stream, index) => {
            // Add click effects
            stream.addEventListener('click', () => {
                this.activateDataStream(stream, index);
            });
            
            // Add hover effects
            stream.addEventListener('mouseenter', () => {
                stream.style.zIndex = '100';
                stream.style.filter = 'brightness(1.5) contrast(1.3)';
            });
            
            stream.addEventListener('mouseleave', () => {
                stream.style.zIndex = '-6';
                stream.style.filter = 'brightness(1) contrast(1)';
            });
        });
    }

    activateDataStream(stream, index) {
        const messages = [
            '🔢 Binary data stream activated - Processing 101010...',
            '🔤 AI language model active - Neural processing...',
            '⚡ Quantum encryption active - Secure transmission...'
        ];
        
        // Create activation effect
        stream.style.transform = 'scale(1.2) rotate(10deg)';
        stream.style.filter = 'brightness(2) contrast(1.5) saturate(1.5)';
        
        setTimeout(() => {
            stream.style.transform = 'scale(1) rotate(0deg)';
            stream.style.filter = 'brightness(1) contrast(1) saturate(1)';
        }, 800);
        
        // Show message
        this.showNotification(messages[index] || 'Data stream activated!', 'info');
    }

    initHolographicInterface() {
        const holoPanels = document.querySelectorAll('.holo-panel');
        
        holoPanels.forEach((panel, index) => {
            // Add interactive effects
            panel.addEventListener('mouseenter', () => {
                panel.style.transform = 'scale(1.2) rotate(10deg)';
                panel.style.filter = 'brightness(1.5) contrast(1.3)';
                panel.style.zIndex = '100';
            });
            
            panel.addEventListener('mouseleave', () => {
                panel.style.transform = 'scale(1) rotate(0deg)';
                panel.style.filter = 'brightness(1) contrast(1)';
                panel.style.zIndex = '-11';
            });
            
            // Add click effects
            panel.addEventListener('click', () => {
                this.activateHoloPanel(panel, index);
            });
        });
    }

    activateHoloPanel(panel, index) {
        const messages = [
            '🔮 AI Core activated - Neural networks processing at maximum capacity...',
            '⚡ Quantum systems online - Superposition states initialized...',
            '🌐 Network protocols established - Global connectivity confirmed...'
        ];
        
        // Create activation effect
        panel.style.animation = 'none';
        panel.style.transform = 'scale(1.5) rotate(360deg)';
        panel.style.filter = 'brightness(2) contrast(1.5) saturate(1.5)';
        
        setTimeout(() => {
            panel.style.animation = 'holoFloat 20s ease-in-out infinite';
            panel.style.transform = 'scale(1) rotate(0deg)';
            panel.style.filter = 'brightness(1) contrast(1) saturate(1)';
        }, 1000);
        
        // Show activation message
        this.showNotification(messages[index] || 'Holographic system activated!', 'info');
    }

    initTimeWarp() {
        const warpFields = document.querySelectorAll('.warp-field');
        
        warpFields.forEach((field, index) => {
            // Add subtle interaction
            setInterval(() => {
                const randomScale = 0.8 + Math.random() * 0.4;
                field.style.transform = `scale(${randomScale}) rotate(${Math.random() * 360}deg)`;
            }, 5000 + Math.random() * 3000);
        });
    }

    initNeuralSynapses() {
        const synapses = document.querySelectorAll('.synapse');
        
        synapses.forEach((synapse, index) => {
            // Add random activation
            setInterval(() => {
                if (Math.random() > 0.7) {
                    synapse.style.transform = 'scale(3)';
                    synapse.style.opacity = '1';
                    setTimeout(() => {
                        synapse.style.transform = 'scale(1)';
                        synapse.style.opacity = '0.6';
                    }, 500);
                }
            }, 2000 + Math.random() * 2000);
        });
    }

    initQuantumEntanglement() {
        const particles = document.querySelectorAll('.entangled-particle');
        const line = document.querySelector('.entanglement-line');
        
        // Simulate quantum entanglement
        setInterval(() => {
            const intensity = Math.random();
            line.style.opacity = intensity;
            line.style.transform = `translate(-50%, -50%) scaleX(${1 + intensity})`;
            
            particles.forEach(particle => {
                particle.style.filter = `brightness(${1 + intensity})`;
            });
        }, 1000);
    }

    initCyberGrid() {
        const nodes = document.querySelectorAll('.grid-node');
        
        nodes.forEach((node, index) => {
            // Add cyber effects
            setInterval(() => {
                if (Math.random() > 0.8) {
                    node.style.transform = 'scale(2)';
                    node.style.boxShadow = '0 0 30px var(--primary-color)';
                    setTimeout(() => {
                        node.style.transform = 'scale(1)';
                        node.style.boxShadow = '0 0 15px var(--primary-color)';
                    }, 300);
                }
            }, 3000 + Math.random() * 2000);
        });
    }

    initRealityDistortion() {
        const waves = document.querySelectorAll('.distortion-wave');
        
        waves.forEach((wave, index) => {
            // Add reality distortion effects
            setInterval(() => {
                const distortion = Math.random() * 0.5 + 0.5;
                wave.style.transform = `scale(${distortion}) rotate(${Math.random() * 360}deg)`;
                wave.style.opacity = 0.1 + Math.random() * 0.2;
            }, 4000 + Math.random() * 2000);
        });
    }

    initQuantumField() {
        const quantumParticles = document.querySelectorAll('.quantum-particle');
        
        quantumParticles.forEach((particle, index) => {
            // Add interactive effects
            particle.addEventListener('mouseenter', () => {
                particle.style.filter = 'brightness(2) contrast(1.5)';
                particle.style.zIndex = '100';
            });
            
            particle.addEventListener('mouseleave', () => {
                particle.style.filter = 'brightness(1) contrast(1)';
                particle.style.zIndex = '-7';
            });
        });
    }

    initDNAHelix() {
        const helixConnections = document.querySelectorAll('.helix-connection');
        
        // Add subtle interaction
        setInterval(() => {
            const randomConnection = helixConnections[Math.floor(Math.random() * helixConnections.length)];
            if (randomConnection) {
                randomConnection.style.opacity = '1';
                randomConnection.style.transform = 'translateX(-50%) scaleY(1.5)';
                setTimeout(() => {
                    randomConnection.style.opacity = '0.3';
                    randomConnection.style.transform = 'translateX(-50%) scaleY(1)';
                }, 500);
            }
        }, 2000);
    }

    initMatrixRain() {
        const rainColumns = document.querySelectorAll('.rain-column');
        
        rainColumns.forEach((column, index) => {
            // Generate random matrix characters - only 0s and 1s
            const generateMatrixContent = () => {
                let content = '';
                for (let i = 0; i < 50; i++) {
                    content += (Math.random() > 0.5 ? '1' : '0') + '<br>';
                }
                column.innerHTML = content;
            };
            
            generateMatrixContent();
            setInterval(generateMatrixContent, 8000);
        });
    }

    initOrbitalSystem() {
        const planets = document.querySelectorAll('.planet');
        
        planets.forEach((planet, index) => {
            // Add interactive effects
            planet.addEventListener('mouseenter', () => {
                planet.style.zIndex = '100';
                planet.style.filter = 'brightness(1.5) contrast(1.3)';
            });
            
            planet.addEventListener('mouseleave', () => {
                planet.style.zIndex = '-10';
                planet.style.filter = 'brightness(1) contrast(1)';
            });
        });
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--glass-bg);
            backdrop-filter: blur(15px);
            border: 1px solid var(--border-glow);
            border-radius: 20px;
            padding: 20px;
            color: var(--text-primary);
            font-size: 0.9rem;
            z-index: 10000;
            animation: notificationShow 3s ease forwards;
            max-width: 400px;
            text-align: center;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }

    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            window.scrollTo({
                top: element.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    }
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        window.scrollTo({
            top: element.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Portfolio();
});

const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% { transform: translateY(100vh) rotate(0deg); }
        100% { transform: translateY(-100vh) rotate(360deg); }
    }
    
    @media (max-width: 768px) {
        .nav-links {
            position: fixed;
            top: 70px;
            right: -100%;
            width: 100%;
            height: calc(100vh - 70px);
            background: rgba(10, 10, 15, 0.98);
            backdrop-filter: blur(10px);
            flex-direction: column;
            justify-content: center;
            align-items: center;
            transition: right 0.3s ease;
        }
        
        .nav-links.active {
            right: 0;
        }
    }
`;
document.head.appendChild(style);