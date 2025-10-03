document.addEventListener('DOMContentLoaded', function() {
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const contactForm = document.getElementById('contactForm');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        animateOnScroll();
    });

    hamburger.addEventListener('click', function() {
        nav.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
            
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    function animateOnScroll() {
        const elements = document.querySelectorAll('.service-card, .portfolio-item, .feature-card, .visual-element');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            
            if (elementTop < window.innerHeight - 100 && elementBottom > 0) {
                element.classList.add('slide-up', 'visible');
            }
        });
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .portfolio-item, .feature-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // if (contactForm) {
    //     contactForm.addEventListener('submit', function(e) {
    //         e.preventDefault();
            
    //         const name = document.getElementById('name').value;
    //         const email = document.getElementById('email').value;
    //         const message = document.getElementById('message').value;
            
    //         if (name && email && message) {
    //             alert('Thank you for your message! We will get back to you soon.');
    //             contactForm.reset();
    //         }
    //     });
    // }

    const modal = document.getElementById('serviceModal');
    const serviceButtons = document.querySelectorAll('.service-btn');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    const serviceForm = document.getElementById('serviceForm');
    const serviceTypeInput = document.getElementById('serviceType');
    const formContainer = document.getElementById('formContainer');
    const thankYouContainer = document.getElementById('thankYouContainer');
    const modalCloseBtn = document.querySelector('.modal-close-btn');

    if (modal && serviceForm && serviceButtons.length > 0) {
        serviceButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const serviceName = this.getAttribute('data-service');
                openModal(serviceName);
            });
        });

        function openModal(serviceName) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            formContainer.style.display = 'block';
            thankYouContainer.style.display = 'none';
            serviceForm.reset();
            serviceTypeInput.value = serviceName;
        }

        function closeModal() {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
            serviceForm.reset();
        }

        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
        }
        
        if (modalOverlay) {
            modalOverlay.addEventListener('click', closeModal);
        }
        
        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', closeModal);
        }

        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });

        serviceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('modalName').value,
                email: document.getElementById('modalEmail').value,
                message: document.getElementById('modalMessage').value,
                service: serviceTypeInput.value
            };
            
            console.log('Service Request:', formData);
            
            formContainer.style.display = 'none';
            thankYouContainer.style.display = 'block';
        });
    }

    animateOnScroll();
});


//for service form
        serviceForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Submit form to Google Form using hidden iframe
            serviceForm.submit();

            // After submission, show thank you screen
            setTimeout(() => {
                formContainer.style.display = 'none';
                thankYouContainer.style.display = 'block';
            }, 500); // small delay so iframe can catch the submit
        });


//shit I don't know
const contactForm = document.getElementById('contactForm');
const contactFormContainer = contactForm ? contactForm.parentElement : null;

// Create a thank-you container dynamically if not already present
let contactThankYouContainer = document.getElementById('contactThankYou');
if (!contactThankYouContainer && contactFormContainer) {
    contactThankYouContainer = document.createElement('div');
    contactThankYouContainer.id = 'contactThankYou';
    contactThankYouContainer.style.display = 'none';
    contactThankYouContainer.innerHTML = `
        <div class="thank-you-icon">
            <i class="fas fa-check-circle"></i>
        </div>
        <h2 class="modal-title">Thank You!</h2>
        <p class="thank-you-message">We've received your message and will get back to you shortly.</p>
    `;
    contactFormContainer.appendChild(contactThankYouContainer);
}

// if (contactForm) {
//     // Optional: add hidden input for "serviceType" or category
//     let hiddenInput = contactForm.querySelector('input[name="entry.1341785033"]');
//     if (!hiddenInput) {
//         hiddenInput = document.createElement('input');
//         hiddenInput.type = 'hidden';
//         hiddenInput.name = 'entry.1341785033'; // Google Form entry ID
//         hiddenInput.value = 'Get In Touch';     // Hardcoded value
//         contactForm.appendChild(hiddenInput);
//     }

//     contactForm.addEventListener('submit', function(e) {
//         e.preventDefault();

//         // Submit the form (can be a Google Form or your server endpoint)
//         contactForm.submit();

//         // Hide form and show thank-you message
//         contactForm.style.display = 'none';
//         contactThankYouContainer.style.display = 'block';
//     });
// }

if (contactForm) {
    // Optional: add hidden input for "serviceType" or category
    let hiddenInput = contactForm.querySelector('input[name="entry.1341785033"]');
    if (!hiddenInput) {
        hiddenInput = document.createElement('input');
        hiddenInput.type = 'hidden';
        hiddenInput.name = 'entry.1341785033'; // Google Form entry ID
        hiddenInput.value = 'Get In Touch';     // Hardcoded value
        contactForm.appendChild(hiddenInput);
    }
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Submit form
        contactForm.submit();

        // Hide form and show thank-you popup
        // contactForm.style.display = 'none';
        contactThankYouContainer.style.display = 'block';

        // Add close button if not present
        if (!contactThankYouContainer.querySelector('button')) {
            const closeBtn = document.createElement('button');
            closeBtn.className += ' btn btn-secondary';
            closeBtn.textContent = 'Close';
            contactThankYouContainer.appendChild(closeBtn);

            closeBtn.addEventListener('click', function() {
                contactThankYouContainer.style.display = 'none';
                // contactForm.style.display = 'block';
                contactForm.reset();
            });
        }
    });
}
