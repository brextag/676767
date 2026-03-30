class ScrollSequenceAnimation {
    constructor() {
        this.canvas = document.getElementById('sequenceCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.animationSection = document.querySelector('.animation-section');
        this.scrollIndicator = document.querySelector('.scroll-indicator');
        
        this.frames = [];
        this.currentFrame = 0;
        this.totalFrames = 60;
        this.isLoading = true;
        
        this.init();
    }

    init() {
        this.setupCanvas();
        this.generateFrames();
        this.setupScrollListener();
        this.hideScrollIndicator();
    }

    setupCanvas() {
        this.canvas.width = 800;
        this.canvas.height = 600;
        
        window.addEventListener('resize', () => {
            this.canvas.width = 800;
            this.canvas.height = 600;
            this.drawFrame(this.currentFrame);
        });
    }

    generateFrames() {
        for (let i = 0; i < this.totalFrames; i++) {
            this.frames.push(this.createFrame(i));
        }
        this.isLoading = false;
        this.drawFrame(0);
    }

    createFrame(frameIndex) {
        const progress = frameIndex / (this.totalFrames - 1);
        
        return () => {
            const ctx = this.ctx;
            const width = this.canvas.width;
            const height = this.canvas.height;
            
            ctx.clearRect(0, 0, width, height);
            
            const gradient = ctx.createLinearGradient(0, 0, width, height);
            gradient.addColorStop(0, `hsl(${280 + progress * 60}, 70%, 50%)`);
            gradient.addColorStop(1, `hsl(${320 + progress * 40}, 70%, 30%)`);
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);
            
            this.drawBattleScene(ctx, width, height, progress);
            this.drawParticles(ctx, width, height, progress);
            this.drawKnockoutText(ctx, width, height, progress);
        };
    }

    drawBattleScene(ctx, width, height, progress) {
        const centerX = width / 2;
        const centerY = height / 2;
        
        ctx.save();
        
        const arenaRadius = 200 + Math.sin(progress * Math.PI) * 50;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(centerX, centerY, arenaRadius, 0, Math.PI * 2);
        ctx.stroke();
        
        const fighter1X = centerX - 100 * Math.cos(progress * Math.PI * 2);
        const fighter1Y = centerY + 50 * Math.sin(progress * Math.PI * 2);
        const fighter2X = centerX + 100 * Math.cos(progress * Math.PI * 2);
        const fighter2Y = centerY - 50 * Math.sin(progress * Math.PI * 2);
        
        this.drawFighter(ctx, fighter1X, fighter1Y, 'red', progress);
        this.drawFighter(ctx, fighter2X, fighter2Y, 'blue', 1 - progress);
        
        if (progress > 0.7) {
            const knockoutScale = (progress - 0.7) / 0.3;
            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.scale(knockoutScale, knockoutScale);
            ctx.fillStyle = 'yellow';
            ctx.font = 'bold 48px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.shadowColor = 'rgba(255, 255, 0, 0.8)';
            ctx.shadowBlur = 20;
            ctx.fillText('KNOCKOUT!', 0, 0);
            ctx.restore();
        }
        
        ctx.restore();
    }

    drawFighter(ctx, x, y, color, intensity) {
        ctx.save();
        ctx.translate(x, y);
        
        ctx.fillStyle = color;
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        
        ctx.beginPath();
        ctx.arc(0, 0, 25, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(-8, -5, 3, 0, Math.PI * 2);
        ctx.arc(8, -5, 3, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = color;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        
        const punchAngle = intensity * Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(30 * Math.cos(punchAngle), 30 * Math.sin(punchAngle));
        ctx.stroke();
        
        ctx.restore();
    }

    drawParticles(ctx, width, height, progress) {
        const particleCount = Math.floor(progress * 30);
        
        for (let i = 0; i < particleCount; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const size = Math.random() * 3 + 1;
            const opacity = Math.random() * 0.8 + 0.2;
            
            ctx.fillStyle = `rgba(255, 215, 0, ${opacity})`;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    drawKnockoutText(ctx, width, height, progress) {
        if (progress < 0.3) return;
        
        const textProgress = (progress - 0.3) / 0.7;
        ctx.save();
        
        ctx.fillStyle = `rgba(255, 255, 255, ${textProgress})`;
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        const texts = ['BATTLE', 'ARENA', 'COMBAT', 'VICTORY'];
        const textIndex = Math.floor(textProgress * texts.length);
        
        if (textIndex < texts.length) {
            ctx.fillText(texts[textIndex], width / 2, height - 50);
        }
        
        ctx.restore();
    }

    setupScrollListener() {
        let isTicking = false;
        
        const updateAnimation = () => {
            const scrollHeight = this.animationSection.offsetHeight - window.innerHeight;
            const scrollProgress = window.scrollY - this.animationSection.offsetTop;
            
            if (scrollProgress >= 0 && scrollProgress <= scrollHeight) {
                const frameIndex = Math.floor((scrollProgress / scrollHeight) * (this.totalFrames - 1));
                this.currentFrame = Math.max(0, Math.min(frameIndex, this.totalFrames - 1));
                this.drawFrame(this.currentFrame);
            }
            
            isTicking = false;
        };
        
        const onScroll = () => {
            if (!isTicking) {
                requestAnimationFrame(updateAnimation);
                isTicking = true;
            }
        };
        
        window.addEventListener('scroll', onScroll);
        updateAnimation();
    }

    drawFrame(frameIndex) {
        if (this.frames[frameIndex]) {
            this.frames[frameIndex]();
        }
    }

    hideScrollIndicator() {
        setTimeout(() => {
            this.scrollIndicator.style.opacity = '0';
            setTimeout(() => {
                this.scrollIndicator.style.display = 'none';
            }, 500);
        }, 3000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ScrollSequenceAnimation();
    
    const smoothScroll = (target) => {
        target.scrollIntoView({
            behavior: 'smooth'
        });
    };
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                smoothScroll(target);
            }
        });
    });
});
