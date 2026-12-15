// ===== SMOOTH SCROLL FOR NAVIGATION LINKS =====
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
  
  // ===== REVEAL SECTIONS ON SCROLL =====
  const sections = document.querySelectorAll('.section');
  
  const revealSection = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target); // stop observing after reveal
      }
    });
  };
  
  const sectionObserver = new IntersectionObserver(revealSection, {
    root: null,
    threshold: 0.15,
  });
  
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(40px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    sectionObserver.observe(section);
  });
  
  // ===== ACTIVE NAV LINK HIGHLIGHT ON SCROLL =====
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 150; // offset for header
    document.querySelectorAll('.nav-links a').forEach(link => {
      const section = document.querySelector(link.getAttribute('href'));
      if (section) {
        if (
          scrollPos >= section.offsetTop &&
          scrollPos < section.offsetTop + section.offsetHeight
        ) {
          link.style.color = '#d32f2f';
        } else {
          link.style.color = '#f5f5f5';
        }
      }
    });
  });