document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');
    const mainContainer = document.getElementById('mainContainer');
    const countdownContainer = document.getElementById('countdown');
    const unlockContent = document.getElementById('unlockContent');
    const subMessage = document.querySelector('.sub-message');
    const forYouBtn = document.getElementById('forYouBtn');
    const celebration = document.getElementById('celebration');
    const interactiveCard = document.getElementById('interactiveCard');
    const cardInner = document.querySelector('.card-inner');
    const openLetterBtn = document.getElementById('openLetterBtn');
    const cardContainer = document.querySelector('.card-container');
    const envelopeSection = document.getElementById('envelopeSection');
    const envelope = document.getElementById('envelope');
    const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
    const nextBtn = document.getElementById('nextBtn');
    const devScene = document.getElementById('devScene');

    const confettiCanvas = document.getElementById('confetti');
    const ctx = confettiCanvas.getContext('2d');

    const targetDate = new Date('2026-02-7T00:00:00');

    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    window.addEventListener('resize', () => {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    });

    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            mainContainer.classList.remove('hidden');
            startTimer();
        }, 500);
    }, 3000);

    function startTimer() {
        if (targetDate - new Date().getTime() <= 0) {
            showUnlockContent();
            return;
        }

        const timerInterval = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance > 0) {
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);

                document.getElementById('days').innerText = days;
                document.getElementById('hours').innerText = hours;
                document.getElementById('minutes').innerText = minutes;
                document.getElementById('seconds').innerText = seconds;
            } else {
                clearInterval(timerInterval);
                showUnlockContent();
            }
        }, 10);
    }

    function showUnlockContent() {
        subMessage.classList.add('hidden');
        document.querySelector('.timer-box').style.opacity = '0.5';
        unlockContent.classList.remove('hidden');
    }

    openLetterBtn.classList.remove('hidden');
    openLetterBtn.style.display = 'block';

    forYouBtn.addEventListener('click', () => {
        countdownContainer.classList.add('hidden');
        celebration.classList.remove('hidden');
        setTimeout(() => { startConfetti(); }, 500);
    });

    openLetterBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        cardContainer.style.display = 'none';
        envelopeSection.classList.remove('hidden');
    });

    let isEnvelopeOpen = false;
    const openEnvelope = () => {
        if (!isEnvelopeOpen) {
            envelope.classList.add('open');
            isEnvelopeOpen = true;
            openEnvelopeBtn.style.display = 'none';
            startConfetti();
            spawnButterflies(); // Spawn multiple butterflies

            nextBtn.classList.remove('hidden');
        } else {
            envelope.classList.remove('open');
            isEnvelopeOpen = false;
        }
    };

    envelope.addEventListener('click', openEnvelope);
    openEnvelopeBtn.addEventListener('click', openEnvelope);

    function spawnButterflies() {
        const butterflyCount = 15;
        const envelopeRect = envelope.getBoundingClientRect();
        const startX = envelopeRect.left + envelopeRect.width / 2;
        const startY = envelopeRect.top + envelopeRect.height / 2;

        for (let i = 0; i < butterflyCount; i++) {
            const butterfly = document.createElement('div');
            butterfly.classList.add('butterfly');
            butterfly.textContent = '🦋';

            // Random start position near envelope center
            const randomOffsetX = (Math.random() - 0.5) * 50;
            const randomOffsetY = (Math.random() - 0.5) * 50;
            butterfly.style.left = `${startX + randomOffsetX}px`;
            butterfly.style.top = `${startY + randomOffsetY}px`;

            // Random flight path values
            butterfly.style.setProperty('--tx-1', `${(Math.random() - 0.5) * 200}px`);
            butterfly.style.setProperty('--ty-1', `${-Math.random() * 200 - 50}px`);
            butterfly.style.setProperty('--r-1', `${Math.random() * 90 - 45}deg`);

            butterfly.style.setProperty('--tx-2', `${(Math.random() - 0.5) * 400}px`);
            butterfly.style.setProperty('--ty-2', `${-Math.random() * 400 - 100}px`);
            butterfly.style.setProperty('--r-2', `${Math.random() * 180 - 90}deg`);

            butterfly.style.setProperty('--tx-3', `${(Math.random() - 0.5) * 600}px`);
            butterfly.style.setProperty('--ty-3', `${-Math.random() * 600 - 200}px`);
            butterfly.style.setProperty('--r-3', `${Math.random() * 360}deg`);

            // Random animation duration and delay
            const duration = 3 + Math.random() * 2;
            butterfly.style.animation = `floatButterfly ${duration}s ease-in-out forwards`;
            butterfly.style.animationDelay = `${Math.random() * 0.5}s`;

            document.body.appendChild(butterfly);

            // Cleanup after animation
            setTimeout(() => {
                butterfly.remove();
            }, duration * 1000 + 1000);
        }
    }



    nextBtn.addEventListener('click', async () => {
        console.log('Next button clicked!');
        envelopeSection.classList.add('hidden');
        celebration.classList.add('hidden'); // Hide the pink celebration background

        // Run all celebration animations before dev scene
        await runCelebrationAnimations();

        // Now show dev scene and play it
        devScene.classList.remove('hidden');
        playDevScene();
    });

    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    async function runCelebrationAnimations() {
        try {
            console.log('Starting celebration animations...');

            // Countdown Sequence (3-2-1)
            await wait(500);
            const countdownScene = document.getElementById('countdownScene');
            const countdownNumber = document.querySelector('.countdown-number');

            console.log('Countdown elements:', countdownScene, countdownNumber);

            if (!countdownScene || !countdownNumber) {
                console.error('Countdown elements not found!');
                return;
            }

            countdownScene.classList.remove('hidden');
            countdownScene.style.display = 'flex'; // Explicitly set display
            console.log('Countdown scene shown');

            // Countdown from 3 to 1
            for (let i = 3; i >= 1; i--) {
                console.log('Counting:', i);
                countdownNumber.textContent = i;
                countdownNumber.style.animation = 'none';
                setTimeout(() => {
                    countdownNumber.style.animation = 'countdownPulse 1s ease-in-out';
                }, 10);
                await wait(1000);
            }

            countdownScene.style.opacity = '0';
            countdownScene.style.transition = 'opacity 0.5s ease';
            await wait(500);
            countdownScene.classList.add('hidden');
            countdownScene.style.opacity = '1';
            console.log('Countdown complete');

            // Fireworks and Party Poppers Scene
            await wait(300);
            const fireworksScene = document.getElementById('fireworksScene');
            const fireworksCanvas = document.getElementById('fireworksCanvas');

            console.log('Fireworks elements:', fireworksScene, fireworksCanvas);

            if (!fireworksScene || !fireworksCanvas) {
                console.error('Fireworks elements not found!');
                return;
            }

            fireworksScene.classList.remove('hidden');
            fireworksScene.style.display = 'block'; // Explicitly set display

            // Start fireworks animation
            if (typeof startFireworks === 'function') {
                startFireworks(fireworksCanvas);
                console.log('Fireworks started');
            } else {
                console.error('startFireworks function not found!');
            }

            // Wait for fireworks and poppers to display
            await wait(10000); // Increased to 10 seconds

            fireworksScene.style.opacity = '0';
            fireworksScene.style.transition = 'opacity 1s ease';
            await wait(1000);
            fireworksScene.classList.add('hidden');
            fireworksScene.style.opacity = '1';
            console.log('Fireworks complete');

            // For You Scene
            await wait(300);
            const forYouScene = document.getElementById('forYouScene');
            const heartsRain = document.querySelector('.hearts-rain');

            console.log('For You elements:', forYouScene, heartsRain);

            forYouScene.classList.remove('hidden');
            forYouScene.style.display = 'flex'; // Explicitly set display

            // Create falling hearts
            for (let i = 0; i < 20; i++) {
                setTimeout(() => {
                    const heart = document.createElement('div');
                    heart.className = 'heart';
                    heart.textContent = ['❤️', '💕', '💖', '💗'][Math.floor(Math.random() * 4)];
                    heart.style.left = Math.random() * 100 + '%';
                    heart.style.animationDelay = Math.random() * 0.5 + 's';
                    heartsRain.appendChild(heart);

                    setTimeout(() => heart.remove(), 3000);
                }, i * 150);
            }

            await wait(3000);

            forYouScene.style.opacity = '0';
            forYouScene.style.transition = 'opacity 1s ease';
            await wait(1000);
            forYouScene.classList.add('hidden');
            forYouScene.style.opacity = '1';
            console.log('For You complete');

            // Flower Garden Sequence
            await wait(500);
            const flowerGarden = document.getElementById('flowerGarden');

            console.log('Flower garden element:', flowerGarden);

            flowerGarden.classList.remove('hidden');
            flowerGarden.style.display = 'flex'; // Explicitly set display

            // Wait for flowers to grow and text to appear (about 8 seconds)
            await wait(8000);

            // Hide flower garden
            flowerGarden.style.opacity = '0';
            flowerGarden.style.transition = 'opacity 1s ease';
            await wait(1000);
            flowerGarden.classList.add('hidden');
            flowerGarden.style.opacity = '1';
            console.log('Flowers complete');

            console.log('All celebrations complete!');
            playDevScene(); // Trigger the next scene
        } catch (error) {
            console.error('Error in celebration animations:', error);
        }
    }


    async function playDevScene() {
        console.log('playDevScene STARTED');
        const devScene = document.getElementById('devScene');
        if (devScene) {
            console.log('devScene found, making visible');
            devScene.classList.remove('hidden');
            devScene.style.display = 'flex'; // Use flex for centering
            console.log('devScene display set to flex');
            // Force z-index just in case
            devScene.style.zIndex = '99999';
        } else {
            console.error('devScene NOT FOUND');
        }

        const male = document.querySelector('.dev-person.male');
        const female = document.querySelector('.dev-person.female');
        console.log('Male element:', male);
        console.log('Female element:', female);

        const maleSpeech = document.getElementById('maleSpeech');
        const femaleSpeech = document.getElementById('femaleSpeech');
        const cakeContainer = document.getElementById('cakeContainer');
        const proposalContainer = document.getElementById('proposalContainer');
        const yesBtn = document.getElementById('yesBtn');
        const noBtn = document.getElementById('noBtn');
        const balloonsContainer = document.getElementById('balloonsContainer');
        const closingNote = document.getElementById('closingNote');

        // Initial Appearance
        await wait(500);
        male.classList.add('visible');
        await wait(500);
        maleSpeech.innerText = "Hamasha Khush Raho";
        maleSpeech.classList.add('visible');

        await wait(2000);
        female.classList.add('visible');
        await wait(500);
        femaleSpeech.innerText = "Thanksss";
        femaleSpeech.classList.add('visible');

        // Cake Sequence
        await wait(2000);
        maleSpeech.classList.remove('visible');
        femaleSpeech.classList.remove('visible');

        await wait(500);
        cakeContainer.classList.remove('hidden'); // Show Cake

        await wait(1000);
        maleSpeech.innerText = "khao gii?";
        maleSpeech.classList.add('visible');

        await wait(2000);
        femaleSpeech.innerText = "yes why not";
        femaleSpeech.classList.add('visible');

        await wait(2000);
        maleSpeech.classList.remove('visible');
        femaleSpeech.classList.remove('visible');

        // Feeding Animation
        cakeContainer.classList.add('feeding');

        await wait(2000);
        cakeContainer.classList.add('hidden'); // Hide cake after eating

        await wait(500);
        maleSpeech.innerText = "sada asy ii khush rho";
        maleSpeech.classList.add('visible');

        await wait(2500);
        femaleSpeech.innerText = "gg";
        femaleSpeech.classList.add('visible');

        await wait(2000);
        maleSpeech.classList.remove('visible');
        femaleSpeech.classList.remove('visible');

        await wait(500);
        maleSpeech.innerText = "InshAllah aj ya sb web py krna para wife ban jao asal m is s b zada acha surprise mily ga";
        maleSpeech.classList.add('visible');

        await wait(7000);
        maleSpeech.classList.remove('visible');

        // Proposal Sequence
        await wait(500);
        maleSpeech.innerText = "Will you be mine forever and ever?";
        maleSpeech.classList.add('visible');

        await wait(1000);
        proposalContainer.classList.remove('hidden');

        // Handle Proposal Response
        const handleResponse = async (response) => {
            proposalContainer.classList.add('hidden');
            maleSpeech.classList.remove('visible');

            // Submit to Netlify Forms
            const formData = new FormData();
            formData.append('form-name', 'proposal_response');
            formData.append('answer', response);

            try {
                await fetch('/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams(formData).toString()
                });
                console.log('Response saved successfully');
            } catch (error) {
                console.error('Error saving response:', error);
            }

            if (response === 'yes') {
                await wait(500);
                maleSpeech.innerText = "thanks to chose and trust me forever and ever of your life";
                maleSpeech.classList.add('visible');
                await wait(4000);
                maleSpeech.classList.remove('visible');

                await wait(500);
                maleSpeech.innerText = "for my future wifoo";
                maleSpeech.classList.add('visible');
                await wait(3000);
                maleSpeech.classList.remove('visible');

                // Proceed to Balloons and Closing
                playBalloonsAndClosing();
            } else {
                await wait(500);
                maleSpeech.innerText = "Ma tmhary fasly ki mukamal qadar krta ho magar apny ap ko or bahtr karny ki koshish karo ga taa k tmhara fasla haan m badal sko";
                maleSpeech.style.fontSize = "1rem"; // Make text smaller to fit
                maleSpeech.classList.add('visible');
                // No balloons or closing note if 'No'? Or show them anyway? 
                // User didn't specify what happens after the sad message. 
                // Assuming we stop here or show closing note after a long pause.
                // Let's show closing note after a long pause to complete the flow gracefully.
                await wait(6000);
                playBalloonsAndClosing();
            }
        };

        yesBtn.onclick = () => handleResponse('yes');
        noBtn.onclick = () => handleResponse('no');

        function playBalloonsAndClosing() {
            const messages = [
                "It's my queen birthday",
                "Happy birthday dear",
                "My friend",
                "My wife",
                "My jan"
            ];

            const colors = ['#ff6b81', '#a29bfe', '#fab1a0', '#74b9ff', '#fdcb6e'];

            messages.forEach((msg, index) => {
                setTimeout(() => {
                    const balloon = document.createElement('div');
                    balloon.classList.add('balloon');
                    balloon.innerText = msg;
                    balloon.style.backgroundColor = colors[index % colors.length];
                    balloon.style.left = `calc(50% - 60px)`; // Center spawn
                    balloonsContainer.appendChild(balloon);
                }, index * 1200);
            });

            setTimeout(() => {
                // Hide avatars so closing note centers
                const devContainer = document.querySelector('.dev-container');
                if (devContainer) {
                    devContainer.style.display = 'none';
                }

                closingNote.classList.remove('hidden');
                setTimeout(() => closingNote.classList.add('visible'), 100);

                // Show "One more thing" button after delay
                setTimeout(() => {
                    const btn = document.getElementById('oneMoreThingBtn');
                    if (btn) {
                        btn.classList.remove('hidden');
                        btn.onclick = () => {
                            const devScene = document.getElementById('devScene');
                            if (devScene) devScene.style.display = 'none';

                            const loveScene = document.getElementById('loveReasonsScene');
                            if (loveScene) {
                                loveScene.classList.remove('hidden');
                                // Trigger generator setup if needed, or it's ready
                                if (typeof setupLoveGenerator === 'function') setupLoveGenerator();
                            }
                        };
                    }
                }, 3000);

                startConfetti();
            }, messages.length * 1200 + 1000);
        }
    }

    // Fireworks Animation
    function startFireworks(canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const fireworks = [];
        const particles = [];

        class Firework {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = canvas.height;
                this.targetY = Math.random() * canvas.height * 0.4;
                this.speed = 3;
                this.radius = 3;
                this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
                this.exploded = false;
            }

            update() {
                if (this.y > this.targetY) {
                    this.y -= this.speed;
                } else if (!this.exploded) {
                    this.explode();
                    this.exploded = true;
                }
            }

            draw() {
                if (!this.exploded) {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.fill();

                    // Trail effect
                    ctx.beginPath();
                    ctx.moveTo(this.x, this.y);
                    ctx.lineTo(this.x, this.y + 20);
                    ctx.strokeStyle = this.color;
                    ctx.lineWidth = 2;
                    ctx.stroke();
                }
            }

            explode() {
                const particleCount = 50;
                for (let i = 0; i < particleCount; i++) {
                    particles.push(new Particle(this.x, this.y, this.color));
                }
            }
        }

        class Particle {
            constructor(x, y, color) {
                this.x = x;
                this.y = y;
                this.color = color;
                this.radius = Math.random() * 2 + 1;
                this.velocity = {
                    x: (Math.random() - 0.5) * 8,
                    y: (Math.random() - 0.5) * 8
                };
                this.gravity = 0.1;
                this.opacity = 1;
                this.decay = Math.random() * 0.02 + 0.01;
            }

            update() {
                this.velocity.y += this.gravity;
                this.x += this.velocity.x;
                this.y += this.velocity.y;
                this.opacity -= this.decay;
            }

            draw() {
                ctx.save();
                ctx.globalAlpha = this.opacity;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
                ctx.restore();
            }
        }

        function animate() {
            ctx.fillStyle = 'rgba(10, 14, 39, 0.2)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            if (Math.random() < 0.05) {
                fireworks.push(new Firework());
            }

            for (let i = fireworks.length - 1; i >= 0; i--) {
                fireworks[i].update();
                fireworks[i].draw();

                if (fireworks[i].exploded) {
                    fireworks.splice(i, 1);
                }
            }

            for (let i = particles.length - 1; i >= 0; i--) {
                particles[i].update();
                particles[i].draw();

                if (particles[i].opacity <= 0) {
                    particles.splice(i, 1);
                }
            }

            requestAnimationFrame(animate);
        }

        animate();
    }

    let confettiParticles = [];

    function startConfetti() {
        for (let i = 0; i < 150; i++) {
            confettiParticles.push(new Confetti());
        }
        animateConfetti();
    }
    window.startConfetti = startConfetti;

    class Confetti {
        constructor() {
            this.x = Math.random() * confettiCanvas.width;
            this.y = Math.random() * confettiCanvas.height - confettiCanvas.height;
            this.color = `hsl(${Math.random() * 360}, 100%, 70%)`;
            this.size = Math.random() * 8 + 4;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = Math.random() * 2 - 1;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;

            if (this.y > confettiCanvas.height) {
                this.y = -this.size;
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }

    function animateConfetti() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confettiParticles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateConfetti);
    }
});

