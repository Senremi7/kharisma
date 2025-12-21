function getId() {
  const p = new URLSearchParams(location.search);
  return Number(p.get('id'));
}

function showError(msg) {
  const el = document.getElementById('error');
  el.textContent = msg;
  el.style.display = 'block';
}

(async () => {
  const id = getId();
  if (!id) {
    showError('ID tidak valid');
    return;
  }
  // Fetch product
  const res = await fetch(`/api/products/${id}`, { credentials: 'same-origin' });
  if (res.status === 401) return (location.href = '/login');
  if (!res.ok) {
    showError('Produk tidak ditemukan');
    return;
  }
  const data = await res.json();
  const form = document.getElementById('form');
  form.nama_produk.value = data.product.nama_produk || '';
  form.deskripsi.value = data.product.deskripsi || '';
  form.harga.value = data.product.harga || 0;
  form.satuan.value = data.product.satuan || '';
  form.status.value = data.product.status || 'active';
  
  // Show current image if exists
  if (form.image && data.product.image) {
    const currentImageDiv = document.getElementById('current-image');
    if (currentImageDiv) {
      currentImageDiv.innerHTML = `
        <p class="text-xs text-gray-600 mb-1">Gambar saat ini:</p>
        <img src="${data.product.image}" alt="Current product image" class="w-32 h-32 object-cover rounded border border-gray-300" onerror="this.style.display='none';">
      `;
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!confirm('Simpan perubahan produk?')) {
      return;
    }
    
    if (!form.nama_produk.value.trim() || !form.satuan.value.trim() || isNaN(Number(form.harga.value))) {
      return showError('Nama, harga, dan satuan wajib diisi');
    }
    
    // Create FormData for file upload
    const formData = new FormData();
    formData.append('nama_produk', form.nama_produk.value.trim());
    formData.append('deskripsi', form.deskripsi.value.trim());
    formData.append('harga', Number(form.harga.value));
    formData.append('satuan', form.satuan.value.trim());
    formData.append('status', form.status.value);
    
    // Add image file if selected
    if (form.image && form.image.files && form.image.files[0]) {
      formData.append('image', form.image.files[0]);
    }
    
    const upd = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      credentials: 'same-origin',
      body: formData
    });
    
    if (!upd.ok) {
      const j = await upd.json().catch(()=>({error:'Gagal update'}));
      return showError(j.error || 'Gagal update');
    }
    location.href = '/products?success=Produk%20berhasil%20diupdate';
  });
})();
