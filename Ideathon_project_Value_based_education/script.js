// Smooth Scroll for "Explore More" Button
document.getElementById('exploreBtn').addEventListener('click', () => {
  document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
});

// Simple Fade-in Animation on Scroll
const fadeElements = document.querySelectorAll('.fade');
window.addEventListener('scroll', () => {
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
});

// Counter Animation
function animateCounter(id, target) {
  const element = document.getElementById(id);
  let count = 0;
  const step = Math.ceil(target / 80);
  const interval = setInterval(() => {
    count += step;
    if (count >= target) {
      count = target;
      clearInterval(interval);
    }
    element.textContent = count;
  }, 40);
}

window.addEventListener('scroll', () => {
  const counters = document.querySelector('.counter-container');
  const rect = counters.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    animateCounter('studentsCount', 1200);
    animateCounter('trainersCount', 150);
    animateCounter('schoolsCount', 75);
  }
});

// Modal Open/Close
const modal = document.getElementById('contactModal');
const openBtn = document.getElementById('contactBtn');
const closeBtn = document.querySelector('.closeBtn');

openBtn.addEventListener('click', () => modal.style.display = 'flex');
closeBtn.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => {
  if (e.target === modal) modal.style.display = 'none';
});
