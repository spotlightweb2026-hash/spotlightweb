document.addEventListener("DOMContentLoaded", () => {
  
  /* =========================================
     1. GSAP CURVY UI ANIMATIONS
     ========================================= */
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  // 1. Reveal Nav
  tl.to(".pill-nav", { y: 0, opacity: 1, duration: 1 })
  
  // 2. Text Reveal for H1
  .fromTo(".gsap-text", 
    { y: 100, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 1.2, stagger: 0.15 }, 
    "-=0.6"
  )
  
  // 3. Fade in secondary elements
  .fromTo(".gsap-fade",
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, stagger: 0.15 },
    "-=0.8"
  )
  
  // 4. Smooth reveal for the 2:3 rounded portrait
  .fromTo(".gsap-img",
    { scale: 0.9, opacity: 0, y: 40 },
    { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: "power3.out" },
    "-=1.2"
  );

  /* =========================================
     2. THREE.JS ELEGANT PARTICLE SPHERE
     ========================================= */
  const canvas = document.querySelector('#webgl-canvas');
  if(!canvas) return;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#FFFFFF'); 

  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 15;

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Create Particle Geometry
  const particlesGeometry = new THREE.BufferGeometry();
  const particlesCount = 800; 
  const posArray = new Float32Array(particlesCount * 3);

  for(let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 30; 
  }

  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

  // Material: Royal Blue 
  const material = new THREE.PointsMaterial({
    size: 0.08,
    color: '#1A46B8', 
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending
  });

  const particlesMesh = new THREE.Points(particlesGeometry, material);
  particlesMesh.position.x = 5; // Offset to sit beautifully behind the 2:3 image
  scene.add(particlesMesh);

  // Mouse Interaction Logic
  let mouseX = 0; let mouseY = 0;
  let targetX = 0; let targetY = 0;
  const windowHalfX = window.innerWidth / 2;
  const windowHalfY = window.innerHeight / 2;

  document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX);
    mouseY = (event.clientY - windowHalfY);
  });

  // Animation Loop
  const clock = new THREE.Clock();

  const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    // Idle rotation
    particlesMesh.rotation.y = elapsedTime * 0.05;
    particlesMesh.rotation.x = elapsedTime * 0.02;

    // Mouse follow (Parallax)
    targetX = mouseX * 0.001;
    targetY = mouseY * 0.001;
    
    particlesMesh.rotation.y += 0.05 * (targetX - particlesMesh.rotation.y);
    particlesMesh.rotation.x += 0.05 * (targetY - particlesMesh.rotation.x);

    renderer.render(scene, camera);
    window.requestAnimationFrame(tick);
  }

  tick();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    
    gsap.registerPlugin(ScrollTrigger);

    // Timeline for Pain Points Section
    const painTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#pain-points",
        start: "top 75%",
        toggleActions: "play none none reverse" 
      }
    });

    // 1. Header Animates Up
    painTimeline.fromTo(".gsap-pain-up", 
      { y: 40, opacity: 0 }, // START STATE
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" } // END STATE
    )
    
    // 2. Cards Cascade In
    .fromTo(".gsap-pain-card", 
      { y: 40, opacity: 0, scale: 0.98 }, // START STATE
      { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }, // END STATE
      "-=0.4"
    )
    
    // 3. Callout Box Appears
    .fromTo(".callout-box", 
      { y: 30, opacity: 0 }, // START STATE
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, // END STATE
      "-=0.2"
    );

  }
});

