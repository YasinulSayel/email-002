/*==========================================================
    YSDevLoom Premium Digital Business Card
    Script.js - Part 1
    Features:
    ✔ Particle Background
    ✔ Mouse Interaction
    ✔ Canvas Resize
    ✔ Animation Loop
==========================================================*/

/*=========================================
    PARTICLE BACKGROUND
=========================================*/

const canvas = document.getElementById("particles");

if (canvas) {

    const ctx = canvas.getContext("2d");

    /* Canvas Size */

    function resizeCanvas() {

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

    }

    resizeCanvas();

    /* Mouse */

    const mouse = {

        x: null,
        y: null,
        radius: 120

    };

    window.addEventListener("mousemove", (e) => {

        mouse.x = e.clientX;
        mouse.y = e.clientY;

    });

    window.addEventListener("mouseleave", () => {

        mouse.x = null;
        mouse.y = null;

    });

    /*=========================================
        PARTICLE CLASS
    =========================================*/

    class Particle {

        constructor() {

            this.reset();

        }

        reset() {

            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;

            this.size = Math.random() * 3 + 1;

            this.speedX = (Math.random() - 0.5) * 0.8;
            this.speedY = (Math.random() - 0.5) * 0.8;

        }

        update() {

            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x <= 0 || this.x >= canvas.width) {

                this.speedX *= -1;

            }

            if (this.y <= 0 || this.y >= canvas.height) {

                this.speedY *= -1;

            }

            if (mouse.x !== null && mouse.y !== null) {

                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius) {

                    this.x += dx / 25;
                    this.y += dy / 25;

                }

            }

        }

        draw() {

            ctx.beginPath();

            ctx.arc(

                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2

            );

            ctx.fillStyle = "rgba(255,255,255,.85)";

            ctx.fill();

        }

    }

    /*=========================================
        CREATE PARTICLES
    =========================================*/

    let particles = [];

    function createParticles() {

        particles = [];

        const amount = 90;

        for (let i = 0; i < amount; i++) {

            particles.push(new Particle());

        }

    }

    createParticles();

    /*=========================================
        CONNECT LINES
    =========================================*/

    function connectParticles() {

        for (let a = 0; a < particles.length; a++) {

            for (let b = a + 1; b < particles.length; b++) {

                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;

                const distance = dx * dx + dy * dy;

                if (distance < 13000) {

                    ctx.beginPath();

                    ctx.strokeStyle = "rgba(0,180,255,.12)";

                    ctx.lineWidth = 1;

                    ctx.moveTo(

                        particles[a].x,
                        particles[a].y

                    );

                    ctx.lineTo(

                        particles[b].x,
                        particles[b].y

                    );

                    ctx.stroke();

                }

            }

        }

    }

    /*=========================================
        ANIMATION LOOP
    =========================================*/

    function animateParticles() {

        ctx.clearRect(

            0,
            0,
            canvas.width,
            canvas.height

        );

        particles.forEach((particle) => {

            particle.update();

            particle.draw();

        });

        connectParticles();

        requestAnimationFrame(animateParticles);

    }

    animateParticles();

    /*=========================================
        WINDOW RESIZE
    =========================================*/

    window.addEventListener("resize", () => {

        resizeCanvas();

        createParticles();

    });

}

/*==========================================================
    END OF PART 1
==========================================================*//*==========================================================
    Script.js - Part 2
    Features:
    ✔ Copy Email Button
    ✔ Animated Statistics
    ✔ Live Clock
==========================================================*/

/*=========================================
    COPY EMAIL BUTTON
=========================================*/

const copyButton = document.getElementById("copyEmail");

if (copyButton) {

    copyButton.addEventListener("click", async () => {

        const email = "hello@ysdevloom.com";

        try {

            await navigator.clipboard.writeText(email);

            const originalHTML = copyButton.innerHTML;

            copyButton.innerHTML =
                '<i class="fa-solid fa-check"></i> Copied!';

            copyButton.disabled = true;

            setTimeout(() => {

                copyButton.innerHTML = originalHTML;

                copyButton.disabled = false;

            }, 2000);

        } catch (error) {

            alert("Unable to copy email.");

            console.error(error);

        }

    });

}

/*=========================================
    ANIMATED COUNTERS
=========================================*/

const counters = document.querySelectorAll(".stat-number");

function startCounter(counter) {

    const target = Number(counter.dataset.target);

    const duration = 1800;

    let start = null;

    function updateCounter(timestamp) {

        if (!start) start = timestamp;

        const progress = timestamp - start;

        const value = Math.min(

            Math.floor((progress / duration) * target),

            target

        );

        counter.textContent = value;

        if (value < target) {

            requestAnimationFrame(updateCounter);

        }

    }

    requestAnimationFrame(updateCounter);

}

