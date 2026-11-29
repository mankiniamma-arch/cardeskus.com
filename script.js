/* ==========================================================================
   CarDesk US — Master Hub Interactive Script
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
      }, 600);
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReducedMotion ? 150 : 1050;

    if (document.readyState === 'complete') {
      setTimeout(hideSplash, delay);
    } else {
      window.addEventListener('load', () => setTimeout(hideSplash, delay), { once: true });
      // Fallback safety timer
      setTimeout(hideSplash, 2600);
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

  /* ---------- 3. FAQ Accordion ---------- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all items
      faqItems.forEach((other) => {
        other.classList.remove('active');
        const otherBtn = other.querySelector('.faq-question');
        const otherAns = other.querySelector('.faq-answer');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherAns) otherAns.style.maxHeight = null;
      });

      // Open clicked item if it was closed
      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ---------- 4. U.S. Compliance Policy Modals ---------- */
  const policyContent = {
    refund: {
      title: '7-Day Refund Policy — CarDesk US',
      html: `
        <p><strong>Effective Date:</strong> January 1, 2026 &nbsp;|&nbsp; <strong>Operator:</strong> MANKINIAMMA TECHNOLOGIES PRIVATE LIMITED</p>
        <h4>1. Free Tools vs. Paid Upgrades</h4>
        <p>CarDesk US ScamCheck (<code>scamcheck.cardeskus.com</code>) and Gas Receipt &amp; MPG Tracker (<code>gas.cardeskus.com</code>) are 100% free to use. Optional one-time digital purchases on <code>ticket.cardeskus.com</code> (such as Appeal Packets or Bundles) and <code>buyercheck.cardeskus.com</code> (VIN check credits) are backed by this 7-Day Refund Policy.</p>
        <h4>2. How to Request a Refund</h4>
        <ul>
          <li>Email <a href="mailto:support@cardeskus.com" style="color:#00f0ff;">support@cardeskus.com</a> within <strong>7 calendar days</strong> of your purchase.</li>
          <li>Include the email address used at checkout and your order/receipt ID.</li>
          <li>If you experienced a technical error, duplicate charge, or are unsatisfied with a generated digital tool packet, we will process a full refund back to your original payment method.</li>
        </ul>
        <h4>3. Processing Timeline</h4>
        <p>Approved refunds are initiated within 1–2 business days and typically appear on your U.S. bank or card statement within 5–10 business days depending on your card issuer.</p>
      `
    },
    terms: {
      title: 'Terms of Service — CarDesk US',
      html: `
        <p><strong>Effective Date:</strong> January 1, 2026 &nbsp;|&nbsp; <strong>Operator:</strong> MANKINIAMMA TECHNOLOGIES PRIVATE LIMITED</p>
        <h4>1. Acceptance of Terms</h4>
        <p>By accessing <code>www.cardeskus.com</code> or any CarDesk US subdomain, you agree to these Terms of Service. If you do not agree, please discontinue use of our web tools.</p>
        <h4>2. Independent Self-Help Software (Not Legal, Tax, or DMV Advice)</h4>
        <p>CarDesk US provides automated AI self-help automotive utilities for informational purposes only. We are <strong>not</strong> a law firm, attorney, CPA, licensed auto inspector, dealership, toll authority, or government/DMV agency. Use of our tools does not create an attorney-client or fiduciary relationship.</p>
        <h4>3. No Guarantee of Municipal or Third-Party Outcomes</h4>
        <p>Ticket dismissal decisions rest solely with local courts and municipal agencies. Used-car condition should always be confirmed via an independent mechanic Pre-Purchase Inspection (PPI) and official state DMV title verification. Tax deductions should be verified with a qualified U.S. tax professional.</p>
        <h4>4. Acceptable Use &amp; Intellectual Property</h4>
        <p>You agree not to abuse, scrape, reverse-engineer, or automate bulk requests against CarDesk US portals. All software design, branding, and content belong to MANKINIAMMA TECHNOLOGIES PRIVATE LIMITED.</p>
        <h4>5. Limitation of Liability</h4>
        <p>To the maximum extent permitted under applicable U.S. law, CarDesk US and MANKINIAMMA TECHNOLOGIES PRIVATE LIMITED are provided on an “AS IS” basis and shall not be liable for indirect, incidental, or consequential damages arising from use of these tools.</p>
      `
    },
    privacy: {
      title: 'Privacy Policy (U.S. & CCPA/CPRA Notice)',
      html: `
        <p><strong>Effective Date:</strong> January 1, 2026 &nbsp;|&nbsp; <strong>Operator:</strong> MANKINIAMMA TECHNOLOGIES PRIVATE LIMITED</p>
        <h4>1. Privacy-First Architecture</h4>
        <p>CarDesk US is engineered to collect the minimum data necessary to run each tool:</p>
        <ul>
          <li><strong>Main Hub (www.cardeskus.com):</strong> Functions purely as a navigation directory and does not require accounts or store personal profiles.</li>
          <li><strong>Gas Receipt &amp; MPG Tracker:</strong> Fuel logs and CSV exports are stored locally in your own browser storage.</li>
          <li><strong>ScamCheck:</strong> Suspicious texts or screenshots submitted for AI verification are processed instantaneously without forced login or long-term storage.</li>
          <li><strong>Paid Tools (Ticket AI &amp; BuyerCheck):</strong> Payment details are handled securely by PCI-DSS compliant payment processors; CarDesk US never stores your full credit card number.</li>
        </ul>
        <h4>2. We Never Sell Your Personal Information</h4>
        <p>We do <strong>not</strong> sell, rent, or broker your personal data, vehicle searches, or contact details to car dealerships, insurance marketers, or third-party data brokers.</p>
        <h4>3. U.S. State Privacy Rights (California CCPA/CPRA, Virginia, Colorado, Texas &amp; Others)</h4>
        <p>U.S. residents have the right to request access to, correction of, or deletion of any personal information associated with support inquiries or orders. To exercise your privacy rights, email <a href="mailto:support@cardeskus.com" style="color:#00f0ff;">support@cardeskus.com</a> with the subject line “U.S. Privacy Request”.</p>
        <h4>4. Children’s Privacy (COPPA)</h4>
        <p>CarDesk US services are intended for licensed drivers and adults aged 16+ and are not directed to children under 13.</p>
      `
    },
    support: {
      title: 'CarDesk US Customer Support',
      html: `
        <h4>Need Help With Any CarDesk US Tool?</h4>
        <p>Our U.S. support desk handles inquiries for all four CarDesk US portals — <strong>BuyerCheck</strong>, <strong>Ticket AI</strong>, <strong>ScamCheck</strong>, and <strong>Gas Receipt &amp; MPG Tracker</strong>.</p>
        <ul>
          <li><strong>Email:</strong> <a href="mailto:support@cardeskus.com" style="color:#00f0ff;font-weight:700;">support@cardeskus.com</a></li>
          <li><strong>Typical Response Time:</strong> Within 24 hours (Monday–Saturday)</li>
          <li><strong>Coverage:</strong> All 50 U.S. States + Washington, D.C.</li>
          <li><strong>Operated By:</strong> MANKINIAMMA TECHNOLOGIES PRIVATE LIMITED</li>
        </ul>
        <p>For faster help with refunds or Ticket AI / BuyerCheck orders, please include your checkout email address and order ID in your message.</p>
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
