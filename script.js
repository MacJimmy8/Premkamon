// Smoothly reveal content as it enters the screen.
const items = document.querySelectorAll('.section, .timeline-card, .work-card, .about-card');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => {
    item.classList.add('reveal');
    observer.observe(item);
  });
}
