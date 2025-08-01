// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const musicToggle = document.getElementById('music-toggle');
const backgroundMusic = document.getElementById('background-music');
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const likeBtns = document.querySelectorAll('.like-btn');

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize all app functions
function initializeApp() {
    setupNavigation();
    calculateDaysTogether();
    setupGalleryFilter();
    setupLikeButtons();
    setupMusicPlayer();
    setupScrollAnimations();
    setupSmoothScrolling();
    addLoadingAnimations();
}

// Navigation Functions
function setupNavigation() {
    // Mobile menu toggle
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            closeMobileMenu();
        }
    });

    // Navbar background on scroll
    window.addEventListener('scroll', handleNavbarScroll);
}

function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(250, 247, 240, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(114, 47, 55, 0.1)';
    } else {
        navbar.style.background = 'rgba(250, 247, 240, 0.95)';
        navbar.style.boxShadow = 'none';
    }
}

// Calculate days together
function calculateDaysTogether() {
    const startDate = new Date('2025-05-29'); // Updated to your date
    const today = new Date();
    const timeDifference = today.getTime() - startDate.getTime();
    const daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));
    
    const daysElement = document.getElementById('days-together');
    if (daysElement) {
        animateNumber(daysElement, Math.max(daysDifference, 0)); // Ensure positive number
    }
}

function animateNumber(element, finalNumber) {
    let currentNumber = 0;
    const increment = finalNumber / 50; // Adjust speed here
    
    const timer = setInterval(() => {
        currentNumber += increment;
        if (currentNumber >= finalNumber) {
            currentNumber = finalNumber;
            clearInterval(timer);
        }
        element.textContent = Math.floor(currentNumber);
    }, 30);
}

// Gallery Filter Functions
function setupGalleryFilter() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            filterGallery(filterValue);
        });
    });
}

function filterGallery(filter) {
    galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            item.classList.remove('hidden');
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 10);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
                item.style.display = 'none';
                item.classList.add('hidden');
            }, 300);
        }
    });
}

// Like Button Functions
function setupLikeButtons() {
    likeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleLike(btn);
        });
    });
}

function toggleLike(btn) {
    if (btn.classList.contains('fas')) {
        btn.classList.remove('fas');
        btn.classList.add('far');
        btn.style.color = 'white';
    } else {
        btn.classList.remove('far');
        btn.classList.add('fas');
        btn.style.color = '#F8BBD9';
        
        // Create heart animation
        createHeartAnimation(btn);
    }
}

function createHeartAnimation(element) {
    const heart = document.createElement('i');
    heart.className = 'fas fa-heart';
    heart.style.position = 'absolute';
    heart.style.color = '#F8BBD9';
    heart.style.fontSize = '1.5rem';
    heart.style.pointerEvents = 'none';
    heart.style.animation = 'heartFloat 2s ease-out forwards';
    
    const rect = element.getBoundingClientRect();
    heart.style.left = rect.left + 'px';
    heart.style.top = rect.top + 'px';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 2000);
}

// Add heart float animation to CSS dynamically
const heartFloatAnimation = `
@keyframes heartFloat {
    0% {
        opacity: 1;
        transform: scale(1) translateY(0);
    }
    100% {
        opacity: 0;
        transform: scale(1.5) translateY(-50px);
    }
}
`;

const style = document.createElement('style');
style.textContent = heartFloatAnimation;
document.head.appendChild(style);

// Music Player Functions
function setupMusicPlayer() {
    if (musicToggle && backgroundMusic) {
        musicToggle.addEventListener('click', toggleMusic);
        
        // Set initial volume
        backgroundMusic.volume = 0.3;
    }
}

function toggleMusic() {
    if (backgroundMusic.paused) {
        backgroundMusic.play()
            .then(() => {
                musicToggle.classList.add('playing');
                musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
            })
            .catch((error) => {
                console.log('Audio play failed:', error);
            });
    } else {
        backgroundMusic.pause();
        musicToggle.classList.remove('playing');
        musicToggle.innerHTML = '<i class="fas fa-music"></i>';
    }
}

// Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loading');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.story-card, .gallery-item, .timeline-item, .letter-card, .bucket-item');
    animateElements.forEach(el => observer.observe(el));
}

