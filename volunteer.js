//  navbar
const menuToggle = document.getElementById('menu-toggle');
document.querySelectorAll('.nav ul li a').forEach(link => {
  link.addEventListener('click', () => {
    if (menuToggle) menuToggle.checked = false;
  });
});

// scroll animations
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      fadeObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.col').forEach(col => fadeObserver.observe(col));

document.querySelectorAll('.vol-card').forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = `all 0.6s ease ${i * 0.15}s`;
  fadeObserver.observe(card);
});

const volCardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      volCardObserver.unobserve(entry.target);
    }
  });
}, observerOptions);
document.querySelectorAll('.vol-card').forEach(card => volCardObserver.observe(card));


// update
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const isPlus = el.textContent.includes('+');
  const step = target / (duration / 16);

  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(start).toLocaleString() + (isPlus ? '+' : '');
  }, 16);
}

function parseStatValue(text) {
  text = text.trim();
  const multiplier = text.toLowerCase().includes('k') ? 1000 : 1;
  return parseFloat(text.replace(/[^0-9.]/g, '')) * multiplier;
}

const statsSection = document.querySelector('.stats');
if (statsSection) {
  const statHeadings = statsSection.querySelectorAll('h2');

  // Store originals before zeroing
  const targets = Array.from(statHeadings).map(h => ({
    el: h,
    value: parseStatValue(h.textContent),
    hasPlus: h.textContent.includes('+')
  }));

  // Zero at end
  targets.forEach(({ el }) => el.textContent = '0');

  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      targets.forEach(({ el, value, hasPlus }) => {
        animateCounter(el, value, 1800);
        if (hasPlus) {
          // keep "+" suffix — handled inside animateCounter
        }
      });
      statsObserver.disconnect();
    }
  }, { threshold: 0.4 });

  statsObserver.observe(statsSection);
}


// contact form
const volunteerForm = document.querySelector('#volunteerForm');
const formMsg = document.querySelector('.form-msg');

volunteerForm.addEventListener('submit', function(e){
    e.preventDefault();

    const name = document.querySelector('#name');
    const email = document.querySelector('#email');
    const role = document.querySelector('#role');
    const message = document.querySelector('#message');
    const btn = document.querySelector('.submit-btn');

    formMsg.className = 'form-msg';
    formMsg.textContent = '';

    if(name.value.trim().length < 2){
        formMsg.textContent = 'Please enter your name properly.';
        formMsg.classList.add('error');
        name.focus();
        return;
    }

    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())){
        formMsg.textContent = 'Please enter a valid email address.';
        formMsg.classList.add('error');
        email.focus();
        return;
    }

    if(role.value === ''){
        formMsg.textContent = 'Please choose a volunteer role.';
        formMsg.classList.add('error');
        role.focus();
        return;
    }

    if(message.value.trim().length < 10){
        formMsg.textContent = ' Message must be at least 10 characters.';
        formMsg.classList.add('error');
        message.focus();
        return;
    }

    btn.textContent = 'Submitting...';
    btn.disabled = true;

    setTimeout(function(){
        formMsg.innerHTML = `✅ Thank you <b>${name.value}</b>! We will reach you within 24 hours.`;
        formMsg.classList.add('success');

        volunteerForm.reset();

        btn.textContent = 'SUBMIT';
        btn.disabled = false;
    }, 1200);
});


const hero = document.querySelector('.hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    hero.style.backgroundPositionY = `${scrollY * 0.3}px`;
  }, { passive: true });
}


// back to top btn
const backBtn = document.createElement('button');
backBtn.textContent = '↑';
backBtn.setAttribute('aria-label', 'Back to top');
backBtn.style.cssText = `
  position:fixed; bottom:28px; right:28px;
  width:44px; height:44px;
  background:var(--secondary); color:#fff;
  border:none; border-radius:50%; font-size:1.3rem;
  cursor:pointer; box-shadow:0 4px 14px rgba(0,0,0,0.2);
  display:none; z-index:999;
  transition:opacity 0.3s, transform 0.3s;
`;
document.body.appendChild(backBtn);

window.addEventListener('scroll', () => {
  backBtn.style.display = window.scrollY > 400 ? 'block' : 'none';
}, { passive: true });

backBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

backBtn.addEventListener('mouseenter', () => backBtn.style.transform = 'scale(1.1)');
backBtn.addEventListener('mouseleave', () => backBtn.style.transform = 'scale(1)');