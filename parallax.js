class ParallaxBackground {
    constructor() {
        this.mountainImages = [
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
            'https://images.unsplash.com/photo-1464822759844-d150baec0494?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
            'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
            'https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
            'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'
        ];
        
        this.currentImageIndex = 0;
        this.init();
    }

    init() {
        this.setupParallax();
        this.setupMountainTransitions();
    }

    setupParallax() {
        const updateParallax = () => {
            const scrolled = window.pageYOffset;
            const speed = 0.5;
            const yPos = -(scrolled * speed);
            document.documentElement.style.setProperty('--parallax-y', `${yPos}px`);
        };

        window.addEventListener('scroll', updateParallax);
        updateParallax();
    }

    setupMountainTransitions() {
        const updateMountain = () => {
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const currentScroll = window.pageYOffset;
            const scrollProgress = currentScroll / maxScroll;
            
            const imageIndex = Math.min(
                Math.floor(scrollProgress * this.mountainImages.length),
                this.mountainImages.length - 1
            );
            
            if (imageIndex !== this.currentImageIndex) {
                this.currentImageIndex = imageIndex;
                this.transitionMountain(this.mountainImages[imageIndex]);
            }
        };

        window.addEventListener('scroll', updateMountain);
        updateMountain();
    }

    transitionMountain(newImageUrl) {
        const beforeElement = document.querySelector('body::before');
        const styleElement = document.createElement('style');
        
        styleElement.textContent = `
            body::before {
                background-image: url('${newImageUrl}') !important;
                opacity: 0.4 !important;
            }
        `;
        
        document.head.appendChild(styleElement);
        
        setTimeout(() => {
            styleElement.remove();
        }, 100);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ParallaxBackground();
});
