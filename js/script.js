// Basic interaction script
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuBtn.querySelector('i');

            // Toggle icon visual
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                icon.style.transform = 'rotate(180deg)';
                icon.style.transition = 'transform 0.3s ease';
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                icon.style.transform = 'rotate(0deg)';
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });

        // Add scroll effect to nav
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('.glass-nav');
            if (window.scrollY > 50) {
                nav.style.background = 'rgba(15, 23, 42, 0.9)';
            } else {
                nav.style.background = 'rgba(30, 41, 59, 0.7)';
            }
        });
    });

    // Number counting animation
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const originalText = stat.innerText;
                    // Check if infinity symbol
                    if (originalText.includes('∞')) return;

                    // Extract non-numeric suffix (like %, +, /7, etc.)
                    const valueMatch = originalText.match(/(\d+)/);
                    if (!valueMatch) return;

                    const value = parseInt(valueMatch[0]);
                    // Construct suffix by removing the number from the original text
                    const suffix = originalText.replace(value, '');

                    let current = 0;
                    const duration = 2000; // Animation duration in ms
                    const steps = 50;
                    const increment = value / steps;
                    const stepTime = duration / steps;

                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= value) {
                            clearInterval(timer);
                            stat.innerText = value + suffix;
                        } else {
                            stat.innerText = Math.ceil(current) + suffix;
                        }
                    }, stepTime);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-grid');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});
