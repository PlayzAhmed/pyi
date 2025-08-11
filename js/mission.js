document.addEventListener('DOMContentLoaded', function() {
    // CTA Button functionality (Learn More)
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Scroll to What We Do section
            const whatWeDoSection = document.querySelector('.what-we-do');
            if (whatWeDoSection) {
                whatWeDoSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // Section buttons functionality
    const exploreButton = document.querySelector('.section-button');
    if (exploreButton && exploreButton.textContent.includes('Explore')) {
        exploreButton.addEventListener('click', function() {
            // Navigate to programs page
            window.location.href = 'programs.html';
        });
    }

    const meetTeamButton = document.querySelector('.section-button');
    if (meetTeamButton && meetTeamButton.textContent.includes('Meet')) {
        meetTeamButton.addEventListener('click', function() {
            window.location.href = 'team.html';
        });
    }

    // Contact Form functionality (same as other pages)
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
    const animateElements = document.querySelectorAll('.hero-content, .initiative, .reason-card, .team-content');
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
        .hero-content, .initiative, .reason-card, .team-content {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease;
        }
        
        .hero-content.animate-in, .initiative.animate-in, .reason-card.animate-in, .team-content.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .initiative:nth-child(1) { transition-delay: 0.1s; }
        .initiative:nth-child(2) { transition-delay: 0.2s; }
        .initiative:nth-child(3) { transition-delay: 0.3s; }
        
        .reason-card:nth-child(1) { transition-delay: 0.1s; }
        .reason-card:nth-child(2) { transition-delay: 0.2s; }
        .reason-card:nth-child(3) { transition-delay: 0.3s; }
        .reason-card:nth-child(4) { transition-delay: 0.4s; }
        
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