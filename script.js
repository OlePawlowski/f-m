/* Privatpraxis Dr. Wenzl – Redesign interactions */
(function () {
  'use strict';

  // Sticky header state + floating actions (only once the hero is scrolled past)
  var header = document.getElementById('siteHeader');
  var floataction = document.getElementById('floataction');
  var hero = document.querySelector('.hero');
  var onScroll = function () {
    if (window.scrollY > 20) header.classList.add('scrolled');
    else header.classList.remove('scrolled');

    if (floataction) {
      var trigger = hero ? hero.offsetTop + hero.offsetHeight * 0.7 : 400;
      floataction.classList.toggle('is-hidden', window.scrollY < trigger);
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // Mobile drawer
  var drawer = document.getElementById('drawer');
  var burger = document.getElementById('burger');
  var openDrawer = function () { drawer.classList.add('open'); document.body.style.overflow = 'hidden'; };
  var closeDrawer = function () { drawer.classList.remove('open'); document.body.style.overflow = ''; };
  if (burger) burger.addEventListener('click', openDrawer);
  drawer.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', closeDrawer);
  });

  // FAQ accordion
  document.querySelectorAll('.faq__item').forEach(function (item) {
    var q = item.querySelector('.faq__q');
    var a = item.querySelector('.faq__a');
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq__item.open').forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq__a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  // Scroll reveal
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (r) { io.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add('in'); });
  }

  // Smooth anchor + close drawer for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (ev) {
      var id = link.getAttribute('href');
      if (id.length > 1) {
        var target = document.querySelector(id);
        if (target) {
          ev.preventDefault();
          var y = target.getBoundingClientRect().top + window.scrollY - 70;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    });
  });
})();
