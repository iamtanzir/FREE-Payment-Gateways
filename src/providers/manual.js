'use strict';
const { esc } = require('../util');
// Manual provider — 100% free, zero API fees.
// Customer sends money via bKash/Nagad/Rocket/Bank to the merchant's personal
// or merchant account, then submits the transaction ID. The admin verifies in
// the dashboard and clicks "Approve" → invoice becomes paid and webhook fires.
module.exports = {
  id: 'manual',
  name: 'bKash / Nagad / Rocket / Bank (manual verify)',
  isEnabled: (s) => (s.manual_enabled ?? '1') === '1',
  panel(invoice, s, _ctx) {
    const entries = [
      ['bKash', s.manual_bkash_number],
      ['Nagad', s.manual_nagad_number],
      ['Rocket', s.manual_rocket_number],
      ['Upay', s.manual_upay_number],
      ['mCash', s.manual_mcash_number],
      ['Cellfin', s.manual_cellfin_number],
      ['OK Wallet', s.manual_okwallet_number],
      ['iPay', s.manual_ipay_number],
      ['Tap', s.manual_tap_number],
      ['Bank', s.manual_bank],
    ].filter(([, n]) => String(n || '').trim());
    const lines = entries.map(([label, num]) => `<li><strong>${esc(label)}:</strong> <span class="mono">${esc(num)}</span> <button type="button" class="btn btn-sm btn-secondary fpg-copy-num" data-copy-num="${esc(String(num).replace(/"/g, '&quot;'))}" title="Copy number">Copy</button></li>`);
    if (lines.length === 0) {
      lines.push('<li class="muted">No merchant accounts configured yet. Admin → Settings → Manual payment numbers.</li>');
    }
    return `
      <div style="background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:14px;margin:8px 0">
        <div class="muted" style="margin-bottom:6px">${esc(s.manual_note || '')}</div>
        <p class="muted" style="margin:0 0 8px" lang="bn">নিচের নম্বরে টাকা পাঠান, তারপর TrxID দিন। অন্য অ্যাপে যাওয়ার আগে amount ও নম্বরটা মনে রাখুন — Copy বাটন টিপে কপি করে নিন।</p>
        <ul style="margin:6px 0 12px 18px;padding:0;line-height:1.9">${lines.join('')}</ul>
        <form method="post" action="/pay/${encodeURIComponent(invoice.id)}/manual/submit">
          <label for="manual_trx_sender">Your number (the one you paid from)</label>
          <input id="manual_trx_sender" name="trx_sender" type="tel" inputmode="tel" autocomplete="tel" required placeholder="01XXXXXXXXX">
          <label for="manual_trx_id">Transaction ID (TrxID)</label>
          <input id="manual_trx_id" name="trx_id" required placeholder="e.g. 9G7H2K4LMN" autocomplete="off" aria-describedby="manual_trx_hint">
          <p class="muted" id="manual_trx_hint" style="margin-top:4px" lang="bn">TrxID কোথায় পাবেন: bKash/Nagad অ্যাপের লেনদেন বিবরণ অথবা SMS-এ “TrxID: XXXX” লেখা থাকে। Find it in your payment app history or SMS.</p>
          <button type="submit" class="btn" style="margin-top:12px;width:100%">Submit for verification</button>
        </form>
        <script>document.querySelectorAll('.fpg-copy-num').forEach(function(b){b.addEventListener('click',function(){var v=b.getAttribute('data-copy-num')||'';if(navigator.clipboard){navigator.clipboard.writeText(v).then(function(){b.textContent='Copied ✓';setTimeout(function(){b.textContent='Copy'},1500)}).catch(function(){prompt('Copy this number:',v)})}else{prompt('Copy this number:',v)}})})</script>
      </div>`;
  },
};
