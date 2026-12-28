async function fetchJSON(url) {
  const res = await fetch(url, { credentials: 'same-origin' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function updateStatus(id, status) {
  const res = await fetch(`/api/orders/${id}/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ status })
  });
  return res.ok;
}

async function deleteOrder(id) {
  const res = await fetch(`/api/orders/${id}`, { method: 'DELETE', credentials: 'same-origin' });
  return res.ok;
}

(async () => {
  // Who am I
  let user = null;
  try {
    const me = await fetchJSON('/api/me');
    user = me.user;
  } catch (e) {
    return (location.href = '/login');
  }

  const roleInfo = document.getElementById('role-info');
  if (user.role === 'customer') {
    roleInfo.textContent = 'Tampilan Customer: Lihat status pesanan Anda.';
  } else if (user.role === 'staff' || user.role === 'admin') {
    roleInfo.textContent = 'Tampilan Staff/Admin: Ubah status atau hapus pesanan (admin).';
  }

  const usp = new URLSearchParams(location.search);
  const form = document.getElementById('filterOrders');
  if (form) {
    if (usp.get('start')) form.start.value = usp.get('start');
    if (usp.get('end')) form.end.value = usp.get('end');
    if (usp.get('status')) form.status.value = usp.get('status');
    if (user.role === 'customer') {
      form.customer.parentElement.style.display = 'none';
    } else {
      if (usp.get('customer')) form.customer.value = usp.get('customer');
    }
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = new URLSearchParams();
      if (form.start.value) q.set('start', form.start.value);
      if (form.end.value) q.set('end', form.end.value);
      if (form.status.value) q.set('status', form.status.value);
      if (user.role !== 'customer' && form.customer.value) q.set('customer', form.customer.value);
      location.href = '/orders' + (q.toString() ? `?${q}` : '');
    });
  }

  const apiUrl = '/api/orders' + (usp.toString() ? `?${usp}` : '');
  const data = await fetchJSON(apiUrl);
  const tb = document.getElementById('tbody');
  tb.innerHTML = '';

  const statusOpts = [
    { value: 'menunggu konfirmasi', label: 'Menunggu Konfirmasi' },
    { value: 'menunggu pembayaran', label: 'Menunggu Pembayaran' },
    { value: 'diproses', label: 'Diproses' },
    { value: 'pengiriman', label: 'Pengiriman' },
    { value: 'selesai', label: 'Selesai' }
  ];

  function statusValue(v) {
    return String(v || '').toLowerCase().replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function statusLabel(v) {
    const val = statusValue(v);
    const found = statusOpts.find(x => x.value === val);
    return found ? found.label : (val || '—');
  }

  (data.orders || []).forEach((o) => {
    const tr = document.createElement('tr');
    const total = Number(o.total_harga || 0).toLocaleString('id-ID');
    const tanggal = o.tanggal_pesan ? new Date(o.tanggal_pesan).toISOString().slice(0,10) : '';
    const customerName = o.customer_nama || '-';

    let statusCell = '';
    let actionCell = '';
    if (user.role === 'customer') {
      statusCell = statusLabel(o.status);
      // Tombol detail ke halaman khusus detail order
      actionCell = `<button class=\"btn\" data-detail-page=\"${o.id}\">Detail</button>`;
    } else {
      // staff/admin: can change status
      const curr = statusValue(o.status);
      const options = statusOpts
        .map(s => `<option value=\"${s.value}\" ${s.value===curr?'selected':''}>${s.label}</option>`) 
        .join('');
      statusCell = `<select data-oid=\"${o.id}\">${options}</select>`;
      if (user.role === 'admin') {
        actionCell = `<a class="btn" href="/orders/edit?id=${o.id}">Edit</a> <button class="btn" data-del="${o.id}">Hapus</button>`;
      }
    }

    tr.innerHTML = `
      <td>${o.order_number}</td>
      <td>${tanggal}</td>
      <td>${customerName}</td>
      <td>${statusCell}</td>
      <td>Rp ${total}</td>
      <td>
        <button class=\"btn\" data-detail=\"${o.id}\">Item</button>
        ${actionCell}
      </td>
    `;
    tb.appendChild(tr);
  });

  // Buka halaman detail order (khusus customer)
  tb.addEventListener('click', async (e) => {
    const btnDetailPage = e.target.closest('button[data-detail-page]');
    if (btnDetailPage) {
      const oid = btnDetailPage.getAttribute('data-detail-page');
      location.href = `/orders/detail?id=${oid}`;
      return;
    }

    // Toggle baris item detail (Item)
    const btn = e.target.closest('button[data-detail]');
    if (!btn) return;
    const oid = btn.getAttribute('data-detail');
    const existing = document.querySelector(`tr[data-detail-for=\"${oid}\"]`);
    if (existing) { existing.remove(); return; }
    try {
      const data = await fetchJSON(`/api/orders/${oid}/items`);
      const tr = document.createElement('tr');
      tr.setAttribute('data-detail-for', oid);
      const td = document.createElement('td');
      td.colSpan = 6;
      const rows = (data.items || []).map(it => `
        <tr>
          <td>${it.nama_produk}</td>
          <td>${it.jumlah}</td>
          <td>Rp ${Number(it.harga_satuan).toLocaleString('id-ID')}</td>
          <td>Rp ${Number(it.line_total).toLocaleString('id-ID')}</td>
        </tr>
      `).join('');
      td.innerHTML = `
        <div style=\"padding:8px; background:#fafafa; border:1px solid #eee;\">
          <strong>Item Pesanan</strong>
          <table class=\"table\" style=\"margin-top:8px;\">
            <thead><tr><th>Produk</th><th>Qty</th><th>Harga</th><th>Total</th></tr></thead>
            <tbody>${rows || '<tr><td colspan=\"4\">Tidak ada item</td></tr>'}</tbody>
          </table>
        </div>
      `;
      tr.appendChild(td);
      btn.closest('tr').insertAdjacentElement('afterend', tr);
    } catch (err) {
      console.error(err);
      UIToast('Gagal memuat detail', 'error');
    }
  });

  // Bind status change
  tb.addEventListener('change', async (e) => {
    const sel = e.target.closest('select[data-oid]');
    if (!sel) return;
    const okConfirm = await UIConfirm('Ubah status pesanan ini?');
    if (!okConfirm) { 
      // revert select to previous value by reloading current page state
      location.reload(); 
      return; 
    }
    const oid = sel.getAttribute('data-oid');
    const ok = await updateStatus(oid, sel.value);
    if (!ok) {
      UIToast('Gagal update status', 'error');
    } else {
      location.href = '/orders?success=Status%20pesanan%20berhasil%20diubah';
    }
  });

  // Bind delete
  tb.addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-del]');
    if (!btn) return;
    const ok = await UIConfirm('Hapus pesanan ini?');
    if (!ok) return;
    const id = btn.getAttribute('data-del');
    const okDel = await deleteOrder(id);
    if (!okDel) return UIToast('Gagal hapus pesanan', 'error');
    location.href = '/orders?success=Pesanan%20berhasil%20dihapus';
  });
})();
