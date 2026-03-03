document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    function splitTextToWords(element) {
        const text = element.innerText;
        if (!text.trim()) return;

        element.style.visibility = 'visible';

        const words = text.split(' ');
        element.innerHTML = '';

        words.forEach((word, index) => {
            const mask = document.createElement('span');
            mask.className = 'word-mask';
            mask.style.display = 'inline-block';
            mask.style.overflow = 'hidden';

            const inner = document.createElement('span');
            inner.className = 'word-inner';
            inner.innerText = word;
            inner.style.display = 'inline-block';
            inner.style.transform = 'translateY(110%)';

            mask.appendChild(inner);
            element.appendChild(mask);

            if (index !== words.length - 1) {
                element.appendChild(document.createTextNode(' '));
            }
        });
    }
    function initHeadingAnimations() {
        const headings = document.querySelectorAll('.gsap-reveal-text');

        headings.forEach((heading) => {
            if (heading.hasAttribute('data-animated')) return;

            heading.setAttribute('data-animated', 'true');

            splitTextToWords(heading);
            const wordsToAnimate = heading.querySelectorAll('.word-inner');

            gsap.set(wordsToAnimate, { opacity: 1 });

            gsap.to(wordsToAnimate, {
                scrollTrigger: {
                    trigger: heading,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                },
                y: '0%',
                opacity: 1,
                duration: 0.8,
                ease: 'power4.out',
                stagger: 0.05
            });
        });
    }


    const floaters = document.querySelectorAll('.floater');

    floaters.forEach((floater) => {
        const speed = floater.getAttribute('data-speed') || 0.5;

        gsap.to(floater, {
            scrollTrigger: {
                trigger: floater,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            },
            y: -100 * speed,
            ease: "none"
        });
    });

    initHeadingAnimations();

    initMobileMenu();
});

function initMobileMenu() {
    const hamburger = document.getElementById("hamburger");
    const hamburgerIcon = hamburger ? hamburger.querySelector('.hamburger-icon') : null;
    const navMenu = document.getElementById("navMenu");
    const closeMenu = document.getElementById("closeMenu");
    const menuOverlay = document.getElementById("menuOverlay");

    if (!hamburger || !navMenu || !closeMenu) return;

    const menuItems = navMenu.querySelectorAll('li');
    let isMenuOpen = false;

    function openMenu() {
        navMenu.classList.add("active");
        closeMenu.classList.add("active");
        if (menuOverlay) menuOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
        if (window.lenis) window.lenis.stop();

        if (menuOverlay) {
            gsap.fromTo(menuOverlay, { opacity: 0 }, { opacity: 1, duration: 0.3 });
        }

        if (!isMenuOpen) {
            isMenuOpen = true;
            gsap.fromTo(menuItems,
                { x: 50, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: "power2.out" }
            );
            gsap.fromTo(closeMenu,
                { scale: 0, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.7)" }
            );
            if (hamburgerIcon) {
                gsap.fromTo(hamburgerIcon,
                    { scale: 0, rotation: -180 },
                    { scale: 1, rotation: 0, duration: 0.4, ease: "back.out(1.7)" }
                );
            }
        }
    }

    function closeNav() {
        if (menuOverlay) {
            gsap.to(menuOverlay, { opacity: 0, duration: 0.25 });
        }

        gsap.to(menuItems, {
            x: 50,
            opacity: 0,
            duration: 0.25,
            stagger: 0.03,
            ease: "power2.in"
        });

        gsap.to(closeMenu, {
            scale: 0,
            opacity: 0,
            duration: 0.2,
            ease: "power2.in",
            onComplete: () => {
                navMenu.classList.remove("active");
                closeMenu.classList.remove("active");
                if (menuOverlay) menuOverlay.classList.remove("active");
                isMenuOpen = false;
            }
        });

        if (hamburgerIcon) {
            gsap.to(hamburgerIcon, {
                scale: 1,
                rotation: 0,
                duration: 0.3,
                delay: 0.1,
                ease: "power2.out"
            });
        }

        document.body.style.overflow = "";
        if (window.lenis) window.lenis.start();
    }

    hamburger.addEventListener("click", openMenu);
    closeMenu.addEventListener("click", closeNav);

    if (menuOverlay) {
        menuOverlay.addEventListener("click", closeNav);
    }

    document.querySelectorAll(".nav-items a, .menu-items a").forEach(link => {
        link.addEventListener("click", closeNav);
    });
}
