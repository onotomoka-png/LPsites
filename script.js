// Responsive Layout Switcher
function checkViewport() {
    const width = window.innerWidth;
    const mobileLayout = document.getElementById('mobile-layout');
    const tabletLayout = document.getElementById('tablet-layout');
    const desktopLayout = document.getElementById('desktop-layout');

    // Remove active class from all layouts
    mobileLayout.classList.remove('active');
    tabletLayout.classList.remove('active');
    desktopLayout.classList.remove('active');

    // Add active class based on viewport width
    if (width < 768) {
        mobileLayout.classList.add('active');
    } else if (width < 1280) {
        tabletLayout.classList.add('active');
    } else {
        desktopLayout.classList.add('active');
    }
}

// FAQ Toggle Function
function toggleFAQ(button) {
    const faqItem = button.closest('.faq-item');
    const isActive = faqItem.classList.contains('active');

    // Optional: Close other FAQ items (accordion behavior)
    // Uncomment the following lines to enable accordion behavior
    // const allFaqItems = document.querySelectorAll('.faq-item');
    // allFaqItems.forEach(item => {
    //     if (item !== faqItem) {
    //         item.classList.remove('active');
    //     }
    // });

    // Toggle the clicked FAQ item
    if (isActive) {
        faqItem.classList.remove('active');
    } else {
        faqItem.classList.add('active');
    }
}

// Smooth Scroll for Anchor Links (if any)
document.addEventListener('DOMContentLoaded', function() {
    // Initialize viewport check
    checkViewport();

    // Add resize event listener
    window.addEventListener('resize', checkViewport);

    // Optional: Add smooth scrolling for internal links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Optional: Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe sections for animation (optional feature)
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
});

// Handle window load
window.addEventListener('load', function() {
    checkViewport();
});

// Export functions for global access
window.toggleFAQ = toggleFAQ;
window.checkViewport = checkViewport;
