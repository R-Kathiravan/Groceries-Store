const header = document.getElementById('header');

const triggerHeight = 150;

if (window.innerWidth > 768) {

    window.addEventListener('scroll', () => {

        if (window.scrollY > triggerHeight) {
            header.classList.add('fixed');
        } else {
            header.classList.remove('fixed');
        }

    });

}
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
    window.lenis = lenis;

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
    initMobileMenu();
    const sectionHeaders = document.querySelectorAll('.section-title');

    sectionHeaders.forEach((header) => {

        const splitText = new SplitType(header, { types: 'words' });

        gsap.from(splitText.words, {
            scrollTrigger: {
                trigger: header,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.08
        });
    });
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
