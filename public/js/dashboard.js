async function fetchJSON(url) {
  const res = await fetch(url, { credentials: 'same-origin' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

(async () => {
  try {
    const me = await fetchJSON('/api/me');
    const user = me.user;
    const greet = document.getElementById('greet');
    if (greet) greet.textContent = `Dashboard - ${user.nama || user.username}`;

    // Summary cards (admin & staff)
    try {
      const sum = await fetchJSON('/api/dashboard/summary');
      const fmt = (n) => Number(n || 0).toLocaleString('id-ID');
      const fmtRp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

      const elProd = document.getElementById('stat-total-products');
      const elOrders = document.getElementById('stat-total-orders');
      const elRevenue = document.getElementById('stat-total-revenue');
      const elPending = document.getElementById('stat-pending-orders');

      if (elProd) elProd.textContent = fmt(sum.total_products);
      if (elOrders) elOrders.textContent = fmt(sum.total_orders);
      if (elRevenue) elRevenue.textContent = fmtRp(sum.total_revenue);
      if (elPending) elPending.textContent = fmt(sum.pending_orders);
    } catch (e) {
      console.error('Failed to load dashboard summary', e);
    }

    // Recent orders
    try {
      const ro = await fetchJSON('/api/dashboard/recent-orders');
      const wrap = document.getElementById('recent-orders');
      wrap.innerHTML = '';
      const orders = ro.orders || [];
      if (!orders.length) {
        wrap.innerHTML = '<div class="px-6 py-6 text-sm text-gray-500">Belum ada pesanan.</div>';
      } else {
        orders.forEach(o => {
          const div = document.createElement('div');
          div.className = 'px-6 py-4 flex items-center justify-between hover:bg-gray-50';
          const status = String(o.status || '').toLowerCase().replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
          let badgeClass = 'bg-gray-100 text-gray-700';
          if (status === 'selesai') badgeClass = 'bg-green-100 text-green-700';
          else if (status === 'diproses' || status === 'pengiriman') badgeClass = 'bg-blue-100 text-blue-700';
          else if (status === 'menunggu konfirmasi' || status === 'menunggu pembayaran') badgeClass = 'bg-yellow-100 text-yellow-700';

          div.innerHTML = `
            <div>
              <div class="text-sm font-semibold text-gray-800">${o.order_number}</div>
              <div class="text-xs text-gray-500">${o.customer_nama || '-'} · Rp ${Number(o.total_harga || 0).toLocaleString('id-ID')}</div>
            </div>
            <div class="flex items-center gap-3">
              <span class="px-3 py-1 text-xs rounded-full ${badgeClass}">${status || '-'}</span>
              <a href="/orders/edit?id=${o.id}" class="text-xs text-blue-600 hover:text-blue-700">Detail</a>
            </div>
          `;
          wrap.appendChild(div);
        });
      }
    } catch (e) {
      console.error('Failed to load recent orders', e);
    }

    // Out of order products
    try {
      const ls = await fetchJSON('/api/dashboard/low-stock');
      const wrap = document.getElementById('low-stock');
      wrap.innerHTML = '';
      const items = ls.products || [];
      if (!items.length) {
        wrap.innerHTML = '<div class="px-6 py-6 text-sm text-gray-500">Tidak ada produk out of order.</div>';
      } else {
        items.forEach(p => {
          const div = document.createElement('div');
          div.className = 'px-6 py-4 flex items-center justify-between bg-red-50/40';
          div.innerHTML = `
            <div>
              <div class="text-sm font-semibold text-gray-800">${p.nama_produk}</div>
              <div class="text-xs text-gray-500">${p.deskripsi || ''}</div>
            </div>
            <div class="text-right text-xs text-red-600 font-semibold">Out of order</div>
          `;
          wrap.appendChild(div);
        });
      }
    } catch (e) {
      console.error('Failed to load out of order list', e);
    }
  } catch (e) {
    location.href = '/login';
  }
})();
