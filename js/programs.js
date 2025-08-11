document.addEventListener('DOMContentLoaded', function() {
    // CTA Button functionality
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Navigate to programs section
            const programsSection = document.querySelector('.programs');
            if (programsSection) {
                programsSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // Program buttons functionality
    const programButtons = document.querySelectorAll('.program-button');
    programButtons.forEach(button => {
        button.addEventListener('click', function() {
            const programCard = this.closest('.program-card');
            const programTitle = programCard.querySelector('h3').textContent;
            
            // Navigate to the appropriate program page based on the title
            if (programTitle.includes('Green')) {
                window.location.href = 'green-program.html';
            } else if (programTitle.includes('MUN') || programTitle.includes('United Nations')) {
                window.location.href = 'mun-program.html';
            } else if (programTitle.includes('Internship')) {
                window.location.href = 'internship-program.html';
            } else {
                // Fallback to programs page
                window.location.href = 'programs.html';
            }
        });
    });

    // Contact Form functionality (same as home page)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Get submit button and show loading state
            const submitButton = contactForm.querySelector('.submit-button');
            const originalText = submitButton.innerHTML;
            
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitButton.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
                contactForm.reset();
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    }

    // Social links functionality
    const instagramLink = document.querySelector('.social-link.instagram');
    if (instagramLink) {
        instagramLink.addEventListener('click', function(e) {
            e.preventDefault();
            const instagramUrl = 'https://www.instagram.com/portsaid_youth.initiative/';
            window.open(instagramUrl, '_blank');
        });
    }

    const facebookLink = document.querySelector('.social-link.facebook');
    if (facebookLink) {
        facebookLink.addEventListener('click', function(e) {
            e.preventDefault();
            const facebookUrl = 'https://www.facebook.com/people/PYI-Portsaid-Youth-Initiative/61573719808574/';
            window.open(facebookUrl, '_blank');
        });
    }

    const linktreeLink = document.querySelector('.social-link.linktree');
    if (linktreeLink) {
        linktreeLink.addEventListener('click', function(e) {
            e.preventDefault();
            const linktreeUrl = 'https://linktr.ee/Portsaid_Youth_Initiative';
            window.open(linktreeUrl, '_blank');
        });
    }

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.hero-content, .workflow-step, .program-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // Utility functions
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.2);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 400px;
        `;

        // Add to page
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (document.body.contains(notification)) {
                        document.body.removeChild(notification);
                    }
                }, 300);
            }
        }, 5000);
    }

    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .hero-content, .workflow-step, .program-card {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease;
        }
        
        .hero-content.animate-in, .workflow-step.animate-in, .program-card.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .workflow-step:nth-child(1) { transition-delay: 0.1s; }
        .workflow-step:nth-child(2) { transition-delay: 0.2s; }
        .workflow-step:nth-child(3) { transition-delay: 0.3s; }
        
        .program-card:nth-child(1) { transition-delay: 0.1s; }
        .program-card:nth-child(2) { transition-delay: 0.2s; }
        .program-card:nth-child(3) { transition-delay: 0.3s; }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            padding: 0.25rem;
            margin-left: auto;
        }
        
        .notification-close:hover {
            opacity: 0.8;
        }
    `;
    document.head.appendChild(style);
}); 