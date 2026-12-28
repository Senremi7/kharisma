async function fetchJSON(url) {
  const res = await fetch(url, { credentials: 'same-origin' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

(async () => {
  try {
    const me = await fetchJSON('/api/me');
    const user = me.user;
    const welcome = document.getElementById('welcome');
    if (welcome) welcome.textContent = `Selamat datang, ${user.nama || user.username}!`;

    const menusRes = await fetchJSON('/api/menus');
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.innerHTML = '';
      menusRes.menus.forEach((m) => {
        const menuItem = document.createElement('div');
        menuItem.className = 'bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-200 hover:border-blue-300 group cursor-pointer';
        menuItem.innerHTML = `
          <a href="${m.url}" class="block">
            <div class="text-center">
              <div class="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">${m.icon}</div>
              <h3 class="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">${m.name}</h3>
            </div>
          </a>
        `;
        menuEl.appendChild(menuItem);
      });
    }

    // If admin, show stats like on dashboard
    if (user.role === 'admin') {
      const statsWrap = document.getElementById('stats');
      if (statsWrap) statsWrap.style.display = '';
      try {
        const sum = await fetchJSON('/api/dashboard/summary');
        let totalProducts = 0;
        let doneToday = 0;
        try {
          const prods = await fetchJSON('/api/products');
          totalProducts = (prods.products || []).length;
        } catch {}
        try {
          const today = new Date();
          const y = today.getFullYear();
          const m = String(today.getMonth() + 1).padStart(2, '0');
          const d = String(today.getDate()).padStart(2, '0');
          const ds = `${y}-${m}-${d}`;
          const orders = await fetchJSON(`/api/orders?status=selesai&start=${ds}&end=${ds}`);
          doneToday = (orders.orders || []).length;
        } catch {}
        const tiles = [
          { title: 'Total Produk', value: totalProducts },
          { title: 'Total Pesanan', value: (sum.total_orders || 0) },
          { title: 'Selesai Hari Ini', value: doneToday }
        ];
        const statsCards = statsWrap ? statsWrap.querySelectorAll('.bg-white.rounded-xl.shadow-md') : [];
        tiles.forEach((tile, index) => {
          if (statsCards[index]) {
            const valueEl = statsCards[index].querySelector('.text-2xl.font-bold');
            const titleEl = statsCards[index].querySelector('.text-sm.font-medium');
            if (valueEl) valueEl.textContent = tile.value;
            if (titleEl) titleEl.textContent = tile.title;
          }
        });
      } catch {}
    }
  } catch (e) {
    // Jika belum login -> ke halaman login
    location.href = '/login';
  }
})();
