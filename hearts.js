document.querySelector('.harvest-container')
  .addEventListener('click', () => {
    const container = document.querySelector('.harvest-container');

    // Number of hearts to generate per click
    const heartCount = 10;

    for (let i = 0; i < heartCount; i++) {
      const heart = document.createElement('span');
      heart.innerText = '❤';
      heart.style.position = 'absolute';

      const containerWidth = container.offsetWidth;
      const containerHeight = container.offsetHeight;

      heart.style.left = '${Math.random() * containerWidth}px';
      heart.style.top = '${Math.random() * containerHeight}px';
      heart.style.fontSize = '${Math.random() * 50 + 10}px';

      // Optional: Add animation class
      heart.classList.add('float-heart');

      container.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 1000);
    }
  });