// Smooth Scrolling for Navigation
function setupSmoothScrolling() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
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
}

// Scroll to section function (used by CTA button)
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Add loading animations with stagger effect
function addLoadingAnimations() {
    const elements = document.querySelectorAll('.story-card, .gallery-item, .timeline-item, .letter-card, .bucket-item');
    
    elements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
}

// Gallery lightbox functionality
function setupGalleryLightbox() {
    const galleryImages = document.querySelectorAll('.gallery-item img');
    
    galleryImages.forEach(img => {
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            openLightbox(img.src, img.alt);
        });
    });
}

function openLightbox(src, alt) {
    // Create lightbox overlay
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-overlay';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <img src="${src}" alt="${alt}">
            <button class="lightbox-close">&times;</button>
            <div class="lightbox-caption">${alt}</div>
        </div>
    `;
    
    // Add lightbox styles
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const content = lightbox.querySelector('.lightbox-content');
    content.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
        text-align: center;
    `;
    
    const img = lightbox.querySelector('img');
    img.style.cssText = `
        max-width: 100%;
        max-height: 80vh;
        object-fit: contain;
        border-radius: 10px;
    `;
    
    const closeBtn = lightbox.querySelector('.lightbox-close');
    closeBtn.style.cssText = `
        position: absolute;
        top: -40px;
        right: -40px;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const caption = lightbox.querySelector('.lightbox-caption');
    caption.style.cssText = `
        color: white;
        margin-top: 1rem;
        font-size: 1.1rem;
    `;
    
    document.body.appendChild(lightbox);
    
    // Fade in
    setTimeout(() => {
        lightbox.style.opacity = '1';
    }, 10);
    
    // Close functionality
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Close with escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    };
    document.addEventListener('keydown', handleEscape);
    
    function closeLightbox() {
        lightbox.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(lightbox);
            document.removeEventListener('keydown', handleEscape);
        }, 300);
    }
}

// Typewriter effect for hero title
function typewriterEffect(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Parallax effect for hero section
function setupParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-hearts i');
        
        parallaxElements.forEach((el, index) => {
            const speed = 0.5 + (index * 0.1);
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    setupGalleryLightbox();
    setupParallaxEffect();
    
    // Initialize typewriter effect for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typewriterEffect(heroTitle, originalText, 150);
        }, 1000);
    }
});

// Contact form functionality (if you add a contact form later)
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const message = formData.get('message');
            const name = formData.get('name');
            
            // Simple validation
            if (!message || !name) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Thank you for your message! ❤️', 'success');
            contactForm.reset();
        });
    }
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        border-radius: 5px;
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Countdown timer functionality
function setupCountdownTimer() {
    const nextAnniversary = new Date('2025-01-15'); // Change to your next anniversary
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = nextAnniversary.getTime() - now;
        
        if (distance > 0) {
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            const countdownElement = document.getElementById('countdown-timer');
            if (countdownElement) {
                countdownElement.innerHTML = `
                    <div class="countdown-item">
                        <span class="countdown-number">${days}</span>
                        <span class="countdown-label">Days</span>
                    </div>
                    <div class="countdown-item">
                        <span class="countdown-number">${hours}</span>
                        <span class="countdown-label">Hours</span>
                    </div>
                    <div class="countdown-item">
                        <span class="countdown-number">${minutes}</span>
                        <span class="countdown-label">Minutes</span>
                    </div>
                    <div class="countdown-item">
                        <span class="countdown-number">${seconds}</span>
                        <span class="countdown-label">Seconds</span>
                    </div>
                `;
            }
        }
    }
    
    // Update countdown every second
    setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call
}

// Photo upload functionality (for dynamic content)
function setupPhotoUpload() {
    const uploadButton = document.getElementById('photo-upload');
    const fileInput = document.getElementById('photo-input');
    
    if (uploadButton && fileInput) {
        uploadButton.addEventListener('click', () => {
            fileInput.click();
        });
        
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const heroPhoto = document.getElementById('hero-photo');
                    if (heroPhoto) {
                        heroPhoto.src = e.target.result;
                        showNotification('Photo updated successfully! ❤️', 'success');
                    }
                };
                reader.readAsDataURL(file);
            } else {
                showNotification('Please select a valid image file', 'error');
            }
        });
    }
}

// Memory game functionality
function setupMemoryGame() {
    const memoryCards = document.querySelectorAll('.memory-card');
    let hasFlippedCard = false;
    let lockBoard = false;
    let firstCard, secondCard;
    
    function flipCard() {
        if (lockBoard) return;
        if (this === firstCard) return;
        
        this.classList.add('flip');
        
        if (!hasFlippedCard) {
            hasFlippedCard = true;
            firstCard = this;
            return;
        }
        
        secondCard = this;
        checkForMatch();
    }
    
    function checkForMatch() {
        let isMatch = firstCard.dataset.framework === secondCard.dataset.framework;
        isMatch ? disableCards() : unflipCards();
    }
    
    function disableCards() {
        firstCard.removeEventListener('click', flipCard);
        secondCard.removeEventListener('click', flipCard);
        resetBoard();
    }
    
    function unflipCards() {
        lockBoard = true;
        setTimeout(() => {
            firstCard.classList.remove('flip');
            secondCard.classList.remove('flip');
            resetBoard();
        }, 1500);
    }
    
    function resetBoard() {
        [hasFlippedCard, lockBoard] = [false, false];
        [firstCard, secondCard] = [null, null];
    }
    
    memoryCards.forEach(card => card.addEventListener('click', flipCard));
}

// Quote rotator functionality
function setupQuoteRotator() {
    const quotes = [
        {
            text: "In all the world, there is no heart for me like yours.",
            author: "Maya Angelou"
        },
        {
            text: "You are my today and all of my tomorrows.",
            author: "Leo Christopher"
        },
        {
            text: "I love you not only for what you are, but for what I am when I am with you.",
            author: "Elizabeth Barrett Browning"
        },
        {
            text: "Every love story is beautiful, but ours is my favorite.",
            author: "Unknown"
        }
    ];
    
    const quoteElement = document.querySelector('.rotating-quote');
    const authorElement = document.querySelector('.quote-author');
    
    if (quoteElement && authorElement) {
        let currentQuoteIndex = 0;
        
        function rotateQuote() {
            quoteElement.style.opacity = '0';
            authorElement.style.opacity = '0';
            
            setTimeout(() => {
                const currentQuote = quotes[currentQuoteIndex];
                quoteElement.textContent = `"${currentQuote.text}"`;
                authorElement.textContent = `- ${currentQuote.author}`;
                
                quoteElement.style.opacity = '1';
                authorElement.style.opacity = '1';
                
                currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
            }, 500);
        }
        
        // Rotate quote every 5 seconds
        setInterval(rotateQuote, 5000);
    }
}

// Weather widget functionality
function setupWeatherWidget() {
    const weatherWidget = document.getElementById('weather-widget');
    
    if (weatherWidget && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            
            // Note: You'll need to get a free API key from OpenWeatherMap
            // const apiKey = 'YOUR_API_KEY';
            // const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
            
            // For demo purposes, showing static weather
            weatherWidget.innerHTML = `
                <div class="weather-info">
                    <i class="fas fa-sun weather-icon"></i>
                    <div class="weather-details">
                        <span class="temperature">25°C</span>
                        <span class="weather-desc">Perfect day for love</span>
                    </div>
                </div>
            `;
        });
    }
}

// Social sharing functionality
function setupSocialSharing() {
    const shareButtons = document.querySelectorAll('.share-btn');
    
    shareButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const platform = btn.dataset.platform;
            const url = encodeURIComponent(window.location.href);
            const text = encodeURIComponent('Check out our beautiful love story! ❤️');
            
            let shareUrl = '';
            
            switch(platform) {
                case 'facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                    break;
                case 'twitter':
                    shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
                    break;
                case 'whatsapp':
                    shareUrl = `https://wa.me/?text=${text}%20${url}`;
                    break;
                case 'telegram':
                    shareUrl = `https://t.me/share/url?url=${url}&text=${text}`;
                    break;
            }
            
            if (shareUrl) {
                window.open(shareUrl, '_blank', 'width=600,height=400');
            }
        });
    });
}

