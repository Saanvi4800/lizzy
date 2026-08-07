

const tiltCards = document.querySelectorAll('.tilt-card');
const intensity = 20; 

tiltCards.forEach(card => {
  const img = card.querySelector('.tilt-image');

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    
  
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
   
    const xPercent = (x / rect.width) - 0.5;
    const yPercent = (y / rect.height) - 0.5;
    
    
    const rotateX = -(yPercent * intensity).toFixed(2);
    const rotateY = (xPercent * intensity).toFixed(2);
    
    
    img.style.setProperty('--rotate-x', `${rotateX}deg`);
    img.style.setProperty('--rotate-y', `${rotateY}deg`);
  });

  
  card.addEventListener('mouseleave', () => {
    img.style.setProperty('--rotate-x', '0deg');
    img.style.setProperty('--rotate-y', '0deg');
  });
});