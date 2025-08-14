// Futuristic Holographic Navigation System
class HolographicNavigation {
    constructor() {
        this.nav = document.getElementById('holographic-nav');
        this.navToggle = this.nav.querySelector('.nav-toggle');
        this.navItems = this.nav.querySelectorAll('.nav-item');
        this.radarPulse = this.nav.querySelector('.radar-pulse');
        
        this.isExpanded = false;
        this.currentSection = 'hero';
        this.sections = ['hero', 'iot-dashboard', 'robotics-showroom', 'terminal-section', 'ai-sketch', 'robot-game'];
        
        this.setupEventListeners();
        this.initIntersectionObserver();
        this.startRadarAnimation();
        this.showNavAfterDelay();
    }
    
    setupEventListeners() {
        // Toggle navigation
        this.navToggle.addEventListener('click', () => this.toggleNavigation());
        
        // Navigation item clicks
        this.navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const section = e.currentTarget.dataset.section;
                this.navigateToSection(section);
            });
            
            // Hover effects
            item.addEventListener('mouseenter', () => this.animateNavItem(item, true));
            item.addEventListener('mouseleave', () => this.animateNavItem(item, false));
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboardNavigation(e));
        
        // Auto-hide on scroll
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            if (this.isExpanded) {
                this.nav.style.opacity = '0.7';
                
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(() => {
                    this.nav.style.opacity = '1';
                }, 1000);
            }
        });
    }
    
    initIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    this.setActiveSection(sectionId);
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '-20% 0px -20% 0px'
        });
        
        this.sections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section) {
                observer.observe(section);
            }
        });
    }
    
    toggleNavigation() {
        this.isExpanded = !this.isExpanded;
        
        if (this.isExpanded) {
            this.expandNavigation();
        } else {
            this.collapseNavigation();
        }
        
        this.animateRadarPulse();
    }
    
    expandNavigation() {
        this.nav.classList.remove('nav-hidden');
        this.navToggle.style.transform = 'translateY(-50%) rotate(180deg)';
        
        // Animate nav items
        this.navItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.transform = 'translateX(0) scale(1)';
                item.style.opacity = '1';
            }, index * 100);
        });
        
        // Update toggle text
        this.navToggle.querySelector('span').textContent = 'CLOSE';
    }
    
    collapseNavigation() {
        this.nav.classList.add('nav-hidden');
        this.navToggle.style.transform = 'translateY(-50%) rotate(0deg)';
        
        // Reset nav items
        this.navItems.forEach(item => {
            item.style.transform = 'translateX(20px) scale(0.8)';
            item.style.opacity = '0.5';
        });
        
        // Update toggle text
        this.navToggle.querySelector('span').textContent = 'MENU';
    }
    
    navigateToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (!section) return;
        
        // Smooth scroll to section
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // Update active state
        this.setActiveSection(sectionId);
        
        // Add navigation effect
        this.createNavigationEffect(sectionId);
        
        // Auto-collapse navigation on mobile
        if (window.innerWidth < 768) {
            setTimeout(() => this.collapseNavigation(), 1000);
        }
    }
    
    setActiveSection(sectionId) {
        this.currentSection = sectionId;
        
        // Update nav items
        this.navItems.forEach(item => {
            const itemSection = item.dataset.section;
            if (itemSection === sectionId) {
                item.classList.add('active');
                item.style.background = 'linear-gradient(45deg, rgba(0,255,255,0.4), rgba(255,0,255,0.4))';
                item.style.boxShadow = '0 0 20px rgba(0,255,255,0.6)';
            } else {
                item.classList.remove('active');
                item.style.background = '';
                item.style.boxShadow = '';
            }
        });
        
        // Update radar color based on section
        this.updateRadarColor(sectionId);
    }
    
    updateRadarColor(sectionId) {
        const colors = {
            'hero': '#00ffff',
            'iot-dashboard': '#39ff14',
            'robotics-showroom': '#ff00ff',
            'terminal-section': '#00ff80',
            'ai-sketch': '#ff6600',
            'robot-game': '#8a2be2'
        };
        
        const color = colors[sectionId] || '#00ffff';
        this.radarPulse.style.borderColor = color;
        this.radarPulse.style.boxShadow = `0 0 20px ${color}`;
    }
    
    animateNavItem(item, isHover) {
        if (isHover) {
            item.style.transform = 'translateX(-15px) scale(1.05)';
            item.style.background = 'linear-gradient(45deg, rgba(0,255,255,0.3), rgba(255,0,255,0.3))';
            
            // Create particle effect
            this.createParticleEffect(item);
        } else {
            if (!item.classList.contains('active')) {
                item.style.transform = 'translateX(0) scale(1)';
                item.style.background = '';
            }
        }
    }
    
    createParticleEffect(element) {
        const rect = element.getBoundingClientRect();
        const particles = [];
        
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                width: 3px;
                height: 3px;
                background: #00ffff;
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                animation: particleFloat 1s ease-out forwards;
            `;
            
            document.body.appendChild(particle);
            particles.push(particle);
            
            setTimeout(() => particle.remove(), 1000);
        }
    }
    
    createNavigationEffect(sectionId) {
        // Create a ripple effect from nav to section
        const section = document.getElementById(sectionId);
        const navRect = this.nav.getBoundingClientRect();
        const sectionRect = section.getBoundingClientRect();
        
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: fixed;
            left: ${navRect.left + navRect.width / 2}px;
            top: ${navRect.top + navRect.height / 2}px;
            width: 10px;
            height: 10px;
            background: radial-gradient(circle, #00ffff 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            animation: navigationRipple 1s ease-out forwards;
        `;
        
        document.body.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 1000);
    }
    
    handleKeyboardNavigation(e) {
        if (e.altKey) {
            switch(e.key) {
                case '1': this.navigateToSection('hero'); break;
                case '2': this.navigateToSection('iot-dashboard'); break;
                case '3': this.navigateToSection('robotics-showroom'); break;
                case '4': this.navigateToSection('terminal-section'); break;
                case '5': this.navigateToSection('ai-sketch'); break;
                case '6': this.navigateToSection('robot-game'); break;
                case 'm': this.toggleNavigation(); break;
            }
        }
        
        // Arrow key navigation
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            if (e.altKey) {
                e.preventDefault();
                const currentIndex = this.sections.indexOf(this.currentSection);
                let newIndex;
                
                if (e.key === 'ArrowUp') {
                    newIndex = currentIndex > 0 ? currentIndex - 1 : this.sections.length - 1;
                } else {
                    newIndex = currentIndex < this.sections.length - 1 ? currentIndex + 1 : 0;
                }
                
                this.navigateToSection(this.sections[newIndex]);
            }
        }
    }
    
    startRadarAnimation() {
        // Continuous radar sweep animation
        setInterval(() => {
            this.radarPulse.style.animation = 'none';
            setTimeout(() => {
                this.radarPulse.style.animation = 'radar-pulse 2s infinite';
            }, 50);
        }, 4000);
    }
    
    animateRadarPulse() {
        this.radarPulse.style.animation = 'none';
        this.radarPulse.style.transform = 'scale(1.5)';
        
        setTimeout(() => {
            this.radarPulse.style.animation = 'radar-pulse 2s infinite';
            this.radarPulse.style.transform = 'scale(1)';
        }, 200);
    }
    
    showNavAfterDelay() {
        // Show navigation after a short delay
        setTimeout(() => {
            this.nav.style.opacity = '1';
            this.nav.style.transform = 'translateY(-50%) translateX(0)';
        }, 2000);
    }
    
    // Public method to manually set active section
    setSection(sectionId) {
        this.setActiveSection(sectionId);
    }
    
    // Public method to show notification on nav
    showNotification(message, color = '#00ffff') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: absolute;
            right: 80px;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(0,0,0,0.9);
            color: ${color};
            padding: 10px 20px;
            border-radius: 20px;
            border: 1px solid ${color};
            box-shadow: 0 0 15px ${color}40;
            font-family: 'Orbitron', monospace;
            font-size: 0.8rem;
            white-space: nowrap;
            animation: slideInLeft 0.3s ease-out;
            z-index: 1001;
        `;
        notification.textContent = message;
        
        this.nav.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutLeft 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Add dynamic CSS animations
const navigationStyles = document.createElement('style');
navigationStyles.textContent = `
    @keyframes particleFloat {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-30px) scale(0.5);
        }
    }
    
    @keyframes navigationRipple {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        100% {
            transform: scale(20);
            opacity: 0;
        }
    }
    
    @keyframes slideInLeft {
        from {
            transform: translateY(-50%) translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateY(-50%) translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutLeft {
        from {
            transform: translateY(-50%) translateX(0);
            opacity: 1;
        }
        to {
            transform: translateY(-50%) translateX(100%);
            opacity: 0;
        }
    }
    
    /* Navigation initial state */
    #holographic-nav {
        opacity: 0;
        transform: translateY(-50%) translateX(200px);
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .nav-item {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        transform: translateX(20px) scale(0.8);
        opacity: 0.5;
    }
    
    .nav-item.active {
        transform: translateX(-10px) scale(1.05) !important;
    }
    
    /* Radar pulse enhanced animation */
    @keyframes radar-pulse {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        50% {
            transform: scale(1.5);
            opacity: 0.7;
        }
        100% {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    /* Responsive adjustments */
    @media (max-width: 768px) {
        #holographic-nav {
            right: 10px;
        }
        
        .nav-center {
            padding: 15px;
        }
        
        .nav-item {
            padding: 10px 15px;
            font-size: 0.8rem;
        }
        
        .nav-toggle {
            width: 50px;
            height: 50px;
            font-size: 0.6rem;
        }
    }
    
    /* Keyboard navigation hints */
    .nav-item::after {
        content: attr(data-key);
        position: absolute;
        right: -25px;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(0,0,0,0.8);
        color: #666;
        padding: 2px 6px;
        border-radius: 4px;
        font-size: 0.7rem;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    .nav-item:hover::after {
        opacity: 1;
    }
`;
document.head.appendChild(navigationStyles);

// Global navigation instance
let holographicNav;

// Initialize navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    holographicNav = new HolographicNavigation();
    
    // Add keyboard shortcut hints
    const navItems = document.querySelectorAll('.nav-item');
    const shortcuts = ['Alt+1', 'Alt+2', 'Alt+3', 'Alt+4', 'Alt+5', 'Alt+6'];
    navItems.forEach((item, index) => {
        if (shortcuts[index]) {
            item.dataset.key = shortcuts[index];
            item.title = `${item.textContent} (${shortcuts[index]})`;
        }
    });
    
    // Add global keyboard shortcut info
    const shortcutInfo = document.createElement('div');
    shortcutInfo.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: rgba(0,0,0,0.8);
        color: #666;
        padding: 10px 15px;
        border-radius: 10px;
        font-family: 'Rajdhani', sans-serif;
        font-size: 0.8rem;
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: 9999;
    `;
    shortcutInfo.innerHTML = `
        <strong>Keyboard Shortcuts:</strong><br>
        Alt + 1-6: Navigate sections<br>
        Alt + M: Toggle menu<br>
        Alt + ↑/↓: Previous/Next section
    `;
    
    document.body.appendChild(shortcutInfo);
    
    // Show shortcut info on Alt key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Alt') {
            shortcutInfo.style.opacity = '1';
        }
    });
    
    document.addEventListener('keyup', (e) => {
        if (e.key === 'Alt') {
            shortcutInfo.style.opacity = '0';
        }
    });
});