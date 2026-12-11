'use strict';
// Demo provider — works completely offline. Lets you test the full
// checkout → webhook → success-redirect flow on localhost. NOT real money.
module.exports = {
  id: 'demo',
  name: 'Demo Payment (test)',
  isEnabled: (s) => (s.demo_enabled ?? '1') === '1',
  panel(invoice, _s, _ctx) {
    return `
      <form method="post" action="/pay/${encodeURIComponent(invoice.id)}/demo/complete">
        <button type="submit" class="provider-btn" style="background:var(--card2);border:1px dashed var(--line)">
          <span>Pay now (simulated) <small class="muted">— test only, no real money moves</small></span>
          <span>→</span>
        </button>
      </form>`;
  },
};
