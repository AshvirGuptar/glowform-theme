/* GlowForm storefront behaviour: buy box sync, sticky add-to-cart, header CTA, gallery. */
(function () {
  'use strict';

  /* ---------- Money ---------- */
  // Formats cents with the shop's money format. Whole amounts drop ".00" (like money_without_trailing_zeros).
  function formatMoney(cents, format) {
    if (typeof cents === 'string') cents = cents.replace('.', '');
    cents = parseInt(cents, 10) || 0;
    format = format || '${{amount}}';
    if (cents % 100 === 0) {
      format = format
        .replace(/\{\{\s*amount_with_comma_separator\s*\}\}/, '{{amount_no_decimals_with_comma_separator}}')
        .replace(/\{\{\s*amount\s*\}\}/, '{{amount_no_decimals}}');
    }
    const withDelimiters = (number, precision, thousands, decimal) => {
      thousands = thousands == null ? ',' : thousands;
      decimal = decimal == null ? '.' : decimal;
      const fixed = (number / 100).toFixed(precision);
      const parts = fixed.split('.');
      const dollars = parts[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1' + thousands);
      return dollars + (parts[1] ? decimal + parts[1] : '');
    };
    return format.replace(/\{\{\s*(\w+)\s*\}\}/, (_, key) => {
      switch (key) {
        case 'amount_no_decimals':
          return withDelimiters(cents, 0);
        case 'amount_with_comma_separator':
          return withDelimiters(cents, 2, '.', ',');
        case 'amount_no_decimals_with_comma_separator':
          return withDelimiters(cents, 0, '.', ',');
        case 'amount_with_apostrophe_separator':
          return withDelimiters(cents, 2, "'", '.');
        case 'amount_no_decimals_with_space_separator':
          return withDelimiters(cents, 0, ' ', '');
        case 'amount_with_space_separator':
          return withDelimiters(cents, 2, ' ', ',');
        default:
          return withDelimiters(cents, 2);
      }
    });
  }

  // Display price markup: small raised currency symbol, full price kept for screen readers.
  function moneyHTML(text) {
    const esc = (v) => v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    const m = text.match(/^(\D*?)([\d.,'\s]*\d)(\D*)$/);
    if (!m) return esc(text);
    const sym = (s) => (s.trim() ? `<span class="gf-cur">${esc(s)}</span>` : esc(s));
    return `<span class="gf-visually-hidden">${esc(text)}</span><span aria-hidden="true">${sym(m[1])}${esc(m[2])}${sym(m[3])}</span>`;
  }

  /* ---------- Scroll state ---------- */
  function initScrollState() {
    const hero = document.querySelector('[data-gf-hero]');
    let ticking = false;
    const update = () => {
      const threshold = hero ? hero.offsetTop + hero.offsetHeight * 0.55 : 160;
      document.body.classList.toggle('gf-scrolled', window.scrollY > threshold);
      ticking = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* ---------- Buy box ---------- */
  class GfBuyBox extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      this.form = this.querySelector('form[data-gf-buy-form]');
      if (!this.form) return;
      this.idInput = this.form.querySelector('[name="id"]');
      this.planInput = this.form.querySelector('[name="selling_plan"]');
      this.qtyInput = this.form.querySelector('[name="quantity"]');
      this.submit = this.form.querySelector('[type="submit"]');
      this.moneyFormat = this.dataset.moneyFormat;

      if (!this.querySelector('[data-gf-offer]:checked')) {
        const first = this.querySelector('[data-gf-offer]:not(:disabled)');
        if (first) first.checked = true;
      }

      this.addEventListener('change', (event) => {
        if (
          event.target.matches('[data-gf-offer]') ||
          event.target.matches('[data-gf-plan-select]') ||
          event.target === this.qtyInput
        )
          this.update();
      });

      this.addEventListener('click', (event) => {
        const stepper = event.target.closest('[data-gf-qty]');
        if (stepper) {
          event.preventDefault();
          const next = (parseInt(this.qtyInput.value, 10) || 1) + parseInt(stepper.dataset.gfQty, 10);
          this.qtyInput.value = Math.min(99, Math.max(1, next));
          this.update();
          return;
        }
        const thumb = event.target.closest('[data-gf-thumb]');
        if (thumb) this.goToSlide(parseInt(thumb.dataset.gfThumb, 10));
      });

      this.initGallery();
      this.initSticky();
      this.update();
      document.body.classList.add('gf-has-buybox');
    }

    get offer() {
      return this.querySelector('[data-gf-offer]:checked');
    }

    setText(selector, text) {
      this.querySelectorAll(selector).forEach((el) => {
        el.textContent = text;
      });
    }

    toggle(selector, show) {
      this.querySelectorAll(selector).forEach((el) => {
        el.hidden = !show;
      });
    }

    update() {
      const offer = this.offer;
      if (!offer) return;
      const data = { ...offer.dataset };
      const qty = Math.max(1, parseInt(this.qtyInput.value, 10) || 1);

      // Subscribe & Save with several delivery frequencies: the picked plan sets plan id + price.
      const picker = this.querySelector('[data-gf-plan-picker]');
      if (picker) {
        const isSub = offer.value === 'subscribe';
        picker.hidden = !isSub;
        const chosen = picker.querySelector('[data-gf-plan-select]')?.selectedOptions[0];
        if (chosen) {
          const subPrice = this.querySelector('[data-gf-sub-price]');
          if (subPrice) subPrice.innerHTML = moneyHTML(formatMoney(chosen.dataset.priceCents, this.moneyFormat));
          if (isSub) {
            data.sellingPlan = chosen.value;
            data.priceCents = chosen.dataset.priceCents;
            data.planName = chosen.dataset.planName;
          }
        }
      }

      const price = parseInt(data.priceCents, 10) || 0;
      const compare = parseInt(data.compareCents, 10) || 0;
      const fmt = (c) => formatMoney(c, this.moneyFormat);

      this.idInput.value = data.variantId;
      if (this.planInput) {
        this.planInput.value = data.sellingPlan || '';
        this.planInput.disabled = !data.sellingPlan;
      }

      this.querySelectorAll('[data-gf-price]').forEach((el) => {
        if (el.hasAttribute('data-gf-money-html')) el.innerHTML = moneyHTML(fmt(price));
        else el.textContent = fmt(price);
      });
      this.setText('[data-gf-compare]', compare > price ? fmt(compare) : '');
      this.toggle('[data-gf-compare]', compare > price);
      this.setText('[data-gf-save]', compare > price ? `Save ${fmt(compare - price)}` : '');
      this.toggle('[data-gf-save]', compare > price);
      this.setText('[data-gf-total]', fmt(price * qty));
      this.setText('[data-gf-offer-title]', data.title || '');
      this.setText('[data-gf-qty-display]', String(qty));
      this.setText('[data-gf-plan-name]', data.planName || '');
      this.toggle('[data-gf-sub-note]', Boolean(data.sellingPlan));

      const available = data.available !== 'false';
      [this.submit, ...this.querySelectorAll('[data-gf-sticky-submit]')].forEach((btn) => {
        if (!btn) return;
        if (available) btn.removeAttribute('disabled');
        else btn.setAttribute('disabled', 'disabled');
      });

      document.dispatchEvent(
        new CustomEvent('gf:offer-change', { detail: { price: fmt(price), title: data.title } })
      );
    }

    initGallery() {
      this.track = this.querySelector('[data-gf-track]');
      this.thumbs = Array.from(this.querySelectorAll('[data-gf-thumb]'));
      if (!this.track || this.thumbs.length < 2) return;
      let raf;
      this.track.addEventListener(
        'scroll',
        () => {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            const index = Math.round(this.track.scrollLeft / this.track.clientWidth);
            this.thumbs.forEach((t, i) => t.setAttribute('aria-current', i === index ? 'true' : 'false'));
          });
        },
        { passive: true }
      );
    }

    goToSlide(index) {
      if (!this.track) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.track.scrollTo({ left: index * this.track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
      this.thumbs.forEach((t, i) => t.setAttribute('aria-current', i === index ? 'true' : 'false'));
    }

    initSticky() {
      this.sticky = this.querySelector('[data-gf-sticky]');
      const anchor = this.querySelector('[data-gf-actions]');
      if (!this.sticky || !anchor || !('IntersectionObserver' in window)) return;
      document.body.classList.add('gf-has-sticky');
      // Reserve the bar's own height (+ its bottom offset) so it never covers page content.
      const reserve = () => {
        const bottom = parseFloat(getComputedStyle(this.sticky).bottom) || 0;
        document.documentElement.style.setProperty('--gf-sticky-h', `${this.sticky.offsetHeight + bottom}px`);
      };
      reserve();
      if ('ResizeObserver' in window) new ResizeObserver(reserve).observe(this.sticky);
      window.addEventListener('resize', reserve, { passive: true });
      let actionsVisible = true;
      const footer = document.querySelector('.footer, .shopify-section-group-footer-group');
      let footerVisible = false;
      const blockers = new Set();
      const render = () => {
        // In homepage-hero mode the bar shows from page load (mobile) until the real button is on screen.
        const eager = this.hasAttribute('data-gf-hero');
        const show = !actionsVisible && !footerVisible && blockers.size === 0 && (eager || window.scrollY > 480);
        this.sticky.classList.toggle('is-visible', show);
        this.sticky.toggleAttribute('inert', !show);
      };
      new IntersectionObserver((entries) => {
        actionsVisible = entries[0].isIntersecting;
        render();
      }).observe(anchor);
      if (footer) {
        new IntersectionObserver((entries) => {
          footerVisible = entries[0].isIntersecting;
          render();
        }).observe(footer);
      }
      // Sections that already have their own add-to-cart buttons (e.g. plan cards) hide the bar.
      const blockerObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => (entry.isIntersecting ? blockers.add(entry.target) : blockers.delete(entry.target)));
          render();
        },
        { rootMargin: '-20% 0px -25% 0px' }
      );
      document.querySelectorAll('[data-gf-hide-sticky]').forEach((el) => blockerObserver.observe(el));
      window.addEventListener('scroll', render, { passive: true });
      render();
    }

    addToCart() {
      if (this.submit && !this.submit.disabled) this.form.requestSubmit(this.submit);
    }
  }

  if (!customElements.get('gf-buy-box')) customElements.define('gf-buy-box', GfBuyBox);

  /* ---------- Header CTA: "Shop" everywhere; "Add · $price" (one-click add) on the product page ---------- */
  function initHeaderCta() {
    const cta = document.querySelector('[data-gf-header-cta]');
    if (!cta || cta.dataset.gfProductPage !== 'true') return;
    const buyBox = document.querySelector('gf-buy-box');
    if (!buyBox) return;
    cta.setAttribute('data-can-add', '');
    document.addEventListener('gf:offer-change', (event) => {
      cta.querySelectorAll('[data-gf-header-price]').forEach((el) => {
        el.textContent = event.detail.price;
      });
    });
    if (buyBox.offer) buyBox.update();
    cta.addEventListener('click', (event) => {
      event.preventDefault();
      buyBox.addToCart();
    });
  }

  /* ---------- Mobile menu: close after tapping an in-page link ---------- */
  function initMenu() {
    document.querySelectorAll('[data-gf-menu]').forEach((menu) => {
      menu.addEventListener('click', (event) => {
        if (event.target.closest('a')) menu.removeAttribute('open');
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menu.hasAttribute('open')) {
          menu.removeAttribute('open');
          menu.querySelector('summary')?.focus();
        }
      });
    });
  }

  /* ---------- Add to cart: sparkle burst from the button + halo on the cart icon ---------- */
  function sparkle(origin) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (origin && origin.getBoundingClientRect) {
      const r = origin.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      [
        [-38, -46],
        [0, -62],
        [40, -44],
      ].forEach(([dx, dy], i) => {
        const s = document.createElement('span');
        s.className = 'gf-burst';
        s.style.left = `${cx + (i - 1) * 18}px`;
        s.style.top = `${cy}px`;
        s.style.setProperty('--gf-dx', `${dx}px`);
        s.style.setProperty('--gf-dy', `${dy}px`);
        if (i !== 1) s.style.transform = 'scale(0.7)';
        document.body.appendChild(s);
        s.addEventListener('animationend', () => s.remove(), { once: true });
      });
    }
    const cart = document.getElementById('cart-icon-bubble');
    if (cart) {
      cart.classList.remove('gf-cart-glow');
      void cart.offsetWidth;
      cart.classList.add('gf-cart-glow');
      setTimeout(() => cart.classList.remove('gf-cart-glow'), 2000);
    }
  }
  window.gfSparkle = sparkle;

  function initSparkle() {
    let lastButton = null;
    document.addEventListener(
      'submit',
      (event) => {
        if (event.target.closest('product-form')) lastButton = event.submitter || event.target.querySelector('[type="submit"]');
      },
      true
    );
    // Fire only once Shopify confirms the add (Dawn publishes cartUpdate on success).
    if (typeof subscribe === 'function' && typeof PUB_SUB_EVENTS !== 'undefined') {
      subscribe(PUB_SUB_EVENTS.cartUpdate, (event) => {
        if (event && event.source === 'product-form') sparkle(lastButton);
      });
    }
  }

  function init() {
    initSparkle();
    initScrollState();
    initHeaderCta();
    initMenu();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
