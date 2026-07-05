/**
 * Santhosh Portfolio - Interactive JavaScript Engine
 * Author: Antigravity AI
 * Year: 2026
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // TYPEWRITER EFFECT
    // ==========================================================================
    const typewriterElement = document.getElementById('typewriter');
    const words = [
        "Aspiring Software Engineer",
        "Java Developer",
        "Software Testing Enthusiast",
        "Technology Learner",
        "Future Entrepreneur"
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;
    
    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Remove character
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40; // Erase faster
        } else {
            // Add character
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80; // Normal typing speed
        }
        
        // Logic for transitioning states
        if (!isDeleting && charIndex === currentWord.length) {
            // Full word typed, pause before deleting
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Word deleted, move to the next word
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before typing next word
        }
        
        setTimeout(typeEffect, typingSpeed);
    }
    
    // Start typewriter if element exists
    if (typewriterElement) {
        typeEffect();
    }

    // ==========================================================================
    // MOBILE NAVIGATION DRAWER
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinksContainer = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navLinksContainer) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
            });
        });
    }

    // ==========================================================================
    // SCROLLED NAVBAR & ACTIVE LINK TRACKER
    // ==========================================================================
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');

    function handleScrollEffects() {
        // Sticky/Scrolled Navbar state
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link tracking by viewport scroll position
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // offset for sticky nav
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    }

    window.addEventListener('scroll', handleScrollEffects);
    // Initial call to set active link on page refresh
    handleScrollEffects();

    // ==========================================================================
    // INTERSECTION OBSERVER FOR FADE REVEALS
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve once triggered to lock animation in place
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before element fits viewport fully
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================================================
    // INTERACTIVE SKILL COUNTERS & BARS
    // ==========================================================================
    const skillsSection = document.getElementById('skills');
    const progressFills = document.querySelectorAll('.skill-progress-fill');
    const percentageTexts = document.querySelectorAll('.skill-percent');
    let skillsAnimated = false;

    const animateSkills = () => {
        progressFills.forEach((fill, index) => {
            const targetVal = fill.getAttribute('data-percent');
            // Animate bar width
            fill.style.width = `${targetVal}%`;
            
            // Animate percentage text count-up
            const textElement = percentageTexts[index];
            let currentVal = 0;
            const target = parseInt(targetVal, 10);
            const increment = target / 60; // Spread over 60 frames (~1 sec)
            
            const updateCount = () => {
                if (currentVal < target) {
                    currentVal = Math.min(target, Math.ceil(currentVal + increment));
                    textElement.textContent = `${currentVal}%`;
                    requestAnimationFrame(updateCount);
                } else {
                    textElement.textContent = `${target}%`;
                }
            };
            
            updateCount();
        });
    };

    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !skillsAnimated) {
                    animateSkills();
                    skillsAnimated = true; // Run only once
                }
            });
        }, { threshold: 0.2 });

        skillsObserver.observe(skillsSection);
    }

    // ==========================================================================
    // CONTACT FORM VALIDATION & DYNAMIC MODALS
    // ==========================================================================
    const contactForm = document.getElementById('portfolio-contact-form');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    
    // Field validations helper
    function validateField(inputElement, errorElement, checkCondition) {
        if (checkCondition) {
            inputElement.classList.remove('invalid');
            errorElement.classList.remove('visible');
            return true;
        } else {
            inputElement.classList.add('invalid');
            errorElement.classList.add('visible');
            return false;
        }
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevents default HTTP post submit
            
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            const nameError = document.getElementById('name-error');
            const emailError = document.getElementById('email-error');
            const messageError = document.getElementById('message-error');
            
            // Validation conditions
            const isNameValid = validateField(
                nameInput, 
                nameError, 
                nameInput.value.trim() !== ''
            );
            
            // Simple Email Regex check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const isEmailValid = validateField(
                emailInput, 
                emailError, 
                emailRegex.test(emailInput.value.trim())
            );
            
            const isMessageValid = validateField(
                messageInput, 
                messageError, 
                messageInput.value.trim() !== ''
            );
            
            // Form is valid - dispatch simulation
            if (isNameValid && isEmailValid && isMessageValid) {
                // Open success modal dialog
                successModal.classList.add('open');
                
                // Clear all input fields
                contactForm.reset();
                
                // Remove visual indicators
                [nameInput, emailInput, messageInput].forEach(input => {
                    input.classList.remove('invalid');
                });
            }
        });
        
        // Remove error warning immediately when user starts typing on a field
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.classList.remove('invalid');
                const errorSpan = document.getElementById(`${input.id}-error`);
                if (errorSpan) {
                    errorSpan.classList.remove('visible');
                }
            });
        });
    }

    // Modal Dialog Closes
    if (closeModalBtn && successModal) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('open');
        });
        
        // Close if overlay is clicked directly
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('open');
            }
        });
    }
});
