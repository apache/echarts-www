(function () {
    const triggers = document.getElementsByClassName('hidden-confetti');
    if (!triggers.length) {
        return;
    }
    const echartsColors = ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272', '#fc8452', '#9a60b4', '#ea7ccc'];
    const animatingFlag = '__isAnimating';

    for (let i = 0, len = triggers.length; i < len; i++) {
        triggers[i].addEventListener('click', onTriggerClick);
    }

    function onTriggerClick(e) {
        e.currentTarget[animatingFlag] || launchConfetti(e.currentTarget, e.clientX, e.clientY);
    }

    function launchConfetti(triggerEl, originX, originY) {
        triggerEl[animatingFlag] = true;
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        Object.assign(canvas.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100vw',
            height: '100vh',
            pointerEvents: 'none',
            zIndex: '9999'
        });

        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.scale(dpr, dpr);
        document.body.appendChild(canvas);

        const particles = Array.from({ length: 65 }, function () {
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
            const speed = 7 + Math.random() * 9;
            return {
                x: originX,
                y: originY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 2,
                size: 6 + Math.random() * 5,
                color: echartsColors[Math.floor(Math.random() * echartsColors.length)],
                rotation: Math.random() * 360,
                vRotation: (Math.random() - 0.5) * 12,
                opacity: 1
            };
        });

        function render() {
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            let activeCount = 0;

            for (const p of particles) {
                p.vy += 0.28;
                p.vx *= 0.99;
                p.x += p.vx;
                p.y += p.vy;
                p.rotation += p.vRotation;

                if (p.vy > 0) {
                    p.opacity -= 0.012;
                }

                if (p.opacity > 0 && p.y < window.innerHeight + 20) {
                    activeCount++;
                    ctx.save();
                    ctx.globalAlpha = Math.max(0, p.opacity);
                    ctx.translate(p.x, p.y);
                    ctx.rotate((p.rotation * Math.PI) / 180);
                    ctx.fillStyle = p.color;
                    ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
                    ctx.restore();
                }
            }

            if (activeCount > 0) {
                requestAnimationFrame(render);
            }
            else {
                canvas.remove();
                triggerEl[animatingFlag] = false;
            }
        }

        requestAnimationFrame(render);
    }
})();