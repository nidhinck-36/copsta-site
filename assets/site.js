/* CopsTA website — app-like tabbed workspace interactions */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var topbar = document.querySelector('.topbar');
  var workspace = document.getElementById('workspace');
  var tablist = document.querySelector('[data-workspace-tabs]');
  var tabs = tablist ? Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]')) : [];
  var panels = tabs.map(function (tab) {
    return document.getElementById(tab.getAttribute('aria-controls'));
  });
  var validTabs = tabs.map(function (tab) {
    return tab.getAttribute('aria-controls');
  });

  /* ---------- image fallback chains ---------- */
  function splitList(value) {
    return String(value || '').split('|').map(function (item) {
      return item.trim();
    }).filter(Boolean);
  }

  function bindImageFallbacks(img, fallbacks) {
    var queue = splitList(fallbacks);
    var onError = function () {
      var next = null;
      while (queue.length) {
        var candidate = queue.shift();
        if (candidate && candidate !== img.getAttribute('src')) {
          next = candidate;
          break;
        }
      }
      if (next) {
        img.src = next;
      } else {
        img.removeEventListener('error', onError);
      }
    };
    img.addEventListener('error', onError);
    if (img.complete && img.naturalWidth === 0) onError();
  }

  Array.prototype.forEach.call(document.querySelectorAll('img[data-fallbacks]'), function (img) {
    bindImageFallbacks(img, img.getAttribute('data-fallbacks'));
  });

  /* ---------- smooth scrolling helpers ---------- */
  function smoothTop(y) {
    window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function topbarHeight() {
    return topbar ? topbar.getBoundingClientRect().height : 64;
  }

  function workspaceAnchorTop() {
    if (!workspace) return 0;
    var y = workspace.getBoundingClientRect().top + window.pageYOffset;
    return y - topbarHeight() - 8;
  }

  function scrollToElement(el) {
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.pageYOffset - topbarHeight() - 84;
    smoothTop(y);
  }

  /* ---------- workspace tabs ---------- */
  function activateTab(id, options) {
    if (!tablist || validTabs.indexOf(id) === -1) return;
    options = options || {};

    var activeTab = null;
    tabs.forEach(function (tab, index) {
      var active = tab.getAttribute('aria-controls') === id;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      tab.classList.toggle('is-active', active);
      if (active) activeTab = tab;
      var panel = panels[index];
      if (panel) {
        panel.hidden = !active;
        panel.classList.toggle('is-active', active);
      }
    });

    if (activeTab) {
      if (tablist.scrollWidth > tablist.clientWidth + 1) {
        var tabRect = activeTab.getBoundingClientRect();
        var listRect = tablist.getBoundingClientRect();
        var centerDelta = (tabRect.left + tabRect.width / 2) - (listRect.left + listRect.width / 2);
        var targetLeft = Math.max(0, Math.min(tablist.scrollLeft + centerDelta, tablist.scrollWidth - tablist.clientWidth));
        if (typeof tablist.scrollTo === 'function') {
          tablist.scrollTo({ left: targetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
        } else {
          tablist.scrollLeft = targetLeft;
        }
      } else {
        tablist.scrollLeft = 0;
      }
    }

    if (options.focusTab && activeTab) {
      activeTab.focus();
    }

    if (options.updateHash) {
      var nextHash = '#' + id;
      if (window.location.hash !== nextHash) {
        try {
          window.history.pushState(null, '', nextHash);
        } catch (err) {
          window.location.hash = nextHash;
        }
      }
    }

    if (options.scroll) {
      if (options.scrollTarget) {
        var target = document.getElementById(options.scrollTarget);
        window.requestAnimationFrame(function () {
          scrollToElement(target);
        });
      } else if (workspace) {
        smoothTop(workspaceAnchorTop());
      }
    }
  }

  if (tabs.length && tablist) {
    tablist.addEventListener('click', function (event) {
      var tab = event.target.closest('[role="tab"]');
      if (!tab || tabs.indexOf(tab) === -1) return;
      event.preventDefault();
      var id = tab.getAttribute('aria-controls');
      activateTab(id, { updateHash: true, scroll: true });
    });

    tablist.addEventListener('keydown', function (event) {
      var current = tabs.indexOf(document.activeElement);
      if (current === -1) return;
      var nextIndex = current;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (current + 1) % tabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (current - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      var nextTab = tabs[nextIndex];
      activateTab(nextTab.getAttribute('aria-controls'), { updateHash: true, focusTab: true, scroll: true });
    });

    document.addEventListener('click', function (event) {
      var link = event.target.closest('[data-tab-link]');
      if (!link) return;
      var id = link.getAttribute('data-tab-link');
      if (validTabs.indexOf(id) === -1) return;
      event.preventDefault();
      var scrollTarget = link.getAttribute('data-scroll-target');
      activateTab(id, { updateHash: true, scroll: true, scrollTarget: scrollTarget || null });
    });
  }

  function syncFromHash(initialLoad) {
    var hash = window.location.hash.replace(/^#/, '');
    if (!hash) {
      if (initialLoad) activateTab('overview');
      return;
    }
    if (validTabs.indexOf(hash) !== -1) {
      activateTab(hash, { scroll: initialLoad });
      return;
    }
    if (hash === 'gallery') {
      activateTab('overview', { scroll: false });
      if (initialLoad) {
        window.requestAnimationFrame(function () {
          scrollToElement(document.getElementById('gallery'));
        });
      }
      return;
    }
    if (initialLoad) activateTab('overview');
  }

  if (tabs.length) {
    syncFromHash(true);
    window.addEventListener('hashchange', function () { syncFromHash(false); });
    window.addEventListener('popstate', function () { syncFromHash(false); });
  }

  /* ---------- SOP language toggle ---------- */
  var sopButtons = Array.prototype.slice.call(document.querySelectorAll('[data-sop-lang]'));
  var langBlocks = Array.prototype.slice.call(document.querySelectorAll('#sop [data-lang]'));
  var currentSopLang = 'both';

  function applySopLang(lang) {
    currentSopLang = lang;
    sopButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-sop-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    langBlocks.forEach(function (block) {
      block.hidden = lang !== 'both' && block.getAttribute('data-lang') !== lang;
    });
    if (lightbox && !lightbox.hidden) renderLightbox();
  }

  sopButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applySopLang(btn.getAttribute('data-sop-lang'));
    });
  });

  /* ---------- gallery lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCaption = document.getElementById('lbCaption');
  var lbCounter = document.getElementById('lbCounter');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var lightboxItems = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]')).map(function (el) {
    return {
      el: el,
      group: el.getAttribute('data-group') || 'all',
      full: el.getAttribute('data-full'),
      fallbacks: el.getAttribute('data-full-fallbacks') || '',
      captionEn: el.getAttribute('data-caption-en') || '',
      captionMl: el.getAttribute('data-caption-ml') || ''
    };
  });
  var activeGroup = [];
  var activeIndex = 0;
  var lastFocused = null;

  function currentCaption(item) {
    if (currentSopLang === 'ml') return item.captionMl || item.captionEn;
    return item.captionEn || item.captionMl;
  }

  function setLightboxImage(item) {
    var chain = [item.full].concat(splitList(item.fallbacks)).filter(Boolean);
    var queue = chain.slice(1);
    lbImg.onerror = function () {
      var next = null;
      while (queue.length) {
        var candidate = queue.shift();
        if (candidate && candidate !== lbImg.getAttribute('src')) {
          next = candidate;
          break;
        }
      }
      if (next) {
        lbImg.src = next;
      } else {
        lbImg.onerror = null;
      }
    };
    lbImg.src = chain[0] || '';
  }

  function renderLightbox() {
    var item = activeGroup[activeIndex];
    if (!item) return;
    setLightboxImage(item);
    lbImg.alt = currentCaption(item) || 'CopsTA preview';
    lbCaption.textContent = currentCaption(item);
    lbCounter.textContent = (activeIndex + 1) + ' / ' + activeGroup.length;
    var multiple = activeGroup.length > 1;
    lbPrev.hidden = !multiple;
    lbNext.hidden = !multiple;
  }

  function openLightbox(trigger) {
    if (!lightbox || !lbImg) return;
    var groupName = trigger.getAttribute('data-group') || 'all';
    activeGroup = lightboxItems.filter(function (item) { return item.group === groupName; });
    activeIndex = activeGroup.findIndex(function (item) { return item.el === trigger; });
    if (activeIndex < 0) activeIndex = 0;
    lastFocused = document.activeElement;
    renderLightbox();
    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('no-scroll');
    lbImg.removeAttribute('src');
    lbImg.onerror = null;
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function stepLightbox(direction) {
    if (activeGroup.length <= 1) return;
    activeIndex = (activeIndex + direction + activeGroup.length) % activeGroup.length;
    renderLightbox();
  }

  lightboxItems.forEach(function (item) {
    item.el.addEventListener('click', function () { openLightbox(item.el); });
  });

  if (lightbox) {
    Array.prototype.forEach.call(lightbox.querySelectorAll('[data-lb-close]'), function (el) {
      el.addEventListener('click', closeLightbox);
    });
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { stepLightbox(-1); });
    if (lbNext) lbNext.addEventListener('click', function () { stepLightbox(1); });

    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      } else if (event.key === 'Tab') {
        var focusable = Array.prototype.slice.call(lightbox.querySelectorAll('button')).filter(function (btn) {
          return !btn.hidden && !btn.disabled;
        });
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }
})();
