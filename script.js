// Features Data
const features = [
    {
        icon: "📅",
        title: "15 Day Comprehensive Training",
        description: "Complete driving course designed to build your confidence and skills from beginner to expert level"
    },
    {
        icon: "🛣️",
        title: "10 KM Daily Practice",
        description: "Extensive on-road practice every day to ensure you gain real-world driving experience"
    },
    {
        icon: "⏰",
        title: "Flexible Timings",
        description: "We work around your schedule with morning, afternoon, and evening slots available"
    },
    {
        icon: "✅",
        title: "Government Approved",
        description: "Sarkar Dwara Manyata Prapt - Fully certified and recognized driving school"
    },
    {
        icon: "👨‍🏫",
        title: "Expert Instructors",
        description: "Trained and experienced instructors who are patient and supportive with beginners"
    },
    {
        icon: "💪",
        title: "Build Confidence",
        description: "Our structured approach helps nervous beginners become confident, safe drivers"
    }
];

// Gallery Images Data (Using high-quality placeholder images)
const galleryImages = [
    {
        url: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=600&fit=crop&q=80",
        caption: "Professional Training Vehicles"
    },
    {
        url: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=600&fit=crop&q=80",
        caption: "Modern Driving School"
    },
    {
        url: "https://i.ibb.co/J0GKs8R/Global-Motor-Driving-Training-School-Google-Maps-page-0002.jpg?w=600&h=400&fit=crop",
        caption: "Expert Driving Instructors"
    },
    {
        url: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800&h=600&fit=crop&q=80",
        caption: "Safe Practice Routes"
    },
    {
        url: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&h=600&fit=crop&q=80",
        caption: "Hands-on Training"
    },
    {
        url: "https://media.gettyimages.com/id/2193615379/photo/woman-learning-to-drive-a-car-with-her-driving-instructor-next-to-her.jpg?s=612x612&w=0&k=20&c=czoXDIn8NqkX1wMeQvHCBSo2t1LCuMXAPIMf9w_-nH8=",
        caption: "Happy Students Learning"
    },
    {
        url: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&h=600&fit=crop&q=80",
        caption: "City Driving Practice"
    },
    {
        url: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&h=600&fit=crop&q=80",
        caption: "Well-Maintained Cars"
    },
    {
        url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop&q=80",
        caption: "Highway Driving Skills"
    }
];

// Reviews Data
const reviews = [
    {
        stars: 5,
        text: "I was very nervous about driving, but the instructors at Global Motor made me feel comfortable from day one. After 15 days, I can confidently drive anywhere in the city. Highly recommended for beginners!",
        name: "Priya Sharma"
    },
    {
        stars: 5,
        text: "Excellent training school! The daily 10 km practice really helped me gain confidence. The flexible timings worked perfectly with my office schedule. Very professional and patient instructors.",
        name: "Rahul Verma"
    },
    {
        stars: 5,
        text: "Best driving school in Moradabad! They focus on safety and confidence building. I learned everything from basic controls to highway driving in just 15 days. The government certification adds credibility.",
        name: "Anjali Singh"
    },
    {
        stars: 5,
        text: "Very helpful for beginners like me. The instructors are calm and explain everything clearly. The 10 km daily practice on real roads prepared me well for my license test. Great value for money!",
        name: "Amit Kumar"
    },
    {
        stars: 5,
        text: "I tried learning from my family but it was stressful. At Global Motor, the professional training made all the difference. In 15 days, I went from zero knowledge to driving confidently. Thank you!",
        name: "Neha Gupta"
    },
    {
        stars: 5,
        text: "Fantastic experience! The structured 15-day course with daily practice built my skills progressively. The instructors are patient and supportive. I got my license on the first attempt. Highly recommend!",
        name: "Vikram Jain"
    }
];

// Gallery pagination
let currentPage = 0;
const imagesPerPage = window.innerWidth < 768 ? 3 : 6;

// Mobile Menu Toggle
function setupMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navbar = document.getElementById('navbar');
    const navOverlay = document.getElementById('navOverlay');
    const navLinks = document.querySelectorAll('.nav-link');

    function toggleMenu() {
        mobileMenuToggle.classList.toggle('active');
        navbar.classList.toggle('active');
        navOverlay.classList.toggle('active');
        document.body.style.overflow = navbar.classList.contains('active') ? 'hidden' : '';
    }

    function closeMenu() {
        mobileMenuToggle.classList.remove('active');
        navbar.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    mobileMenuToggle.addEventListener('click', toggleMenu);
    navOverlay.addEventListener('click', closeMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                closeMenu();
            }
        });
    });

    // Close menu on window resize to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });
}

