
(function () {
  function yarat(html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    return d.firstElementChild;
  }

  // Progress bar
  var chiziq = document.getElementById('chiziq');
  if (!chiziq) {
    chiziq = yarat('<div id="chiziq"></div>');
    document.body.prepend(chiziq);
  }


  // O'ng pastki tepaga qaytarish strelkasi
  var tepaga = document.querySelector('.to-top');
  if (!tepaga) {
    tepaga = yarat('<button type="button" class="to-top" aria-label="Наверх"><i class="bi bi-arrow-up"></i></button>');
    document.body.append(tepaga);
  }

  var header = document.querySelector('.header');

  function scrollIshla() {
    var hammasi = document.documentElement.scrollHeight - window.innerHeight;
    chiziq.style.width = (hammasi > 0 ? (window.scrollY / hammasi) * 100 : 0) + '%';
    tepaga.classList.toggle('show', window.scrollY > 400);
    if (header) header.classList.toggle('scrolled', window.scrollY > 20);
  }

  window.addEventListener('scroll', scrollIshla, { passive: true });
  scrollIshla();

  tepaga.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Fade-up elementlar
  var targets = document.querySelectorAll('main section, .card, .list-group-item');
  targets.forEach(function (el) { el.classList.add('fade-up'); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Card ustida sarg'ish nur kursorga ergashadi
  document.addEventListener('mousemove', function (e) {
    var karta = e.target.closest && e.target.closest('.card');
    if (!karta) return;
    var rect = karta.getBoundingClientRect();
    karta.style.setProperty('--x', (e.clientX - rect.left) + 'px');
    karta.style.setProperty('--y', (e.clientY - rect.top) + 'px');
  });

  document.addEventListener('mouseout', function (e) {
    var karta = e.target.closest && e.target.closest('.card');
    if (karta && !karta.contains(e.relatedTarget)) {
      karta.style.setProperty('--x', '-999px');
      karta.style.setProperty('--y', '-999px');
    }
  });
})();
