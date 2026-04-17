document.addEventListener('DOMContentLoaded', () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  const cards = document.querySelectorAll('.vintage-card');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.8s ease';
    observer.observe(card);
  });

  setInterval(() => {
    const overlay = document.querySelector('.vintage-overlay');
    overlay.style.opacity = Math.random() > 0.9 ? '0.05' : '1';
  }, 100);

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const background = document.querySelector('.main-background');
    if (background) {
      background.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
  });

  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('mouseenter', function() {
      this.style.filter = 'sepia(60%) contrast(1.3)';
    });
    
    img.addEventListener('mouseleave', function() {
      this.style.filter = 'sepia(40%) contrast(1.2)';
    });
  });

  const title = document.querySelector('.retro-title');
  if (title) {
    const letters = title.textContent.split('');
    title.innerHTML = letters.map((letter, i) => 
      letter === ' ' ? '<span class="space"> </span>' : `<span style="animation-delay: ${i * 0.1}s">${letter}</span>`
    ).join('');
    
    const spans = title.querySelectorAll('span:not(.space)');
    spans.forEach(span => {
      span.style.opacity = '0';
      span.style.animation = 'fadeInLetter 0.5s ease forwards';
    });
  }
});

const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInLetter {
    to {
      opacity: 1;
    }
  }

  .space {
    width: 0.3em;
  }
`;
document.head.appendChild(style);
