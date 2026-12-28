async function fetchJSON(url, opts = {}) {
  const res = await fetch(url, { credentials: 'same-origin', ...opts });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

(async function initProfile() {
  try {
    const meRes = await fetch('/api/me', { credentials: 'same-origin' });
    if (meRes.status === 401) {
      location.href = '/login';
      return;
    }
  } catch (e) {
    console.error(e);
  }

  let profile;
  try {
    const data = await fetchJSON('/api/profile');
    profile = data.profile;
  } catch (e) {
    console.error(e);
    if (window.UIToast) UIToast('Gagal memuat profil', 'error');
    return;
  }

  const usernameEl = document.getElementById('pf-username');
  const namaEl = document.getElementById('pf-nama');
  const emailEl = document.getElementById('pf-email');
  const nohpEl = document.getElementById('pf-nohp');

  usernameEl.value = profile.username || '';
  namaEl.value = profile.nama || '';
  emailEl.value = profile.email || '';
  nohpEl.value = profile.no_hp || '';

  const form = document.getElementById('profileForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nama = namaEl.value.trim();
    const no_hp = nohpEl.value.trim();
    const pass = document.getElementById('pf-pass').value;
    const pass2 = document.getElementById('pf-pass2').value;

    if (!nama) {
      return UIToast && UIToast('Nama wajib diisi', 'error');
    }
    if (pass || pass2) {
      if (pass !== pass2) {
        return UIToast && UIToast('Konfirmasi password tidak cocok', 'error');
      }
    }

    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ nama, no_hp, password: pass || undefined })
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.ok) {
        throw new Error(j.error || 'Gagal menyimpan profil');
      }
      if (window.UIToast) UIToast('Profil berhasil diperbarui', 'success');
      document.getElementById('pf-pass').value = '';
      document.getElementById('pf-pass2').value = '';
    } catch (err) {
      console.error(err);
      if (window.UIToast) UIToast('Gagal menyimpan profil', 'error');
    }
  });

  // Riwayat pesanan milik user ini (simple list)
  try {
    const ordersData = await fetchJSON('/api/orders');
    const orders = ordersData.orders || [];
    const wrap = document.getElementById('orders-list');
    const empty = document.getElementById('orders-empty');
    wrap.innerHTML = '';

    if (!orders.length) {
      empty.style.display = 'block';
      return;
    }
    empty.style.display = 'none';

    orders.forEach(o => {
      const div = document.createElement('div');
      div.className = 'border border-gray-200 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2';
      const status = String(o.status || '').toLowerCase().replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
      const tanggal = o.tanggal_pesan ? new Date(o.tanggal_pesan).toISOString().slice(0,10) : '-';
      let label;
      switch (status) {
        case 'menunggu konfirmasi': label = 'Menunggu Konfirmasi'; break;
        case 'menunggu pembayaran': label = 'Menunggu Pembayaran'; break;
        case 'diproses': label = 'Diproses'; break;
        case 'pengiriman': label = 'Pengiriman'; break;
        case 'selesai': label = 'Selesai'; break;
        default: label = status || '—';
      }
      div.innerHTML = `
        <div>
          <div class="font-semibold text-gray-800">#${o.order_number}</div>
          <div class="text-xs text-gray-500">Tanggal: ${tanggal}</div>
          <div class="text-xs text-gray-600">Status: ${label}</div>
        </div>
        <div class="flex gap-2 items-center">
          <a href="/orders/detail?id=${o.id}" class="text-xs text-blue-600 hover:text-blue-700">Detail</a>
          <button class="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg" data-wa="${o.order_number}">WhatsApp</button>
        </div>
      `;
      wrap.appendChild(div);
    });

    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-wa]');
      if (!btn) return;
      const orderNo = btn.getAttribute('data-wa');
      const url = window.buildWhatsAppUrl ? window.buildWhatsAppUrl(orderNo, profile.nama || '') : '#';
      if (url && url !== '#') window.open(url, '_blank');
    });
  } catch (e) {
    console.error(e);
  }
})();