// Print functionality
function setupPrintFeature() {
    const printBtn = document.getElementById('print-btn');
    
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            // Hide elements that shouldn't be printed
            const hideElements = document.querySelectorAll('.navbar, .music-player, .print-btn');
            hideElements.forEach(el => el.style.display = 'none');
            
            window.print();
            
            // Show elements again after printing
            hideElements.forEach(el => el.style.display = '');
        });
    }
}

// Dark mode toggle
function setupDarkMode() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;
    
    // Check for saved dark mode preference
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        body.classList.add('dark-mode');
    }
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const isDark = body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isDark);
            
            // Update toggle icon
            const icon = darkModeToggle.querySelector('i');
            icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        });
    }
}

// Particle effect for special moments
function createParticleEffect(element, particleType = 'heart') {
    const particles = [];
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.innerHTML = particleType === 'heart' ? '❤️' : '✨';
        
        particle.style.cssText = `
            position: absolute;
            pointer-events: none;
            font-size: ${Math.random() * 20 + 10}px;
            opacity: ${Math.random() * 0.5 + 0.5};
            animation: particleFloat ${Math.random() * 3 + 2}s ease-out forwards;
        `;
        
        const rect = element.getBoundingClientRect();
        particle.style.left = rect.left + Math.random() * rect.width + 'px';
        particle.style.top = rect.top + Math.random() * rect.height + 'px';
        
        document.body.appendChild(particle);
        particles.push(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 5000);
    }
}

