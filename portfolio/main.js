/**
 * Three.js Portfolio Background - Moving Wallpaper
 */

document.addEventListener('DOMContentLoaded', () => {
    // Canvas
    const canvas = document.querySelector('canvas#webgl');

    // Scene
    const scene = new THREE.Scene();

    /**
     * Particles
     */
    const particlesCount = 5000;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.005,
        color: '#ffffff',
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    /**
     * Lights
     */
    const pointLight = new THREE.PointLight(0x3b82f6, 2);
    pointLight.position.x = 2;
    pointLight.position.y = 3;
    pointLight.position.z = 4;
    scene.add(pointLight);

    /**
     * Sizes
     */
    const sizes = {
        width: window.innerWidth,
        height: window.innerHeight
    };

    window.addEventListener('resize', () => {
        // Update sizes
        sizes.width = window.innerWidth;
        sizes.height = window.innerHeight;

        // Update camera
        camera.aspect = sizes.width / sizes.height;
        camera.updateProjectionMatrix();

        // Update renderer
        renderer.setSize(sizes.width, sizes.height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    /**
     * Camera
     */
    const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
    camera.position.z = 2;
    scene.add(camera);

    /**
     * Renderer
     */
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    /**
     * Mouse Interactivity
     */
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / sizes.width) - 0.5;
        mouseY = (event.clientY / sizes.height) - 0.5;
    });

    /**
     * GSAP Animations & Scroll
     */
    gsap.registerPlugin(ScrollTrigger);

    // Initial reveal
    gsap.to(".reveal-text", {
        opacity: 1,
        y: 0,
        duration: 2,
        stagger: 0.3,
        ease: "power4.out"
    });

    // Camera movement on scroll
    gsap.to(camera.position, {
        z: 5,
        scrollTrigger: {
            trigger: "#wrapper",
            start: "top top",
            end: "bottom bottom",
            scrub: 1
        }
    });

    // Particle rotation on scroll
    gsap.to(particlesMesh.rotation, {
        y: Math.PI * 2,
        scrollTrigger: {
            trigger: "#wrapper",
            start: "top top",
            end: "bottom bottom",
            scrub: 2
        }
    });

    /**
     * Animate
     */
    const clock = new THREE.Clock();

    const tick = () => {
        const elapsedTime = clock.getElapsedTime();

        // Update particles
        particlesMesh.rotation.y = elapsedTime * 0.05;

        // Follow mouse smoothly
        const targetX = mouseX * 0.5;
        const targetY = -mouseY * 0.5;

        particlesMesh.position.x += (targetX - particlesMesh.position.x) * 0.05;
        particlesMesh.position.y += (targetY - particlesMesh.position.y) * 0.05;

        // Render
        renderer.render(scene, camera);

        // Call tick again on the next frame
        window.requestAnimationFrame(tick);
    };

    tick();
});