/* Run counters only when visible */

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                startCounter(entry.target);

                obs.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.4

    });

    counters.forEach(counter => observer.observe(counter));

} else {

    counters.forEach(startCounter);

}

/*=========================================
    LIVE CLOCK
=========================================*/

const liveClock = document.getElementById("liveClock");

function updateClock() {

    if (!liveClock) return;

    const now = new Date();

    liveClock.textContent = now.toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit",

        second: "2-digit"

    });

}

updateClock();

setInterval(updateClock, 1000);

/*==========================================================
    END OF PART 2
==========================================================*//*==========================================================
    Script.js - Part 3
    Features:
    ✔ Mouse Spotlight
    ✔ Floating Shape Parallax
    ✔ Smooth Animation
==========================================================*/

/*=========================================
    SIGNATURE INTERACTION
=========================================*/

const signature = document.querySelector(".signature");
const mouseLight = document.querySelector(".mouse-light");
const shapes = document.querySelectorAll(".shape");

if (signature && mouseLight) {

    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;

    let animationRunning = false;

    function animateLight() {

        currentX += (mouseX - currentX) * 0.15;
        currentY += (mouseY - currentY) * 0.15;

        mouseLight.style.left = `${currentX}px`;
        mouseLight.style.top = `${currentY}px`;

        if (
            Math.abs(mouseX - currentX) > 0.1 ||
            Math.abs(mouseY - currentY) > 0.1
        ) {

            requestAnimationFrame(animateLight);

        } else {

            animationRunning = false;

        }

    }

    signature.addEventListener("mousemove", (e) => {

        const rect = signature.getBoundingClientRect();

        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;

        if (!animationRunning) {

            animationRunning = true;

            requestAnimationFrame(animateLight);

        }

    });

    signature.addEventListener("mouseenter", () => {

        mouseLight.style.opacity = "1";

    });

    signature.addEventListener("mouseleave", () => {

        mouseLight.style.opacity = "0";

    });

}

/*=========================================
    FLOATING SHAPES PARALLAX
=========================================*/

if (shapes.length > 0) {

    document.addEventListener("mousemove", (e) => {

        const x =
            (e.clientX / window.innerWidth - 0.5) * 30;

        const y =
            (e.clientY / window.innerHeight - 0.5) * 30;

        shapes.forEach((shape, index) => {

            const speed = (index + 1) * 0.25;

            shape.style.transform = `
                translate(
                    ${x * speed}px,
                    ${y * speed}px
                )
            `;

        });

    });

}

/*=========================================
    BUTTON RIPPLE EFFECT
=========================================*/

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        ripple.style.left =
            `${e.clientX - rect.left}px`;

        ripple.style.top =
            `${e.clientY - rect.top}px`;

        ripple.className = "ripple";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

/*==========================================================
    END OF PART 3
==========================================================*//*==========================================================
    Script.js - Part 4
    FINAL PRODUCTION VERSION

    ✔ Page Loader Animation
    ✔ Scroll Reveal
    ✔ Card Tilt Effect
    ✔ Lazy Animation
    ✔ Performance Optimization
==========================================================*/


/*=========================================
        PAGE LOADED
=========================================*/

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


/*=========================================
        REVEAL ANIMATION
=========================================*/

const revealItems = document.querySelectorAll(

    ".service,\
    .contact-card,\
    .stat-card,\
    .qr-section,\
    .availability-card"

);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },

        {

            threshold: .15

        }

    );

    revealItems.forEach(item => {

        item.classList.add("hidden");

        revealObserver.observe(item);

    });

}




/*=========================================
        SOCIAL ICON HOVER
=========================================*/

document.querySelectorAll(".social a")

.forEach(icon => {

    icon.addEventListener("mouseenter", () => {

        icon.style.transform =

            "translateY(-8px) scale(1.15)";

    });

    icon.addEventListener("mouseleave", () => {

        icon.style.transform = "";

    });

});


/*=========================================
        PRELOAD IMAGES
=========================================*/

window.addEventListener("load", () => {

    document

    .querySelectorAll("img")

    .forEach(img => {

        if (img.complete) return;

        img.loading = "eager";

    });

});


/*=========================================
        CONSOLE MESSAGE
=========================================*/

console.log(

"%cYSDevLoom Premium Digital Card Loaded",

"color:#00bfff;font-size:18px;font-weight:bold;"

);


/*==========================================================
                END OF FILE
==========================================================*/