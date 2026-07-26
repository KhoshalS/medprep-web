// AFG MedPrep Pro — shared site behavior

document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll reveal
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealEls = document.querySelectorAll('.reveal');
  if (prefersReduced) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { obs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // Vitals count-up
  var vitalNums = document.querySelectorAll('.vital-num[data-count]');
  if (vitalNums.length && !prefersReduced && 'IntersectionObserver' in window) {
    var counted = false;
    var vitalsObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !counted) {
          counted = true;
          vitalNums.forEach(animateCount);
        }
      });
    }, { threshold: 0.4 });
    var vitalsSection = document.querySelector('.vitals');
    if (vitalsSection) vitalsObs.observe(vitalsSection);
  } else {
    vitalNums.forEach(function (el) {
      var target = el.getAttribute('data-count');
      var unit = el.querySelector('.unit');
      el.textContent = target;
      if (unit) el.appendChild(unit);
    });
  }

  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var unitEl = el.querySelector('.unit');
    var unitHTML = unitEl ? unitEl.outerHTML : '';
    var duration = 900;
    var start = null;

    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(target * eased);
      el.innerHTML = current + unitHTML;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Copy-link button (download page)
  var copyBtn = document.querySelector('.copy-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var input = document.querySelector('.share-box input');
      if (!input) return;
      navigator.clipboard.writeText(input.value).then(function () {
        var original = copyBtn.textContent;
        copyBtn.textContent = 'Copied';
        copyBtn.classList.add('copied');
        setTimeout(function () {
          copyBtn.textContent = original;
          copyBtn.classList.remove('copied');
        }, 1800);
      });
    });
  }
});
