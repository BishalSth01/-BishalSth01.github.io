document.addEventListener('DOMContentLoaded', function () {

  var allSections = document.querySelectorAll('section');
  var navLinks = document.querySelectorAll('.navbar a');

  // Hide all sections except home on load
  allSections.forEach(function (sec) {
    if (sec.id !== 'home') {
      sec.style.display = 'none';
      sec.style.opacity = '0';
    }
  });

  // Nav click handler
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      var targetId = this.getAttribute('href').replace('#', '');
      var targetSection = document.getElementById(targetId);

      // Hide all sections first
      allSections.forEach(function (sec) {
        sec.style.display = 'none';
        sec.style.opacity = '0';
        sec.style.transition = '';
      });

      // Show the target section
      if (targetSection) {
        targetSection.style.display = 'block';
        targetSection.style.opacity = '0';
        setTimeout(function () {
          targetSection.style.transition = 'opacity 0.5s ease';
          targetSection.style.opacity = '1';
        }, 20);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      // Update active nav link
      navLinks.forEach(function (a) { a.classList.remove('active'); });
      this.classList.add('active');
    });
  });

  // Contact form
  var form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button');
      btn.textContent = 'Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #00c853, #00a844)';
      setTimeout(function () {
        btn.innerHTML = 'Send Message <i class="bx bx-send"></i>';
        btn.style.background = '';
        form.reset();
      }, 3000);
    });
  }

});