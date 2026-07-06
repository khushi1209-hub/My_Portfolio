// Loader ko hatane ke liye
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader-container');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500); // 0.5 second baad poori tarah gayab
    }
});

// Custom Cursor ka basic code (agar aapne HTML me cursor div banaya hai)
const cursor = document.querySelector('.custom-cursor');
const trail = document.querySelector('.cursor-trail');

document.addEventListener('mousemove', (e) => {
    if(cursor && trail) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        setTimeout(() => {
            trail.style.left = e.clientX + 'px';
            trail.style.top = e.clientY + 'px';
        }, 50);
    }
});

// Typing Animation Initialize karna (Typed.js ke liye)
document.addEventListener('DOMContentLoaded', () => {
    new Typed('.typing-text', {
        strings: ['Web Developer', 'C++ Programmer', 'Tech Enthusiast'],
        typeSpeed: 70,
        backSpeed: 40,
        loop: true
    });
    
    // AOS (Animate On Scroll) Initialize karna
    AOS.init({
        duration: 800,
        offset: 150,
        once: true
    });
});