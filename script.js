document.addEventListener("DOMContentLoaded", () => {
    // mark page loaded for fade-in
    document.body.classList.add('page-loaded');

    // handle prefers-reduced-motion
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollBtn = document.getElementById("scrollBtn");
    if (scrollBtn) {
        scrollBtn.addEventListener("click", () => {
            const targetSection = document.getElementById("about");
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    }

    window.addEventListener("scroll", () => {
        const textOutlines = document.querySelectorAll(".text-outline");
        let scrollValue = window.scrollY;
        
        textOutlines.forEach((el, index) => {
            let speed = (index + 1) * 0.12;
            el.style.transform = `translateX(${scrollValue * speed * 0.15}px)`;
        });
    });

    // Intersection Observer for reveal-on-scroll
    if (!reduceMotion) {
        const reveals = document.querySelectorAll('.reveal');
        const obsOptions = { threshold: 0.12 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // stagger based on index among reveals
                    const list = Array.from(document.querySelectorAll('.reveal'));
                    const idx = Math.max(0, list.indexOf(entry.target));
                    const delay = Math.min(idx * 80, 420);
                    entry.target.style.transitionDelay = `${delay}ms`;
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, obsOptions);
        reveals.forEach(r => observer.observe(r));
    } else {
        // if reduced motion, reveal all immediately
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    }

    // Parallax effect for hero image
    const parallaxImg = document.querySelector('.parallax-img');
    const heroSection = document.querySelector('.hero-section');
    if (parallaxImg && !reduceMotion) {
        window.addEventListener('scroll', () => {
            const rect = heroSection.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            // percentage the hero is within view
            const pct = Math.min(Math.max(0, (viewportHeight - rect.top) / (viewportHeight + rect.height)), 1);
            const translate = (pct - 0.5) * 12; // adjust multiplier for subtlety
            parallaxImg.style.transform = `translateY(${translate}px)`;
        }, { passive: true });
    }

    // Scroll progress bar
    const progress = document.createElement('div');
    progress.id = 'scroll-progress';
    document.body.appendChild(progress);
    const updateProgress = () => {
        const doc = document.documentElement;
        const scrollTop = window.scrollY || doc.scrollTop;
        const height = doc.scrollHeight - window.innerHeight;
        const pct = height > 0 ? (scrollTop / height) * 100 : 0;
        progress.style.width = `${pct}%`;
    };
    updateProgress();
    window.addEventListener('scroll', () => updateProgress(), { passive: true });
});