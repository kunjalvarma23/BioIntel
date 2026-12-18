
// BIOINTEL - WEBSITE INTERACTIONS

console.log("Welcome to BioIntel!");

// -------------------------------------
// EXPLORE BUTTON
// -------------------------------------

const exploreButton = document.querySelector(".primary-btn");

if (exploreButton) {
    exploreButton.addEventListener("click", function() {
        console.log("Welcome to BioIntel Research!");
    });
}


// -------------------------------------
// BIOINTEL LIVING BIOLOGICAL NETWORK
// -------------------------------------

const canvas = document.getElementById("bio-network-canvas");

if (canvas) {
    const ctx = canvas.getContext("2d");

    if (ctx) {
        let width = 0;
        let height = 0;
        let nodes = [];
        let animationId;

        const mouse = {
            x: null,
            y: null,
            radius: 120
        };

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const nodeCount = 65;
        const connectionDistance = 125;

        // Create biological network nodes
        function createNodes() {
            nodes = [];

            for (let i = 0; i < nodeCount; i++) {
                nodes.push({
                    x: Math.random() * width,
                    y: Math.random() * height,

                    vx: (Math.random() - 0.5) * 0.25,
                    vy: (Math.random() - 0.5) * 0.25,

                    radius: Math.random() * 2 + 1,
                    phase: Math.random() * Math.PI * 2
                });
            }
        }

        // Adjust canvas to its display size
        function resizeCanvas() {
            const rect = canvas.getBoundingClientRect();
            const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

            width = rect.width;
            height = rect.height;

            canvas.width = width * pixelRatio;
            canvas.height = height * pixelRatio;

            ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

            createNodes();

            if (reducedMotion) {
                drawNetwork(0);
            }
        }

        // Draw nodes and their connections
        function drawNetwork(time = 0) {
            ctx.clearRect(0, 0, width, height);

            // Draw connections between nearby nodes
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const a = nodes[i];
                    const b = nodes[j];

                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < connectionDistance) {
                        const opacity =
                            (1 - distance / connectionDistance) * 0.28;

                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);

                        ctx.strokeStyle =
                            `rgba(77, 178, 220, ${opacity})`;

                        ctx.lineWidth = 0.7;
                        ctx.stroke();
                    }
                }
            }

            // Draw individual network nodes
            nodes.forEach((node) => {
                const pulse = Math.sin(time * 0.001 + node.phase);
                const glow = 0.7 + pulse * 0.3;

                ctx.beginPath();
                ctx.arc(
                    node.x,
                    node.y,
                    node.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle =
                    `rgba(104, 211, 245, ${glow})`;

                ctx.shadowBlur = 12;
                ctx.shadowColor = "#45BDEB";
                ctx.fill();
                ctx.shadowBlur = 0;
            });
        }

        // Animate the network
        function animate(time) {
            nodes.forEach((node) => {
                node.x += node.vx;
                node.y += node.vy;

                // Keep nodes inside the network area
                if (node.x < 0 || node.x > width) {
                    node.vx *= -1;
                }

                if (node.y < 0 || node.y > height) {
                    node.vy *= -1;
                }

                // Subtle response to mouse movement
                if (mouse.x !== null && mouse.y !== null) {
                    const dx = node.x - mouse.x;
                    const dy = node.y - mouse.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < mouse.radius && distance > 0) {
                        const force = (mouse.radius - distance) / mouse.radius;

                        node.x += (dx / distance) * force * 0.35;
                        node.y += (dy / distance) * force * 0.35;
                    }
                }
            });

            drawNetwork(time);
            animationId = requestAnimationFrame(animate);
        }

        // Track mouse position
        canvas.addEventListener("pointermove", (event) => {
            const rect = canvas.getBoundingClientRect();

            mouse.x = event.clientX - rect.left;
            mouse.y = event.clientY - rect.top;
        });

        canvas.addEventListener("pointerleave", () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Initialize
        resizeCanvas();

        if (!reducedMotion) {
            animationId = requestAnimationFrame(animate);
        }

        // Respond to browser resizing
        window.addEventListener("resize", resizeCanvas);
    }
}