// Love Generator Logic
// Love Generator Logic
function setupLoveGenerator() {
    const reasons = [
        "Your beautiful smile", "The way you laugh", "Your kindness", "How you support me",
        "Our late night chats", "Your silly jokes", "Your intelligence", "The way you look at me",
        "Your passion", "Your creativity", "How you inspire me", "Your gentle voice",
        "Your strength", "Your sense of style",
        "Your adventurous spirit", "Your honesty", "Your loyalty", "Your patience",
        "How understanding you are", "Your cute expressions", "Your dedication", "Your ambition",
        "Your sparkling eyes", "How you make me feel special", "Your generosity", "Your confidence",
        "Your humility", "Your positive energy", "Your resilience", "Your thoughtfulness",
        "Your grace", "Your elegance", "Your compassion", "Your wisdom",
        "Your bubbly personality", "Your authenticity", "Your forgiveness", "Your encouragement",
        "Your warmth", "Your charm", "Your sweetness", "Your caring nature",
        "Your brilliance", "Your intuition", "Your playfulness", "Your soul", "Everything about you",
        "Your heart", "YOU being YOU ❤️",
        "I am obsessed with your eyes", "Your lips are like rose petals",
        "Your voice is my favorite melody", "I get lost in your gaze",
        "Your touch is magic", "You are poetry in motion",
        "Every moment with you is a treasure", "You are my dream come true"
    ];

    const heartBtn = document.getElementById('heartButton');
    const reasonText = document.getElementById('loveReasonText');
    const loveTitle = document.querySelector('.love-title');
    const clickHint = document.querySelector('.click-hint');
    const finalMessage = document.getElementById('finalMessage');

    let currentIndex = 0;
    let clickCount = 0;
    const clicksToFinale = reasons.length; // Show final message after ALL reasons

    if (heartBtn && reasonText) {
        heartBtn.onclick = () => {
            clickCount++;

            // Check for Finale
            if (clickCount > clicksToFinale) {
                // Hide Generator UI
                heartBtn.classList.add('hidden');
                reasonText.classList.add('hidden');
                if (loveTitle) loveTitle.classList.add('hidden');
                if (clickHint) clickHint.classList.add('hidden');

                // Show Final Message
                if (finalMessage) finalMessage.classList.remove('hidden');
                return;
            }

            // Pulse animation reset
            heartBtn.style.animation = 'none';
            // Trigger reflow
            void heartBtn.offsetHeight;
            heartBtn.style.animation = 'pulseHeart 0.5s';

            // Sequential selection
            const currentReason = reasons[currentIndex];

            // Increment and loop
            currentIndex = (currentIndex + 1) % reasons.length;

            // Fade out, change text, fade in
            reasonText.style.opacity = '0';
            setTimeout(() => {
                reasonText.innerText = currentReason;
                reasonText.style.opacity = '1';

                setTimeout(() => {
                    heartBtn.style.animation = 'pulseHeart 1.5s infinite';
                }, 500);
            }, 300);
        };
    }

    // New Interactions
    const travelBtn = document.getElementById('travelBtn');
    const candleBtn = document.getElementById('candleBtn');
    const destinationsScene = document.getElementById('destinationsScene');
    const candleScene = document.getElementById('candleScene');
    const loveReasonsScene = document.getElementById('loveReasonsScene');

    if (travelBtn) {
        travelBtn.addEventListener('click', () => {
            loveReasonsScene.classList.add('hidden');
            destinationsScene.classList.remove('hidden');
            // Trigger confetti when reaching the final scene
            startConfetti();
        });
    }
}
