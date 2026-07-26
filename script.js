/* =========================================================
   A+A GYM 99 — SCRIPT.JS
   Vanilla JS only. No frameworks.
========================================================= */
(function(){
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isSmall = window.innerWidth <= 600;

  /* ---------------------------------------------------------
     Mark JS as ready (enables scroll-reveal CSS hooks safely).
     If this line never runs, all content stays visible (CSS default).
  --------------------------------------------------------- */
  document.documentElement.classList.add('js-ready');

  /* ---------------------------------------------------------
     PRELOADER
  --------------------------------------------------------- */
  function hidePreloader(){
    var pre = document.getElementById('preloader');
    if(!pre) return;
    pre.classList.add('hide');
    setTimeout(function(){ if(pre.parentNode) pre.style.display='none'; }, 800);
  }
  // Primary: hide after intro timing
  var preloaderTimer = setTimeout(hidePreloader, 2300);
  // Fallback safety nets: never allow preloader to block the site
  window.addEventListener('load', function(){
    setTimeout(hidePreloader, 2300);
  });
  setTimeout(hidePreloader, 4500); // hard fallback

  /* Preloader particles (small, lightweight count) */
  (function preloaderParticles(){
    var wrap = document.getElementById('plParticles');
    if(!wrap || reduceMotion) return;
    var count = isSmall ? 6 : 10;
    for(var i=0;i<count;i++){
      var s = document.createElement('span');
      s.style.left = (Math.random()*100)+'%';
      s.style.top = (50+Math.random()*30)+'%';
      s.style.animationDuration = (2 + Math.random()*2)+'s';
      s.style.animationDelay = (Math.random()*2)+'s';
      wrap.appendChild(s);
    }
  })();

  /* ---------------------------------------------------------
     HERO PARTICLES (lightweight, 8-15 elements)
  --------------------------------------------------------- */
  (function heroParticles(){
    var wrap = document.getElementById('heroParticles');
    if(!wrap || reduceMotion) return;
    var count = isSmall ? 8 : 14;
    for(var i=0;i<count;i++){
      var s = document.createElement('span');
      s.style.left = (Math.random()*100)+'%';
      s.style.bottom = (Math.random()*20)+'%';
      s.style.animationDuration = (6 + Math.random()*8)+'s';
      s.style.animationDelay = (Math.random()*8)+'s';
      wrap.appendChild(s);
    }
  })();

  /* ---------------------------------------------------------
     SCROLL PROGRESS BAR
  --------------------------------------------------------- */
  var progressBar = document.getElementById('scrollProgress');
  function updateProgress(){
    var h = document.documentElement;
    var scrolled = h.scrollTop || document.body.scrollTop;
    var height = (h.scrollHeight || document.body.scrollHeight) - h.clientHeight;
    var pct = height > 0 ? (scrolled/height)*100 : 0;
    if(progressBar) progressBar.style.width = pct+'%';
  }

  /* ---------------------------------------------------------
     NAVBAR scroll state + back-to-top button
  --------------------------------------------------------- */
  var navbar = document.getElementById('navbar');
  var backToTop = document.getElementById('backToTop');
  function onScroll(){
    var y = window.scrollY || window.pageYOffset;
    if(navbar){
      if(y > 40) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }
    if(backToTop){
      if(y > 500) backToTop.classList.add('show');
      else backToTop.classList.remove('show');
    }
    updateProgress();
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  if(backToTop){
    backToTop.addEventListener('click', function(){
      window.scrollTo({top:0, behavior: reduceMotion ? 'auto' : 'smooth'});
    });
  }

  /* ---------------------------------------------------------
     HAMBURGER / MOBILE MENU
  --------------------------------------------------------- */
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');
  function closeMenu(){
    if(hamburger) hamburger.classList.remove('open');
    if(mobileMenu) mobileMenu.classList.remove('open');
    hamburger && hamburger.setAttribute('aria-expanded','false');
  }
  if(hamburger && mobileMenu){
    hamburger.addEventListener('click', function(){
      var open = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mobileMenu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', closeMenu);
    });
  }

  /* ---------------------------------------------------------
     SCROLL REVEAL (IntersectionObserver) — progressive enhancement
  --------------------------------------------------------- */
  var revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if('IntersectionObserver' in window && revealEls.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry, idx){
        if(entry.isIntersecting){
          var delay = 0;
          // stagger service/gallery cards slightly
          var parent = entry.target.parentElement;
          if(parent && (parent.classList.contains('services-grid') || parent.classList.contains('gallery-grid'))){
            var siblings = Array.prototype.slice.call(parent.children);
            delay = siblings.indexOf(entry.target) * 80;
          }
          setTimeout(function(){
            entry.target.classList.add('in-view');
          }, reduceMotion ? 0 : delay);
          io.unobserve(entry.target);
        }
      });
    }, {threshold:0.15, rootMargin:'0px 0px -40px 0px'});
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    // No IO support -> ensure everything visible
    revealEls.forEach(function(el){ el.classList.add('in-view'); });
  }

  /* ---------------------------------------------------------
     GALLERY LIGHTBOX
  --------------------------------------------------------- */
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var lightbox = document.getElementById('lightbox');
  var lbImage = document.getElementById('lbImage');
  var lbCounter = document.getElementById('lbCounter');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var currentIndex = 0;

  function openLightbox(index){
    if(!galleryItems.length) return;
    currentIndex = index;
    var src = galleryItems[currentIndex].getAttribute('data-full');
    lbImage.src = src;
    lbImage.alt = galleryItems[currentIndex].querySelector('img').alt || 'Gallery image';
    lbCounter.textContent = (currentIndex+1) + ' / ' + galleryItems.length;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }
  function showNext(){ openLightbox((currentIndex+1) % galleryItems.length); }
  function showPrev(){ openLightbox((currentIndex-1+galleryItems.length) % galleryItems.length); }

  galleryItems.forEach(function(item, idx){
    item.addEventListener('click', function(){ openLightbox(idx); });
  });
  if(lbClose) lbClose.addEventListener('click', closeLightbox);
  if(lbNext) lbNext.addEventListener('click', showNext);
  if(lbPrev) lbPrev.addEventListener('click', showPrev);
  if(lightbox){
    lightbox.addEventListener('click', function(e){
      if(e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function(e){
    if(!lightbox || !lightbox.classList.contains('open')) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowRight') showNext();
    if(e.key === 'ArrowLeft') showPrev();
  });

  /* touch swipe for lightbox */
  (function swipe(){
    if(!lightbox) return;
    var startX = 0, endX = 0;
    lightbox.addEventListener('touchstart', function(e){
      startX = e.changedTouches[0].clientX;
    }, {passive:true});
    lightbox.addEventListener('touchend', function(e){
      endX = e.changedTouches[0].clientX;
      var diff = endX - startX;
      if(Math.abs(diff) > 40){
        diff < 0 ? showNext() : showPrev();
      }
    }, {passive:true});
  })();

  /* ---------------------------------------------------------
     OPENING HOURS LOGIC
  --------------------------------------------------------- */
  function updateTimings(){
    var now = new Date();
    var day = now.getDay(); // 0=Sun..6=Sat
    var hours = now.getHours();
    var minutes = now.getMinutes();
    var totalMin = hours*60 + minutes;

    var statusText = document.getElementById('statusText');
    var statusDot = document.getElementById('statusDot');
    var dayCards = document.querySelectorAll('.day-card');

    dayCards.forEach(function(card){
      card.classList.toggle('today', parseInt(card.getAttribute('data-day'),10) === day);
    });

    var isOpen = false;
    var message = '';

    if(day === 0){
      message = 'CLOSED TODAY — Opens Monday 6:00 AM';
      isOpen = false;
    } else {
      var morningStart = 6*60, morningEnd = 12*60;
      var eveningStart = 17*60, eveningEnd = 23*60;

      if(totalMin >= morningStart && totalMin < morningEnd){
        isOpen = true; message = 'OPEN NOW — Morning Session (till 12:00 PM)';
      } else if(totalMin >= morningEnd && totalMin < eveningStart){
        isOpen = false; message = 'CLOSED NOW — Opens at 5:00 PM';
      } else if(totalMin >= eveningStart && totalMin < eveningEnd){
        isOpen = true; message = 'OPEN NOW — Evening Session (till 11:00 PM)';
      } else {
        isOpen = false; message = 'CLOSED NOW — Opens at 6:00 AM';
      }
    }

    if(statusText) statusText.textContent = message;
    if(statusDot){
      statusDot.classList.toggle('open', isOpen);
      statusDot.classList.toggle('closed', !isOpen);
    }
  }
  updateTimings();
  setInterval(updateTimings, 60000);

  /* ---------------------------------------------------------
     FOOTER YEAR
  --------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     SMOOTH ANCHOR SCROLL (with navbar offset)
  --------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var id = a.getAttribute('href');
      if(id.length < 2) return;
      var target = document.querySelector(id);
      if(!target) return;
      e.preventDefault();
      var offset = 70;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({top: top, behavior: reduceMotion ? 'auto' : 'smooth'});
      closeMenu();
    });
  });

})();
