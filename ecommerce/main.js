// GSAP Implementation for Sneaker Street

document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // Initial Hero Animation
    const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });

    heroTl.from(".hero-content h1", {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2
    })
        .from(".hero-content p", {
            y: 30,
            opacity: 0,
            duration: 1
        }, "-=1")
        .from(".hero-content button", {
            y: 20,
            opacity: 0,
            duration: 1,
            stagger: 0.1
        }, "-=0.8")
        .from(".hero-image", {
            scale: 0.9,
            opacity: 0,
            duration: 1.5
        }, "-=1.5")
        .to(".floating-card", {
            opacity: 1,
            x: 20,
            duration: 1
        }, "-=0.5");

    // Navbar animation on scroll
    gsap.to("nav", {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        paddingTop: "15px",
        paddingBottom: "15px",
        scrollTrigger: {
            trigger: "body",
            start: "top -50",
            end: "top -100",
            scrub: true
        }
    });

    // Featured Products staggered reveal
    gsap.from(".product-card", {
        scrollTrigger: {
            trigger: "#featured",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
    });

    // Cart Logic
    const cartBtn = document.getElementById('cartBtn');
    const closeCart = document.getElementById('closeCart');
    const cartDrawer = document.getElementById('cartDrawer');

    cartBtn.addEventListener('click', () => {
        cartDrawer.classList.remove('translate-x-full');
    });

    closeCart.addEventListener('click', () => {
        cartDrawer.classList.add('translate-x-full');
    });

    // Parallax effect on Hero Image
    document.addEventListener('mousemove', (e) => {
        const mouseX = (e.clientX / window.innerWidth - 0.5) * 40;
        const mouseY = (e.clientY / window.innerHeight - 0.5) * 40;

        gsap.to("#heroSneakerImage img", {
            x: mouseX,
            y: mouseY,
            duration: 1,
            ease: "power2.out"
        });
    });
});
