/* CopsTA website — progressive enhancements */
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');

  /* ---------- header shadow ---------- */
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  function setMenu(open) {
    if (!nav || !menuBtn) return;
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'മെനു അടയ്ക്കുക' : 'മെനു തുറക്കുക');
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      setMenu(!nav.classList.contains('open'));
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        menuBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1040) setMenu(false);
    });
  }

  /* ---------- active navigation link ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));

  function syncNav() {
    var marker = window.scrollY + 130;
    var current = '';
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top + window.scrollY <= marker) current = section.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', syncNav, { passive: true });
  syncNav();

  /* ---------- install tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));

  function activateTab(tab, moveFocus) {
    tabs.forEach(function (item) {
      var selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      var panel = document.getElementById(item.getAttribute('aria-controls'));
      if (panel) panel.hidden = !selected;
    });
    if (moveFocus) tab.focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { activateTab(tab, false); });
    tab.addEventListener('keydown', function (event) {
      var step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      activateTab(tabs[(index + step + tabs.length) % tabs.length], true);
    });
  });

  /* ---------- poster lightbox ---------- */
  var modal = document.getElementById('modal');
  var modalImg = document.getElementById('modalImg');
  var modalClose = document.getElementById('modalClose');
  var lastFocus = null;

  function openModal(src, alt) {
    if (!modal || !modalImg) return;
    lastFocus = document.activeElement;
    modalImg.src = src;
    modalImg.alt = alt || 'CopsTA poster';
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || !modalImg) return;
    modal.hidden = true;
    modalImg.removeAttribute('src');
    modalImg.alt = '';
    document.body.classList.remove('no-scroll');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-zoom]'), function (trigger) {
    trigger.addEventListener('click', function () {
      openModal(trigger.getAttribute('data-zoom'), trigger.getAttribute('data-alt'));
    });
  });

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeModal();
    });
  }
  if (modalClose) modalClose.addEventListener('click', closeModal);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modal && !modal.hidden) closeModal();
  });
})();
