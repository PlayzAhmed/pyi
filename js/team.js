document.addEventListener('DOMContentLoaded', function() {
    // CTA Button functionality (Meet Our Team)
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Scroll to team members section
            const teamSection = document.querySelector('.team-members');
            if (teamSection) {
                teamSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // Read More buttons functionality
    const readMoreButtons = document.querySelectorAll('.read-more-btn');
    readMoreButtons.forEach(button => {
        button.addEventListener('click', function() {
            const memberCard = this.closest('.member-card');
            const memberName = memberCard.querySelector('.member-name').textContent;
            
            // Show detailed information about the team member
            showMemberDetails(memberName);
        });
    });

    // Member social links functionality
    const memberSocialLinks = document.querySelectorAll('.member-social .social-link');
    memberSocialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.classList.contains('linkedin') ? 'LinkedIn' : 
                           this.classList.contains('instagram') ? 'Instagram' : 'Facebook';
            const memberName = this.closest('.member-card').querySelector('.member-name').textContent;
            
            // Show notification about social media link
            showNotification(`${memberName}'s ${platform} profile will open in a new tab`, 'info');
            
            // You can add actual social media URLs here
            // For now, just show the notification
        });
    });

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
    const animateElements = document.querySelectorAll('.hero-content, .member-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // Utility functions
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showMemberDetails(memberName) {
        // Create detailed member information
        const memberDetails = {
            'Ahmed Hassan': {
                title: 'Founder & Executive Director',
                bio: 'Ahmed Hassan is a passionate advocate for youth development with over 10 years of experience in community service and leadership development. He holds a Master\'s degree in Social Work and has worked with various youth organizations across Egypt. Ahmed\'s vision for Port Said Youth Initiative stems from his deep commitment to empowering young people and creating sustainable community change.',
                expertise: ['Youth Development', 'Leadership Training', 'Community Service', 'Program Management'],
                education: 'Master\'s in Social Work, Cairo University',
                experience: '10+ years in youth development and community service'
            },
            'Fatima Al-Zahra': {
                title: 'Co-Founder & Program Director',
                bio: 'Fatima Al-Zahra is a dedicated educator and youth mentor with expertise in environmental education and sustainable development initiatives. She has a background in Environmental Science and has developed numerous educational programs focused on sustainability and community engagement.',
                expertise: ['Environmental Education', 'Sustainable Development', 'Program Design', 'Youth Mentoring'],
                education: 'Bachelor\'s in Environmental Science, Alexandria University',
                experience: '8+ years in environmental education and youth programs'
            },
            'Omar Khalil': {
                title: 'Program Coordinator',
                bio: 'Omar Khalil is an experienced coordinator specializing in youth programs and community engagement with a focus on skill development. He has successfully managed multiple youth initiatives and has a talent for connecting with young people and understanding their needs.',
                expertise: ['Program Coordination', 'Community Engagement', 'Skill Development', 'Youth Mentoring'],
                education: 'Bachelor\'s in Education, Port Said University',
                experience: '6+ years in program coordination and youth development'
            },
            'Sarah Mohamed': {
                title: 'Communications Manager',
                bio: 'Sarah Mohamed is a creative communicator with expertise in digital marketing and social media management for youth organizations. She has helped numerous organizations build their online presence and connect with their target audiences effectively.',
                expertise: ['Digital Marketing', 'Social Media Management', 'Content Creation', 'Brand Development'],
                education: 'Bachelor\'s in Marketing, Cairo University',
                experience: '5+ years in digital marketing and communications'
            },
            'Youssef Ali': {
                title: 'Environmental Specialist',
                bio: 'Youssef Ali is an environmental scientist and educator passionate about sustainable practices and ecological restoration projects. He has led numerous environmental initiatives and has extensive knowledge of local ecosystems and conservation methods.',
                expertise: ['Environmental Science', 'Ecological Restoration', 'Sustainable Practices', 'Conservation'],
                education: 'Master\'s in Environmental Science, Ain Shams University',
                experience: '7+ years in environmental research and education'
            },
            'Nour Ibrahim': {
                title: 'Youth Development Officer',
                bio: 'Nour Ibrahim is a dedicated youth worker with experience in leadership training and international relations programs. She has worked with youth from diverse backgrounds and has a strong commitment to fostering cross-cultural understanding and cooperation.',
                expertise: ['Youth Development', 'Leadership Training', 'International Relations', 'Cross-cultural Communication'],
                education: 'Bachelor\'s in International Relations, American University in Cairo',
                experience: '4+ years in youth development and international programs'
            }
        };

        const member = memberDetails[memberName];
        if (member) {
            showDetailedModal(memberName, member);
        } else {
            showNotification('Member details coming soon!', 'info');
        }
    }

    function showDetailedModal(name, details) {
        // Create modal element
        const modal = document.createElement('div');
        modal.className = 'member-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${name}</h3>
                    <button class="modal-close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="member-detail-section">
                        <h4>${details.title}</h4>
                        <p>${details.bio}</p>
                    </div>
                    <div class="member-detail-section">
                        <h4>Areas of Expertise</h4>
                        <ul>
                            ${details.expertise.map(exp => `<li>${exp}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="member-detail-section">
                        <h4>Education</h4>
                        <p>${details.education}</p>
                    </div>
                    <div class="member-detail-section">
                        <h4>Experience</h4>
                        <p>${details.experience}</p>
                    </div>
                </div>
            </div>
        `;

        // Add modal styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        // Add modal content styles
        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.cssText = `
            background: white;
            border-radius: 15px;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            transform: scale(0.8);
            transition: transform 0.3s ease;
        `;

        // Add modal header styles
        const modalHeader = modal.querySelector('.modal-header');
        modalHeader.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem 2rem;
            border-bottom: 1px solid #eee;
            background: var(--gradient-accent);
            color: var(--primary-cream);
            border-radius: 15px 15px 0 0;
        `;

        // Add modal body styles
        const modalBody = modal.querySelector('.modal-body');
        modalBody.style.cssText = `
            padding: 2rem;
        `;

        // Add section styles
        const sections = modal.querySelectorAll('.member-detail-section');
        sections.forEach(section => {
            section.style.cssText = `
                margin-bottom: 1.5rem;
            `;
            const h4 = section.querySelector('h4');
            if (h4) {
                h4.style.cssText = `
                    color: var(--primary-navy);
                    font-size: 1.2rem;
                    margin-bottom: 0.5rem;
                    font-weight: 600;
                `;
            }
            const p = section.querySelector('p');
            if (p) {
                p.style.cssText = `
                    color: var(--primary-teal);
                    line-height: 1.6;
                `;
            }
            const ul = section.querySelector('ul');
            if (ul) {
                ul.style.cssText = `
                    list-style: none;
                    padding: 0;
                `;
                const lis = ul.querySelectorAll('li');
                lis.forEach(li => {
                    li.style.cssText = `
                        color: var(--primary-teal);
                        padding: 0.25rem 0;
                        position: relative;
                        padding-left: 1.5rem;
                    `;
                    li.innerHTML = `<i class="fas fa-check" style="color: var(--primary-purple); position: absolute; left: 0; top: 0.25rem;"></i> ${li.textContent}`;
                });
            }
        });

        // Add close button styles
        const closeBtn = modal.querySelector('.modal-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: var(--primary-cream);
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0.5rem;
            border-radius: 50%;
            transition: background 0.3s ease;
        `;

        // Add to page
        document.body.appendChild(modal);

        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'scale(1)';
        }, 100);

        // Close functionality
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'scale(0.8)';
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Close on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && document.body.contains(modal)) {
                closeModal();
            }
        });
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
        .hero-content, .member-card {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease;
        }
        
        .hero-content.animate-in, .member-card.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .member-card:nth-child(1) { transition-delay: 0.1s; }
        .member-card:nth-child(2) { transition-delay: 0.2s; }
        .member-card:nth-child(3) { transition-delay: 0.3s; }
        .member-card:nth-child(4) { transition-delay: 0.4s; }
        .member-card:nth-child(5) { transition-delay: 0.5s; }
        .member-card:nth-child(6) { transition-delay: 0.6s; }
        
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