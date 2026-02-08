// SONAM 3D Website - Complete JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // CUSTOM CURSOR
    // ========================================
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (cursor && cursorFollower) {
        document.addEventListener('mousemove', function(e) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Follower with delay
            setTimeout(function() {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 100);
        });
        
        // Cursor hover effect
        const interactiveElements = document.querySelectorAll('a, button, .gallery-item, .carousel-item');
        interactiveElements.forEach(function(el) {
            el.addEventListener('mouseenter', function() {
                cursor.classList.add('active');
            });
            el.addEventListener('mouseleave', function() {
                cursor.classList.remove('active');
            });
        });
    }
    
    // ========================================
    // MOUSE TRAIL EFFECT
    // ========================================
    const trailContainer = document.getElementById('trailContainer');
    
    if (trailContainer) {
        document.addEventListener('mousemove', function(e) {
            createTrailDot(e.clientX, e.clientY);
        });
        
        function createTrailDot(x, y) {
            const dot = document.createElement('div');
            dot.className = 'trail-dot';
            dot.style.left = x + 'px';
            dot.style.top = y + 'px';
            trailContainer.appendChild(dot);
            
            // Remove dot after animation
            setTimeout(function() {
                dot.remove();
            }, 500);
        }
    }
    
    // ========================================
    // SCROLL PROGRESS BAR
    // ========================================
    const progressBar = document.querySelector('.progress-bar');
    
    if (progressBar) {
        window.addEventListener('scroll', function() {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight - windowHeight;
            const scrolled = window.scrollY;
            const progress = (scrolled / documentHeight) * 100;
            progressBar.style.width = progress + '%';
        });
    }
    
    // ========================================
    // 3D TILT EFFECT
    // ========================================
    const tiltCards = document.querySelectorAll('[data-tilt]');
    
    tiltCards.forEach(function(card) {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });
    
    // ========================================
    // GALLERY TILT CARDS
    // ========================================
    const tiltGalleryCards = document.querySelectorAll('.tilt-card');
    
    tiltGalleryCards.forEach(function(card) {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            
            card.querySelector('.card-container').style.transform = 
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', function() {
            card.querySelector('.card-container').style.transform = 
                'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });
    
    // ========================================
    // 3D CAROUSEL
    // ========================================
    const carousel = document.getElementById('carousel');
    const carouselItems = document.querySelectorAll('.carousel-item');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let currentIndex = 2;
    let isAnimating = false;
    
    function updateCarousel() {
        if (isAnimating) return;
        isAnimating = true;
        
        carouselItems.forEach(function(item, index) {
            item.classList.remove('active', 'prev', 'next', 'far-prev', 'far-next');
            
            const diff = index - currentIndex;
            
            if (diff === 0) {
                item.classList.add('active');
            } else if (diff === -1) {
                item.classList.add('prev');
            } else if (diff === 1) {
                item.classList.add('next');
            } else if (diff <= -2) {
                item.classList.add('far-prev');
            } else if (diff >= 2) {
                item.classList.add('far-next');
            }
        });
        
        setTimeout(function() {
            isAnimating = false;
        }, 800);
    }
    
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', function() {
            currentIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length;
            updateCarousel();
        });
        
        nextBtn.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % carouselItems.length;
            updateCarousel();
        });
        
        // Auto-rotate carousel
        setInterval(function() {
            currentIndex = (currentIndex + 1) % carouselItems.length;
            updateCarousel();
        }, 5000);
    }
    
    // Initialize carousel
    updateCarousel();
    
    // ========================================
    // LIGHTBOX
    // ========================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    const galleryItems = document.querySelectorAll('.gallery-item, .carousel-item');
    let currentRotation = 0;
    let currentZoom = 1;
    
    galleryItems.forEach(function(item) {
        const img = item.querySelector('img');
        if (img) {
            item.addEventListener('click', function() {
                lightboxImage.src = img.src;
                lightbox.classList.add('active');
                currentRotation = 0;
                currentZoom = 1;
                lightboxImage.style.transform = 'rotate(0deg) scale(1)';
            });
        }
    });
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', function() {
            lightbox.classList.remove('active');
        });
    }
    
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });
        
        // Lightbox controls
        const rotateLeft = document.getElementById('rotateLeft');
        const rotateRight = document.getElementById('rotateRight');
        const zoomIn = document.getElementById('zoomIn');
        const zoomOut = document.getElementById('zoomOut');
        
        if (rotateLeft) {
            rotateLeft.addEventListener('click', function() {
                currentRotation -= 90;
                lightboxImage.style.transform = 'rotate(' + currentRotation + 'deg) scale(' + currentZoom + ')';
            });
        }
        
        if (rotateRight) {
            rotateRight.addEventListener('click', function() {
                currentRotation += 90;
                lightboxImage.style.transform = 'rotate(' + currentRotation + 'deg) scale(' + currentZoom + ')';
            });
        }
        
        if (zoomIn) {
            zoomIn.addEventListener('click', function() {
                currentZoom = Math.min(currentZoom + 0.2, 3);
                lightboxImage.style.transform = 'rotate(' + currentRotation + 'deg) scale(' + currentZoom + ')';
            });
        }
        
        if (zoomOut) {
            zoomOut.addEventListener('click', function() {
                currentZoom = Math.max(currentZoom - 0.2, 0.5);
                lightboxImage.style.transform = 'rotate(' + currentRotation + 'deg) scale(' + currentZoom + ')';
            });
        }
    }
    
    // ========================================
    // SMOOTH SCROLL NAVIGATION
    // ========================================
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========================================
    // SCROLL ANIMATIONS
    // ========================================
    const animatedElements = document.querySelectorAll('.gallery-item, .about-content, .contact-form, .stat-item');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(function(el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // ========================================
    // COUNTER ANIMATION
    // ========================================
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const target = entry.target;
                const count = parseInt(target.getAttribute('data-count'));
                animateCounter(target, count);
                counterObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(function(num) {
        counterObserver.observe(num);
    });
    
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 100;
        const duration = 2000;
        const stepTime = duration / 100;
        
        const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, stepTime);
    }
    
    // ========================================
    // MAGNETIC HOVER EFFECT
    // ========================================
    const magneticBtns = document.querySelectorAll('.btn, .submit-btn');
    
    magneticBtns.forEach(function(btn) {
        btn.addEventListener('mousemove', function(e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = 'translate(' + (x * 0.3) + 'px, ' + (y * 0.3) + 'px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            btn.style.transform = 'translate(0, 0)';
        });
    });
    
    // ========================================
    // PARTICLE EFFECTS
    // ========================================
    const particlesContainer = document.getElementById('particles');
    
    if (particlesContainer) {
        function createParticle() {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 10 + 5) + 's';
            particlesContainer.appendChild(particle);
            
            setTimeout(function() {
                particle.remove();
            }, 15000);
        }
        
        // Create particles periodically
        setInterval(createParticle, 500);
    }
    
    // ========================================
    // PARALLAX SCROLLING
    // ========================================
    const parallaxElements = document.querySelectorAll('.gradient-circle, .floating-card');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.scrollY;
        
        parallaxElements.forEach(function(el, index) {
            const speed = 0.1 * (index + 1);
            el.style.transform = 'translateY(' + (scrolled * speed) + 'px)';
        });
    });
    
    // ========================================
    // FORM VALIDATION & SUBMISSION
    // ========================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Simple validation
            if (name && email && message) {
                // Show success message
                const submitBtn = contactForm.querySelector('.submit-btn');
                submitBtn.innerHTML = '<span>Message Sent!</span>';
                submitBtn.style.background = 'linear-gradient(135deg, #00ff88, #00cc6a)';
                
                // Reset form
                setTimeout(function() {
                    contactForm.reset();
                    submitBtn.innerHTML = '<span>Send Message</span>';
                    submitBtn.style.background = 'linear-gradient(135deg, var(--neon-blue), var(--neon-purple))';
                }, 3000);
            }
        });
    }
    
    // ========================================
    // KEYBOARD NAVIGATION
    // ========================================
    document.addEventListener('keydown', function(e) {
        // ESC to close lightbox
        if (e.key === 'Escape' && lightbox) {
            lightbox.classList.remove('active');
        }
        
        // Arrow keys for carousel
        if (e.key === 'ArrowLeft' && prevBtn) {
            currentIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length;
            updateCarousel();
        }
        
        if (e.key === 'ArrowRight' && nextBtn) {
            currentIndex = (currentIndex + 1) % carouselItems.length;
            updateCarousel();
        }
    });
    
    // ========================================
    // TOUCH SUPPORT FOR CAROUSEL
    // ========================================
    let touchStartX = 0;
    let touchEndX = 0;
    
    if (carousel) {
        carousel.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        carousel.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
        
        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swipe left - next
                    currentIndex = (currentIndex + 1) % carouselItems.length;
                } else {
                    // Swipe right - prev
                    currentIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length;
                }
                updateCarousel();
            }
        }
    }
    
    // ========================================
    // 3D CUBE ROTATION
    // ========================================
    const cubeWrappers = document.querySelectorAll('.cube-wrapper');
    const autoRotateBtn = document.getElementById('autoRotate');
    const stopRotateBtn = document.getElementById('stopRotate');
    const cubes = document.querySelectorAll('.cube');
    let isAutoRotating = true;
    let rotationX = -30;
    let rotationY = 45;
    let isDragging = false;
    let previousMouseX = 0;
    let previousMouseY = 0;
    
    cubeWrappers.forEach(function(wrapper, index) {
        let startX, startY;
        
        wrapper.addEventListener('mousedown', function(e) {
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            previousMouseX = e.clientX;
            previousMouseY = e.clientY;
            
            // Pause auto rotation while dragging
            cubes[index].style.animationPlayState = 'paused';
        });
        
        wrapper.addEventListener('mousemove', function(e) {
            if (!isDragging) return;
            
            const deltaX = e.clientX - previousMouseX;
            const deltaY = e.clientY - previousMouseY;
            
            rotationY += deltaX * 0.5;
            rotationX -= deltaY * 0.5;
            
            // Limit X rotation
            rotationX = Math.max(-90, Math.min(90, rotationX));
            
            cubes[index].style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
            
            previousMouseX = e.clientX;
            previousMouseY = e.clientY;
        });
        
        wrapper.addEventListener('mouseup', function() {
            isDragging = false;
            
            // Resume auto rotation
            if (isAutoRotating) {
                cubes[index].style.animationPlayState = 'running';
            }
        });
        
        wrapper.addEventListener('mouseleave', function() {
            isDragging = false;
            
            if (isAutoRotating) {
                cubes[index].style.animationPlayState = 'running';
            }
        });
        
        // Touch support for mobile
        wrapper.addEventListener('touchstart', function(e) {
            isDragging = true;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            previousMouseX = e.touches[0].clientX;
            previousMouseY = e.touches[0].clientY;
            cubes[index].style.animationPlayState = 'paused';
        }, { passive: true });
        
        wrapper.addEventListener('touchmove', function(e) {
            if (!isDragging) return;
            e.preventDefault();
            
            const deltaX = e.touches[0].clientX - previousMouseX;
            const deltaY = e.touches[0].clientY - previousMouseY;
            
            rotationY += deltaX * 0.5;
            rotationX -= deltaY * 0.5;
            
            rotationX = Math.max(-90, Math.min(90, rotationX));
            
            cubes[index].style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
            
            previousMouseX = e.touches[0].clientX;
            previousMouseY = e.touches[0].clientY;
        }, { passive: false });
        
        wrapper.addEventListener('touchend', function() {
            isDragging = false;
            
            if (isAutoRotating) {
                cubes[index].style.animationPlayState = 'running';
            }
        });
    });
    
    // Auto rotate button
    if (autoRotateBtn) {
        autoRotateBtn.addEventListener('click', function() {
            isAutoRotating = true;
            cubes.forEach(function(cube) {
                cube.style.animationPlayState = 'running';
            });
        });
    }
    
    // Stop rotate button
    if (stopRotateBtn) {
        stopRotateBtn.addEventListener('click', function() {
            isAutoRotating = false;
            cubes.forEach(function(cube) {
                cube.style.animationPlayState = 'paused';
            });
        });
    }
    
    // ========================================
    // INITIALIZE
    // ========================================
    console.log('SONAM 3D Website Initialized Successfully!');
    console.log('All animations and effects are ready.');
    
});

