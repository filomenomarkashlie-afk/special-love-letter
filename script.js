document.addEventListener('DOMContentLoaded', () => {
  const envelope = document.getElementById('envelope');
  const openBtn = document.getElementById('openBtn');
  const typewriterText = document.getElementById('typewriter');
  const petalContainer = document.getElementById('petal-container');

  const message = "You make my heart bloom every single day. Happy Special Day! 🌸💖";
  let index = 0;
  let isTyped = false;

  // Typewriter Effect Function
  function typeWriter() {
    if (index < message.length) {
      typewriterText.textContent += message.charAt(index);
      index++;
      setTimeout(typeWriter, 50);
    }
  }

  // Open Envelope Action
  function openEnvelope() {
    envelope.classList.toggle('open');

    if (envelope.classList.contains('open')) {
      openBtn.textContent = 'Close Envelope 💌';
      
      // Start Typewriter once
      if (!isTyped) {
        setTimeout(typeWriter, 600);
        isTyped = true;
      }

      // Burst Falling Petals
      for (let i = 0; i < 30; i++) {
        setTimeout(createPetal, i * 30);
      }
    } else {
      openBtn.textContent = 'Tap to Open 💖';
    }
  }

  envelope.addEventListener('click', openEnvelope);
  openBtn.addEventListener('click', openEnvelope);

  // Background Falling Petals
  function createPetal() {
    const petal = document.createElement('div');
    petal.classList.add('falling-petal');

    const size = Math.random() * 10 + 10;
    const left = Math.random() * 100;
    const duration = Math.random() * 4 + 3;

    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.3}px`;
    petal.style.left = `${left}vw`;
    petal.style.animationDuration = `${duration}s`;

    petalContainer.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, duration * 1000);
  }

  setInterval(createPetal, 400);
});