// JavaScript for portfolio
function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

// Smooth scrolling for anchor links with offset for fixed nav
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        const offsetTop = target.offsetTop - 80; // Adjust for nav height
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    });
});

// Add scroll effect for navbar
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('bg-opacity-90', 'backdrop-blur-md');
    } else {
        nav.classList.remove('bg-opacity-90', 'backdrop-blur-md');
    }
});