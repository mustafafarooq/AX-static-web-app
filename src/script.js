document.addEventListener('DOMContentLoaded', () => {
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotWrapper = document.getElementById('chatbot-wrapper');

    if (chatbotToggle && chatbotWrapper) {
        chatbotToggle.addEventListener('click', () => {
            chatbotWrapper.classList.toggle('active');
            // Optional: change icon based on state
            const icon = chatbotToggle.querySelector('i');
            if (chatbotWrapper.classList.contains('active')) {
                icon.classList.remove('fa-comments');
                icon.classList.add('fa-times'); // 'x' icon when open
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-comments'); // chat bubble icon when closed
            }
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Optional: Add a subtle animation to elements on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.hero h1, .hero p