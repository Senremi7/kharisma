async function fetchJSON(url) {
  const res = await fetch(url, { credentials: 'same-origin' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

(function () {
  const usp = new URLSearchParams(location.search);
  const id = usp.get('id');
  if (!id) {
    document.getElementById('order-header').textContent = 'Order ID tidak ditemukan.';
    return;
  }

  function statusLabel(v) {
    const val = String(v || '').toLowerCase().replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
    switch (val) {
      case 'menunggu konfirmasi': return 'Menunggu Konfirmasi';
      case 'menunggu pembayaran': return 'Menunggu Pembayaran';
      case 'diproses': return 'Diproses';
      case 'pengiriman': return 'Pengiriman';
      case 'selesai': return 'Selesai';
      default: return val || '—';
    }
  }

  (async () => {
    try {
      const data = await fetchJSON(`/api/orders/${id}`);
      const order = data.order;
      const header = document.getElementById('order-header');
      const tanggal = order.tanggal_pesan ? new Date(order.tanggal_pesan).toISOString().slice(0,10) : '-';
      const total = Number(order.total_harga || 0).toLocaleString('id-ID');
      header.innerHTML = `
        <div class="mb-2"><span class="font-semibold">Order ID:</span> #${order.order_number}</div>
        <div class="mb-2"><span class="font-semibold">Status:</span> ${statusLabel(order.status)}</div>
        <div class="mb-2"><span class="font-semibold">Tanggal Pesan:</span> ${tanggal}</div>
        <div class="mb-2"><span class="font-semibold">Customer:</span> ${order.customer_nama || '-'}</div>
        <div class="mb-2"><span class="font-semibold">Total:</span> Rp ${total}</div>
      `;

      // Isi ringkasan item (opsional)
      try {
        const itemsData = await fetchJSON(`/api/orders/${id}/items`);
        const wrap = document.getElementById('order-items');
        const items = itemsData.items || [];
        if (!items.length) {
          wrap.textContent = 'Tidak ada item pada pesanan ini.';
        } else {
          const rows = items.map(it => `
            <tr>
              <td class="py-1 pr-2">${it.nama_produk}</td>
              <td class="py-1 pr-2 text-right">${it.jumlah}</td>
              <td class="py-1 pr-2 text-right">Rp ${Number(it.harga_satuan).toLocaleString('id-ID')}</td>
              <td class="py-1 text-right">Rp ${Number(it.line_total).toLocaleString('id-ID')}</td>
            </tr>
          `).join('');
          wrap.innerHTML = `
            <h2 class="font-semibold mb-2">Item Pesanan</h2>
            <table class="w-full text-xs">
              <thead>
                <tr class="text-gray-500">
                  <th class="text-left pb-1 pr-2">Produk</th>
                  <th class="text-right pb-1 pr-2">Qty</th>
                  <th class="text-right pb-1 pr-2">Harga</th>
                  <th class="text-right pb-1">Total</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          `;
        }
      } catch (e) {
        console.error(e);
      }

      const btnWa = document.getElementById('btnWa');
      btnWa.addEventListener('click', () => {
        const url = window.buildWhatsAppUrl(order.order_number, order.customer_nama || '');
        window.open(url, '_blank');
      });
    } catch (err) {
      console.error(err);
      document.getElementById('order-header').textContent = 'Gagal memuat detail pesanan.';
    }
  })();
})();