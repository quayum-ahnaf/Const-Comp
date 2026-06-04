/**
 * RG Steel & Construction - Interactive Scripting
 * Handles: Sticky Navbar, Mobile Hamburger Menu, Section Highlighting,
 *          Scroll Reveal Animations, Contact Form Submissions, and Scroll-to-Top.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. DOM Elements
    // ==========================================================================
    const header = document.querySelector('.main-header');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navBackdrop = document.getElementById('navBackdrop');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const leadForm = document.getElementById('leadForm');
    const formStatus = document.getElementById('formStatus');
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterStatus = document.getElementById('newsletterStatus');
    const backToTopBtn = document.getElementById('backToTop');

    // ==========================================================================
    // 2. Sticky Header & Back to Top Toggle
    // ==========================================================================
    const handleScrollEffects = () => {
        const scrollPos = window.scrollY;
        
        // Sticky Header transition
        if (scrollPos > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to Top button visibility
        if (scrollPos > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    };

    window.addEventListener('scroll', handleScrollEffects);
    handleScrollEffects(); // Trigger once on load in case page starts scrolled down

    // ==========================================================================
    // 3. Mobile Hamburger Menu Toggle
    // ==========================================================================
    const toggleMobileMenu = () => {
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        navBackdrop.classList.toggle('active');
        
        // Prevent body scroll when menu is active
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    };

    const closeMobileMenu = () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        navBackdrop.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    hamburgerBtn.addEventListener('click', toggleMobileMenu);
    navBackdrop.addEventListener('click', closeMobileMenu);

    // Close menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // ==========================================================================
    // 4. Smooth Scrolling & Active Section Highlighting
    // ==========================================================================
    // Offset height for header adjustment on scroll
    const getHeaderOffset = () => {
        const isMobile = window.innerWidth <= 768;
        return isMobile ? 80 : 118; // Top Bar is hidden on mobile, navbar is 80px
    };

    // Smooth scroll for all anchor tags with offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                const offsetPosition = targetElement.offsetTop - getHeaderOffset();
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Highlight active link as user scrolls
    const highlightActiveLink = () => {
        const scrollPos = window.scrollY + getHeaderOffset() + 20;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (correspondingLink) {
                    correspondingLink.classList.add('active');
                }
            }
        });
    };

    window.addEventListener('scroll', highlightActiveLink);

    // ==========================================================================
    // 5. Scroll Reveal Animations (Intersection Observer)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Once it has animated, we don't need to observe it anymore
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before element is in full view
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Also trigger animations for items directly visible on load (like hero content elements)
    const animateHeroOnLoad = () => {
        const heroAnimateItems = document.querySelectorAll('.hero-section .animate-fade-in, .hero-section .animate-slide-up');
        heroAnimateItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 200); // Stagger elements
        });
    };
    
    // Call hero animations shortly after DOM loads
    setTimeout(animateHeroOnLoad, 100);

    // ==========================================================================
    // 6. Interactive Contact Form Submission (Lead Capture)
    // ==========================================================================
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = document.getElementById('submitBtn');
            const btnText = document.getElementById('btnText');
            const btnIcon = document.getElementById('btnIcon');
            
            // Get form inputs to build simulated response
            const fullName = document.getElementById('fullName').value.trim();
            const phone = document.getElementById('phoneNumber').value.trim();
            const projectSelect = document.getElementById('projectType');
            const projectTypeName = projectSelect.options[projectSelect.selectedIndex].text;

            // Change button state to submitting
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            btnText.textContent = 'Submitting Quote Request...';
            btnIcon.className = 'fa-solid fa-circle-notch fa-spin';

            // Simulate form API request (1.8s delay)
            setTimeout(() => {
                // Success action
                formStatus.className = 'form-status-msg success';
                formStatus.innerHTML = `
                    <i class="fa-solid fa-circle-check"></i> 
                    <strong>Thank you, ${fullName}!</strong> Your estimate request for <em>"${projectTypeName}"</em> has been received. Our sales desk will call you at <strong>${phone}</strong> within 24 hours.
                `;
                
                // Reset form fields
                leadForm.reset();
                
                // Restore button
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                btnText.textContent = 'Send Inquiry Request';
                btnIcon.className = 'fa-solid fa-paper-plane';

                // Scroll to form status smoothly
                formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 1800);
        });
    }

    // ==========================================================================
    // 7. Interactive Newsletter Subscription Form
    // ==========================================================================
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputField = newsletterForm.querySelector('input');
            const button = newsletterForm.querySelector('button');
            const userEmail = inputField.value.trim();

            button.disabled = true;
            button.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i>';

            setTimeout(() => {
                newsletterStatus.className = 'newsletter-status success';
                newsletterStatus.textContent = 'Subscribed successfully! Thank you.';
                inputField.value = '';
                button.disabled = false;
                button.innerHTML = '<i class="fa-solid fa-arrow-right-long"></i>';
                
                // Clear status after 5s
                setTimeout(() => {
                    newsletterStatus.textContent = '';
                    newsletterStatus.className = 'newsletter-status';
                }, 5000);
            }, 1200);
        });
    }
});