/* =========================================
     4. SCROLL ANIMATIONS (PROCESS TIMELINE)
     ========================================= */
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    
    const processTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#process",
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

    // Animate Header
    processTimeline.fromTo(".gsap-process-up", 
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    )
    
    // Stagger Animate the Timeline Steps
    .fromTo(".gsap-process-step", 
      { x: -40, opacity: 0 }, // Slides in slightly from the left
      { x: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out" },
      "-=0.4"
    );

  }

  /* =========================================
     5. SCROLL ANIMATIONS (AUTHORITY 40/60)
     ========================================= */
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    
    const authTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#authority",
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

    // Animate the left side (Quote) coming in from the left
    authTimeline.fromTo(".gsap-auth-left", 
      { x: -40, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    )
    
    // Stagger the right side checklist coming in from the right
    .fromTo(".gsap-auth-item", 
      { x: 40, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out" },
      "-=0.4" // Start before the left side finishes
    );

  }


  /* =========================================
     THE ELEVATOR (QUIRKY SCROLL TO TOP)
     ========================================= */
  const elevatorBtn = document.getElementById('scrollToTopBtn');
  const elevatorTrack = document.getElementById('elevatorTrack');
  const elevatorCar = document.getElementById('elevatorCar');
  
  if (elevatorBtn && elevatorTrack && elevatorCar) {
    
    // 1. Scroll Event Listener (Moves the car down the track)
    window.addEventListener('scroll', () => {
      
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      
      // Prevent division by zero errors on tiny pages
      const maxScroll = Math.max(scrollHeight - clientHeight, 1); 
      const scrollPercentage = scrollTop / maxScroll;
      
      // Calculate physical limits: Track Height minus Car Height
      const trackHeight = elevatorTrack.clientHeight;
      const carHeight = elevatorCar.clientHeight;
      const maxTravelDistance = trackHeight - carHeight;
      
      // Move the car proportionally
      const currentY = scrollPercentage * maxTravelDistance;
      
      // Use GSAP if available for buttery smoothness, else fallback to CSS transform
      if (typeof gsap !== 'undefined') {
        gsap.to(elevatorCar, { y: currentY, duration: 0.1, ease: "none" });
      } else {
        elevatorCar.style.transform = `translateY(${currentY}px)`;
      }

      // Show the entire elevator apparatus after scrolling 300px
      if (scrollTop > 300) {
        elevatorBtn.classList.add('is-visible');
      } else {
        elevatorBtn.classList.remove('is-visible');
      }
    });

    // 2. Click Event: The Elastic Snap-Up Animation
    elevatorBtn.addEventListener('click', () => {
      
      if (typeof gsap !== 'undefined') {
        // Disable pointer events during animation
        elevatorBtn.style.pointerEvents = 'none';

        // Animate the CAR stretching and snapping to the top
        gsap.to(elevatorCar, {
          y: 0,
          scaleY: 1.4, // Stretches elastically
          scaleX: 0.8, // Thins out
          duration: 0.4,
          ease: "back.out(1.7)", // Bouncy elastic effect
          onComplete: () => {
            gsap.to(elevatorCar, { scaleY: 1, scaleX: 1, duration: 0.2 });
          }
        });

        // Pull the whole page to the top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Hide button and reset
        setTimeout(() => {
          elevatorBtn.classList.remove('is-visible');
          elevatorBtn.style.pointerEvents = 'auto';
        }, 800);

      } else {
        // Fallback if GSAP is missing
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }


  // Cursor

  document.addEventListener("DOMContentLoaded", () => {
  const dot = document.getElementById("cursorDot");
  const outline = document.getElementById("cursorOutline");

  // Track mouse coordinates
  let mouseX = 0;
  let mouseY = 0;

  // Track outline coordinates (for the lag effect)
  let outlineX = 0;
  let outlineY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Move the sharp dot instantly
    gsap.to(dot, {
      x: mouseX - 4,
      y: mouseY - 4,
      duration: 0
    });
  });

  // The Animation Loop for the lagging outline
  function animate() {
    // Lerp formula: current + (target - current) * speed
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;

    gsap.set(outline, {
      x: outlineX - 20,
      y: outlineY - 20
    });

    requestAnimationFrame(animate);
  }
  animate();

  // --- Magnetic Hover Detection ---
  const interactiveElements = document.querySelectorAll('a, button, .phil-card, .pain-card');

  interactiveElements.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      outline.classList.add("cursor-active");
      gsap.to(dot, { scale: 0, duration: 0.2 }); // Hide dot on hover for cleaner look
    });

    el.addEventListener("mouseleave", () => {
      outline.classList.remove("cursor-active");
      gsap.to(dot, { scale: 1, duration: 0.2 });
    });
  });
});