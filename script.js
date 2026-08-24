const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');

// Function to move the "No" button randomly
function moveNoButton() {
  // Get window width and height, subtracting button dimensions so it stays on screen
  const maxX = window.innerWidth - noBtn.offsetWidth;
  const maxY = window.innerHeight - noBtn.offsetHeight;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  noBtn.style.position = 'fixed';
  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;
}

// Move button on hover (desktop) and touch/pointer down (mobile)
noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault(); // Prevents tapping on mobile
  moveNoButton();
});

// "Yes" button redirect
yesBtn.addEventListener('click', () => {
  // Replace this link with your Calendly, Google Calendar, or Google Form link
  window.location.href = './calendar.html'; 
});