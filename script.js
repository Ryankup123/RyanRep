// Water In Space - Interactive JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all content sections and cards
    const elementsToAnimate = document.querySelectorAll(
        '.content-section, .feature-card, .celestial-body, .mission-card, .future-card'
    );
    
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

    // Enhanced celestial body interactions
    const celestialBodies = document.querySelectorAll('.celestial-body');
    celestialBodies.forEach(body => {
        const bodyImage = body.querySelector('.body-image');
        
        body.addEventListener('mouseenter', function() {
            // Add pulsing glow effect
            bodyImage.style.animation = 'pulse 1.5s ease-in-out infinite';
            
            // Add water glow class for water-bearing bodies
            const bodyType = this.dataset.body;
            if (['earth', 'europa', 'enceladus', 'mars'].includes(bodyType)) {
                bodyImage.classList.add('water-glow');
            }
        });
        
        body.addEventListener('mouseleave', function() {
            bodyImage.style.animation = '';
            bodyImage.classList.remove('water-glow');
        });

        // Click interaction for more details
        body.addEventListener('click', function() {
            const bodyType = this.dataset.body;
            showBodyDetails(bodyType, this);
        });
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        const stars = document.querySelector('.stars');
        
        if (heroContent && stars) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            stars.style.transform = `translateY(${scrolled * 0.3}px)`;
        }

        // Update navigation active state
        updateActiveNavLink();
    });

    // Function to update active navigation link based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('.content-section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Function to show celestial body details (expandable for future features)
    function showBodyDetails(bodyType, element) {
        const details = {
            earth: {
                title: "Earth - The Blue Planet",
                description: "Our home planet is 71% covered by liquid water oceans, containing 97% of all water on Earth. The remaining 3% is freshwater found in ice caps, glaciers, and underground aquifers.",
                waterFacts: [
                    "1.386 billion cubic kilometers of water",
                    "Average ocean depth: 3.68 km",
                    "Water cycle drives weather and climate"
                ]
            },
            mars: {
                title: "Mars - The Red Planet's Hidden Water",
                description: "Mars has significant water ice at its polar caps and subsurface deposits. Recent discoveries show seasonal water activity and ancient river valleys.",
                waterFacts: [
                    "Polar ice caps contain frozen CO₂ and water",
                    "Subsurface ice detected by radar",
                    "Evidence of ancient oceans and rivers"
                ]
            },
            europa: {
                title: "Europa - Ocean World",
                description: "Jupiter's moon Europa harbors a subsurface ocean beneath its icy crust, containing more water than all of Earth's oceans combined.",
                waterFacts: [
                    "Ocean depth: 60-150 km",
                    "Ice crust thickness: 15-25 km",
                    "Potential for microbial life"
                ]
            },
            enceladus: {
                title: "Enceladus - The Geyser Moon",
                description: "Saturn's moon Enceladus shoots water geysers from its south pole, indicating a subsurface ocean with hydrothermal activity.",
                waterFacts: [
                    "Water geysers reach 500 km high",
                    "Hydrothermal vents on ocean floor",
                    "Organic compounds detected in plumes"
                ]
            },
            titan: {
                title: "Titan - Methane Lakes and Hidden Ocean",
                description: "Saturn's largest moon has methane lakes on its surface and a subsurface water ocean beneath its thick atmosphere.",
                waterFacts: [
                    "Methane cycle similar to Earth's water cycle",
                    "Subsurface ocean 50-200 km deep",
                    "Complex organic chemistry"
                ]
            },
            comets: {
                title: "Comets - Cosmic Snowballs",
                description: "Comets are remnants from the early solar system, carrying water ice and organic compounds from the outer reaches of space.",
                waterFacts: [
                    "Up to 80% water ice by mass",
                    "May have delivered Earth's water",
                    "Preserve primordial solar system materials"
                ]
            }
        };

        const detail = details[bodyType];
        if (detail) {
            // Create a simple tooltip or modal effect
            showTooltip(element, detail);
        }
    }

    // Simple tooltip function
    function showTooltip(element, detail) {
        // Remove any existing tooltips
        const existingTooltip = document.querySelector('.body-tooltip');
        if (existingTooltip) {
            existingTooltip.remove();
        }

        const tooltip = document.createElement('div');
        tooltip.className = 'body-tooltip';
        tooltip.innerHTML = `
            <h4>${detail.title}</h4>
            <p>${detail.description}</p>
            <ul>
                ${detail.waterFacts.map(fact => `<li>${fact}</li>`).join('')}
            </ul>
        `;

        // Position tooltip
        const rect = element.getBoundingClientRect();
        tooltip.style.position = 'fixed';
        tooltip.style.top = `${rect.top - 10}px`;
        tooltip.style.left = `${rect.right + 20}px`;
        tooltip.style.background = 'rgba(0, 0, 0, 0.9)';
        tooltip.style.color = 'white';
        tooltip.style.padding = '1rem';
        tooltip.style.borderRadius = '10px';
        tooltip.style.border = '1px solid #40e0ff';
        tooltip.style.maxWidth = '300px';
        tooltip.style.zIndex = '1001';
        tooltip.style.fontSize = '0.9rem';
        tooltip.style.backdropFilter = 'blur(10px)';
        tooltip.style.animation = 'fadeIn 0.3s ease-out';

        document.body.appendChild(tooltip);

        // Remove tooltip after 5 seconds or on click elsewhere
        setTimeout(() => {
            if (tooltip.parentNode) {
                tooltip.remove();
            }
        }, 5000);

        document.addEventListener('click', function removeTooltip(e) {
            if (!tooltip.contains(e.target) && !element.contains(e.target)) {
                tooltip.remove();
                document.removeEventListener('click', removeTooltip);
            }
        });
    }

    // Add dynamic star field generation
    function createStarField() {
        const starsContainer = document.querySelector('.stars');
        const numStars = 100;
        
        for (let i = 0; i < numStars; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.position = 'absolute';
            star.style.width = Math.random() * 3 + 'px';
            star.style.height = star.style.width;
            star.style.backgroundColor = 'white';
            star.style.borderRadius = '50%';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.opacity = Math.random() * 0.8 + 0.2;
            star.style.animation = `twinkle ${Math.random() * 4 + 2}s ease-in-out infinite alternate`;
            
            starsContainer.appendChild(star);
        }
    }

    // Initialize star field
    createStarField();

    // Orbital animation state management for Design_5
    let orbitAnimationState = {
        isAnimating: false,
        currentRotation: 0,
        animationId: null,
        startTime: null
    };

    const bannerModel = document.querySelector('.banner-model');
    const orbitingContainer = document.querySelector('.orbiting-container');
    
    if (bannerModel && orbitingContainer) {
        // Remove CSS animation and handle with JavaScript
        orbitingContainer.style.animation = 'none';
        
        function updateOrbit(timestamp) {
            if (!orbitAnimationState.startTime) {
                orbitAnimationState.startTime = timestamp;
            }
            
            const elapsed = timestamp - orbitAnimationState.startTime;
            const rotationSpeed = 360 / 15000; // 360 degrees in 15 seconds
            orbitAnimationState.currentRotation += rotationSpeed * 16.67; // ~60fps
            
            orbitingContainer.style.transform = `translate(-50%, -50%) rotate(${orbitAnimationState.currentRotation}deg)`;
            
            if (orbitAnimationState.isAnimating) {
                orbitAnimationState.animationId = requestAnimationFrame(updateOrbit);
            }
            
            orbitAnimationState.startTime = timestamp;
        }
        
        bannerModel.addEventListener('mouseenter', function() {
            if (!orbitAnimationState.isAnimating) {
                orbitAnimationState.isAnimating = true;
                orbitAnimationState.startTime = null;
                orbitAnimationState.animationId = requestAnimationFrame(updateOrbit);
            }
        });
        
        bannerModel.addEventListener('mouseleave', function() {
            orbitAnimationState.isAnimating = false;
            if (orbitAnimationState.animationId) {
                cancelAnimationFrame(orbitAnimationState.animationId);
            }
        });
    }

    // Search functionality
    const searchBar = document.getElementById('searchBar');
    const searchBtn = document.getElementById('searchBtn');
    const sections = [
        { name: 'Why Water Matters', id: '#why-water', keywords: ['water', 'life', 'essential', 'biology', 'survival'] },
        { name: 'Where We Find Water', id: '#where-water', keywords: ['location', 'planets', 'moons', 'space', 'solar system', 'europa', 'mars'] },
        { name: 'Discoveries & Missions', id: '#discoveries', keywords: ['nasa', 'missions', 'exploration', 'discovery', 'spacecraft', 'research'] },
        { name: 'Questions', id: '#questions', keywords: ['faq', 'answers', 'astrobiology', 'cosmology', 'science'] }
    ];

    function performSearch(query) {
        if (!query.trim()) return;
        
        const lowerQuery = query.toLowerCase();
        const matchedSection = sections.find(section => 
            section.name.toLowerCase().includes(lowerQuery) ||
            section.keywords.some(keyword => keyword.includes(lowerQuery))
        );

        if (matchedSection) {
            const targetSection = document.querySelector(matchedSection.id);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Clear search bar after successful search
                searchBar.value = '';
                
                // Visual feedback
                searchBar.style.borderColor = 'rgba(64, 224, 255, 0.8)';
                setTimeout(() => {
                    searchBar.style.borderColor = '';
                }, 1000);
            }
        } else {
            // No match found - visual feedback
            searchBar.style.borderColor = 'rgba(255, 100, 100, 0.8)';
            setTimeout(() => {
                searchBar.style.borderColor = '';
            }, 1000);
        }
    }

    // Search button click
    searchBtn.addEventListener('click', () => {
        performSearch(searchBar.value);
    });

    // Search on Enter key
    searchBar.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(searchBar.value);
        }
    });

    // Add water ripple effect on hero title click
    const heroTitle = document.querySelector('.hero-title');
    heroTitle.addEventListener('click', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'shimmer 3s ease-in-out infinite, ripple 1s ease-out';
        }, 10);
    });

    // Typing effect for hero subtitle (optional enhancement)
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Initialize typing effect after page load
    setTimeout(() => {
        const subtitle = document.querySelector('.hero-subtitle');
        const originalText = subtitle.textContent;
        typeWriter(subtitle, originalText, 80);
    }, 2000);

});

// Add CSS for additional animations via JavaScript
const additionalStyles = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes ripple {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .nav-link.active {
        color: #40e0ff !important;
    }
    
    .nav-link.active::after {
        width: 100% !important;
    }
    
    .body-tooltip h4 {
        color: #40e0ff;
        margin-bottom: 0.5rem;
        font-family: 'Orbitron', monospace;
    }
    
    .body-tooltip ul {
        margin-top: 0.5rem;
        padding-left: 1rem;
    }
    
    .body-tooltip li {
        margin-bottom: 0.3rem;
        color: rgba(255, 255, 255, 0.9);
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