// Load Features
function loadFeatures() {
    const featuresGrid = document.getElementById('features-grid');
    featuresGrid.innerHTML = '';
    
    features.forEach((feature, index) => {
        const featureCard = document.createElement('div');
        featureCard.className = 'feature-card';
        featureCard.style.animationDelay = `${index * 0.1}s`;
        featureCard.innerHTML = `
            <div class="feature-icon">${feature.icon}</div>
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
        `;
        featuresGrid.appendChild(featureCard);
    });
}

// Load Gallery
function loadGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    galleryGrid.innerHTML = '';
    
    const itemsToShow = window.innerWidth < 768 ? 3 : 6;
    const start = currentPage * itemsToShow;
    const end = start + itemsToShow;
    const imagesToShow = galleryImages.slice(start, end);
    
    imagesToShow.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.style.animationDelay = `${index * 0.1}s`;
        galleryItem.innerHTML = `
            <img src="${image.url}" alt="${image.caption}" loading="lazy">
            <div class="gallery-caption">${image.caption}</div>
        `;
        galleryGrid.appendChild(galleryItem);
    });
    
    // Update button states
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = end >= galleryImages.length;
}

// Gallery Navigation
function nextGallery() {
    const itemsToShow = window.innerWidth < 768 ? 3 : 6;
    if ((currentPage + 1) * itemsToShow < galleryImages.length) {
        currentPage++;
        loadGallery();
        scrollToGallery();
    }
}

function prevGallery() {
    if (currentPage > 0) {
        currentPage--;
        loadGallery();
        scrollToGallery();
    }
}

function scrollToGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    galleryGrid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Load Reviews
function loadReviews() {
    const reviewsGrid = document.getElementById('reviews-grid');
    reviewsGrid.innerHTML = '';
    
    reviews.forEach((review, index) => {
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card';
        reviewCard.style.animationDelay = `${index * 0.1}s`;
        
        const starsHTML = '★'.repeat(review.stars);
        
        reviewCard.innerHTML = `
            <div class="stars">${starsHTML}</div>
            <p class="review-text">"${review.text}"</p>
            <p class="reviewer-name">- ${review.name}</p>
        `;
        reviewsGrid.appendChild(reviewCard);
    });
}

// Smooth Scrolling for Navigation Links
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offset = window.innerWidth <= 768 ? 0 : 60;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Scroll to Top Button
function setupScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Navbar Scroll Effect
function setupNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Active Navigation Highlight on Scroll
function setupActiveNavigation() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -50% 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Touch Gestures for Gallery
function setupTouchGestures() {
    const galleryGrid = document.getElementById('gallery-grid');
    let touchStartX = 0;
    let touchEndX = 0;
    
    galleryGrid.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    galleryGrid.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next
                nextGallery();
            } else {
                // Swipe right - prev
                prevGallery();
            }
        }
    }
}

// Lazy Loading Images
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        // Observe images after they're loaded
        setTimeout(() => {
            const images = document.querySelectorAll('img[loading="lazy"]');
            images.forEach(img => imageObserver.observe(img));
        }, 500);
    }
}

// Handle Window Resize
function handleResize() {
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            currentPage = 0;
            loadGallery();
        }, 250);
    });
}

// Prevent Zoom on Double Tap (iOS)
function preventDoubleTapZoom() {
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, { passive: false });
}

// Initialize All Functions
function init() {
    console.log('🚗 Global Motor Driving Training School - Initializing...');
    
    // Load content
    loadFeatures();
    loadGallery();
    loadReviews();
    
    // Setup interactions
    setupMobileMenu();
    setupSmoothScrolling();
    setupScrollToTop();
    setupNavbarScroll();
    setupActiveNavigation();
    setupTouchGestures();
    setupLazyLoading();
    handleResize();
    preventDoubleTapZoom();
    
    // Gallery Navigation Buttons
    document.getElementById('nextBtn').addEventListener('click', nextGallery);
    document.getElementById('prevBtn').addEventListener('click', prevGallery);
    
    console.log('✅ Website Loaded Successfully!');
    console.log('👨‍💻 Developed by Abhishek Saini');
    console.log('📱 Contact: +91 9084915638');
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Keyboard navigation for gallery (desktop)
document.addEventListener('keydown', (e) => {
    if (window.innerWidth > 768) {
        if (e.key === 'ArrowRight') {
            nextGallery();
        } else if (e.key === 'ArrowLeft') {
            prevGallery();
        }
    }
});

// Service Worker Registration (for PWA capability - optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment below to enable PWA features
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}