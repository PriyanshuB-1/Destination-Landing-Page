// Initialize Lucide icons
lucide.createIcons();

// Sticky Navbar Logic
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('bg-navy/90', 'backdrop-blur-md', 'py-4', 'shadow-xl');
        navbar.classList.remove('py-6', 'bg-transparent');
    } else {
        navbar.classList.add('py-6', 'bg-transparent');
        navbar.classList.remove('bg-navy/90', 'backdrop-blur-md', 'py-4', 'shadow-xl');
    }
});

// Destination Slider Logic
const slider = document.getElementById('destSlider');
const btnLeft = document.getElementById('slideLeft');
const btnRight = document.getElementById('slideRight');

if (slider && btnLeft && btnRight) {
    btnLeft.addEventListener('click', () => {
        slider.scrollBy({ left: -slider.clientWidth / 2, behavior: 'smooth' });
    });

    btnRight.addEventListener('click', () => {
        slider.scrollBy({ left: slider.clientWidth / 2, behavior: 'smooth' });
    });
}

// Form Submission Simulation
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;

        btn.innerHTML = '<span>Sent!</span>';
        btn.classList.replace('bg-blue-500', 'bg-green-500');

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.classList.replace('bg-green-500', 'bg-blue-500');
            contactForm.reset();
        }, 3000);
    });
}

// Mobile Menu Placeholder (Easily expandable)
console.log('LOCAtE Destination Management initialized.');
