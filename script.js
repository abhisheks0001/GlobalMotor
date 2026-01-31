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

// Gallery Images Data (Using placeholder images from various sources)
const galleryImages = [
    {
        url: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&h=400&fit=crop",
        caption: "Professional Training Vehicles"
    },
    {
        url: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&h=400&fit=crop",
        caption: "Modern Driving School"
    },
    {
        url: "https://i.ibb.co/J0GKs8R/Global-Motor-Driving-Training-School-Google-Maps-page-0002.jpg?w=600&h=400&fit=crop",
        caption: "Expert Driving Instructors"
    },
    {
        url: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=600&h=400&fit=crop",
        caption: "Safe Practice Routes"
    },
    {
        url: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600&h=400&fit=crop",
        caption: "Hands-on Training"
    },
    {
        url: "https://media.gettyimages.com/id/2193615379/photo/woman-learning-to-drive-a-car-with-her-driving-instructor-next-to-her.jpg?s=612x612&w=0&k=20&c=czoXDIn8NqkX1wMeQvHCBSo2t1LCuMXAPIMf9w_-nH8=",
        caption: "Happy Students Learning"
    },
    {
        url: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&h=400&fit=crop",
        caption: "City Driving Practice"
    },
    {
        url: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&h=400&fit=crop",
        caption: "Well-Maintained Cars"
    },
    {
        url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop",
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
const imagesPerPage = 6;

// Load Features
function loadFeatures() {
    const featuresGrid = document.getElementById('features-grid');
    
    features.forEach((feature) => {
        const featureCard = document.createElement('div');
        featureCard.className = 'feature-card';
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
    
    const start = currentPage * imagesPerPage;
    const end = start + imagesPerPage;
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
    document.getElementById('prevBtn').disabled = currentPage === 0;
    document.getElementById('nextBtn').disabled = end >= galleryImages.length;
}

// Gallery Navigation
function nextGallery() {
    if ((currentPage + 1) * imagesPerPage < galleryImages.length) {
        currentPage++;
        loadGallery();
    }
}

function prevGallery() {
    if (currentPage > 0) {
        currentPage--;
        loadGallery();
    }
}

// Load Reviews
function loadReviews() {
    const reviewsGrid = document.getElementById('reviews-grid');
    
    reviews.forEach((review) => {
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card';
        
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
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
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

// Intersection Observer for Animations
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Active Navigation Highlight on Scroll
function setupActiveNavigation() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Map Interaction
function setupMapInteraction() {
    const mapContainer = document.getElementById('map-container');
    const iframe = mapContainer.querySelector('iframe');
    
    // Prevent scrolling zoom on map
    mapContainer.addEventListener('click', function() {
        iframe.style.pointerEvents = 'auto';
    });
    
    mapContainer.addEventListener('mouseleave', function() {
        iframe.style.pointerEvents = 'none';
    });
}

// Initialize All Functions
function init() {
    loadFeatures();
    loadGallery();
    loadReviews();
    setupSmoothScrolling();
    setupScrollToTop();
    setupNavbarScroll();
    setupIntersectionObserver();
    setupActiveNavigation();
    setupMapInteraction();
    
    // Gallery Navigation Buttons
    document.getElementById('nextBtn').addEventListener('click', nextGallery);
    document.getElementById('prevBtn').addEventListener('click', prevGallery);
    
    console.log('Global Motor Driving Training School - Website Loaded Successfully!');
    console.log('Developed by Abhishek Saini');
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Add keyboard navigation for gallery
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        nextGallery();
    } else if (e.key === 'ArrowLeft') {
        prevGallery();
    }
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    // Observe all images after they're loaded
    setTimeout(() => {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => imageObserver.observe(img));
    }, 500);
}