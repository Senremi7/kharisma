(() => {
  function ensureToastContainer() {
    let c = document.getElementById('ui-toast-container');
    if (!c) {
      c = document.createElement('div');
      c.id = 'ui-toast-container';
      c.className = 'fixed top-4 right-4 z-50 space-y-2 pointer-events-none';
      document.body.appendChild(c);
    }
    return c;
  }
  function UIToast(message, type = 'success') {
    const c = ensureToastContainer();
    const el = document.createElement('div');
    const color = type === 'error' ? 'bg-red-600' : type === 'warning' ? 'bg-yellow-600' : 'bg-green-600';
    el.className = `${color} text-white px-4 py-3 rounded-lg shadow-md pointer-events-auto flex items-start gap-3`;
    const btn = document.createElement('button');
    btn.className = 'ml-auto text-white/80 hover:text-white';
    btn.textContent = '✕';
    btn.onclick = () => { el.remove(); };
    const span = document.createElement('div');
    span.textContent = message;
    el.appendChild(span);
    el.appendChild(btn);
    c.appendChild(el);
    setTimeout(() => { el.remove(); }, 3000);
  }
  function UIConfirm(message, opts = {}) {
    return new Promise((resolve) => {
      const overlay = document.createElement('div');
      overlay.className = 'fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4';
      const modal = document.createElement('div');
      modal.className = 'bg-white rounded-xl shadow-xl max-w-sm w-full p-6';
      const title = document.createElement('div');
      title.className = 'text-lg font-semibold text-gray-900 mb-2';
      title.textContent = opts.title || 'Konfirmasi';
      const msg = document.createElement('div');
      msg.className = 'text-gray-700 mb-6';
      msg.textContent = message;
      const actions = document.createElement('div');
      actions.className = 'flex justify-end gap-3';
      const cancel = document.createElement('button');
      cancel.className = 'px-4 py-2 rounded-lg border border-gray-300 text-gray-700 bg-white hover:bg-gray-50';
      cancel.textContent = opts.cancelText || 'Batal';
      const confirm = document.createElement('button');
      confirm.className = 'px-4 py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700';
      confirm.textContent = opts.confirmText || 'Ya';
      cancel.onclick = () => { overlay.remove(); resolve(false); };
      confirm.onclick = () => { overlay.remove(); resolve(true); };
      overlay.onclick = (e) => { if (e.target === overlay) { overlay.remove(); resolve(false); } };
      document.addEventListener('keydown', function esc(e){ if (e.key === 'Escape') { overlay.remove(); resolve(false); document.removeEventListener('keydown', esc); } });
      actions.appendChild(cancel);
      actions.appendChild(confirm);
      modal.appendChild(title);
      modal.appendChild(msg);
      modal.appendChild(actions);
      overlay.appendChild(modal);
      document.body.appendChild(overlay);
    });
  }

  // === WhatsApp helpers ===
  // Ganti nomor di bawah dengan nomor WhatsApp admin (format internasional tanpa +, misal 62812xxxxxx)
  const WA_ADMIN_NUMBER = '6282299315511';

  function buildWhatsAppUrl(orderId, customerName, opts = {}) {
    const baseMessage = opts.baseMessage || 'Halo Admin,\n\nSaya ingin mengonfirmasi pesanan percetakan.';
    const footer = opts.footer !== undefined ? opts.footer : '\n\nTerima kasih.';
    const idPart = orderId ? `\n\nOrder ID : #${orderId}` : '';
    const namePart = customerName ? `\nNama     : ${customerName}` : '';
    const full = `${baseMessage}${idPart}${namePart}${footer}`;
    const encoded = encodeURIComponent(full);
    return `https://wa.me/${WA_ADMIN_NUMBER}?text=${encoded}`;
  }

  function initFloatingWhatsAppButton() {
    if (!WA_ADMIN_NUMBER) return; // jaga-jaga kalau belum di-set
    if (document.getElementById('floating-wa-button')) return;
    const a = document.createElement('a');
    a.id = 'floating-wa-button';
    a.href = buildWhatsAppUrl(null, null, {
      baseMessage: 'Halo, saya ingin bertanya mengenai layanan percetakan.',
      footer: ''
    });
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'fixed bottom-4 right-4 z-40 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg w-14 h-14 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500';
    a.title = 'Hubungi kami via WhatsApp';
    a.innerHTML = '<span class="text-2xl">💬</span>';
    document.body.appendChild(a);
  }

  window.UIToast = UIToast;
  window.UIConfirm = UIConfirm;
  window.buildWhatsAppUrl = buildWhatsAppUrl;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFloatingWhatsAppButton);
  } else {
    initFloatingWhatsAppButton();
  }
})();
