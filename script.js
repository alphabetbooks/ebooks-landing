document.addEventListener('DOMContentLoaded', function() {
    // Animate elements on scroll
    const fadeElements = document.querySelectorAll('.fade-in-up');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // Add animation classes when elements are in view
    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        el.style.animationDelay = `${index * 0.2}s`;
    });

    // Check if elements are in viewport on load and scroll
    function checkElementsInView() {
        animatedElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const elementBottom = el.getBoundingClientRect().bottom;
            const viewportHeight = window.innerHeight;

            if (elementTop < viewportHeight * 0.8 && elementBottom > 0) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    }

    // Run on load and scroll
    window.addEventListener('load', checkElementsInView);
    window.addEventListener('scroll', checkElementsInView);

    // Add hover effects to cards
    const cards = document.querySelectorAll('.feature-card, .testimonial-card, .faq-item, .asset-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    // Smooth scroll for anchor links (if any)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add floating animation to hero assets
    const assetCards = document.querySelectorAll('.asset-card');
    assetCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.3}s`;
    });

    // Form validation would go here if we had a form
    console.log('Landing page initialized with animations!');
});