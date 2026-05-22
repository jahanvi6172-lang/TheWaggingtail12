const menuToggle = document.querySelector('#menu-toggle');
const navLinks = document.querySelectorAll('.nav a');
const navbar = document.querySelector('.navbar');
const cards = document.querySelectorAll('.card');
const footerCols = document.querySelectorAll('.col');
const faqItems = document.querySelectorAll('.faq-item');


navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        if (menuToggle) {
            menuToggle.checked = false;
        }
    });
});


window.addEventListener('scroll', function () {
    if (window.scrollY > 40) {
        navbar.classList.add('navbar-scrolled');
    }
    else {
        navbar.classList.remove('navbar-scrolled');
    }
});

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

cards.forEach(function (card, index) {
    card.style.transitionDelay = (index * 120) + 'ms';
    revealObserver.observe(card);
});

footerCols.forEach(function (col, index) {
    col.style.transitionDelay = (index * 120) + 'ms';
    revealObserver.observe(col);
});


let counterStarted = false;
const impactSection = document.querySelector('.impact');

function startCounters() {
    cards.forEach(function (card) {
        const numberElement = card.querySelector('h3');
        const originalText = numberElement.textContent;
        const finalNumber = parseInt(originalText.replace(/[^0-9]/g, ''));
        let currentNumber = 0;
        const speed = Math.ceil(finalNumber / 80);

        const counter = setInterval(function () {
            currentNumber += speed;

            if (currentNumber >= finalNumber) {
                numberElement.textContent = originalText;
                clearInterval(counter);
            }
            else {
                numberElement.textContent = currentNumber.toLocaleString('en-IN') + '+';
            }
        }, 20);
    });
}

const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting && !counterStarted) {
            counterStarted = true;
            startCounters();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.4 });

if (impactSection) {
    counterObserver.observe(impactSection);
}

faqItems.forEach(function (item) {
    const input = item.querySelector('input');
    const icon = item.querySelector('.faq-question span');

    input.addEventListener('change', function () {
        if (input.checked) {
            icon.textContent = '−';
        }
        else {
            icon.textContent = '+';
        }
    });
});


const topButton = document.createElement('button');
topButton.className = 'top-btn';
topButton.innerHTML = '↑';
topButton.setAttribute('aria-label', 'Back to top');
document.body.appendChild(topButton);

window.addEventListener('scroll', function () {
    if (window.scrollY > 350) {
        topButton.classList.add('show-top-btn');
    }
    else {
        topButton.classList.remove('show-top-btn');
    }
});

topButton.addEventListener('click', function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
topButton.addEventListener('mouseenter', () => topButton.style.transform = 'scale(1.1)');
topButton.addEventListener('mouseleave', () => topButton.style.transform = 'scale(1)');


const toast = document.createElement('div');
toast.className = 'toast';
toast.textContent = '🐾 Welcome to The Wagging Tail!';
document.body.appendChild(toast);

setTimeout(function () {
    toast.classList.add('show-toast');
}, 600);

setTimeout(function () {
    toast.classList.remove('show-toast');
}, 3500);

window.addEventListener('load',function(){
const heading = document.querySelector('.hero-content h1');
setTimeout(function(){
heading.classList.add('show');
},300);
});