// Add particle animation CSS
const particleAnimation = `
@keyframes particleFloat {
    0% {
        transform: translateY(0) scale(1);
        opacity: 1;
    }
    100% {
        transform: translateY(-100px) scale(1.5);
        opacity: 0;
    }
}
`;

const particleStyle = document.createElement('style');
particleStyle.textContent = particleAnimation;
document.head.appendChild(particleStyle);

// Voice message functionality
function setupVoiceMessages() {
    const voiceButtons = document.querySelectorAll('.voice-btn');
    
    voiceButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const message = btn.dataset.message;
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(message);
                utterance.rate = 0.8;
                utterance.pitch = 1.2;
                utterance.volume = 0.8;
                
                // Try to use a female voice if available
                const voices = speechSynthesis.getVoices();
                const femaleVoice = voices.find(voice => 
                    voice.name.toLowerCase().includes('female') || 
                    voice.name.toLowerCase().includes('woman')
                );
                
                if (femaleVoice) {
                    utterance.voice = femaleVoice;
                }
                
                speechSynthesis.speak(utterance);
                
                // Visual feedback
                btn.classList.add('speaking');
                utterance.onend = () => {
                    btn.classList.remove('speaking');
                };
            } else {
                showNotification('Voice messages not supported in this browser', 'error');
            }
        });
    });
}

// Initialize all additional features
document.addEventListener('DOMContentLoaded', function() {
    setupContactForm();
    setupCountdownTimer();
    setupPhotoUpload();
    setupMemoryGame();
    setupQuoteRotator();
    setupWeatherWidget();
    setupSocialSharing();
    setupPrintFeature();
    setupDarkMode();
    setupVoiceMessages();
});

// Special date notifications
function checkSpecialDates() {
    const today = new Date();
    const specialDates = [
        { date: '01-15', message: 'Happy Anniversary! ❤️' },
        { date: '02-14', message: 'Happy Valentine\'s Day! 💕' },
        { date: '12-25', message: 'Merry Christmas, my love! 🎄' }
    ];
    
    const todayString = String(today.getMonth() + 1).padStart(2, '0') + '-' + 
                       String(today.getDate()).padStart(2, '0');
    
    const specialDate = specialDates.find(date => date.date === todayString);
    
    if (specialDate) {
        setTimeout(() => {
            showNotification(specialDate.message, 'success');
            createParticleEffect(document.body, 'heart');
        }, 2000);
    }
}

// Initialize special date check
document.addEventListener('DOMContentLoaded', checkSpecialDates);

// Performance optimization
function optimizeImages() {
    const images = document.querySelectorAll('img');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            if (img.dataset.src) {
                imageObserver.observe(img);
            }
        });
    }
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', optimizeImages);

// Export functions for global access
window.scrollToSection = scrollToSection;
window.createParticleEffect = createParticleEffect;
window.showNotification = showNotification;