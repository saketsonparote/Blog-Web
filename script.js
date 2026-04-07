document.addEventListener('DOMContentLoaded', function () {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    const subscribeForm = document.getElementById('subscribe-form');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function (event) {
            event.preventDefault();
            alert('Thanks for subscribing! You will receive updates when new posts are published.');
            subscribeForm.reset();
        });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            alert('Thanks for your message! I will get back to you soon.');
            contactForm.reset();
        });
    }

    const navLinks = document.querySelectorAll('.site-nav a');
    navLinks.forEach(function (link) {
        if (link.href === window.location.href || link.getAttribute('href') === window.location.pathname.split('/').pop()) {
            link.classList.add('active');
        }
    });
});