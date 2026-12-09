(function () {
  'use strict';

  var LEGACY_KEY = 'tokomerah-produk-v1';
  var ENABLE_NOTEBOOK_BG = true; /* Ubah ke false jika ingin langsung kembali ke background sebelumnya */
  var DEFAULT_CATEGORIES = [
    { name: 'Alat Tulis', icon: 'pen' },
    { name: 'Buku', icon: 'book' },
    { name: 'Perlengkapan Kantor', icon: 'briefcase' },
    { name: 'Lainnya', icon: 'box' }
  ];
  var CATEGORY_ICON_CHOICES = [
    ['pen', 'Alat Tulis'],
    ['book', 'Buku'],
    ['briefcase', 'Kantor'],
    ['box', 'Lainnya'],
    ['tag', 'Label'],
    ['ruler', 'Ukur'],
    ['scissors', 'Kerajinan'],
    ['file', 'Kertas']
  ];
  var UNITS = ['PCS', 'LUSIN', 'PACK', 'RIM', 'BOX', 'SET'];
  var WHATSAPP_NUMBER = '6281393886353';
  var PHONE_DISPLAY = '081393886353';
  var INSTAGRAM_URL = 'https://www.instagram.com/tokomerahconcat';
  var INSTAGRAM_HANDLE = '@tokomerahconcat';
  var TIKTOK_URL = 'https://www.tiktok.com/@Toko.Merah';
  var TIKTOK_HANDLE = '@Toko.Merah';
  var STORE_ADDRESS = 'Jl. Sukoharjo No.5, Sanggrahan, Condongcatur, Kec. Depok, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55281';
  var MAPS_URL = 'https://maps.app.goo.gl/PvGs24HsdU44Firy7';
  var MAPS_EMBED_URL = 'https://www.google.com/maps?q=Toko+Merah+Condongcatur+Jl.+Sukoharjo+No.5+Condongcatur+Sleman&output=embed';
  var HOURS = [
    ['Senin – Kamis', '08.00', '21.00'],
    ['Jumat', '09.00', '21.00'],
    ['Sabtu', '08.00', '21.00'],
    ['Minggu', '09.00', '21.00']
  ];

  var IMG = {
    logo: 'img/toko-merah-logo.jpeg',
    waves: 'img/waves.png',
    wavesDesktop: 'img/waves-desktop.png',
    store: 'img/store.png',
    alarm: 'img/alarm.png',
    wa: 'img/wa.png',
    phone: 'img/phone.png',
    box: 'img/box.png',
    headset: 'img/headset.png',
    emptybox: 'img/emptybox.png',
    shield: 'img/shield.png',
    user: 'img/user.png',
    padlock: 'img/padlock.png',
    cube: 'img/cube.png',
    check: 'img/check.png',
    cross: 'img/cross.png',
    circle: 'img/circle.png',
    upload: 'img/upload.png',
    fileplus: 'img/fileplus.png',
    adminHome: 'img/admin-home.png',
    adminBox: 'img/admin-box.png',
    adminDownload: 'img/admin-download.png',
    adminLogout: 'img/admin-logout.png'
  };

  var INSTAGRAM_ICON_DATA = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAlCAYAAAAwYKuzAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAACnBJREFUeAG1WG2MVUcZfmbOOXdZlsUt7C4LtezdlC9rP6AW26JNdk2NbTXpEmNbSxvFxkT7w0okKtEm5YdRQi0Yo0VjujTQGj/SUNOgxLa0AQ3UBhcaUaCFC1SW5WsXlv2695wZ3/edOXPvbtEfas/N3JlzzpyZZ573ed95z1G4wrGhs6epMFbo1ipdHBl1k1YoamugrYWituI2qE19NQyUBbUttV0N6+4p/rPI/+SgviU+U1q6lYy1++larzb6teW9Xy1NxqImA0vG44307L0RbJP2QCKenCf159wm0HTuQdF1JT/jQUNmr07AC1PhWg6Zr5m8K7Wp3myz8trlvatK7wG44baeYp1KdmpkxSgHBWbNMcftiEEZqj1TzJwwaTxj8ozyDFphCcaDEyCun8D01zwwuSZPWVuqmKwrBym9niZwSuudBITAMYCcOV8zSOWZg2NSQHoGGYT2tIi5nRQCAwyWQeRA4c+9IAJg5t86pkvW2K67CWTM9+IIT9CkxUhlAipSxpvVMRhp39YOZKExQWFaHbWdfULNcIRN5cAikIRsaBzppTHUIq8xLQgQrKblW8VDFAloD93tUj2dPUVTMccYWMzAbObMKUB58gx10xJ03Hczmhdfg+nzWxE31uG/PYYP9ePSmydw+rk3Ue4bolmsczcB7DXp2YStdMSopN2JMJZ55jxQMW+GBV9ahvkrl+H/dTQsnCVl9oql6H/uDZxc/7JcF5EQsMw4wAzQaN0dRzrtjINZMwLngRJzN665B1ffdUMY/FLvMYy8fZpKn9OZ/Gho4+7LNat8W+XiYkrA1NQtaEP9ojZMvaUofWat+Cim3zIXh+//BZnYwBBA7dxLSpqazrig0vYJ4DyT87/w8QBurH8Ax9a9gKHeo6iGHhdetEXVUUSLShyFZnMgqbaGa40hVnYGJHOaMPeZlVLXL2zDB1ffib51O2gg7UwMZ2qtVLuOdOWqWFeQRBXkdX2jxpxPOXBlAnd49c8x8tYhFKIyCnHZ1dF4tdbjqJN2RUqseBxaqCY9S6GFRAaNXQvQ+IkFSE8N4Pjnnkbl1KDMMfOh28jxCmK1JBSDxGRNOtYpEgZGpeDrtjvmY0pbkzzct3UHzLkzNeDGpSR8rl0dE6goSinucckEDKh2hdRE5y2rP405T63A1RtXoPnRTmSXxzC4dU+QT1P3ErcJSFiziAkgSy8mQO3sJAw0RkrmTdE4rzU8WCmVBFA1PvrAzbFBO/Pphqmov32J1LqhAeUj72L8yCnPkNv6kjkfCGNOXdoBbHoVF1/ch5Zv3iXX6sjU1cM9EylVJIApHIu5g6SYdm21c3ayJOZiz87BKa813dqCmY89grobF+JKx9Dv92Kg5w9k0kEMPLMDyewZFA/H0L/2N8Q0OcXwiCyCtThl0awJz+ZBPXba8yAVA2EzuT2TB0iYPQYu+y2Dc2lC3dKPYMbXviys/buj8e5bpZz9/vMY2v4XnPziD8VZLBUV8TgmBHM9rf6KY8Qx6SpRDiCD4+J8icYaGUEhKdM5XZMIzyGD5NDSiuY1j4VBRl7djcsv70bl6LvILo6hcG07Gu+9Ew2fvF3ut6x5EOnpCxjd945LErwV2Wuzy6MkraZJaYvftznsCIMxOYeUsgBSKs9ECExMDLLoIxZ/JoJvfuK7VTP+6gUM/PhnqBz8O+zwZejYEtDjOP9UD84/uTn0a1nzeTGrIqlwDV/M0Cj+06GFwcmldSY8Qg/KAWOQddcvQkTa42P09dcx9FunJ5mU+5AcuGZvHn7lzxja9oozVdtMTL3jejeO78+lNgHLiZGpvQYdgxwqiKmECte1HeFDRx4+6j58Xbg1umunTKh8WNG+7fq7emjbH0P/+iXzPIucSXg2J8xlJ5hYFiYMRuzFeV2pkYOVSa3f1jikRC0t4W52rt/dl9VHsl3l1OdaS8+erc7PjsAgJCHhoGVcfhZYMz501Xpx7AJtTABjVSa9ZQgpOicZkfHg+CFynwunw4AxSaFMIMEeaUT1kk35hEtGSVqbQ392OpGCdR6sZcOsOZTx6ZiuLipiBhNfCpUJAGUNfM6hR8yYIj18IDxcuI40FTuWdWQlPDELnDfmGpu6bEnoXzl6woFgkMqXAM6bWNsQ5gQgmzjiLYvDCTGp4gx27LJ/yDoniU1wlPSdXpjz/XK7ofsBFD50XZhUTdriCtfOReMD3U4O/ecwumdf0KC8DiiD6guVcxJeoPXaZGk5Ly4QSAozOs6EJTs2VF1YEL33ZPLS4S1PhvtN3/oeGpbfR9qcKfcUMclam37/Z9G89jshkF/65TbYkWEPLg83E18N4IE5J3JxUJwkTgiccqZVPrvNV8VsuDcyl87z0tO3ezG6fQvq73nYM/mglIySClFFcytqD46VIzt3SWBG/s4pWuTwMyOfiRbnA7R27DHImMGxDicGcke7njFbTCvgrMt42fHYIUa3P4v0yAE0PLQaeuasKwLLyIMHf7oJYwf+IaCUVm5i3jYZpEIgI+27ABlcOQ+2bsMnB47LorMAja8PnqK/m92kZCIzOiygeFCrXM1jpUf+isHHH0Y8bzHi+TfRghgobV9nzqB88CDG/0a7i4kImPNKmzrz2dxbial4ltsUlKo6sLE2eHSs48pxorTd2nxB9F7Qf4j2x8/Ig8nSu1He/Wu3Kh9K8hiX1xUyefkQebfhjJnNSDEuVY41R4lLDDyDzoTk4R+revjI7rfEpDZ/QxYwtqSjxImfHUSLt6bI9m8LDybLHnBCD7tDdS+ViVRV8Mj3Wa4jOLGH6zaEFmGLwF71lfvCPMN/OuAdw3m48ubXOkoH8v0WnBUTSFQGkb2x1enwqjmof2QT6awtbPABpMp8zLNVkDp/ezfw30VyNsLEetoUND/+aDDv5R17Kds5l7/1C4PWvZ0MxjTQcRpocR67jf8CUNn1E+j2W6BmLYKevQAN3/gdKvteQnp0n9tNKKczw6RNyhk5v5NzqZ2Zrc/7uB3NaCOTalpkK5JiB6Z23RHCT9p/HoNbXqpZiFuM06I5rkbWLfw6fdbYMMGBrZIBVWE64ju/jejGbrwfxzi9iJ1bT9Ggb4AWQrrN8gW6khmsUqMbikVtomPuPUCM6gCavBADc29FdMNy6IVdUFMa8b8czHj52Alcev5FjO0/4kBlnnWugwUiyg2iDolClY0dO8m5OsMgxsW93ES1tZp+DZWrvVnJE+oaCfT0cN8tTvvn6eX7zFmZjCWQkTkrfec9iCoQOxlgKmNvnrd3/Ur5eJRau5Ki1U5qFvk8DwMhNQ+f1Ki6+E9kF/omrBa+bVJvIlMz4eRaPKfmy5IN37dQ8xGupFW01tuTEslVpVIC20XNUs5i2A91tY2wR1YDq/L4Q+yqyZFr07Z80639BJc7RfgKJoXAWdvVsecHpQBQbuYgLZ4N43NmkX9/Uvmwtqa2fkuqAVT97htmVjlT71lAzTIUBimC/Ije9pZ07NlYChBwhYMdJ0LUSTZZbLJkMWmqKF5Gu4MycftEb5sk7iyqKVfQWKaP5zqj8xKd9xqT9KIyZVvHaxsHJ2P5F3Zpp9SE1+97AAAAAElFTkSuQmCC';

  var products = [];
  var categories = DEFAULT_CATEGORIES.slice();
  var state = {
    admin: false,
    q: '',
    cat: 'Semua',
    sort: 'default',
    inStockOnly: false,
    pubLimit: 24,
    aq: '',
    acat: 'Semua',
    ast: 'Semua',
    astok: 'Semua',
    adminPage: 1,
    editing: null,
    deleting: null,
    viewing: null,
    catFormName: '',
    catFormIcon: 'tag',
    editingCat: null,
    deletingCat: null,
    catErr: '',
    openSelect: null,
    photo: '',
    errors: {},
    form: null,
    imp: null,
    loginErr: '',
    loginUser: '',
    showPassword: false,
    adminUsername: '',
    accountErr: ''
  };

  var app = document.getElementById('app');
  var featuredDrag = null;
  var featuredCarousel = null;
  var activeApiRequests = 0;
  var apiProgressTimer = 0;
  var apiProgressElement = null;
  var suppressFeaturedClickUntil = 0;
  var toastEl = document.getElementById('toast');
  var toastTimer;
  var lastRoute = '';

  function toast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2800);
  }

  function showApiProgress() {
    if (!apiProgressElement || !apiProgressElement.isConnected) {
      apiProgressElement = document.createElement('div');
      apiProgressElement.className = 'api-progress';
      apiProgressElement.setAttribute('role', 'progressbar');
      apiProgressElement.setAttribute('aria-label', 'Memuat data');
      apiProgressElement.setAttribute('aria-valuemin', '0');
      apiProgressElement.setAttribute('aria-valuemax', '100');
      apiProgressElement.setAttribute('aria-hidden', 'true');
      document.body.appendChild(apiProgressElement);
    }
    apiProgressElement.setAttribute('aria-hidden', 'false');
    apiProgressElement.classList.add('is-visible');
  }

  function beginApiRequest() {
    activeApiRequests += 1;
    if (activeApiRequests === 1) {
      apiProgressTimer = setTimeout(function () {
        if (activeApiRequests > 0) showApiProgress();
      }, 250);
    }
  }

  function endApiRequest() {
    activeApiRequests = Math.max(0, activeApiRequests - 1);
    if (activeApiRequests !== 0) return;
    clearTimeout(apiProgressTimer);
    apiProgressTimer = 0;
    if (apiProgressElement) {
      apiProgressElement.classList.remove('is-visible');
      apiProgressElement.setAttribute('aria-hidden', 'true');
    }
  }

  function setButtonLoading(button, label, form) {
    if (form && form.getAttribute('data-loading') === 'true') return null;
    if (form) form.setAttribute('data-loading', 'true');

    var originalHtml = button ? button.innerHTML : '';
    var wasDisabled = button ? button.disabled : false;
    if (button) {
      button.disabled = true;
      button.setAttribute('aria-busy', 'true');
      button.innerHTML = '<span class="loading-spinner" aria-hidden="true"></span><span>' + label + '</span>';
    }
    if (form) form.setAttribute('aria-busy', 'true');

    return function () {
      if (button) {
        button.innerHTML = originalHtml;
        button.disabled = wasDisabled;
        button.removeAttribute('aria-busy');
      }
      if (form) {
        form.removeAttribute('data-loading');
        form.removeAttribute('aria-busy');
      }
    };
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function formatRp(amount) {
    return 'Rp' + Number(amount || 0).toLocaleString('id-ID');
  }

  function categoryNames() {
    return categories.map(function (c) { return c.name; });
  }

  function findCategory(name) {
    return categories.find(function (c) { return c.name === name; }) || null;
  }

  function matchCategoryName(input) {
    var lower = String(input || '').trim().toLowerCase();
    var found = categories.find(function (c) { return c.name.toLowerCase() === lower; });
    return found ? found.name : 'Lainnya';
  }

  function findProduct(kode) {
    return products.find(function (p) { return p.kode === kode; }) || null;
  }

  function waUrl(text) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text || 'Halo Toko Merah, saya ingin menanyakan ketersediaan produk.');
  }

  function waProductUrl(product) {
    return waUrl('Halo Toko Merah Condongcatur, saya ingin menanyakan produk "' + product.nama + '" (Kode: ' + product.kode + '). Apakah masih tersedia?');
  }

  async function api(path, options) {
    options = options || {};
    var headers = Object.assign({}, options.headers || {});
    if (options.body) headers['Content-Type'] = 'application/json';
    beginApiRequest();
    try {
      var response = await fetch(path, Object.assign({}, options, {
        headers: headers,
        credentials: 'same-origin'
      }));
      var responseText = await response.text();
      var body;
      try {
        body = responseText ? JSON.parse(responseText) : {};
      } catch {
        var invalidResponse = new Error(response.status === 404
          ? 'Endpoint server tidak ditemukan. Pastikan deployment aplikasi sudah diperbarui.'
          : 'Server mengirim respons yang tidak valid.');
        invalidResponse.status = response.status;
        throw invalidResponse;
      }
      if (!response.ok) {
        var error = new Error(body.error || 'Permintaan gagal.');
        error.status = response.status;
        throw error;
      }
      return body;
    } finally {
      endApiRequest();
    }
  }

  function saveProducts(next) {
    return api('/api/products', {
      method: 'POST',
      body: JSON.stringify({ products: next })
    }).then(function (data) {
      products = data.products;
      return products;
    });
  }

  function getLegacyProducts() {
    var raw;
    try {
      raw = localStorage.getItem(LEGACY_KEY);
    } catch (error) {
      toast('Data lokal lama tidak dapat dibaca; data server akan digunakan.');
      return null;
    }
    if (!raw) return null;
    var saved = JSON.parse(raw);
    if (!Array.isArray(saved)) throw new Error('Data produk lama di browser tidak valid.');
    return saved;
  }

  function clearLegacyProducts() {
    try {
      localStorage.removeItem(LEGACY_KEY);
    } catch (error) {
      toast('Data sudah dipindahkan, tetapi salinan lama di browser tidak dapat dihapus.');
    }
  }

  /* Inline SVG Icons */
  var ICONS = {
    search: '<path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/>',
    arrow: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6 0-10-7-10-7a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c6 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
    pen: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
    box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5"/>',
    ruler: '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0z"/><path d="M14.5 12.5l2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>'
  };

  function icon(name, size, strokeWidth) {
    return '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (strokeWidth || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  function tiktokIcon(size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#111"/><path d="M17.5 8v11.2a3 3 0 1 1-3-3M17.5 8c.3 2.6 2 4.2 4.5 4.4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>';
  }

  function categoryIconName(cat) {
    var item = findCategory(cat);
    if (item && ICONS[item.icon]) return item.icon;
    if (cat === 'Alat Tulis') return 'pen';
    if (cat === 'Buku') return 'book';
    if (cat === 'Perlengkapan Kantor') return 'briefcase';
    if (cat === 'Lainnya') return 'box';
    return 'tag';
  }

  function customSelectHtml(cfg) {
    var isOpen = state.openSelect === cfg.id;
    var selected = cfg.options.find(function (o) { return o.value === cfg.value; }) || null;
    var displayLabel = selected ? selected.label : (cfg.placeholder || 'Pilih...');
    var displayIcon = selected && selected.icon ? selected.icon : (cfg.icon || '');
    var cls = 'cselect' + (cfg.form ? ' cselect-form' : '') + (cfg.alignRight ? ' align-right' : '') + (isOpen ? ' is-open' : '');

    var menuHtml = '<div class="cselect-menu" role="listbox" aria-labelledby="csbtn-' + esc(cfg.id) + '"' + (isOpen ? '' : ' hidden') + '>' +
      cfg.options.map(function (opt) {
        var active = opt.value === cfg.value;
        var optLead = opt.icon
          ? '<span class="cselect-icon">' + icon(opt.icon, 13, 2) + '</span>'
          : (opt.dot ? '<span class="cselect-opt-dot" style="background:' + esc(opt.dot) + '"></span>' : '');
        return '<button type="button" class="cselect-opt" role="option" aria-selected="' + active + '" data-act="cselect-pick" data-cs-id="' + esc(cfg.id) + '" data-cs-val="' + esc(opt.value) + '" data-cs-label="' + esc(opt.label) + '" data-cs-display-icon="' + esc(opt.icon || cfg.icon || '') + '">' +
          '<span class="cselect-opt-main">' + optLead + '<span>' + esc(opt.label) + '</span></span>' +
          (active ? '<span class="cselect-check" aria-hidden="true">✓</span>' : '') +
          '</button>';
      }).join('') +
      '</div>';

    return '<div class="' + cls + '" data-cselect="' + esc(cfg.id) + '">' +
      '<input type="hidden" id="' + esc(cfg.id) + '" value="' + esc(cfg.value == null ? '' : cfg.value) + '">' +
      '<button type="button" class="cselect-btn" id="csbtn-' + esc(cfg.id) + '" data-act="cselect-toggle" data-cs-id="' + esc(cfg.id) + '" aria-haspopup="listbox" aria-expanded="' + isOpen + '"' + (cfg.ariaLabel ? ' aria-label="' + esc(cfg.ariaLabel) + '"' : '') + '>' +
      '<span class="cselect-val' + (!selected && cfg.placeholder ? ' is-placeholder' : '') + '">' +
      (displayIcon ? '<span class="cselect-icon">' + icon(displayIcon, 13, 2) + '</span>' : '') +
      '<span>' + esc(displayLabel) + '</span></span>' +
      '<span class="cselect-caret">' + icon('down', 16, 2.2) + '</span>' +
      '</button>' + menuHtml + '</div>';
  }

  function photoMarkup(product, showLabel) {
    if (product.foto) {
      return '<img alt="' + esc(product.nama) + '" src="' + esc(product.foto) + '" loading="lazy" draggable="false">';
    }
    return '<div class="thumb-placeholder">' +
      icon(categoryIconName(product.kategori), showLabel ? 36 : 24, 1.8) +
      (showLabel ? '<span>' + esc(product.kategori || 'Produk') + '</span>' : '') +
      '</div>';
  }

  function stockBadgeMarkup(product) {
    var stock = Number(product.stok || 0);
    if (stock <= 0) return '<span class="stock-pill empty">Stok habis</span>';
    if (stock <= 5) return '<span class="stock-pill low">Stok terbatas: ' + stock + '</span>';
    return '<span class="stock-pill">Stok tersedia: ' + stock + '</span>';
  }

  function todayScheduleIndex() {
    try {
      var wd = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jakarta', weekday: 'short' }).format(new Date());
      if (wd === 'Fri') return 1;
      if (wd === 'Sat') return 2;
      if (wd === 'Sun') return 3;
      return 0;
    } catch (e) {
      var d = new Date().getDay();
      if (d === 5) return 1;
      if (d === 6) return 2;
      if (d === 0) return 3;
      return 0;
    }
  }

  function hoursMarkup() {
    var todayIdx = todayScheduleIndex();
    return '<div class="hours-list">' + HOURS.map(function (row, idx) {
      var isToday = idx === todayIdx;
      return '<div class="' + (isToday ? 'is-today' : '') + '"><span>' + esc(row[0]) + (isToday ? ' <small style="color:var(--maroon)">(Hari ini)</small>' : '') + '</span><b aria-label="Buka pukul ' + esc(row[1]) + ', tutup pukul ' + esc(row[2]) + ' WIB">' + esc(row[1]) + '–' + esc(row[2]) + ' WIB</b></div>';
    }).join('') + '</div>';
  }

  function profileMenu() {
    var who = state.admin ? 'Admin' : 'Customer';
    var avatar = '<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="17" fill="' + (state.admin ? '#8b1e1e' : '#b9a3a1') + '"/><circle cx="17" cy="13" r="5.5" fill="#fff"/><path d="M6.5 28c1.5-6 5.5-8 10.5-8s9 2 10.5 8" fill="#fff"/></svg>';
    return '<div class="pwrap">' +
      '<button class="pbtn" type="button" data-act="profile" aria-haspopup="true" aria-label="Menu akun: ' + who + '">' + avatar + '</button>' +
      '<div class="pmenu" id="pmenu" hidden role="menu">' +
      '<div class="phead"><b>' + who + '</b><small>' + (state.admin ? 'Administrator Toko' : 'Pengunjung') + '</small></div>' +
      '<button role="menuitem" type="button" data-act="ascust">Mode Customer' + (state.admin ? '' : ' ✓') + '</button>' +
      '<button role="menuitem" type="button" data-act="toadmin">' + (state.admin ? 'Buka Dashboard Admin ✓' : 'Masuk sebagai Admin') + '</button>' +
      (state.admin ? '<button role="menuitem" type="button" data-act="logout">Keluar</button>' : '') +
      '</div></div>';
  }

  function publicShell(active, mainHtml) {
    var links = [
      ['beranda', 'Beranda'],
      ['produk', 'Produk'],
      ['lokasi', 'Lokasi'],
      ['kontak', 'Kontak'],
      ['info', 'Bantuan']
    ];
    var navLinks = links.map(function (item) {
      return '<a href="#' + item[0] + '"' + (active === item[0] ? ' aria-current="page"' : '') + '>' + item[1] + '</a>';
    }).join('');

    var header = '<header class="site-header"><div class="container">' +
      '<div class="site-header-inner">' +
      '<a class="brand-link" href="#beranda"><img src="' + IMG.logo + '" alt="Toko Merah Condongcatur"></a>' +
      '<nav class="site-nav" aria-label="Navigasi utama"><span class="nav-indicator" aria-hidden="true"></span>' + navLinks + '</nav>' +
      '<div class="header-actions">' +
      '<button class="search-trigger" type="button" data-act="gosearch" aria-label="Cari produk">' + icon('search', 18) + '</button>' +
      profileMenu() +
      '</div></div>' +
      '<nav class="mobile-nav-bar" aria-label="Navigasi mobile"><span class="nav-indicator" aria-hidden="true"></span>' + navLinks + '</nav>' +
      '</div></header>';

    var footer = '<footer class="site-footer"><div class="container"><div class="footer-card">' +
      '<div class="footer-brand"><b>Toko Merah Condongcatur</b><p>' + esc(STORE_ADDRESS) + '</p></div>' +
      '<div class="footer-links">' +
      '<a href="#produk">Katalog Produk</a>' +
      '<a href="#lokasi">Lokasi</a>' +
      '<a href="#kontak">Kontak</a>' +
      '<a href="' + waUrl() + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '<a href="' + INSTAGRAM_URL + '" target="_blank" rel="noopener">Instagram</a>' +
      '</div></div></div>' +
      '<picture class="footer-wave"><source media="(min-width:768px)" srcset="' + IMG.wavesDesktop + '"><img src="' + IMG.waves + '" alt=""></picture>' +
      '</footer>';

    return '<div class="public-shell">' + header + '<main class="public-main"><div class="container stack" style="gap:28px">' + mainHtml + '</div></main>' + footer + '</div>';
  }

  /* ====== Public Pages ====== */
  function pageBeranda() {
    var activeProducts = products.filter(function (p) { return p.aktif; });
    var catList = categoryNames();
    var catCounts = {};
    catList.forEach(function (c) { catCounts[c] = 0; });
    activeProducts.forEach(function (p) {
      catCounts[p.kategori] = (catCounts[p.kategori] || 0) + 1;
    });

    var hero = '<section class="hero-card">' +
      '<div class="hero-copy">' +
      '<span class="kicker">Alat Tulis &amp; Perlengkapan Kantor • Condongcatur</span>' +
      '<h1>Kebutuhan sekolah, kuliah, dan kantor lengkap di satu tempat.</h1>' +
      '<p>Toko Merah Condongcatur menyediakan beragam alat tulis berkualitas mulai dari pulpen, pensil, buku, kertas HVS, hingga perlengkapan kantor untuk pelajar, mahasiswa, dan pekerja.</p>' +
      '<div class="hero-actions">' +
      '<a class="btn solid" href="#produk">' + icon('search', 17) + ' Jelajahi Katalog (' + activeProducts.length + ')</a>' +
      '<a class="btn wa" href="' + waUrl() + '" target="_blank" rel="noopener"><img src="' + IMG.wa + '" alt="" width="18" height="18"> Chat WhatsApp</a>' +
      '<a class="btn line" href="#lokasi">Lihat Lokasi</a>' +
      '</div></div>' +
      '<div class="hero-showcase">' +
      '<div class="hero-logo-box">' +
      brandLogoImage('hero') +
      '</div>' +
      '<div class="hero-highlights">' +
      '<div class="highlight-pill">Ecer &amp; Grosir<small>Harga bersahabat</small></div>' +
      '<div class="highlight-pill">Lokasi Strategis<small>Area kos &amp; kampus</small></div>' +
      '<div class="highlight-pill">Cek Stok Cepat<small>Langsung via WA</small></div>' +
      '</div></div></section>';

    var categorySection = '<section class="stack" style="gap:14px">' +
      '<div class="section-head"><h2>Kategori Populer</h2><a class="section-link" href="#produk">Semua kategori →</a></div>' +
      '<div class="category-strip">' +
      catList.map(function (cat) {
        return '<button class="cat-card" type="button" data-act="gocat" data-cat="' + esc(cat) + '">' +
          '<span class="cat-icon">' + icon(categoryIconName(cat), 22) + '</span>' +
          '<span><b>' + esc(cat) + '</b><small>' + (catCounts[cat] || 0) + ' produk</small></span>' +
          '</button>';
      }).join('') +
      '</div></section>';

    var chosen = activeProducts.filter(function (p) { return !!p.pilihan; });
    var featured = chosen.length
      ? chosen
      : activeProducts.slice().sort(function (a, b) {
          return (b.foto ? 1 : 0) - (a.foto ? 1 : 0) || ((Number(b.stok || 0) > 0 ? 1 : 0) - (Number(a.stok || 0) > 0 ? 1 : 0));
        }).slice(0, 8);

    var featuredSection = featured.length ? '<section class="stack" style="gap:14px">' +
      '<div class="section-head"><div><h2>Produk Pilihan</h2>' + (chosen.length ? '<small style="color:var(--muted);font-size:12px">Rekomendasi pilihan Toko Merah (' + featured.length + ' produk) · Geser ke samping</small>' : '<small style="color:var(--muted);font-size:12px">Geser ke kanan/kiri untuk melihat produk lainnya</small>') + '</div>' +
      '<div class="featured-head-actions">' +
      '<div class="carousel-controls"><button type="button" class="carousel-btn" data-act="carousel-prev" aria-label="Geser ke kiri">‹</button><button type="button" class="carousel-btn" data-act="carousel-next" aria-label="Geser ke kanan">›</button></div>' +
      '<a class="section-link" href="#produk">Lihat semua →</a></div></div>' +
      '<div class="featured-row" id="featuredRow" tabindex="0" aria-label="Daftar produk pilihan">' + featured.map(productCardHtml).join('') + '</div>' +
      '</section>' : '';

    var todayOpen = HOURS[todayScheduleIndex()][1];
    var details = '<section class="home-details-grid">' +
      '<article class="surface-card">' +
      '<h2>Lengkap untuk Belajar dan Bekerja</h2>' +
      '<p>Kami menyediakan berbagai kebutuhan harian sekolah, perkuliahan, dan perkantoran dengan pilihan pembelian eceran maupun grosir.</p>' +
      '<div class="item-pills"><span>Pulpen &amp; Pensil</span><span>Buku Tulis &amp; Gambar</span><span>Kertas HVS</span><span>Binder &amp; Map</span><span>Penghapus &amp; Penggaris</span><span>Sticky Notes</span><span>Perlengkapan Packing</span></div>' +
      '<div style="margin-top:18px"><a class="section-link" href="#info">Butuh informasi stok atau paket? Hubungi kami →</a></div>' +
      '</article>' +
      '<aside class="surface-card hours-card">' +
      '<div class="hours-head"><div class="hours-title"><img src="' + IMG.alarm + '" alt=""><h2>Jam Operasional</h2></div><span class="today-badge"><span class="live-dot" aria-hidden="true"></span>Buka ' + esc(todayOpen) + ' WIB</span></div>' +
      hoursMarkup() +
      '</aside></section>';

    return publicShell('beranda', hero + categorySection + featuredSection + details);
  }

  function productCardHtml(p) {
    var stock = Number(p.stok || 0);
    var hasWholesale = Number(p.grosir || 0) > 0 && Number(p.grosir) < Number(p.eceran || 0);
    return '<article class="pcard" role="button" tabindex="0" data-act="viewprod" data-k="' + esc(p.kode) + '" aria-label="Lihat detail ' + esc(p.nama) + '">' +
      '<div class="pcard-media">' +
      photoMarkup(p, true) +
      (p.bonus ? '<span class="pcard-bonus">Bonus / Paket</span>' : '') +
      (p.pilihan ? '<span class="pcard-pin">★ Pilihan</span>' : '') +
      '</div>' +
      '<div class="pcard-body">' +
      '<div class="pcard-meta"><span class="tag">' + esc(p.kategori) + '</span>' + (p.merek ? '<span class="brand-tag">' + esc(p.merek) + '</span>' : '') + '</div>' +
      '<h3 class="pname">' + esc(p.nama) + '</h3>' +
      (p.ket ? '<p class="pdesc">' + esc(p.ket) + '</p>' : '') +
      '<div>' + (stock > 0 ? '<span class="stock-pill' + (stock <= 5 ? ' low' : '') + '">Tersedia: ' + stock + '</span>' : '<span class="stock-pill empty">Stok habis</span>') + '</div>' +
      '</div>' +
      '<div class="pcard-foot">' +
      '<div class="price-wrap"><span class="price">' + formatRp(p.eceran) + ' <small>/ ' + esc(p.satuan || 'PCS') + '</small></span>' +
      (hasWholesale ? '<span class="wholesale-hint">Grosir ' + formatRp(p.grosir) + '</span>' : '') +
      '</div>' +
      '<span class="detail-hint">Detail →</span>' +
      '</div></article>';
  }

  function filteredPublicProducts() {
    var query = state.q.trim().toLowerCase();
    var list = products.filter(function (p) {
      if (!p.aktif) return false;
      if (state.cat !== 'Semua' && p.kategori !== state.cat) return false;
      if (state.inStockOnly && Number(p.stok || 0) <= 0) return false;
      if (query && [p.nama, p.merek, p.kategori, p.kode, p.ket].join(' ').toLowerCase().indexOf(query) === -1) return false;
      return true;
    });
    if (state.sort === 'price_asc') {
      list = list.slice().sort(function (a, b) { return Number(a.eceran) - Number(b.eceran); });
    } else if (state.sort === 'price_desc') {
      list = list.slice().sort(function (a, b) { return Number(b.eceran) - Number(a.eceran); });
    } else if (state.sort === 'name_asc') {
      list = list.slice().sort(function (a, b) { return String(a.nama).localeCompare(String(b.nama), 'id'); });
    }
    return list;
  }

  function resultsHtml() {
    var list = filteredPublicProducts();
    var query = state.q.trim();
    if (!list.length) {
      return '<div class="empty-state"><img src="' + IMG.emptybox + '" alt="">' +
        '<h3>Produk Tidak Ditemukan</h3>' +
        '<p>' + (query ? 'Tidak ada produk yang cocok dengan kata kunci “' + esc(query) + '”. Coba kata kunci lain atau ubah filter.' : 'Belum ada produk yang sesuai dengan filter saat ini.') + '</p>' +
        ((query || state.cat !== 'Semua' || state.inStockOnly) ? '<button class="btn line sm" type="button" data-act="resetpub">Reset Filter</button>' : '') +
        '</div>';
    }
    var visible = list.slice(0, state.pubLimit);
    var remaining = list.length - visible.length;
    var moreHtml = remaining > 0
      ? '<div class="row" style="justify-content:center;gap:10px;margin-top:8px;flex-wrap:wrap">' +
        '<button type="button" class="btn line" data-act="morepub">Tampilkan lebih banyak (' + Math.min(24, remaining) + ' lagi)</button>' +
        '<button type="button" class="btn solid" data-act="allpub">Lihat Semua (' + list.length + ')</button>' +
        '</div>'
      : '';
    return '<div class="result-count" role="status">Menampilkan ' + visible.length + ' dari ' + list.length + ' produk' + (query ? ' untuk “' + esc(query) + '”' : '') + '</div>' +
      '<div class="product-grid">' + visible.map(productCardHtml).join('') + '</div>' + moreHtml;
  }

  function pageProduk() {
    var activeProducts = products.filter(function (p) { return p.aktif; });
    var catList = categoryNames();
    var counts = { Semua: activeProducts.length };
    catList.forEach(function (c) { counts[c] = 0; });
    activeProducts.forEach(function (p) { counts[p.kategori] = (counts[p.kategori] || 0) + 1; });

    var chips = ['Semua'].concat(catList).map(function (c) {
      var active = state.cat === c;
      return '<button type="button" class="cat-chip" data-act="setcat" data-cat="' + esc(c) + '" aria-pressed="' + active + '">' +
        (c === 'Semua' ? 'Semua Kategori' : esc(c)) + ' <span>(' + (counts[c] || 0) + ')</span></button>';
    }).join('');

    var sortDropdown = customSelectHtml({
      id: 'psort',
      value: state.sort,
      icon: 'filter',
      ariaLabel: 'Urutkan produk',
      options: [
        { value: 'default', label: 'Urut: Default', icon: 'filter' },
        { value: 'price_asc', label: 'Harga Termurah', icon: 'tag' },
        { value: 'price_desc', label: 'Harga Tertinggi', icon: 'tag' },
        { value: 'name_asc', label: 'Nama A–Z', icon: 'book' }
      ]
    });

    var html = '<section class="stack" style="gap:18px">' +
      '<div><span class="kicker">Katalog Toko Merah</span><h1 class="page-title" style="margin-top:8px">Produk Kami</h1><p class="page-lead">Temukan alat tulis sekolah, buku, dan perlengkapan kantor. Ketuk kartu produk untuk melihat detail harga grosir dan deskripsi.</p></div>' +
      '<div class="catalog-toolbar">' +
      '<label class="search-box"><span aria-hidden="true">' + icon('search', 18) + '</span>' +
      '<input id="q" type="search" placeholder="Cari nama, merek, atau kode produk..." autocomplete="off" value="' + esc(state.q) + '" aria-label="Cari produk">' +
      '<button type="button" class="clr" id="qclr" data-act="clearq" aria-label="Hapus pencarian"' + (state.q.trim() ? '' : ' hidden') + '>' + icon('x', 14) + '</button></label>' +
      sortDropdown +
      '<button type="button" class="toggle-chip" data-act="togglestock" aria-pressed="' + state.inStockOnly + '">Tersedia saja</button>' +
      '</div>' +
      '<div class="cat-chips" role="group" aria-label="Filter kategori">' + chips + '</div>' +
      '<div id="results" class="stack" style="gap:12px">' + resultsHtml() + '</div>' +
      '</section>';

    return publicShell('produk', html);
  }

  function pageLokasi() {
    var html = '<section class="stack" style="gap:20px">' +
      '<div><span class="kicker">Kunjungi Kami</span><h1 class="page-title" style="margin-top:8px">Lokasi Toko Merah</h1><p class="page-lead">Berada di lokasi strategis di Condongcatur, mudah diakses dari area kos mahasiswa dan perkantoran sekitar.</p></div>' +
      '<div class="location-grid">' +
      '<article class="surface-card location-info-card">' +
      '<img class="store-photo" src="' + IMG.store + '" alt="Tampak depan Toko Merah Condongcatur">' +
      '<div><h2>Toko Merah Condongcatur</h2><p>Datang langsung untuk memilih perlengkapan alat tulis, kertas, binder, hingga kebutuhan kantor secara eceran maupun grosir.</p></div>' +
      '<div class="address-box"><small>Alamat Lengkap</small><p>' + esc(STORE_ADDRESS) + '</p></div>' +
      '<div class="row" style="flex-wrap:wrap">' +
      '<a class="btn solid" href="' + MAPS_URL + '" target="_blank" rel="noopener">Buka Google Maps</a>' +
      '<button class="btn line" type="button" data-act="copyaddr">' + icon('copy', 16) + ' Salin Alamat</button>' +
      '</div></article>' +
      '<article class="surface-card map-card">' +
      '<div class="row" style="justify-content:space-between"><h2>Peta Lokasi</h2><a class="section-link" href="' + MAPS_URL + '" target="_blank" rel="noopener">Petunjuk arah →</a></div>' +
      '<div class="map-frame"><iframe title="Peta Toko Merah Condongcatur" src="' + MAPS_EMBED_URL + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>' +
      '<p style="margin:0;font-size:12px">Jika peta tidak termuat, gunakan tombol <b>Buka Google Maps</b> untuk navigasi langsung.</p>' +
      '</article></div></section>';

    return publicShell('lokasi', html);
  }

  function pageKontak() {
    var html = '<section class="stack" style="gap:20px">' +
      '<div><span class="kicker">Kami Siap Membantu</span><h1 class="page-title" style="margin-top:8px">Hubungi Kami</h1><p class="page-lead">Punya pertanyaan seputar stok produk, pembelian grosir, atau lokasi toko? Hubungi kami melalui kanal berikut.</p></div>' +
      '<div class="contact-grid">' +
      '<aside class="surface-card hours-card">' +
      '<div class="hours-head"><div class="hours-title"><img src="' + IMG.alarm + '" alt=""><h2>Jam Operasional</h2></div></div>' +
      hoursMarkup() +
      '<div class="row" style="margin-top:16px;flex-wrap:wrap"><button class="btn line sm" type="button" data-act="copyphone">' + icon('copy', 15) + ' Salin No. Telepon</button></div>' +
      '</aside>' +
      '<div class="contact-list">' +
      '<a class="contact-item" href="tel:+6281393886353"><span class="c-icon"><img src="' + IMG.phone + '" alt=""></span><span><b>Telepon Toko</b><small>' + PHONE_DISPLAY + '</small></span><span class="contact-arrow" aria-hidden="true">→</span></a>' +
      '<a class="contact-item" href="' + waUrl() + '" target="_blank" rel="noopener"><span class="c-icon"><img src="' + IMG.wa + '" alt=""></span><span><b>Chat WhatsApp</b><small>' + PHONE_DISPLAY + ' · Respon cepat stok &amp; harga</small></span><span class="contact-arrow" aria-hidden="true">→</span></a>' +
      '<a class="contact-item" href="' + INSTAGRAM_URL + '" target="_blank" rel="noopener"><span class="c-icon"><img src="' + INSTAGRAM_ICON_DATA + '" alt=""></span><span><b>Instagram</b><small>' + INSTAGRAM_HANDLE + '</small></span><span class="contact-arrow" aria-hidden="true">→</span></a>' +
      '<a class="contact-item" href="' + TIKTOK_URL + '" target="_blank" rel="noopener"><span class="c-icon">' + tiktokIcon(28) + '</span><span><b>TikTok</b><small>' + TIKTOK_HANDLE + '</small></span><span class="contact-arrow" aria-hidden="true">→</span></a>' +
      '</div></div></section>';

    return publicShell('kontak', html);
  }

  function pageInfo() {
    var topics = [
      ['Cek ketersediaan stok', 'Halo Toko Merah, saya ingin menanyakan ketersediaan stok produk tertentu.'],
      ['Tanya harga grosir', 'Halo Toko Merah, saya ingin menanyakan daftar harga grosir untuk pembelian jumlah banyak.'],
      ['Pesanan paket alat tulis', 'Halo Toko Merah, saya ingin berkonsultasi mengenai paket alat tulis / perlengkapan kantor.']
    ];
    var html = '<section class="info-panel">' +
      '<div>' +
      '<span class="kicker">Bantuan Pelanggan</span>' +
      '<h1 class="page-title" style="margin-top:10px">Butuh Informasi Produk?</h1>' +
      '<p class="page-lead">Ingin memastikan ketersediaan stok, menanyakan harga grosir, atau konsultasi kebutuhan alat tulis? Tim Toko Merah siap membantu Anda melalui WhatsApp.</p>' +
      '<div class="topic-chips">' + topics.map(function (t) {
        return '<a class="topic-chip" href="' + waUrl(t[1]) + '" target="_blank" rel="noopener">' + esc(t[0]) + ' →</a>';
      }).join('') + '</div>' +
      '<div class="hero-actions">' +
      '<a class="btn wa" href="' + waUrl() + '" target="_blank" rel="noopener"><img src="' + IMG.wa + '" alt="" width="18" height="18"> Tanyakan lewat WhatsApp</a>' +
      '<a class="btn line" href="#kontak">Lihat Kontak Lengkap</a>' +
      '</div></div>' +
      '<div class="info-art"><img src="' + IMG.box + '" alt="Perlengkapan Toko Merah"><div class="info-support-badge"><img src="' + IMG.headset + '" alt=""><span class="live-dot" aria-hidden="true"></span>Kami siap membantu</div></div>' +
      '</section>';

    return publicShell('info', html);
  }

  /* ====== Login & Admin ====== */
  function pageLogin() {
    var html = '<div class="login-shell"><div class="container" style="flex:1;display:flex;flex-direction:column">' +
      '<main class="login-main">' +
      '<section class="login-welcome">' +
      '<a href="#beranda"><img src="' + IMG.logo + '" alt="Toko Merah Condongcatur"></a>' +
      '<span class="kicker">Panel Administrator</span>' +
      '<h2>Kelola katalog dan stok dengan mudah.</h2>' +
      '<p>Masuk ke panel admin untuk menambah produk baru, memperbarui harga eceran maupun grosir, mengatur stok, serta mengimpor atau mengekspor data Excel.</p>' +
      '<div style="margin-top:20px"><a class="btn line sm" href="#beranda">← Kembali ke Toko</a></div>' +
      '</section>' +
      '<section class="login-card">' +
      '<img class="login-shield" src="' + IMG.shield + '" alt="">' +
      '<h1>Login Admin</h1>' +
      '<p>Silakan masuk untuk mengelola data produk.</p>' +
      '<form id="loginForm" class="login-form" novalidate>' +
      '<label class="login-field" for="login-user">Username' +
      '<div class="login-input-wrap"><img src="' + IMG.user + '" alt=""><input id="login-user" name="username" autocomplete="username" maxlength="50" placeholder="Masukkan Username" value="' + esc(state.loginUser) + '"></div></label>' +
      '<label class="login-field" for="login-pass">Password' +
      '<div class="login-input-wrap"><img src="' + IMG.padlock + '" alt=""><input id="login-pass" name="password" type="' + (state.showPassword ? 'text' : 'password') + '" autocomplete="current-password" maxlength="128" placeholder="Masukkan Password">' +
      '<button type="button" class="login-eye" data-act="eye" aria-label="' + (state.showPassword ? 'Sembunyikan password' : 'Tampilkan password') + '" aria-pressed="' + state.showPassword + '">' + icon(state.showPassword ? 'eyeOff' : 'eye', 19) + '</button></div></label>' +
      (state.loginErr ? '<p class="login-error" role="alert">' + esc(state.loginErr) + '</p>' : '') +
      '<button type="submit" class="btn solid" style="width:100%;margin-top:4px">Masuk ke Dashboard</button>' +
      '</form></section></main></div>' +
      '<picture class="footer-wave"><source media="(min-width:768px)" srcset="' + IMG.wavesDesktop + '"><img src="' + IMG.waves + '" alt=""></picture></div>';
    return html;
  }

  function adminShell(activeRoute, contentHtml) {
    var navItems = [
      ['admin', 'Dashboard & Produk', '<img src="' + IMG.adminHome + '" alt="">', activeRoute === 'admin' || activeRoute === 'edit'],
      ['tambah', 'Tambah Produk', '<img src="' + IMG.adminBox + '" alt="">', activeRoute === 'tambah'],
      ['kategori', 'Kelola Kategori', icon('tag', 19), activeRoute === 'kategori'],
      ['impor', 'Impor Excel', '<img src="' + IMG.adminDownload + '" alt="">', activeRoute === 'impor'],
      ['akun', 'Pengaturan Akun', icon('user', 19), activeRoute === 'akun']
    ];

    var sidebar = '<aside class="admin-sidebar">' +
      '<a class="admin-logo" href="#admin"><img src="' + IMG.logo + '" alt="Toko Merah Condongcatur"></a>' +
      '<nav class="admin-nav" aria-label="Menu Admin"><span class="admin-nav-indicator" aria-hidden="true"></span>' +
      navItems.map(function (item) {
        return '<a href="#' + item[0] + '"' + (item[3] ? ' class="active"' : '') + '>' + item[2] + item[1] + '</a>';
      }).join('') +
      '</nav>' +
      '<div class="admin-sidebar-foot">' +
      '<a href="#beranda"><span aria-hidden="true">↗</span>Lihat Situs Publik</a>' +
      '<button type="button" data-act="logout"><img src="' + IMG.adminLogout + '" alt="">Keluar</button>' +
      '</div></aside>';

    var mobileBar = '<header class="admin-mobile-bar">' +
      '<div class="admin-mobile-top"><strong>Admin Toko Merah</strong>' +
      '<div class="admin-mobile-actions"><a class="admin-mobile-action" href="#beranda"><span aria-hidden="true">↗</span>Lihat Situs</a><button type="button" class="admin-mobile-action" data-act="logout">Keluar</button></div></div>' +
      '<nav class="admin-mobile-nav" aria-label="Navigasi Admin">' +
      '<span class="admin-mobile-nav-label">Navigasi Admin</span><div class="admin-mobile-links"><span class="admin-mobile-indicator" aria-hidden="true"></span>' +
      navItems.map(function (item) {
        return '<a href="#' + item[0] + '"' + (item[3] ? ' class="active"' : '') + '>' + item[1] + '</a>';
      }).join('') + '</div>' +
      '</nav></header>';

    return '<div class="admin-layout">' + sidebar +
      '<div class="admin-workspace">' + mobileBar +
      '<main class="admin-content stack" style="gap:20px">' + contentHtml + '</main>' +
      '</div></div>';
  }

  function filteredAdminProducts() {
    var query = state.aq.trim().toLowerCase();
    return products.filter(function (p) {
      if (state.acat !== 'Semua' && p.kategori !== state.acat) return false;
      if (state.ast === 'Aktif' && !p.aktif) return false;
      if (state.ast === 'Nonaktif' && p.aktif) return false;
      if (state.ast === 'Pilihan' && !p.pilihan) return false;
      var stok = Number(p.stok || 0);
      if (state.astok === 'Tersedia' && stok <= 0) return false;
      if (state.astok === 'Habis' && stok > 0) return false;
      if (query && [p.nama, p.merek, p.kode, p.kategori].join(' ').toLowerCase().indexOf(query) === -1) return false;
      return true;
    });
  }

  function paginationHtml(total, page, pageSize) {
    var pages = Math.ceil(total / pageSize);
    if (pages < 2) return '';
    var first = Math.max(1, Math.min(page - 2, pages - 4));
    var last = Math.min(pages, first + 4);
    var out = '<div class="pagination"><span>Menampilkan ' + ((page - 1) * pageSize + 1) + '–' + Math.min(page * pageSize, total) + ' dari ' + total + ' produk</span><nav aria-label="Halaman daftar produk">';
    out += '<button type="button" data-act="adminpage" data-page="' + (page - 1) + '" aria-label="Halaman sebelumnya"' + (page === 1 ? ' disabled' : '') + '>‹</button>';
    if (first > 1) out += '<button type="button" data-act="adminpage" data-page="1">1</button><span aria-hidden="true">…</span>';
    for (var i = first; i <= last; i++) {
      out += '<button type="button" data-act="adminpage" data-page="' + i + '"' + (i === page ? ' aria-current="page"' : '') + '>' + i + '</button>';
    }
    if (last < pages) out += '<span aria-hidden="true">…</span><button type="button" data-act="adminpage" data-page="' + pages + '">' + pages + '</button>';
    out += '<button type="button" data-act="adminpage" data-page="' + (page + 1) + '" aria-label="Halaman berikutnya"' + (page === pages ? ' disabled' : '') + '>›</button></nav></div>';
    return out;
  }

  function adminListHtml() {
    var list = filteredAdminProducts();
    var pageSize = 8;
    var pageCount = Math.max(1, Math.ceil(list.length / pageSize));
    state.adminPage = Math.min(Math.max(1, state.adminPage), pageCount);
    if (!list.length) {
      return '<div class="empty-state"><h3>Tidak ada produk</h3><p>Ubah kata kunci atau filter, atau tambahkan produk baru.</p></div>';
    }
    var start = (state.adminPage - 1) * pageSize;
    var visible = list.slice(start, start + pageSize);
    return '<div class="result-count">Menampilkan ' + list.length + ' produk</div>' +
      '<div class="admin-list">' +
      visible.map(function (p) {
        var stok = Number(p.stok || 0);
        return '<div class="arow">' +
          '<div class="arow-thumb">' + photoMarkup(p, false) + '</div>' +
          '<div class="grow">' +
          '<div class="arow-title"><b>' + esc(p.nama) + '</b><span class="tag">' + esc(p.kategori) + '</span>' + (p.bonus ? '<span class="tag" style="background:var(--warn-bg);color:var(--warn)">Paket/Bonus</span>' : '') + '</div>' +
          '<div class="arow-meta">Kode: ' + esc(p.kode) + (p.merek ? ' · ' + esc(p.merek) : '') + ' · Ecer: <b>' + formatRp(p.eceran) + '</b> · Grosir: ' + formatRp(p.grosir) + ' / ' + esc(p.satuan || 'PCS') + '</div>' +
          '<div class="arow-badges">' +
          '<button type="button" class="status-toggle' + (p.aktif ? '' : ' off') + '" data-act="toggleaktif" data-k="' + esc(p.kode) + '" title="Klik untuk ubah status aktif">' + (p.aktif ? 'Aktif' : 'Nonaktif') + '</button>' +
          '<button type="button" class="pin-toggle' + (p.pilihan ? ' is-pinned' : '') + '" data-act="togglepilihan" data-k="' + esc(p.kode) + '" title="Tampilkan di Produk Pilihan Beranda">' + (p.pilihan ? '★ Produk Pilihan' : '☆ Jadikan Pilihan') + '</button>' +
          '<span class="stock-pill' + (stok <= 0 ? ' empty' : (stok <= 5 ? ' low' : '')) + '">Stok: ' + stok + '</span>' +
          '</div></div>' +
          '<div class="arow-acts">' +
          '<button type="button" class="btn line sm" data-act="edit" data-k="' + esc(p.kode) + '">Edit</button>' +
          '<button type="button" class="btn line sm" data-act="del" data-k="' + esc(p.kode) + '" aria-label="Hapus ' + esc(p.nama) + '" style="color:var(--bad)">' + icon('trash', 15) + '</button>' +
          '</div></div>';
      }).join('') +
      '</div>' + paginationHtml(list.length, state.adminPage, pageSize);
  }

  function pageAdmin() {
    var total = products.length;
    var active = products.filter(function (p) { return p.aktif; }).length;
    var inactive = total - active;
    var outOfStock = products.filter(function (p) { return Number(p.stok || 0) <= 0; }).length;

    var catFilter = customSelectHtml({
      id: 'acat',
      value: state.acat,
      ariaLabel: 'Filter kategori',
      options: [{ value: 'Semua', label: 'Semua Kategori', icon: 'tag' }].concat(categories.map(function (c) {
        return { value: c.name, label: c.name, icon: c.icon || 'tag' };
      }))
    });

    var statusFilter = customSelectHtml({
      id: 'ast',
      value: state.ast,
      ariaLabel: 'Filter status',
      options: [
        { value: 'Semua', label: 'Semua Status', dot: '#8b1e1e' },
        { value: 'Aktif', label: 'Aktif', dot: '#1f8b4c' },
        { value: 'Nonaktif', label: 'Nonaktif', dot: '#6b5656' },
        { value: 'Pilihan', label: 'Produk Pilihan ★', dot: '#b45309' }
      ]
    });

    var stockFilter = customSelectHtml({
      id: 'astok',
      value: state.astok,
      alignRight: true,
      ariaLabel: 'Filter stok',
      options: [
        { value: 'Semua', label: 'Semua Stok', dot: '#8b1e1e' },
        { value: 'Tersedia', label: 'Stok Tersedia', dot: '#1f8b4c' },
        { value: 'Habis', label: 'Stok Habis', dot: '#c92a2a' }
      ]
    });

    var content = '<div class="admin-topbar">' +
      '<div><h1 class="page-title">Dashboard Admin</h1><p class="page-lead">Kelola katalog, harga, status, dan ketersediaan stok Toko Merah.</p></div>' +
      '<div class="admin-actions-row">' +
      '<button type="button" class="btn line sm" data-act="exportxls">' + icon('download', 15) + ' Ekspor Excel</button>' +
      '<a class="btn line sm" href="#kategori">' + icon('tag', 15) + ' Kategori</a>' +
      '<a class="btn line sm" href="#impor"><img src="' + IMG.fileplus + '" alt="" width="14" height="16"> Impor Excel</a>' +
      '<a class="btn solid sm" href="#tambah">' + icon('plus', 15) + ' Tambah Produk</a>' +
      '</div></div>' +
      '<div class="stats-grid">' +
      '<div class="stat-card"><div class="stat-icb"><img src="' + IMG.cube + '" alt=""></div><div><small>Total Produk</small><b>' + total + '</b></div></div>' +
      '<div class="stat-card"><div class="stat-icb"><img src="' + IMG.check + '" alt=""></div><div><small>Produk Aktif</small><b>' + active + '</b></div></div>' +
      '<div class="stat-card"><div class="stat-icb"><img src="' + IMG.cross + '" alt=""></div><div><small>Nonaktif</small><b>' + inactive + '</b></div></div>' +
      '<div class="stat-card"><div class="stat-icb"><img src="' + IMG.emptybox + '" alt=""></div><div><small>Stok Habis</small><b style="' + (outOfStock > 0 ? 'color:var(--bad)' : '') + '">' + outOfStock + '</b></div></div>' +
      '</div>' +
      '<div class="admin-filters-bar">' +
      '<label class="search-box"><span aria-hidden="true">' + icon('search', 18) + '</span><input id="aq" type="search" placeholder="Cari nama, merek, atau kode..." value="' + esc(state.aq) + '" autocomplete="off"></label>' +
      catFilter + statusFilter + stockFilter +
      '</div>' +
      '<div id="alist" class="stack" style="gap:12px">' + adminListHtml() + '</div>';

    return adminShell('admin', content);
  }

  function pageForm(isEdit) {
    var f = state.form || {};
    var e = state.errors || {};
    function err(k) { return e[k] ? '<div class="err" role="alert">' + esc(e[k]) + '</div>' : ''; }

    var unitDropdown = customSelectHtml({
      id: 'f_satuan',
      value: f.satuan || '',
      placeholder: 'Pilih Satuan',
      form: true,
      ariaLabel: 'Satuan produk',
      options: UNITS.map(function (u) { return { value: u, label: u, icon: 'box' }; })
    });

    var katDropdown = customSelectHtml({
      id: 'f_kat',
      value: f.kategori || '',
      placeholder: 'Pilih Kategori',
      form: true,
      ariaLabel: 'Kategori produk',
      options: categories.map(function (c) { return { value: c.name, label: c.name, icon: c.icon || 'tag' }; })
    });

    var photoZone = '<div class="form-col"><span class="l">Foto Produk</span><input type="file" id="f_foto" accept="image/*" hidden>' +
      (state.photo
        ? '<div class="drop has" data-dropzone="photo"><img class="pv" alt="Foto produk" src="' + state.photo + '"><div class="row" style="flex-wrap:wrap;justify-content:center"><button type="button" class="btn line sm" data-act="pickfoto">Ubah Foto</button><button type="button" class="btn line sm" data-act="rmfoto" style="color:var(--bad)">Hapus Foto</button></div></div>'
        : '<div class="drop" role="button" tabindex="0" data-act="pickfoto" data-dropzone="photo" aria-label="Unggah foto produk"><img src="' + IMG.upload + '" alt="" width="35" height="22"><span>Klik atau tarik foto ke sini</span><small style="color:var(--muted);font-weight:400">JPG, PNG, WebP (otomatis dikompres)</small></div>') +
      '<div><label class="l" for="f_ket">Keterangan / Deskripsi</label><textarea class="inp" id="f_ket" placeholder="Deskripsi singkat produk, ukuran, warna, atau isi kemasan...">' + esc(f.ket || '') + '</textarea></div>' +
      '</div>';

    var fieldsZone = '<div class="form-col">' +
      '<div><label class="l" for="f_kode">Kode Produk</label><input class="inp" id="f_kode" placeholder="Contoh: 018" value="' + esc(f.kode) + '"' + (isEdit ? ' readonly style="background:#efe6e5"' : '') + '>' + err('kode') + '</div>' +
      '<div><label class="l" for="f_nama">Nama Produk</label><input class="inp" id="f_nama" placeholder="Contoh: Pulpen Faster C6" value="' + esc(f.nama) + '">' + err('nama') + '</div>' +
      '<div class="two">' +
      '<div><label class="l" for="csbtn-f_satuan">Satuan</label>' + unitDropdown + err('satuan') + '</div>' +
      '<div><label class="l" for="f_merek">Merek</label><input class="inp" id="f_merek" placeholder="Contoh: Faster" value="' + esc(f.merek) + '"></div>' +
      '</div>' +
      '<div><div class="row" style="justify-content:space-between"><label class="l" for="csbtn-f_kat">Kategori</label><a href="#kategori" style="font-size:12px;font-weight:600;color:var(--maroon);text-decoration:none">+ Kelola Kategori</a></div>' + katDropdown + err('kategori') + '</div>' +
      '<div class="two">' +
      '<div><label class="l" for="f_eceran">Harga Eceran (Rp)</label><div class="rp"><span aria-hidden="true">Rp</span><input class="inp" id="f_eceran" inputmode="numeric" value="' + esc(f.eceran) + '"></div>' + err('eceran') + '</div>' +
      '<div><label class="l" for="f_grosir">Harga Grosir (Rp)</label><div class="rp"><span aria-hidden="true">Rp</span><input class="inp" id="f_grosir" inputmode="numeric" value="' + esc(f.grosir) + '"></div>' + err('grosir') + '</div>' +
      '</div>' +
      '<div><label class="l" for="f_stok">Jumlah Stok</label><input class="inp" id="f_stok" type="number" min="0" max="2147483647" step="1" inputmode="numeric" value="' + esc(f.stok == null ? 0 : f.stok) + '">' + err('stok') + '</div>' +
      '<div class="chk-row">' +
      '<label class="chk"><input type="checkbox" id="f_bonus"' + (f.bonus ? ' checked' : '') + '> Produk Bonus / Paket</label>' +
      '<label class="chk"><input type="checkbox" id="f_aktif"' + (f.aktif !== false ? ' checked' : '') + '> Tampilkan di Katalog (Aktif)</label>' +
      '<label class="chk"><input type="checkbox" id="f_pilihan"' + (f.pilihan ? ' checked' : '') + '> Tampilkan di Produk Pilihan (Beranda)</label>' +
      '</div></div>';

    var content = '<div class="row"><button type="button" class="btn line sm" data-act="back">' + icon('arrow', 16) + ' Kembali</button>' +
      '<h1 class="page-title" style="font-size:24px">' + (isEdit ? 'Edit Produk' : 'Tambah Produk') + '</h1></div>' +
      '<form id="prodForm" class="sheet product-form" novalidate>' +
      photoZone + fieldsZone +
      '<div class="form-actions"><button type="button" class="btn line" data-act="back">Batal</button><button type="submit" class="btn solid">Simpan Produk</button></div>' +
      '</form>';

    return adminShell(isEdit ? 'edit' : 'tambah', content);
  }

  function pageKategori() {
    var counts = {};
    products.forEach(function (p) {
      counts[p.kategori] = (counts[p.kategori] || 0) + 1;
    });
    var isEditing = !!state.editingCat;

    var formCard = '<section class="surface-card stack" style="gap:14px">' +
      '<div><h2>' + (isEditing ? 'Edit Kategori' : 'Tambah Kategori Baru') + '</h2>' +
      '<p style="margin-top:4px;font-size:13px">' + (isEditing ? 'Ubah nama atau ikon kategori. Produk yang memakai kategori ini ikut diperbarui otomatis.' : 'Tambahkan kategori baru agar produk lebih mudah dikelompokkan di katalog.') + '</p></div>' +
      '<form id="catForm" class="stack" style="gap:14px" novalidate>' +
      '<div><label class="l" for="c_name">Nama Kategori</label>' +
      '<input class="inp" id="c_name" maxlength="60" placeholder="Contoh: Kertas & Map" value="' + esc(state.catFormName) + '"' + (state.editingCat === 'Lainnya' ? ' readonly style="background:#efe6e5"' : '') + '>' +
      (state.editingCat === 'Lainnya' ? '<small style="color:var(--muted);font-size:11.5px">Nama kategori bawaan "Lainnya" tidak dapat diubah, tetapi ikonnya bisa diganti.</small>' : '') +
      '</div>' +
      '<div><span class="l">Pilih Ikon Kategori</span>' +
      '<div class="icon-picker" role="group" aria-label="Pilih ikon kategori">' +
      CATEGORY_ICON_CHOICES.map(function (choice) {
        var pressed = state.catFormIcon === choice[0];
        return '<button type="button" class="icon-pick-btn" data-act="pickcaticon" data-icon="' + choice[0] + '" aria-pressed="' + pressed + '">' +
          icon(choice[0], 20, 1.9) + '<span>' + choice[1] + '</span></button>';
      }).join('') +
      '</div></div>' +
      (state.catErr ? '<div class="err" role="alert">' + esc(state.catErr) + '</div>' : '') +
      '<div class="row" style="justify-content:flex-end;gap:8px">' +
      (isEditing ? '<button type="button" class="btn line sm" data-act="cancelcat">Batal Edit</button>' : '') +
      '<button type="submit" class="btn solid sm">' + (isEditing ? 'Simpan Perubahan' : '+ Tambah Kategori') + '</button>' +
      '</div></form></section>';

    var listCard = '<section class="surface-card stack" style="gap:14px">' +
      '<div class="row" style="justify-content:space-between"><h2>Daftar Kategori (' + categories.length + ')</h2><span class="tag">Tersinkron ke Katalog</span></div>' +
      '<div class="cat-manage-list">' +
      categories.map(function (cat) {
        var totalInCat = counts[cat.name] || 0;
        var isDefault = cat.name === 'Lainnya';
        return '<div class="cat-manage-card">' +
          '<div class="cat-manage-icon">' + icon(cat.icon || 'tag', 21, 1.9) + '</div>' +
          '<div class="cat-manage-info"><b>' + esc(cat.name) + (isDefault ? ' <span class="tag" style="margin-left:6px">Bawaan</span>' : '') + '</b><small>' + totalInCat + ' produk menggunakan kategori ini</small></div>' +
          '<div class="row" style="gap:6px">' +
          '<button type="button" class="btn line sm" data-act="editcat" data-cat="' + esc(cat.name) + '">Edit</button>' +
          (isDefault ? '' : '<button type="button" class="btn line sm" data-act="delcat" data-cat="' + esc(cat.name) + '" aria-label="Hapus kategori ' + esc(cat.name) + '" style="color:var(--bad)">' + icon('trash', 15) + '</button>') +
          '</div></div>';
      }).join('') +
      '</div></section>';

    var content = '<div class="admin-topbar">' +
      '<div><h1 class="page-title">Kelola Kategori</h1><p class="page-lead">Tambah, ubah ikon, atau rapikan kategori produk Toko Merah.</p></div>' +
      '<div class="admin-actions-row"><button type="button" class="btn line sm" data-act="back">' + icon('arrow', 15) + ' Kembali ke Produk</button></div></div>' +
      '<div class="cat-manage-grid">' + formCard + listCard + '</div>';

    return adminShell('kategori', content);
  }

  function pageImpor() {
    var imp = state.imp;
    var ok = imp && imp.rows && imp.rows.length;
    var previewRows = ok ? imp.rows.slice(0, 8) : [];

    var previewHtml = ok ? '<div class="preview-table-wrap"><table class="preview-table"><thead><tr><th>Kode</th><th>Nama</th><th>Kategori</th><th>Harga Eceran</th><th>Stok</th><th>Status</th></tr></thead><tbody>' +
      previewRows.map(function (r) {
        return '<tr><td>' + esc(r.kode) + '</td><td>' + esc(r.nama) + '</td><td>' + esc(r.kategori) + '</td><td>' + formatRp(r.eceran) + '</td><td>' + (r.hasStok ? r.stok : '<i>Tetap</i>') + '</td><td>' + (r.aktif ? 'Aktif' : 'Nonaktif') + '</td></tr>';
      }).join('') +
      '</tbody></table></div>' + (imp.rows.length > 8 ? '<p style="font-size:12px;color:var(--muted);margin-top:6px">Menampilkan 8 dari ' + imp.rows.length + ' baris.</p>' : '') : '';

    var content = '<div class="admin-topbar">' +
      '<div><h1 class="page-title">Impor Data Excel</h1><p class="page-lead">Unggah file Excel (.xlsx / .xls) untuk menambahkan produk baru atau memperbarui data produk yang ada.</p></div>' +
      '<div class="admin-actions-row"><button type="button" class="btn line sm" data-act="dltemplate">' + icon('download', 15) + ' Unduh Template Excel</button><button type="button" class="btn line sm" data-act="back">' + icon('arrow', 15) + ' Kembali</button></div></div>' +
      '<input type="file" id="f_xls" accept=".xlsx,.xls" hidden>' +
      '<div class="upload-zone" role="button" tabindex="0" data-act="pickxls" data-dropzone="xls">' +
      '<img src="' + IMG.fileplus + '" alt="">' +
      '<b>Pilih atau tarik file Excel ke sini</b>' +
      '<span style="font-size:12.5px;color:var(--muted)">Format: .xlsx atau .xls · Maks. 10 MB</span>' +
      (imp && imp.name ? '<div class="upload-file"><b>' + esc(imp.name) + '</b><span style="color:var(--muted)">(' + esc(imp.size) + ')</span></div>' : '') +
      '</div>' +
      '<div class="surface-card">' +
      '<div class="row" style="justify-content:space-between;flex-wrap:wrap"><h2>Ringkasan Impor</h2>' +
      '<button type="button" class="btn solid" data-act="doimpor"' + (ok ? '' : ' disabled') + '>Terapkan Impor (' + (ok ? imp.rows.length : 0) + ')</button></div>' +
      '<div class="import-summary-grid">' +
      '<div class="import-stat"><span>Total Terbaca</span><strong>' + (ok ? imp.rows.length : 0) + '</strong></div>' +
      '<div class="import-stat"><span>Produk Baru</span><strong>' + (ok ? imp.baru : 0) + '</strong></div>' +
      '<div class="import-stat"><span>Diperbarui</span><strong>' + (ok ? imp.upd : 0) + '</strong></div>' +
      '</div>' +
      (imp && imp.error ? '<p class="login-error" role="alert" style="margin-top:12px">' + esc(imp.error) + '</p>' : '') +
      previewHtml +
      '<p style="font-size:12px;color:var(--muted);margin-top:14px">Kolom yang didukung: <b>Kode</b>, <b>Nama Produk</b>, <b>Satuan</b>, <b>Merek</b>, <b>Kategori</b>, <b>Harga Eceran</b>, <b>Harga Grosir</b>, <b>Stok</b>, <b>Status</b>, <b>Keterangan</b>. Jika kolom Stok tidak diisi saat memperbarui produk lama, stok lama tetap dipertahankan.</p>' +
      '</div>';

    return adminShell('impor', content);
  }

  function pageAccount() {
    var content = '<div class="admin-topbar">' +
      '<div><h1 class="page-title">Pengaturan Akun</h1><p class="page-lead">Perbarui username atau password admin yang tersimpan di database.</p></div></div>' +
      '<section class="surface-card stack" style="gap:16px;max-width:680px">' +
      '<div><h2>Ubah kredensial admin</h2><p>Masukkan password saat ini untuk mengonfirmasi perubahan. Kosongkan password baru jika hanya ingin mengganti username.</p></div>' +
      '<form id="accountForm" class="stack" style="gap:14px" novalidate>' +
      '<div class="form-col"><label class="l" for="account-username">Username baru</label><input class="inp" id="account-username" name="username" autocomplete="username" maxlength="50" value="' + esc(state.adminUsername) + '" required></div>' +
      '<div class="form-col"><label class="l" for="account-current-password">Password saat ini</label><input class="inp" id="account-current-password" name="currentPassword" type="password" autocomplete="current-password" maxlength="128" required></div>' +
      '<div class="two">' +
      '<div class="form-col"><label class="l" for="account-new-password">Password baru</label><input class="inp" id="account-new-password" name="newPassword" type="password" autocomplete="new-password" minlength="8" maxlength="128"><small style="color:var(--muted)">Kosongkan jika tidak ingin mengganti password.</small></div>' +
      '<div class="form-col"><label class="l" for="account-confirm-password">Konfirmasi password baru</label><input class="inp" id="account-confirm-password" name="confirmPassword" type="password" autocomplete="new-password" maxlength="128" aria-describedby="account-password-match"><small id="account-password-match" class="account-password-match" aria-live="polite"></small></div>' +
      '</div>' +
      (state.accountErr ? '<p class="login-error" role="alert">' + esc(state.accountErr) + '</p>' : '') +
      '<div class="form-actions"><button type="submit" class="btn solid">Simpan Perubahan</button></div>' +
      '</form></section>';
    return adminShell('akun', content);
  }

  /* ====== Modals ====== */
  function productModalHtml() {
    var p = findProduct(state.viewing);
    if (!p) return '';
    var hasWholesale = Number(p.grosir || 0) > 0;
    return '<div class="overlay" data-act="closemodal" role="presentation">' +
      '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="mtitle">' +
      '<button type="button" class="modal-close" data-act="closemodal" aria-label="Tutup detail">' + icon('x', 18) + '</button>' +
      '<div class="modal-grid">' +
      '<div class="modal-media">' + photoMarkup(p, true) + '</div>' +
      '<div class="stack" style="gap:10px">' +
      '<div class="row" style="flex-wrap:wrap;gap:6px"><span class="tag">' + esc(p.kategori) + '</span>' + (p.bonus ? '<span class="tag" style="background:var(--warn-bg);color:var(--warn)">Bonus / Paket</span>' : '') + stockBadgeMarkup(p) + '</div>' +
      '<h2 id="mtitle" style="color:var(--maroon);font-family:var(--mont);font-size:22px;line-height:1.2">' + esc(p.nama) + '</h2>' +
      '<div style="font-size:12.5px;color:var(--muted)">Kode: <b>' + esc(p.kode) + '</b>' + (p.merek ? ' · Merek: <b>' + esc(p.merek) + '</b>' : '') + ' · Satuan: <b>' + esc(p.satuan || 'PCS') + '</b></div>' +
      '<p style="font-size:13.5px;color:var(--ink);line-height:1.65">' + esc(p.ket || 'Produk kebutuhan sekolah & kantor berkualitas dari Toko Merah Condongcatur.') + '</p>' +
      '<div class="modal-prices">' +
      '<div class="price-box"><small>Harga Eceran / ' + esc(p.satuan || 'PCS') + '</small><b>' + formatRp(p.eceran) + '</b></div>' +
      (hasWholesale ? '<div class="price-box"><small>Harga Grosir</small><b>' + formatRp(p.grosir) + '</b></div>' : '') +
      '</div>' +
      '<div class="row" style="margin-top:8px;flex-wrap:wrap">' +
      '<a class="btn wa" href="' + waProductUrl(p) + '" target="_blank" rel="noopener" style="flex:1 1 auto"><img src="' + IMG.wa + '" alt="" width="18" height="18"> Pesan via WhatsApp</a>' +
      '<button type="button" class="btn line" data-act="closemodal">Tutup</button>' +
      '</div></div></div></div></div>';
  }

  function deleteDialogHtml() {
    var p = findProduct(state.deleting);
    if (!p) return '';
    return '<div class="overlay" data-act="cancel" role="presentation"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dtitle">' +
      '<div style="position:relative;width:82px;height:76px;display:flex;align-items:center;justify-content:center"><img src="' + IMG.circle + '" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain"><span style="position:relative;color:#c42323">' + icon('trash', 36, 1.9) + '</span></div>' +
      '<h3 id="dtitle">Hapus Produk?</h3>' +
      '<p style="font-size:13px;color:var(--muted)">Produk yang dihapus akan hilang dari katalog dan tidak dapat dibatalkan.</p>' +
      '<div class="pr"><div class="pr-thumb">' + photoMarkup(p, false) + '</div><div><b style="font-size:13px">' + esc(p.nama) + '</b><div style="font-size:11.5px;color:var(--muted)">Kode: ' + esc(p.kode) + '</div></div></div>' +
      '<div class="row" style="width:100%;justify-content:center;margin-top:4px"><button type="button" class="btn line sm" data-act="cancel" id="dcancel">Batal</button><button type="button" class="btn solid sm" data-act="confirmdel">Ya, Hapus</button></div>' +
      '</div></div>';
  }

  function deleteCatDialogHtml() {
    if (!state.deletingCat) return '';
    var affected = products.filter(function (p) { return p.kategori === state.deletingCat; }).length;
    return '<div class="overlay" data-act="cancelcatdel" role="presentation"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dtitle">' +
      '<div style="position:relative;width:82px;height:76px;display:flex;align-items:center;justify-content:center"><img src="' + IMG.circle + '" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain"><span style="position:relative;color:#c42323">' + icon('trash', 36, 1.9) + '</span></div>' +
      '<h3 id="dtitle">Hapus Kategori?</h3>' +
      '<p style="font-size:13px;color:var(--muted)">Kategori <b>“' + esc(state.deletingCat) + '”</b> akan dihapus.' + (affected > 0 ? ' Sebanyak <b>' + affected + ' produk</b> di kategori ini akan dipindahkan ke <b>Lainnya</b>.' : '') + '</p>' +
      '<div class="row" style="width:100%;justify-content:center;margin-top:4px"><button type="button" class="btn line sm" data-act="cancelcatdel" id="dcancel">Batal</button><button type="button" class="btn solid sm" data-act="confirmdelcat">Ya, Hapus</button></div>' +
      '</div></div>';
  }

  /* ====== Router & Initialization ====== */
  var ROUTES = {
    beranda: pageBeranda,
    lokasi: pageLokasi,
    produk: pageProduk,
    kontak: pageKontak,
    info: pageInfo,
    login: pageLogin,
    admin: pageAdmin,
    tambah: function () { return pageForm(false); },
    edit: function () { return pageForm(true); },
    kategori: pageKategori,
    impor: pageImpor,
    akun: pageAccount
  };
  var ADMIN_ROUTES = { admin: 1, tambah: 1, edit: 1, kategori: 1, impor: 1, akun: 1 };

  function currentRoute() {
    var hash = (location.hash || '').slice(1);
    return ROUTES[hash] ? hash : 'beranda';
  }

  function activeNavPosition(nav) {
    if (!nav || !nav.getClientRects().length) return null;
    var active = nav && nav.querySelector('a[aria-current="page"]');
    return active ? { left: active.offsetLeft, width: active.offsetWidth } : null;
  }

  function activeAdminNavPosition(navSelector) {
    var nav = document.querySelector(navSelector);
    var active = nav && nav.querySelector('a.active');
    if (!nav || !active || !nav.getClientRects().length) return null;
    return {
      left: active.offsetLeft,
      top: active.offsetTop,
      width: active.offsetWidth,
      height: active.offsetHeight
    };
  }

  function moveAdminNavIndicator(navSelector, indicatorSelector, previous) {
    var nav = document.querySelector(navSelector);
    var indicator = nav && nav.querySelector(indicatorSelector);
    var active = nav && nav.querySelector('a.active');
    if (!nav || !indicator || !active) return;

    var target = {
      left: active.offsetLeft,
      top: active.offsetTop,
      width: active.offsetWidth,
      height: active.offsetHeight
    };
    if (target.width === 0) return;
    function setPosition(position) {
      indicator.style.width = position.width + 'px';
      indicator.style.height = position.height + 'px';
      indicator.style.transform = 'translate(' + position.left + 'px, ' + position.top + 'px)';
    }

    if (!previous || !nav.getClientRects().length) {
      indicator.style.transition = 'none';
      setPosition(target);
      void indicator.offsetWidth;
      indicator.style.removeProperty('transition');
      return;
    }

    indicator.style.transition = 'none';
    setPosition(previous);
    void indicator.offsetWidth;
    indicator.style.removeProperty('transition');
    void indicator.offsetWidth;
    setPosition(target);
  }

  function moveNavIndicators(previousPositions) {
    ['site-nav', 'mobile-nav-bar'].forEach(function (className) {
      var nav = document.querySelector('.' + className);
      var indicator = nav && nav.querySelector('.nav-indicator');
      var active = nav && nav.querySelector('a[aria-current="page"]');
      if (!indicator || !active) return;

      var target = { left: active.offsetLeft, width: active.offsetWidth };
      if (target.width === 0) return;
      var previous = previousPositions[className];
      if (!previous || !nav.getClientRects().length) {
        indicator.style.transition = 'none';
        indicator.style.width = target.width + 'px';
        indicator.style.transform = 'translateX(' + target.left + 'px)';
        void indicator.offsetWidth;
        indicator.style.removeProperty('transition');
        return;
      }

      indicator.style.transition = 'none';
      indicator.style.width = previous.width + 'px';
      indicator.style.transform = 'translateX(' + previous.left + 'px)';
      void indicator.offsetWidth;
      indicator.style.removeProperty('transition');
      void indicator.offsetWidth;
      indicator.style.width = target.width + 'px';
      indicator.style.transform = 'translateX(' + target.left + 'px)';
    });
  }

  function normalizeFeaturedCarousel(loop) {
    if (!loop || loop.isSmoothScrolling || !loop.row.isConnected) return;
    var previousScroll = loop.row.scrollLeft;
    var nextScroll = previousScroll;
    while (nextScroll < loop.start) nextScroll += loop.stride;
    while (nextScroll >= loop.end) nextScroll -= loop.stride;
    if (nextScroll === previousScroll) return;
    loop.row.scrollLeft = nextScroll;
    if (featuredDrag && featuredDrag.row === loop.row) {
      featuredDrag.startScroll += nextScroll - previousScroll;
    }
  }

  function cancelFeaturedCarouselAnimation(loop) {
    if (!loop || !loop.isSmoothScrolling) return;
    cancelAnimationFrame(loop.animationFrame);
    loop.animationFrame = 0;
    loop.isSmoothScrolling = false;
    normalizeFeaturedCarousel(loop);
  }

  function setupFeaturedCarousel() {
    var row = document.getElementById('featuredRow');
    featuredCarousel = null;
    if (!row) return;

    var cards = Array.prototype.slice.call(row.children);
    if (cards.length <= 1) return;

    var gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    var stride = cards.reduce(function (width, card) {
      return width + card.getBoundingClientRect().width;
    }, 0) + gap * cards.length;
    if (!stride) return;

    var copies = Math.max(1, Math.ceil(Math.max(row.clientWidth, window.innerWidth) / stride) + 1);
    function cloneSet() {
      var fragment = document.createDocumentFragment();
      cards.forEach(function (card) {
        var clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.setAttribute('tabindex', '-1');
        fragment.appendChild(clone);
      });
      return fragment;
    }

    var leftClones = document.createDocumentFragment();
    for (var leftIndex = 0; leftIndex < copies; leftIndex++) {
      leftClones.appendChild(cloneSet());
    }
    row.insertBefore(leftClones, row.firstChild);
    for (var rightIndex = 0; rightIndex < copies; rightIndex++) {
      row.appendChild(cloneSet());
    }

    var loop = {
      row: row,
      stride: stride,
      start: copies * stride,
      end: (copies + 1) * stride,
      scheduled: false,
      isSmoothScrolling: false,
      animationFrame: 0
    };
    featuredCarousel = loop;
    row.scrollLeft = loop.start;
    row.addEventListener('scroll', function () {
      if (loop.isSmoothScrolling) return;
      if (loop.scheduled) return;
      loop.scheduled = true;
      requestAnimationFrame(function () {
        loop.scheduled = false;
        normalizeFeaturedCarousel(loop);
      });
    });
    row.addEventListener('wheel', function () {
      cancelFeaturedCarouselAnimation(loop);
    }, { passive: true });
    row.addEventListener('touchstart', function () {
      cancelFeaturedCarouselAnimation(loop);
    }, { passive: true });
    row.addEventListener('pointerdown', function () {
      cancelFeaturedCarouselAnimation(loop);
    });
  }

  function scrollFeaturedCarousel(row, delta) {
    var loop = featuredCarousel;
    if (!loop || loop.row !== row) {
      row.scrollBy({ left: delta, behavior: 'smooth' });
      return;
    }

    cancelFeaturedCarouselAnimation(loop);
    loop.isSmoothScrolling = true;
    var startScroll = row.scrollLeft;
    var startTime = 0;
    var duration = Math.min(600, Math.max(260, Math.abs(delta) * 0.45));

    function animate(timestamp) {
      if (!row.isConnected) {
        loop.isSmoothScrolling = false;
        loop.animationFrame = 0;
        return;
      }
      if (!startTime) startTime = timestamp;
      var progress = Math.min(1, (timestamp - startTime) / duration);
      var eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      var nextScroll = startScroll + delta * eased;
      while (nextScroll < loop.start) nextScroll += loop.stride;
      while (nextScroll >= loop.end) nextScroll -= loop.stride;
      row.scrollLeft = nextScroll;

      if (progress < 1) {
        loop.animationFrame = requestAnimationFrame(animate);
      } else {
        loop.animationFrame = 0;
        loop.isSmoothScrolling = false;
        normalizeFeaturedCarousel(loop);
      }
    }

    loop.animationFrame = requestAnimationFrame(animate);
  }

  function render() {
    var route = currentRoute();
    if (ADMIN_ROUTES[route] && !state.admin) {
      if (location.hash !== '#login') {
        location.hash = 'login';
        return;
      }
      route = 'login';
    }
    if (route === 'login' && state.admin) {
      location.hash = 'admin';
      return;
    }
    if (route === 'edit' && !findProduct(state.editing)) {
      location.hash = 'admin';
      return;
    }
    var routeChanged = route !== lastRoute;
    var previousNavPositions = {};
    var previousAdminPositions = {};
    if (routeChanged) {
      previousNavPositions['site-nav'] = activeNavPosition(document.querySelector('.site-nav'));
      previousNavPositions['mobile-nav-bar'] = activeNavPosition(document.querySelector('.mobile-nav-bar'));
      previousAdminPositions.mobile = activeAdminNavPosition('.admin-mobile-links');
      previousAdminPositions.desktop = activeAdminNavPosition('.admin-nav');
      window.scrollTo(0, 0);
      lastRoute = route;
      app.classList.remove('page-enter');
    }
    app.classList.toggle('theme-notebook', ENABLE_NOTEBOOK_BG);
    if (!routeChanged) app.classList.remove('page-enter');
    var ambientBg = ENABLE_NOTEBOOK_BG ? '<div class="ambient-bg" aria-hidden="true"><span></span><span></span><span></span></div>' : '';
    app.innerHTML = ambientBg + ROUTES[route]() + (state.viewing ? productModalHtml() : '') + (state.deleting ? deleteDialogHtml() : '') + (state.deletingCat ? deleteCatDialogHtml() : '');
    setupFeaturedCarousel();
    if (routeChanged) {
      void app.offsetWidth;
      app.classList.add('page-enter');
      requestAnimationFrame(function () {
        moveNavIndicators(previousNavPositions);
        moveAdminNavIndicator('.admin-mobile-links', '.admin-mobile-indicator', previousAdminPositions.mobile);
        moveAdminNavIndicator('.admin-nav', '.admin-nav-indicator', previousAdminPositions.desktop);
      });
    }
    var cancelBtn = document.getElementById('dcancel');
    if (cancelBtn) cancelBtn.focus();
    else if (state.viewing) {
      var closeBtn = document.querySelector('.modal-close');
      if (closeBtn) closeBtn.focus();
    }
  }

  function go(route) {
    if (location.hash === '#' + route) render();
    else location.hash = route;
  }

  async function logout(message) {
    try {
      await api('/api/session', { method: 'DELETE' });
      state.admin = false;
      state.adminUsername = '';
      toast(message || 'Anda sudah keluar');
      go('beranda');
    } catch (error) {
      toast('Gagal keluar: ' + error.message);
    }
  }

  function brandLogoImage(mode) {
    var modeClass = mode === 'hero' ? 'hero' : 'loading';
    return '<img class="brand-logo-image brand-logo-image--' + modeClass + '" src="' + IMG.logo + '" alt="Toko Merah Condong Catur" draggable="false">';
  }

  function initialSkeletonHtml() {
    var cards = '';
    for (var index = 0; index < 4; index++) {
      cards += '<div class="initial-skeleton-card">' +
        '<div class="initial-skeleton-block initial-skeleton-media"></div>' +
        '<div class="initial-skeleton-block initial-skeleton-tag"></div>' +
        '<div class="initial-skeleton-block initial-skeleton-title"></div>' +
        '<div class="initial-skeleton-block initial-skeleton-price"></div>' +
        '</div>';
    }
    return '<div class="initial-loading container" role="status" aria-label="Memuat data toko">' +
      '<div class="initial-loading-center"><div class="initial-loading-badge">' +
      brandLogoImage('loading') +
      '<span class="initial-loading-caption">Memuat katalog...</span></div></div>' +
      '<div class="initial-skeleton-header" aria-hidden="true">' +
      '<div class="initial-skeleton-block initial-skeleton-nav"></div>' +
      '<div class="initial-skeleton-block initial-skeleton-avatar"></div></div>' +
      '<div class="initial-skeleton-block initial-skeleton-hero" aria-hidden="true"></div>' +
      '<div class="initial-skeleton-section" aria-hidden="true">' +
      '<div class="initial-skeleton-block initial-skeleton-heading"></div>' +
      '<div class="initial-skeleton-grid">' + cards + '</div></div></div>';
  }

  async function initialize() {
    app.classList.toggle('theme-notebook', ENABLE_NOTEBOOK_BG);
    app.innerHTML = initialSkeletonHtml();
    try {
      var results = await Promise.all([api('/api/products'), api('/api/categories')]);
      products = results[0].products;
      if (Array.isArray(results[1].categories) && results[1].categories.length) {
        categories = results[1].categories;
      }
      try {
        var session = await api('/api/session');
        state.admin = !!(session && session.authenticated);
        state.adminUsername = state.admin ? session.username || '' : '';
      } catch (error) {
        if (error.status !== 401) throw error;
      }
      render();
    } catch (error) {
      app.innerHTML = '<div class="container" style="padding:48px 20px"><div class="surface-card"><h1>Server tidak tersedia</h1><p>Jalankan aplikasi melalui <code>node server.js</code>, lalu muat ulang halaman.</p></div></div>';
      toast('Gagal memuat aplikasi: ' + error.message);
    }
  }

  window.addEventListener('hashchange', function () {
    var route = currentRoute();
    if (route === 'tambah' && lastRoute !== 'tambah') {
      state.form = { aktif: true, stok: 0 };
      state.photo = '';
      state.errors = {};
    }
    if (route === 'edit' && lastRoute !== 'edit') {
      var product = findProduct(state.editing);
      if (product) {
        state.form = Object.assign({}, product);
        state.photo = product.foto || '';
        state.errors = {};
      }
    }
    if (route === 'impor' && lastRoute !== 'impor') {
      state.imp = null;
    }
    if (route === 'kategori' && lastRoute !== 'kategori') {
      state.catFormName = '';
      state.catFormIcon = 'tag';
      state.editingCat = null;
      state.catErr = '';
    }
    state.deleting = null;
    state.deletingCat = null;
    state.viewing = null;
    state.openSelect = null;
    render();
  });

  /* ====== Helpers & Event Handlers ====== */
  function refreshPub() {
    var res = document.getElementById('results');
    if (res) res.innerHTML = resultsHtml();
  }

  function updatePublicFilterButtons() {
    Array.prototype.forEach.call(app.querySelectorAll('.cat-chip'), function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-cat') === state.cat));
    });
    var stockButton = app.querySelector('.toggle-chip[data-act="togglestock"]');
    if (stockButton) stockButton.setAttribute('aria-pressed', String(state.inStockOnly));
  }

  function syncCustomSelectOpen(selectId) {
    Array.prototype.forEach.call(app.querySelectorAll('.cselect'), function (select) {
      var isOpen = select.getAttribute('data-cselect') === selectId;
      select.classList.toggle('is-open', isOpen);
      var button = select.querySelector('.cselect-btn');
      var menu = select.querySelector('.cselect-menu');
      if (button) button.setAttribute('aria-expanded', String(isOpen));
      if (menu) menu.hidden = !isOpen;
    });
  }

  function updateCustomSelectValue(selectId, value) {
    var button = document.getElementById('csbtn-' + selectId);
    var select = button && button.closest('.cselect');
    if (!select) return;

    var hiddenInput = select.querySelector('input[type="hidden"]');
    if (hiddenInput) hiddenInput.value = value;

    var selectedOption = null;
    Array.prototype.forEach.call(select.querySelectorAll('.cselect-opt'), function (option) {
      var isSelected = option.getAttribute('data-cs-val') === value;
      option.setAttribute('aria-selected', String(isSelected));
      if (isSelected) selectedOption = option;
      var check = option.querySelector('.cselect-check');
      if (isSelected && !check) {
        check = document.createElement('span');
        check.className = 'cselect-check';
        check.setAttribute('aria-hidden', 'true');
        check.textContent = '✓';
        option.appendChild(check);
      } else if (!isSelected && check) {
        check.remove();
      }
    });
    if (!selectedOption) return;

    var valueContainer = button.querySelector('.cselect-val');
    if (!valueContainer) return;
    while (valueContainer.firstChild) valueContainer.removeChild(valueContainer.firstChild);
    valueContainer.classList.remove('is-placeholder');

    var displayIcon = selectedOption.getAttribute('data-cs-display-icon');
    if (displayIcon) {
      var iconContainer = document.createElement('span');
      iconContainer.className = 'cselect-icon';
      iconContainer.innerHTML = icon(displayIcon, 13, 2);
      valueContainer.appendChild(iconContainer);
    }
    var label = document.createElement('span');
    label.textContent = selectedOption.getAttribute('data-cs-label') || '';
    valueContainer.appendChild(label);
  }

  function refreshAdmin() {
    var list = document.getElementById('alist');
    if (list) list.innerHTML = adminListHtml();
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast(label + ' berhasil disalin');
      }).catch(function () {
        toast('Gagal menyalin ' + label.toLowerCase());
      });
    } else {
      toast('Clipboard tidak didukung di browser ini');
    }
  }

  function fieldVal(id) {
    var el = document.getElementById(id);
    return el ? el.value : '';
  }

  function captureForm() {
    state.form = {
      kode: fieldVal('f_kode').trim(),
      nama: fieldVal('f_nama').trim(),
      satuan: fieldVal('f_satuan'),
      merek: fieldVal('f_merek').trim(),
      kategori: fieldVal('f_kat'),
      eceran: fieldVal('f_eceran').trim(),
      grosir: fieldVal('f_grosir').trim(),
      stok: fieldVal('f_stok').trim(),
      ket: fieldVal('f_ket').trim(),
      bonus: !!(document.getElementById('f_bonus') && document.getElementById('f_bonus').checked),
      aktif: document.getElementById('f_aktif') ? document.getElementById('f_aktif').checked : true,
      pilihan: !!(document.getElementById('f_pilihan') && document.getElementById('f_pilihan').checked)
    };
  }

  function readPhoto(file) {
    if (!file) return;
    if (!/^image\//.test(file.type)) {
      toast('File harus berupa gambar');
      return;
    }
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () {
        var maxDim = 480;
        var scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        var canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        captureForm();
        state.photo = canvas.toDataURL('image/jpeg', 0.82);
        render();
      };
      img.onerror = function () { toast('Gambar tidak bisa dibaca'); };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }

  function parseNumber(str) {
    var digits = String(str).replace(/[^\d]/g, '');
    return digits === '' ? NaN : Number(digits);
  }

  function normalizeHeaderKey(s) {
    return String(s).toLowerCase().replace(/[^a-z]/g, '');
  }

  function formatSize(bytes) {
    return bytes > 1048576 ? (bytes / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(bytes / 1024)) + ' KB';
  }

  function readXls(file) {
    if (!file) return;
    var imp = { name: file.name, size: formatSize(file.size), rows: [], baru: 0, upd: 0, error: '' };
    if (!/\.(xlsx|xls)$/i.test(file.name)) {
      imp.error = 'Format file harus .xlsx atau .xls.';
      state.imp = imp;
      render();
      return;
    }
    if (file.size > 10 * 1048576) {
      imp.error = 'Ukuran file melebihi 10 MB.';
      state.imp = imp;
      render();
      return;
    }
    if (typeof XLSX === 'undefined') {
      imp.error = 'Pembaca Excel belum termuat. Muat ulang halaman lalu coba lagi.';
      state.imp = imp;
      render();
      return;
    }
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var wb = XLSX.read(new Uint8Array(fr.result), { type: 'array' });
        var raw = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: '' });
        var skipped = 0;
        raw.forEach(function (row) {
          var o = {};
          Object.keys(row).forEach(function (k) { o[normalizeHeaderKey(k)] = row[k]; });
          var kode = String(o.kode || o.kodeproduk || '').trim();
          var nama = String(o.nama || o.namaproduk || '').trim();
          if (!kode || !nama) {
            skipped++;
            return;
          }
          var statusRaw = String(o.status || o.aktif || 'aktif').trim();
          var ec = parseNumber(o.hargajual || o.hargaeceran || o.eceran || o.harga);
          var gr = parseNumber(o.hargagrosir || o.grosir);
          var kat = String(o.kategori || 'Lainnya').trim();
          var stokRaw = o.stok !== undefined ? o.stok : (o.stock !== undefined ? o.stock : (o.qty !== undefined ? o.qty : o.jumlah));
          var hasStok = stokRaw !== undefined && String(stokRaw).trim() !== '';
          var stokNum = hasStok ? Math.max(0, Math.floor(Number(String(stokRaw).replace(/[^\d-]/g, '')) || 0)) : 0;
          var ketRaw = o.keterangan !== undefined ? o.keterangan : (o.deskripsi !== undefined ? o.deskripsi : o.ket);
          var hasKet = ketRaw !== undefined && String(ketRaw).trim() !== '';
          var hasPilihan = o.pilihan !== undefined && String(o.pilihan).trim() !== '';
          var pilihanVal = hasPilihan && /^(ya|yes|1|true|aktif|pilihan)/i.test(String(o.pilihan).trim());

          imp.rows.push({
            kode: kode,
            nama: nama,
            satuan: String(o.satuan || o.unit || 'PCS').toUpperCase(),
            merek: String(o.merek || o.merk || '').trim(),
            kategori: matchCategoryName(kat),
            eceran: isNaN(ec) ? 0 : ec,
            grosir: isNaN(gr) ? (isNaN(ec) ? 0 : ec) : gr,
            stok: stokNum,
            hasStok: hasStok,
            bonus: false,
            pilihan: pilihanVal,
            hasPilihan: hasPilihan,
            aktif: !/^(nonaktif|tidak|0|false|no)/i.test(statusRaw),
            foto: '',
            ket: hasKet ? String(ketRaw).trim() : '',
            hasKet: hasKet
          });
        });
        imp.rows.forEach(function (r) {
          if (findProduct(r.kode)) imp.upd++;
          else imp.baru++;
        });
        if (!imp.rows.length) {
          imp.error = 'Tidak ada baris yang bisa dibaca. Pastikan kolom Kode dan Nama Produk ada di baris pertama.';
        } else if (skipped) {
          imp.error = skipped + ' baris dilewati karena kode atau nama kosong.';
        }
      } catch (error) {
        imp.error = 'File tidak bisa dibaca. Pastikan file Excel tidak rusak.';
      }
      state.imp = imp;
      render();
    };
    fr.onerror = function () {
      imp.error = 'File tidak bisa dibaca.';
      state.imp = imp;
      render();
    };
    fr.readAsArrayBuffer(file);
  }

  async function applyImport() {
    var imp = state.imp;
    if (!imp || !imp.rows.length) return;
    var next = products.slice();
    imp.rows.forEach(function (r) {
      var idx = next.findIndex(function (p) { return p.kode === r.kode; });
      var cleanRow = {
        kode: r.kode,
        nama: r.nama,
        satuan: r.satuan,
        merek: r.merek,
        kategori: r.kategori,
        eceran: r.eceran,
        grosir: r.grosir,
        stok: r.stok,
        bonus: r.bonus,
        pilihan: r.pilihan,
        aktif: r.aktif,
        foto: r.foto,
        ket: r.ket
      };
      if (idx > -1) {
        var existing = next[idx];
        next[idx] = Object.assign({}, existing, cleanRow, {
          foto: existing.foto,
          bonus: existing.bonus,
          pilihan: r.hasPilihan ? r.pilihan : !!existing.pilihan,
          stok: r.hasStok ? r.stok : Number(existing.stok || 0),
          ket: r.hasKet ? r.ket : (existing.ket || '')
        });
      } else {
        next.push(cleanRow);
      }
    });
    try {
      await saveProducts(next);
      toast(imp.baru + ' produk baru, ' + imp.upd + ' diperbarui');
      state.imp = null;
      go('admin');
    } catch (error) {
      toast('Gagal mengimpor produk: ' + error.message);
    }
  }

  function exportExcel(isTemplate) {
    if (typeof XLSX === 'undefined') {
      toast('Library Excel belum termuat. Muat ulang halaman lalu coba lagi.');
      return;
    }
    var rows = isTemplate
      ? [{
        Kode: '099',
        'Nama Produk': 'Contoh Pulpen Gel',
        Satuan: 'PCS',
        Merek: 'Joyko',
        Kategori: 'Alat Tulis',
        'Harga Eceran': 4500,
        'Harga Grosir': 4000,
        Stok: 25,
        Status: 'Aktif',
        Pilihan: 'Tidak',
        Keterangan: 'Contoh keterangan produk'
      }]
      : products.map(function (p) {
        return {
          Kode: p.kode,
          'Nama Produk': p.nama,
          Satuan: p.satuan,
          Merek: p.merek,
          Kategori: p.kategori,
          'Harga Eceran': Number(p.eceran || 0),
          'Harga Grosir': Number(p.grosir || 0),
          Stok: Number(p.stok || 0),
          Status: p.aktif ? 'Aktif' : 'Nonaktif',
          Pilihan: p.pilihan ? 'Ya' : 'Tidak',
          Keterangan: p.ket || ''
        };
      });

    var ws = XLSX.utils.json_to_sheet(rows);
    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Produk');
    XLSX.writeFile(wb, isTemplate ? 'Template-Produk-Toko-Merah.xlsx' : 'Katalog-Toko-Merah.xlsx');
    toast(isTemplate ? 'Template Excel diunduh' : 'Data produk diekspor ke Excel');
  }

  document.addEventListener('pointerdown', function (ev) {
    if (ev.pointerType !== 'mouse' || ev.button !== 0) return;
    var row = ev.target.closest('.featured-row');
    if (!row || (ev.target === row && ev.offsetY >= row.clientHeight - 12)) return;
    featuredDrag = {
      row: row,
      pointerId: ev.pointerId,
      startX: ev.clientX,
      startScroll: row.scrollLeft,
      moved: false
    };
  });

  document.addEventListener('pointermove', function (ev) {
    if (!featuredDrag || featuredDrag.pointerId !== ev.pointerId) return;
    var delta = ev.clientX - featuredDrag.startX;
    if (!featuredDrag.moved && Math.abs(delta) < 6) return;
    if (!featuredDrag.moved) {
      featuredDrag.moved = true;
      featuredDrag.row.classList.add('is-dragging');
    }
    ev.preventDefault();
    featuredDrag.row.scrollLeft = featuredDrag.startScroll - delta;
  });

  function finishFeaturedDrag(ev) {
    if (!featuredDrag || featuredDrag.pointerId !== ev.pointerId) return;
    if (featuredDrag.moved) {
      featuredDrag.row.classList.remove('is-dragging');
      suppressFeaturedClickUntil = Date.now() + 150;
      setTimeout(function () { suppressFeaturedClickUntil = 0; }, 150);
    }
    featuredDrag = null;
  }

  document.addEventListener('pointerup', finishFeaturedDrag);
  document.addEventListener('pointercancel', finishFeaturedDrag);

  app.addEventListener('click', function (ev) {
    if (Date.now() >= suppressFeaturedClickUntil || !ev.target.closest('.featured-row')) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
  }, true);

  app.addEventListener('click', async function (ev) {
    var target = ev.target.closest('[data-act]');
    if (!ev.target.closest('.cselect') && state.openSelect) {
      if (currentRoute() === 'tambah' || currentRoute() === 'edit') captureForm();
      state.openSelect = null;
      syncCustomSelectOpen(null);
    }
    if (!target) {
      var pmenu = document.getElementById('pmenu');
      if (pmenu && !pmenu.hidden && !ev.target.closest('.pwrap')) pmenu.hidden = true;
      return;
    }
    var act = target.getAttribute('data-act');
    var kode = target.getAttribute('data-k');

    if ((act === 'cancel' || act === 'closemodal' || act === 'cancelcatdel') && target.classList.contains('overlay') && ev.target !== target) {
      return;
    }

    if (act === 'cselect-toggle') {
      var csId = target.getAttribute('data-cs-id');
      if (currentRoute() === 'tambah' || currentRoute() === 'edit') captureForm();
      state.openSelect = state.openSelect === csId ? null : csId;
      syncCustomSelectOpen(state.openSelect);
      if (state.openSelect) {
        var activeSelect = document.getElementById('csbtn-' + state.openSelect);
        var activeRoot = activeSelect && activeSelect.closest('.cselect');
        var activeOpt = activeRoot && (activeRoot.querySelector('.cselect-opt[aria-selected="true"]') || activeRoot.querySelector('.cselect-opt'));
        if (activeOpt) activeOpt.focus();
      }
    } else if (act === 'cselect-pick') {
      var pickId = target.getAttribute('data-cs-id');
      var pickVal = target.getAttribute('data-cs-val');
      if ((pickId === 'f_satuan' || pickId === 'f_kat') && (currentRoute() === 'tambah' || currentRoute() === 'edit')) {
        captureForm();
      }
      state.openSelect = null;
      syncCustomSelectOpen(null);
      updateCustomSelectValue(pickId, pickVal);
      if (pickId === 'psort') {
        state.sort = pickVal;
        refreshPub();
      } else if (pickId === 'acat') {
        state.acat = pickVal;
        state.adminPage = 1;
        refreshAdmin();
      } else if (pickId === 'ast') {
        state.ast = pickVal;
        state.adminPage = 1;
        refreshAdmin();
      } else if (pickId === 'astok') {
        state.astok = pickVal;
        state.adminPage = 1;
        refreshAdmin();
      } else if (pickId === 'f_satuan' || pickId === 'f_kat') {
        if (pickId === 'f_satuan') state.form.satuan = pickVal;
        else state.form.kategori = pickVal;
      }
      var pickedSelectButton = document.getElementById('csbtn-' + pickId);
      if (pickedSelectButton) pickedSelectButton.focus();
    } else if (act === 'pickcaticon') {
      var nameInput = document.getElementById('c_name');
      if (nameInput) state.catFormName = nameInput.value;
      state.catFormIcon = target.getAttribute('data-icon') || 'tag';
      render();
    } else if (act === 'editcat') {
      var catName = target.getAttribute('data-cat');
      var foundCat = findCategory(catName);
      if (foundCat) {
        state.editingCat = foundCat.name;
        state.catFormName = foundCat.name;
        state.catFormIcon = foundCat.icon || 'tag';
        state.catErr = '';
        render();
        var cInp = document.getElementById('c_name');
        if (cInp && !cInp.readOnly) cInp.focus();
      }
    } else if (act === 'cancelcat') {
      state.editingCat = null;
      state.catFormName = '';
      state.catFormIcon = 'tag';
      state.catErr = '';
      render();
    } else if (act === 'delcat') {
      state.deletingCat = target.getAttribute('data-cat');
      render();
    } else if (act === 'cancelcatdel') {
      state.deletingCat = null;
      render();
    } else if (act === 'confirmdelcat') {
      var delName = state.deletingCat;
      var restoreCategoryDeleteButton = setButtonLoading(target, 'Menghapus...');
      if (!restoreCategoryDeleteButton) return;
      try {
        var res = await api('/api/categories', {
          method: 'DELETE',
          body: JSON.stringify({ name: delName })
        });
        categories = res.categories;
        products = res.products;
        if (state.cat === delName) state.cat = 'Semua';
        if (state.acat === delName) state.acat = 'Semua';
        if (state.editingCat === delName) {
          state.editingCat = null;
          state.catFormName = '';
          state.catFormIcon = 'tag';
        }
        state.deletingCat = null;
        render();
        toast('Kategori “' + delName + '” dihapus');
      } catch (error) {
        toast('Gagal menghapus kategori: ' + error.message);
      } finally {
        restoreCategoryDeleteButton();
      }
    } else if (act === 'carousel-prev' || act === 'carousel-next') {
      var rowEl = document.getElementById('featuredRow');
      if (rowEl) {
        var firstCard = rowEl.querySelector('.pcard');
        var cardStep = firstCard
          ? firstCard.getBoundingClientRect().width + (parseFloat(getComputedStyle(rowEl).columnGap) || 0)
          : 0;
        var visibleCards = cardStep ? Math.floor(rowEl.clientWidth / cardStep) : 0;
        var delta = cardStep
          ? cardStep * Math.max(1, visibleCards - 1)
          : Math.max(260, Math.round(rowEl.clientWidth * 0.72));
        scrollFeaturedCarousel(rowEl, act === 'carousel-next' ? delta : -delta);
      }
    } else if (act === 'gosearch') {
      if (currentRoute() !== 'produk') {
        go('produk');
        setTimeout(function () {
          var q = document.getElementById('q');
          if (q) q.focus();
        }, 40);
      } else {
        var qEl = document.getElementById('q');
        if (qEl) qEl.focus();
      }
    } else if (act === 'gocat') {
      state.cat = target.getAttribute('data-cat') || 'Semua';
      state.pubLimit = 24;
      go('produk');
    } else if (act === 'setcat') {
      state.cat = target.getAttribute('data-cat') || 'Semua';
      state.pubLimit = 24;
      updatePublicFilterButtons();
      refreshPub();
    } else if (act === 'togglestock') {
      state.inStockOnly = !state.inStockOnly;
      state.pubLimit = 24;
      updatePublicFilterButtons();
      refreshPub();
    } else if (act === 'morepub') {
      state.pubLimit += 24;
      refreshPub();
    } else if (act === 'allpub') {
      state.pubLimit = products.length || 9999;
      refreshPub();
    } else if (act === 'clearq') {
      state.q = '';
      state.pubLimit = 24;
      var qInput = document.getElementById('q');
      if (qInput) {
        qInput.value = '';
        qInput.focus();
      }
      var clr = document.getElementById('qclr');
      if (clr) clr.hidden = true;
      refreshPub();
    } else if (act === 'resetpub') {
      state.q = '';
      state.cat = 'Semua';
      state.inStockOnly = false;
      state.sort = 'default';
      state.pubLimit = 24;
      var resetQuery = document.getElementById('q');
      if (resetQuery) resetQuery.value = '';
      var resetQueryButton = document.getElementById('qclr');
      if (resetQueryButton) resetQueryButton.hidden = true;
      updatePublicFilterButtons();
      updateCustomSelectValue('psort', state.sort);
      refreshPub();
    } else if (act === 'viewprod') {
      state.viewing = kode;
      render();
    } else if (act === 'closemodal') {
      state.viewing = null;
      render();
    } else if (act === 'copyaddr') {
      copyText(STORE_ADDRESS, 'Alamat toko');
    } else if (act === 'copyphone') {
      copyText(PHONE_DISPLAY, 'Nomor telepon');
    } else if (act === 'profile') {
      var pm = document.getElementById('pmenu');
      if (pm) pm.hidden = !pm.hidden;
    } else if (act === 'ascust') {
      var pm2 = document.getElementById('pmenu');
      if (pm2) pm2.hidden = true;
      if (state.admin) await logout('Kembali sebagai Customer');
    } else if (act === 'toadmin') {
      go(state.admin ? 'admin' : 'login');
    } else if (act === 'logout') {
      await logout();
    } else if (act === 'eye') {
      state.showPassword = !state.showPassword;
      var passInput = document.getElementById('login-pass');
      if (passInput) passInput.type = state.showPassword ? 'text' : 'password';
      target.setAttribute('aria-pressed', String(state.showPassword));
      target.setAttribute('aria-label', state.showPassword ? 'Sembunyikan password' : 'Tampilkan password');
      target.innerHTML = icon(state.showPassword ? 'eyeOff' : 'eye', 19);
    } else if (act === 'adminpage') {
      var page = Number(target.getAttribute('data-page'));
      if (Number.isInteger(page) && page > 0) {
        state.adminPage = page;
        refreshAdmin();
      }
    } else if (act === 'toggleaktif') {
      var next = products.map(function (p) {
        return p.kode === kode ? Object.assign({}, p, { aktif: !p.aktif }) : p;
      });
      var restoreActiveButton = setButtonLoading(target, 'Menyimpan...');
      if (!restoreActiveButton) return;
      try {
        await saveProducts(next);
        toast('Status produk diperbarui');
      } catch (error) {
        toast('Gagal mengubah status: ' + error.message);
      } finally {
        restoreActiveButton();
        refreshAdmin();
      }
    } else if (act === 'togglepilihan') {
      var nextPin = products.map(function (p) {
        return p.kode === kode ? Object.assign({}, p, { pilihan: !p.pilihan }) : p;
      });
      var restorePinButton = setButtonLoading(target, 'Menyimpan...');
      if (!restorePinButton) return;
      try {
        await saveProducts(nextPin);
        var updatedProd = findProduct(kode);
        toast(updatedProd && updatedProd.pilihan ? 'Ditambahkan ke Produk Pilihan' : 'Dihapus dari Produk Pilihan');
      } catch (error) {
        toast('Gagal memperbarui Produk Pilihan: ' + error.message);
      } finally {
        restorePinButton();
        refreshAdmin();
      }
    } else if (act === 'edit') {
      state.editing = kode;
      go('edit');
    } else if (act === 'del') {
      state.deleting = kode;
      render();
    } else if (act === 'cancel') {
      state.deleting = null;
      render();
    } else if (act === 'confirmdel') {
      var targetProd = findProduct(state.deleting);
      var filtered = products.filter(function (x) { return x.kode !== state.deleting; });
      var restoreDeleteButton = setButtonLoading(target, 'Menghapus...');
      if (!restoreDeleteButton) return;
      try {
        await saveProducts(filtered);
        state.deleting = null;
        render();
        toast('Produk “' + (targetProd ? targetProd.nama : '') + '” dihapus');
      } catch (error) {
        toast('Gagal menghapus produk: ' + error.message);
      } finally {
        restoreDeleteButton();
      }
    } else if (act === 'back') {
      go('admin');
    } else if (act === 'pickfoto') {
      var fFoto = document.getElementById('f_foto');
      if (fFoto) fFoto.click();
    } else if (act === 'rmfoto') {
      captureForm();
      state.photo = '';
      render();
    } else if (act === 'pickxls') {
      var fXls = document.getElementById('f_xls');
      if (fXls) fXls.click();
    } else if (act === 'doimpor') {
      var restoreImportButton = setButtonLoading(target, 'Mengimpor...');
      if (!restoreImportButton) return;
      try {
        await applyImport();
      } finally {
        restoreImportButton();
      }
    } else if (act === 'exportxls') {
      exportExcel(false);
    } else if (act === 'dltemplate') {
      exportExcel(true);
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    var hasDialog = state.deleting || state.deletingCat || state.viewing;
    if (state.openSelect) {
      var previousSelect = state.openSelect;
      if (currentRoute() === 'tambah' || currentRoute() === 'edit') captureForm();
      state.openSelect = null;
      syncCustomSelectOpen(null);
      if (!hasDialog) {
        var selectButton = document.getElementById('csbtn-' + previousSelect);
        if (selectButton) selectButton.focus();
        ev.preventDefault();
        return;
      }
    }
    if (hasDialog) {
      state.deleting = null;
      state.deletingCat = null;
      state.viewing = null;
      render();
    }
  });

  app.addEventListener('keydown', function (ev) {
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('[role="button"][data-act]')) {
      ev.preventDefault();
      ev.target.click();
    }
    if (state.openSelect && (ev.key === 'ArrowDown' || ev.key === 'ArrowUp')) {
      var opts = Array.prototype.slice.call(document.querySelectorAll('.cselect.is-open .cselect-opt'));
      if (opts.length) {
        ev.preventDefault();
        var curIdx = opts.indexOf(document.activeElement);
        var nextIdx = ev.key === 'ArrowDown'
          ? (curIdx + 1) % opts.length
          : (curIdx - 1 + opts.length) % opts.length;
        opts[nextIdx].focus();
      }
    }
  });

  app.addEventListener('input', function (ev) {
    var id = ev.target.id;
    if (id === 'q') {
      state.q = ev.target.value;
      state.pubLimit = 24;
      var clr = document.getElementById('qclr');
      if (clr) clr.hidden = !state.q;
      refreshPub();
    } else if (id === 'aq') {
      state.aq = ev.target.value;
      state.adminPage = 1;
      refreshAdmin();
    } else if (id === 'account-new-password' || id === 'account-confirm-password') {
      var newPasswordInput = document.getElementById('account-new-password');
      var confirmPasswordInput = document.getElementById('account-confirm-password');
      var matchStatus = document.getElementById('account-password-match');
      if (newPasswordInput && confirmPasswordInput && matchStatus) {
        var hasPasswordValue = newPasswordInput.value || confirmPasswordInput.value;
        var passwordsMatch = newPasswordInput.value === confirmPasswordInput.value;
        matchStatus.textContent = !hasPasswordValue
          ? ''
          : passwordsMatch ? 'Password cocok.' : 'Password belum cocok.';
        matchStatus.classList.toggle('is-match', !!hasPasswordValue && passwordsMatch);
        matchStatus.classList.toggle('is-mismatch', !!hasPasswordValue && !passwordsMatch);
      }
    }
  });

  app.addEventListener('change', function (ev) {
    var id = ev.target.id;
    if (id === 'psort') {
      state.sort = ev.target.value;
      refreshPub();
    } else if (id === 'acat') {
      state.acat = ev.target.value;
      state.adminPage = 1;
      refreshAdmin();
    } else if (id === 'ast') {
      state.ast = ev.target.value;
      state.adminPage = 1;
      refreshAdmin();
    } else if (id === 'astok') {
      state.astok = ev.target.value;
      state.adminPage = 1;
      refreshAdmin();
    } else if (id === 'f_foto') {
      readPhoto(ev.target.files[0]);
    } else if (id === 'f_xls') {
      readXls(ev.target.files[0]);
    }
  });

  /* Drag and drop support for Photo and Excel */
  app.addEventListener('dragover', function (ev) {
    var dz = ev.target.closest('[data-dropzone]');
    if (!dz) return;
    ev.preventDefault();
    dz.classList.add('is-dragover');
  });

  app.addEventListener('dragleave', function (ev) {
    var dz = ev.target.closest('[data-dropzone]');
    if (!dz) return;
    dz.classList.remove('is-dragover');
  });

  app.addEventListener('drop', function (ev) {
    var dz = ev.target.closest('[data-dropzone]');
    if (!dz) return;
    ev.preventDefault();
    dz.classList.remove('is-dragover');
    var file = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
    if (!file) return;
    if (dz.getAttribute('data-dropzone') === 'photo') readPhoto(file);
    else if (dz.getAttribute('data-dropzone') === 'xls') readXls(file);
  });

  app.addEventListener('submit', async function (ev) {
    ev.preventDefault();
    if (ev.target.getAttribute('data-loading') === 'true') return;
    if (ev.target.id === 'loginForm') {
      var username = ev.target.elements.username.value.trim();
      var password = ev.target.elements.password.value;
      state.loginUser = username;
      var restoreLoginButton = setButtonLoading(
        ev.submitter || ev.target.querySelector('button[type="submit"]'),
        'Memproses...',
        ev.target
      );
      if (!restoreLoginButton) return;
      try {
        var legacy = getLegacyProducts();
        var session = await api('/api/session', {
          method: 'POST',
          body: JSON.stringify({ username: username, password: password })
        });
        state.admin = true;
        state.adminUsername = session.username || username;
        if (legacy) {
          await api('/api/products/migrate', {
            method: 'POST',
            body: JSON.stringify({ products: legacy })
          });
          clearLegacyProducts();
        }
        products = (await api('/api/products')).products;
        state.loginErr = '';
        state.loginUser = '';
        state.showPassword = false;
        toast('Selamat datang, Admin');
        go('admin');
      } catch (error) {
        if (state.admin) {
          try { await api('/api/session', { method: 'DELETE' }); } catch (cleanupError) {
            console.error('Failed to clear admin session after login error.', cleanupError);
          }
          state.admin = false;
          state.adminUsername = '';
        }
        state.loginErr = error.status === 401
          ? 'Username atau password salah. Periksa lagi lalu coba masuk kembali.'
          : error.message;
        render();
      } finally {
        restoreLoginButton();
      }
    } else if (ev.target.id === 'accountForm') {
      var accountUsername = ev.target.elements.username.value.trim();
      var currentPassword = ev.target.elements.currentPassword.value;
      var newPassword = ev.target.elements.newPassword.value;
      var confirmPassword = ev.target.elements.confirmPassword.value;
      state.adminUsername = accountUsername;
      if (!accountUsername || accountUsername.length > 50) {
        state.accountErr = 'Username wajib diisi dan maksimal 50 karakter.';
        render();
        return;
      }
      if (!currentPassword) {
        state.accountErr = 'Password saat ini wajib diisi.';
        render();
        return;
      }
      if (newPassword && newPassword.length < 8) {
        state.accountErr = 'Password baru tidak memenuhi ketentuan.';
        render();
        return;
      }
      if (newPassword.length > 128 || currentPassword.length > 128) {
        state.accountErr = 'Password maksimal 128 karakter.';
        render();
        return;
      }
      if (newPassword !== confirmPassword) {
        state.accountErr = 'Konfirmasi password baru tidak cocok.';
        render();
        return;
      }
      var restoreAccountButton = setButtonLoading(
        ev.submitter || ev.target.querySelector('button[type="submit"]'),
        'Menyimpan...',
        ev.target
      );
      if (!restoreAccountButton) return;
      state.accountErr = '';
      try {
        var updatedAccount = await api('/api/admin/credentials', {
          method: 'POST',
          body: JSON.stringify({
            username: accountUsername,
            currentPassword: currentPassword,
            newPassword: newPassword,
            confirmPassword: confirmPassword
          })
        });
        state.adminUsername = updatedAccount.username;
        toast('Kredensial admin berhasil diperbarui');
        render();
      } catch (error) {
        state.accountErr = error.message;
        render();
      } finally {
        restoreAccountButton();
      }
    } else if (ev.target.id === 'catForm') {
      var catNameVal = fieldVal('c_name').trim();
      state.catFormName = catNameVal;
      if (!catNameVal) {
        state.catErr = 'Nama kategori wajib diisi.';
        render();
        return;
      }
      if (catNameVal.length > 60) {
        state.catErr = 'Nama kategori maksimal 60 karakter.';
        render();
        return;
      }
      state.catErr = '';
      var restoreCategoryButton = setButtonLoading(
        ev.submitter || ev.target.querySelector('button[type="submit"]'),
        'Menyimpan...',
        ev.target
      );
      if (!restoreCategoryButton) return;
      try {
        if (state.editingCat) {
          var putRes = await api('/api/categories', {
            method: 'PUT',
            body: JSON.stringify({
              oldName: state.editingCat,
              name: catNameVal,
              icon: state.catFormIcon
            })
          });
          categories = putRes.categories;
          products = putRes.products;
          if (state.cat === state.editingCat) state.cat = catNameVal;
          if (state.acat === state.editingCat) state.acat = catNameVal;
          toast('Kategori diperbarui');
          state.editingCat = null;
        } else {
          var postRes = await api('/api/categories', {
            method: 'POST',
            body: JSON.stringify({
              name: catNameVal,
              icon: state.catFormIcon
            })
          });
          categories = postRes.categories;
          toast('Kategori “' + catNameVal + '” ditambahkan');
        }
        state.catFormName = '';
        state.catFormIcon = 'tag';
        render();
      } catch (error) {
        state.catErr = error.message;
        render();
      } finally {
        restoreCategoryButton();
      }
    } else if (ev.target.id === 'prodForm') {
      captureForm();
      var f = state.form;
      var errors = {};
      var isEdit = currentRoute() === 'edit';
      if (!f.kode) errors.kode = 'Kode produk wajib diisi.';
      else if (!isEdit && findProduct(f.kode)) errors.kode = 'Kode ini sudah dipakai produk lain.';
      if (!f.nama) errors.nama = 'Nama produk wajib diisi.';
      if (!f.satuan) errors.satuan = 'Pilih satuan.';
      if (!f.kategori) errors.kategori = 'Pilih kategori.';
      var ec = parseNumber(f.eceran);
      var gr = parseNumber(f.grosir);
      if (isNaN(ec)) errors.eceran = 'Isi harga eceran dengan angka.';
      if (isNaN(gr)) errors.grosir = 'Isi harga grosir dengan angka.';
      else if (!isNaN(ec) && gr > ec) errors.grosir = 'Harga grosir tidak boleh lebih tinggi dari eceran.';
      var stokStr = String(f.stok).trim();
      if (!/^\d+$/.test(stokStr) || Number(stokStr) > 2147483647) {
        errors.stok = 'Stok harus berupa bilangan bulat minimal 0.';
      }
      state.errors = errors;
      if (Object.keys(errors).length) {
        render();
        var firstErr = document.querySelector('.err');
        if (firstErr) firstErr.scrollIntoView({ block: 'center' });
        return;
      }
      var rec = {
        kode: f.kode,
        nama: f.nama,
        satuan: f.satuan,
        merek: f.merek,
        kategori: f.kategori,
        eceran: ec,
        grosir: gr,
        stok: Number(stokStr),
        bonus: !!f.bonus,
        aktif: !!f.aktif,
        pilihan: !!f.pilihan,
        foto: state.photo || '',
        ket: f.ket || ''
      };
      var next = products.slice();
      if (isEdit) {
        var idx = next.findIndex(function (x) { return x.kode === state.editing; });
        if (idx > -1) next[idx] = Object.assign({}, next[idx], rec);
      } else {
        next.unshift(rec);
      }
      var restoreProductButton = setButtonLoading(
        ev.submitter || ev.target.querySelector('button[type="submit"]'),
        'Menyimpan...',
        ev.target
      );
      if (!restoreProductButton) return;
      try {
        await saveProducts(next);
        toast(isEdit ? 'Perubahan disimpan' : 'Produk ditambahkan');
        go('admin');
      } catch (error) {
        toast('Gagal menyimpan produk: ' + error.message);
      } finally {
        restoreProductButton();
      }
    }
  });

  initialize();
})();
