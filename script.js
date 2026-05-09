// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Interactive Blob Animation based on cursor position
    const blob1 = document.querySelector('.blob-1');
    const blob2 = document.querySelector('.blob-2');

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        
        // Slight movement towards cursor for an interactive feel
        if (blob1 && blob2) {
            blob1.style.transform = `translate(${x * 0.05}px, ${y * 0.05}px) scale(1.1)`;
            blob2.style.transform = `translate(${-x * 0.05}px, ${-y * 0.05}px) scale(1.1)`;
        }
    });

    // Smooth page transition effect for links
    const links = document.querySelectorAll('a:not([target="_blank"]):not([href^="#"]):not([href^="mailto:"]):not([href^="tel:"])');
    
    for (let i = 0; i < links.length; i++) {
        links[i].addEventListener('click', function(e) {
            const target = this.href;
            // Prevent default only if it's pointing to another page on same domain
            if (target && target.indexOf(window.location.host) !== -1) {
                e.preventDefault();
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.4s ease-out';
                
                setTimeout(() => {
                    window.location.href = target;
                }, 400);
            }
        });
    }
});
