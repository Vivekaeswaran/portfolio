/**
 * VIVEKA ESWARAN — Portfolio Interactivity (Redesigned)
 */

document.addEventListener('DOMContentLoaded', () => {

    // ── 1. Typing Animation ──────────────────────────────────────
    const typingElement = document.getElementById('typing-role');
    const roles = [
        'AI & Data Science Student',
        'Software Developer',
        'Web Developer',
        'Data Dashboard Developer',
        'UI/UX Design Enthusiast',
        'Problem Solver'
    ];
    let roleIndex = 0, charIndex = 0, isDeleting = false, typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];
        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true; typingSpeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500;
        }
        setTimeout(type, typingSpeed);
    }
    type();

    // ── 2. Scroll Reveal ─────────────────────────────────────────
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Animate progress bars when skills card becomes visible
                entry.target.querySelectorAll('.progress-fill').forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width') || bar.style.width;
                });
            }
        });
    }, { threshold: 0.12 });

    // Cache progress bar target widths before resetting them
    document.querySelectorAll('.progress-fill').forEach(bar => {
        bar.setAttribute('data-width', bar.style.width);
        bar.style.width = '0';
    });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // ── 3. Navbar Scroll ──────────────────────────────────────────
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        updateActiveNav();
        toggleScrollBtn();
    }, { passive: true });

    // ── 4. Active Nav Link ────────────────────────────────────────
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        let current = '';
        sections.forEach(section => {
            if (pageYOffset >= section.offsetTop - 160) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    }

    // ── 5. Hamburger Menu ─────────────────────────────────────────
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            mobileMenu.classList.remove('open');
        });
    });

    // Close mobile menu on outside click
    document.addEventListener('click', e => {
        if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
            hamburger.classList.remove('open');
            mobileMenu.classList.remove('open');
        }
    });

    // ── 6. Contact Form ───────────────────────────────────────────
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const original = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                contactForm.reset();
                setTimeout(() => {
                    btn.disabled = false;
                    btn.innerHTML = original;
                    btn.style.background = '';
                }, 3000);
            }, 1500);
        });
    }

    // ── 7. Scroll-to-Top Button ───────────────────────────────────
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    scrollBtn.style.cssText = 'opacity:0; pointer-events:none;';
    document.body.appendChild(scrollBtn);

    function toggleScrollBtn() {
        const visible = window.scrollY > 500;
        scrollBtn.style.opacity = visible ? '1' : '0';
        scrollBtn.style.pointerEvents = visible ? 'all' : 'none';
    }

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ── 8. Smooth hover tilt on project cards ────────────────────
    document.querySelectorAll('.projects-grid .glass-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
            card.style.transform = `translateY(-8px) rotateX(${y}deg) rotateY(${x}deg)`;
            card.style.transition = 'transform 0.1s ease';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.transition = 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)';
        });
    });

});
