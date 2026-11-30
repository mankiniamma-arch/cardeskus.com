/* ==========================================================================
   CarDesk US — Master Hub Interactive Script (5-Tool Ecosystem)
   Owned & Operated by MANKINIAMMA TECHNOLOGIES PRIVATE LIMITED
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Animated Splash Screen ---------- */
  const splash = document.getElementById('splash-screen');
  if (splash) {
    const hideSplash = () => {
      splash.classList.add('splash-hide');
      setTimeout(() => {
        if (splash.parentNode) splash.style.display = 'none';
      }, 580);
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReducedMotion ? 120 : 950;

    if (document.readyState === 'complete') {
      setTimeout(hideSplash, delay);
    } else {
      window.addEventListener('load', () => setTimeout(hideSplash, delay), { once: true });
      // Fallback safety timer so splash never blocks content
      setTimeout(hideSplash, 2400);
    }
  }

  /* ---------- 2. Mobile Navigation Drawer ---------- */
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- 3. Interactive 5-Tool Deep-Dive Tabs ---------- */
  const explorerTabs = document.querySelectorAll('.explorer-tab');
  const explorerPanels = document.querySelectorAll('.explorer-panel');

  function activateTab(tabKey) {
    explorerTabs.forEach((tab) => {
      const isMatch = tab.getAttribute('data-tab') === tabKey;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    explorerPanels.forEach((panel) => {
      const isMatch = panel.id === 'panel-' + tabKey;
      panel.classList.toggle('active', isMatch);
    });
  }

  explorerTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-tab');
      if (key) activateTab(key);
    });

    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const nextIndex = (index + dir + explorerTabs.length) % explorerTabs.length;
        const nextTab = explorerTabs[nextIndex];
        const nextKey = nextTab.getAttribute('data-tab');
        if (nextKey) {
          activateTab(nextKey);
          nextTab.focus();
        }
      }
    });
  });

  /* ---------- 4. FAQ Accordion ---------- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach((other) => {
        other.classList.remove('active');
        const otherBtn = other.querySelector('.faq-question');
        const otherAns = other.querySelector('.faq-answer');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherAns) otherAns.style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ---------- 5. U.S. & Worldwide Compliance Policy Modals ---------- */
  const policyContent = {
    refund: {
      title: '7-Day Refund Policy — CarDesk US',
      html: `
        <p><strong>Effective Date:</strong> January 1, 2026 &nbsp;|&nbsp; <strong>Operator:</strong> MANKINIAMMA TECHNOLOGIES PRIVATE LIMITED</p>
        <h4>1. 100% Free Tools vs. Optional One-Time Paid Passes</h4>
        <ul>
          <li><strong>100% Free Forever (No Paywall):</strong> Dashboard Light &amp; OBD Checker (<code>obdcheck.cardeskus.com</code>), Free Toll &amp; DMV Scam Checker (<code>scamcheck.cardeskus.com</code>), and Gas Receipt &amp; MPG Tracker (<code>gas.cardeskus.com</code>).</li>
          <li><strong>Optional One-Time Upgrades (Zero Subscriptions):</strong> Parking &amp; Camera Ticket Appeal Packets on <code>ticket.cardeskus.com</code> ($9.99 single ticket / $14.99 3-ticket bundle) and BuyerCheck AI 5-Car NHTSA VIN Pass on <code>buyercheck.cardeskus.com</code> ($8.99 one-time).</li>
        </ul>
        <h4>2. 7-Day No-Questions-Asked Refund Guarantee</h4>
        <p>All one-time digital purchases across the CarDesk US ecosystem are backed by our <strong>7-Day Refund Policy</strong>. If you encounter a technical issue, duplicate charge, or are unsatisfied with your generated packet or pass:</p>
        <ul>
          <li>Email <a href="mailto:support@cardeskus.com" style="color:#38f6ff;font-weight:700;">support@cardeskus.com</a> within <strong>7 calendar days</strong> of your purchase date.</li>
          <li>Include the checkout email address and your order/receipt ID (e.g., Dodo Payments / checkout receipt).</li>
        </ul>
        <h4>3. Refund Processing Timeline</h4>
        <p>Approved refunds are initiated within 1–2 business days to your original payment method and typically reflect on U.S. and international bank or card statements within 5–10 business days depending on your card issuer.</p>
      `
    },
    terms: {
      title: 'Terms of Service — CarDesk US',
      html: `
        <p><strong>Effective Date:</strong> January 1, 2026 &nbsp;|&nbsp; <strong>Operator:</strong> MANKINIAMMA TECHNOLOGIES PRIVATE LIMITED</p>
        <h4>1. Acceptance of Terms</h4>
        <p>By accessing <code>www.cardeskus.com</code> or any official CarDesk US subdomain (<code>ticket.cardeskus.com</code>, <code>buyercheck.cardeskus.com</code>, <code>obdcheck.cardeskus.com</code>, <code>scamcheck.cardeskus.com</code>, <code>gas.cardeskus.com</code>), you agree to these Terms of Service.</p>
        <h4>2. Independent Self-Help Software (Not Legal, Tax, Mechanical, or DMV Advice)</h4>
        <p>CarDesk US provides automated AI self-help automotive software for informational and productivity purposes only. We are <strong>NOT</strong> a law firm, attorney, CPA/tax advisor, certified mechanic, licensed vehicle inspector, auto dealership, toll authority, or state/federal DMV or government agency. Using our tools never creates an attorney-client, fiduciary, or inspector relationship.</p>
        <h4>3. Tool-Specific User Responsibilities</h4>
        <ul>
          <li><strong>Ticket AI:</strong> Municipal courts and agencies make all final dismissal decisions. Always verify local filing rules and strict city deadlines before submitting.</li>
          <li><strong>BuyerCheck AI:</strong> Public U.S. DOT NHTSA records do not replace a physical title check at your state DMV or an independent mechanic Pre-Purchase Inspection (PPI).</li>
          <li><strong>OBD &amp; Dash Light Checker:</strong> Road safety always comes first. Pull over safely immediately whenever a critical RED warning light or flashing Check Engine Light appears, and consult a certified mechanic.</li>
          <li><strong>Toll &amp; DMV Scam Checker:</strong> Always verify real toll balances or DMV notices directly through official <code>.gov</code> or authorized state toll portals.</li>
          <li><strong>Gas &amp; MPG Tracker:</strong> IRS standard mileage benchmarks ($0.70/mile) and tax bracket estimates are informational only — confirm official deductions with a licensed CPA or tax professional.</li>
        </ul>
        <h4>4. Intellectual Property &amp; Limitation of Liability</h4>
        <p>All branding, UI design, and software belong to MANKINIAMMA TECHNOLOGIES PRIVATE LIMITED. Services are provided “AS IS” to the fullest extent permitted under U.S. and applicable international law.</p>
      `
    },
    privacy: {
      title: 'Privacy Policy (U.S. / CCPA / Worldwide)',
      html: `
        <p><strong>Effective Date:</strong> January 1, 2026 &nbsp;|&nbsp; <strong>Operator:</strong> MANKINIAMMA TECHNOLOGIES PRIVATE LIMITED</p>
        <h4>1. Privacy-First, Minimal-Data Architecture</h4>
        <ul>
          <li><strong>Master Hub (<code>www.cardeskus.com</code>):</strong> Functions purely as a fast navigation hub with zero forced user accounts or personal profile storage.</li>
          <li><strong>Gas Receipt &amp; MPG Tracker (<code>gas.cardeskus.com</code>):</strong> All fuel logs, odometer entries, and CSV exports stay strictly in your own browser’s <code>LocalStorage</code> (with 1-click delete). Receipt photos are never permanently stored on any server.</li>
          <li><strong>OBD &amp; Dash Light Checker (<code>obdcheck.cardeskus.com</code>):</strong> Dashboard and printout photos are analyzed in real time with zero permanent server photo storage.</li>
          <li><strong>Toll &amp; DMV Scam Checker (<code>scamcheck.cardeskus.com</code>):</strong> Requires zero login or credit card; uploaded SMS screenshots are never stored in a database.</li>
          <li><strong>Ticket AI &amp; BuyerCheck AI:</strong> Payments are processed securely through PCI-DSS compliant third-party payment providers (such as Dodo Payments); CarDesk US never stores full credit or debit card numbers.</li>
        </ul>
        <h4>2. Zero Data Selling Guarantee</h4>
        <p>We <strong>never</strong> sell, rent, or broker your personal information, VIN lookups, vehicle searches, or contact details to car dealerships, insurance marketers, or third-party data brokers.</p>
        <h4>3. U.S. State &amp; Global Privacy Rights (CCPA/CPRA, Virginia, Colorado, Texas, GDPR)</h4>
        <p>U.S. and worldwide users have the right to request access to, correction of, or deletion of any personal information associated with support emails or digital orders. Email <a href="mailto:support@cardeskus.com" style="color:#38f6ff;font-weight:700;">support@cardeskus.com</a> with the subject line <strong>“Privacy Request”</strong>.</p>
        <h4>4. Children’s Privacy (COPPA)</h4>
        <p>CarDesk US utilities are intended for licensed drivers and adults aged 16+ and are not directed to children under 13.</p>
      `
    },
    support: {
      title: 'CarDesk US Customer Support',
      html: `
        <h4>Official Support for All 5 CarDesk US Tools</h4>
        <p>Need help with <strong>Ticket Appeal AI</strong>, <strong>BuyerCheck AI</strong>, <strong>OBD &amp; Dash Light Checker</strong>, <strong>Toll &amp; DMV Scam Checker</strong>, or <strong>Gas Receipt &amp; MPG Tracker</strong>?</p>
        <ul>
          <li><strong>Support Email:</strong> <a href="mailto:support@cardeskus.com" style="color:#38f6ff;font-weight:700;">support@cardeskus.com</a></li>
          <li><strong>Response Time:</strong> Typically within 24 hours (Monday–Saturday)</li>
          <li><strong>Coverage:</strong> All 50 U.S. States + Washington, D.C. &amp; Worldwide</li>
          <li><strong>Operated By:</strong> MANKINIAMMA TECHNOLOGIES PRIVATE LIMITED</li>
        </ul>
        <p>For faster assistance with 7-Day Refund requests or Ticket AI / BuyerCheck orders, please include your checkout email and order ID.</p>
      `
    }
  };

  const modalBackdrop = document.getElementById('policy-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  function openModal(key) {
    const data = policyContent[key];
    if (!data || !modalBackdrop) return;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.html;
    modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => openModal(trigger.getAttribute('data-modal')));
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
})();
