'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { Pool } = require('pg');

const ROOT = __dirname;
const SESSION_COOKIE = 'tm_admin_session';
const SESSION_TTL = 8 * 60 * 60 * 1000;
const MAX_BODY_BYTES = 20 * 1024 * 1024;
let databaseReady;

function loadEnv() {
  const file = path.join(ROOT, '.env');
  if (!fs.existsSync(file)) return;

  fs.readFileSync(file, 'utf8').split(/\r?\n/).forEach((line) => {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match || process.env[match[1]] !== undefined) return;
    let value = match[2];
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    } else {
      value = value.replace(/\s+#.*$/, '');
    }
    process.env[match[1]] = value;
  });
}

loadEnv();

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || '';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const DATABASE_URL = process.env.DATABASE_URL || '';
if (!DATABASE_URL) {
  throw new Error('Set DATABASE_URL in .env.');
}
const pool = new Pool({ connectionString: DATABASE_URL });

const SEED_CATEGORIES = [
  { name: 'Alat Tulis', icon: 'pen', sort_order: 1 },
  { name: 'Buku', icon: 'book', sort_order: 2 },
  { name: 'Perlengkapan Kantor', icon: 'briefcase', sort_order: 3 },
  { name: 'Lainnya', icon: 'box', sort_order: 4 }
];
const CATEGORY_ICONS = new Set(['pen', 'book', 'briefcase', 'box', 'tag', 'ruler', 'scissors', 'file']);

const SEED_PRODUCTS = [
  { kode: '018', nama: 'Pulpen Faster C6', satuan: 'PCS', merek: 'Faster', kategori: 'Alat Tulis', eceran: 3500, grosir: 3000, bonus: false, aktif: true, foto: '', ket: 'Pulpen writing smooth dengan tinta tahan lama.' },
  { kode: '019', nama: 'Pulpen Gel Joyko', satuan: 'PCS', merek: 'Joyko', kategori: 'Alat Tulis', eceran: 4500, grosir: 4000, bonus: false, aktif: true, foto: '', ket: 'Pulpen gel tinta halus, cocok untuk mencatat.' },
  { kode: '020', nama: 'Pulpen Standard', satuan: 'PCS', merek: 'Standard', kategori: 'Alat Tulis', eceran: 3000, grosir: 2500, bonus: false, aktif: true, foto: '', ket: 'Pulpen standar untuk kebutuhan sehari-hari.' },
  { kode: '021', nama: 'Pensil 2B', satuan: 'PCS', merek: 'Faber', kategori: 'Alat Tulis', eceran: 2000, grosir: 1700, bonus: false, aktif: true, foto: '', ket: 'Pensil 2B untuk ujian dan menggambar.' },
  { kode: '022', nama: 'Penghapus Joyko', satuan: 'PCS', merek: 'Joyko', kategori: 'Alat Tulis', eceran: 3000, grosir: 2500, bonus: false, aktif: true, foto: '', ket: 'Penghapus bersih, tidak meninggalkan noda.' },
  { kode: '030', nama: 'Buku Tulis A5', satuan: 'PCS', merek: 'Sidu', kategori: 'Buku', eceran: 6500, grosir: 5800, bonus: false, aktif: true, foto: '', ket: 'Buku tulis A5, 40 lembar.' },
  { kode: '031', nama: 'Buku Gambar A4', satuan: 'PCS', merek: 'Sidu', kategori: 'Buku', eceran: 8000, grosir: 7200, bonus: false, aktif: true, foto: '', ket: 'Buku gambar A4, kertas tebal.' },
  { kode: '040', nama: 'Kertas HVS A4 70 gsm', satuan: 'RIM', merek: 'Sinar', kategori: 'Perlengkapan Kantor', eceran: 52000, grosir: 49000, bonus: false, aktif: true, foto: '', ket: 'Satu rim isi 500 lembar.' },
  { kode: '041', nama: 'Binder A5', satuan: 'PCS', merek: 'Kenko', kategori: 'Perlengkapan Kantor', eceran: 18000, grosir: 16500, bonus: false, aktif: true, foto: '', ket: 'Binder A5 20 ring.' },
  { kode: '042', nama: 'Sticky Notes', satuan: 'PACK', merek: 'Joyko', kategori: 'Perlengkapan Kantor', eceran: 7500, grosir: 6800, bonus: true, aktif: false, foto: '', ket: 'Kertas memo warna-warni.' },
  { kode: '050', nama: 'Tali Rafia', satuan: 'PCS', merek: 'Lokal', kategori: 'Lainnya', eceran: 5000, grosir: 4500, bonus: false, aktif: false, foto: '', ket: 'Tali rafia gulung.' },
  { kode: '051', nama: 'Penggaris 30 cm', satuan: 'PCS', merek: 'Butterfly', kategori: 'Lainnya', eceran: 4000, grosir: 3500, bonus: false, aktif: true, foto: '', ket: 'Penggaris plastik 30 cm.' }
];

function normalizeProducts(products) {
  if (!Array.isArray(products)) return products;
  return products.map((product) => Object.assign({}, product, {
    stok: product && product.stok !== undefined ? Number(product.stok) : 0,
    pilihan: !!(product && product.pilihan)
  }));
}

function validateProducts(products) {
  if (!Array.isArray(products) || products.length > 5000) {
    throw new Error('Product data must be an array with no more than 5000 entries.');
  }
  const codes = new Set();
  products.forEach((product) => {
    if (!product || typeof product !== 'object' || Array.isArray(product)) throw new Error('Invalid product entry.');
    if (typeof product.kode !== 'string' || !product.kode.trim() || product.kode.length > 100) throw new Error('Each product needs a valid code.');
    if (codes.has(product.kode)) throw new Error('Product codes must be unique.');
    codes.add(product.kode);
    if (typeof product.nama !== 'string' || !product.nama.trim() || product.nama.length > 300) throw new Error('Each product needs a valid name.');
    if (!Number.isFinite(Number(product.eceran)) || !Number.isFinite(Number(product.grosir))) throw new Error('Product prices must be numbers.');
    if (!Number.isInteger(product.stok) || product.stok < 0 || product.stok > 2147483647) {
      throw new Error('Product stock must be a non-negative whole number.');
    }
    if (typeof product.aktif !== 'boolean') throw new Error('Product status must be true or false.');
    if (product.foto !== undefined && typeof product.foto !== 'string') throw new Error('Product image must be a string.');
    if (product.foto && !/^data:image\/(?:jpeg|png|gif|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(product.foto)) {
      throw new Error('Product image must be a base64-encoded image.');
    }
    if (product.foto && product.foto.length > 5 * 1024 * 1024) throw new Error('Product image is too large.');
  });
}

async function replaceProducts(products) {
  validateProducts(products);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    if (products.length) {
      const columns = ['kode', 'nama', 'satuan', 'merek', 'kategori', 'eceran', 'grosir', 'bonus', 'aktif', 'foto', 'ket', 'stok', 'pilihan'];
      const values = [];
      const rows = products.map((product, rowIndex) => {
        const offset = rowIndex * columns.length;
        values.push(
          product.kode, product.nama, product.satuan || 'PCS', product.merek || '',
          product.kategori || 'Lainnya', Number(product.eceran), Number(product.grosir),
          !!product.bonus, !!product.aktif, product.foto || '', product.ket || '', product.stok, !!product.pilihan
        );
        return '(' + columns.map((_, columnIndex) => '$' + (offset + columnIndex + 1)).join(', ') + ')';
      });
      await client.query(
        'INSERT INTO products (' + columns.join(', ') + ') VALUES ' + rows.join(', ') +
        ' ON CONFLICT (kode) DO UPDATE SET ' +
        columns.slice(1).map((column) => column + ' = EXCLUDED.' + column).join(', '),
        values
      );
    }
    await client.query('DELETE FROM products WHERE NOT (kode = ANY($1::text[]))', [products.map((product) => product.kode)]);
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

async function getProducts() {
  const result = await pool.query(
    'SELECT kode, nama, satuan, merek, kategori, eceran, grosir, bonus, aktif, foto, ket, stok, pilihan FROM products ORDER BY created_at, kode'
  );
  return result.rows;
}

async function getCategories() {
  const result = await pool.query(
    'SELECT name, icon FROM categories ORDER BY sort_order ASC, created_at ASC, name ASC'
  );
  return result.rows;
}

async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      kode text PRIMARY KEY,
      nama text NOT NULL,
      satuan text NOT NULL DEFAULT 'PCS',
      merek text NOT NULL DEFAULT '',
      kategori text NOT NULL DEFAULT 'Lainnya',
      eceran integer NOT NULL DEFAULT 0,
      grosir integer NOT NULL DEFAULT 0,
      bonus boolean NOT NULL DEFAULT false,
      aktif boolean NOT NULL DEFAULT true,
      foto text NOT NULL DEFAULT '',
      ket text NOT NULL DEFAULT '',
      stok integer NOT NULL DEFAULT 0,
      pilihan boolean NOT NULL DEFAULT false,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `);
  await pool.query('ALTER TABLE products ADD COLUMN IF NOT EXISTS stok integer NOT NULL DEFAULT 0');
  await pool.query('ALTER TABLE products ADD COLUMN IF NOT EXISTS pilihan boolean NOT NULL DEFAULT false');
  await pool.query(`
    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'products_stok_nonnegative'
          AND conrelid = 'products'::regclass
      ) THEN
        ALTER TABLE products ADD CONSTRAINT products_stok_nonnegative CHECK (stok >= 0);
      END IF;
    END;
    $$
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_sessions (
      token_hash text PRIMARY KEY,
      expires_at timestamptz NOT NULL
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_credentials (
      id smallint PRIMARY KEY CHECK (id = 1),
      username text NOT NULL UNIQUE,
      password_salt text NOT NULL,
      password_hash text NOT NULL
    )
  `);
  const credentials = await pool.query('SELECT 1 FROM admin_credentials WHERE id = 1');
  if (credentials.rowCount === 0) {
    if (!ADMIN_USERNAME.trim() || ADMIN_USERNAME.trim().length > 50 ||
        ADMIN_PASSWORD.length < 0 || ADMIN_PASSWORD.length > 128) {
      throw new Error('First-time setup requires ADMIN_USERNAME (1-50 characters) and ADMIN_PASSWORD (8-128 characters) in .env.');
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const passwordHash = await hashPassword(ADMIN_PASSWORD, salt);
    await pool.query(
      'INSERT INTO admin_credentials (id, username, password_salt, password_hash) VALUES (1, $1, $2, $3) ON CONFLICT DO NOTHING',
      [ADMIN_USERNAME.trim(), salt, passwordHash]
    );
  }
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_login_attempts (
      ip text PRIMARY KEY,
      first_attempt timestamptz NOT NULL,
      attempts integer NOT NULL
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS app_settings (
      key text PRIMARY KEY,
      value text NOT NULL
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS categories (
      name text PRIMARY KEY,
      icon text NOT NULL DEFAULT 'tag',
      sort_order integer NOT NULL DEFAULT 100,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `);
  const result = await pool.query('SELECT COUNT(*)::integer AS count FROM products');
  if (result.rows[0].count === 0) {
    await replaceProducts(normalizeProducts(SEED_PRODUCTS));
  }
  for (const cat of SEED_CATEGORIES) {
    await pool.query(
      'INSERT INTO categories (name, icon, sort_order) VALUES ($1, $2, $3) ON CONFLICT (name) DO NOTHING',
      [cat.name, cat.icon, cat.sort_order]
    );
  }
  await pool.query(`
    INSERT INTO categories (name, icon, sort_order)
    SELECT DISTINCT TRIM(kategori), 'tag', 50
    FROM products
    WHERE TRIM(kategori) <> ''
    ON CONFLICT (name) DO NOTHING
  `);
}

function ensureDatabase() {
  if (!databaseReady) {
    databaseReady = initializeDatabase().catch((error) => {
      databaseReady = undefined;
      throw error;
    });
  }
  return databaseReady;
}

function sendJson(response, status, body, extraHeaders) {
  response.writeHead(status, Object.assign({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  }, extraHeaders || {}));
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  if (request.body !== undefined) {
    if (request.body && typeof request.body === 'object' && !Buffer.isBuffer(request.body)) {
      return request.body;
    }
    try {
      return JSON.parse(Buffer.isBuffer(request.body) ? request.body.toString('utf8') : request.body);
    } catch {
      const error = new Error('Request body must be valid JSON.');
      error.status = 400;
      throw error;
    }
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      const error = new Error('Request body is too large.');
      error.status = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    const error = new Error('Request body must be valid JSON.');
    error.status = 400;
    throw error;
  }
}

function getSessionToken(request) {
  const cookie = request.headers.cookie || '';
  const match = cookie.match(new RegExp('(?:^|;\\s*)' + SESSION_COOKIE + '=([^;]+)'));
  return match ? match[1] : '';
}

function hashSessionToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function hashPassword(password, salt) {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, 64, {
      N: 16384,
      r: 8,
      p: 1,
      maxmem: 64 * 1024 * 1024
    }, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey.toString('hex'));
    });
  });
}

async function verifyPassword(password, salt, expectedHash) {
  const expected = Buffer.from(expectedHash, 'hex');
  if (expected.length !== 64) return false;
  const actual = Buffer.from(await hashPassword(password, salt), 'hex');
  return crypto.timingSafeEqual(actual, expected);
}

async function getAdminCredentials() {
  const result = await pool.query(
    'SELECT username, password_salt, password_hash FROM admin_credentials WHERE id = 1'
  );
  return result.rows[0] || null;
}

async function isAuthenticated(request) {
  const token = getSessionToken(request);
  if (!token) return false;
  const result = await pool.query(
    'SELECT 1 FROM admin_sessions WHERE token_hash = $1 AND expires_at > now()',
    [hashSessionToken(token)]
  );
  return result.rowCount > 0;
}

function setSessionCookie(response, token, maxAge) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  response.setHeader('Set-Cookie', SESSION_COOKIE + '=' + encodeURIComponent(token) +
    '; Path=/; HttpOnly; SameSite=Strict; Max-Age=' + maxAge + secure);
}

function checkOrigin(request) {
  const origin = request.headers.origin;
  let originHost = '';
  try {
    originHost = origin ? new URL(origin).origin : '';
  } catch {
    originHost = '';
  }
  const forwardedProto = (request.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  const protocol = forwardedProto || (request.socket.encrypted ? 'https' : 'http');
  const expectedOrigin = process.env.APP_ORIGIN || protocol + '://' + request.headers.host;
  if (!originHost || originHost !== expectedOrigin) {
    const error = new Error('Request origin is not allowed.');
    error.status = 403;
    throw error;
  }
}

async function loginIsLimited(ip) {
  const result = await pool.query(
    `SELECT attempts FROM admin_login_attempts
      WHERE ip = $1 AND first_attempt > now() - interval '15 minutes'`,
    [ip]
  );
  return result.rowCount > 0 && result.rows[0].attempts >= 5;
}

async function recordFailedLogin(ip) {
  await pool.query(`
    INSERT INTO admin_login_attempts (ip, first_attempt, attempts)
    VALUES ($1, now(), 1)
    ON CONFLICT (ip) DO UPDATE SET
      attempts = CASE
        WHEN admin_login_attempts.first_attempt <= now() - interval '15 minutes' THEN 1
        ELSE admin_login_attempts.attempts + 1
      END,
      first_attempt = CASE
        WHEN admin_login_attempts.first_attempt <= now() - interval '15 minutes' THEN now()
        ELSE admin_login_attempts.first_attempt
      END
  `, [ip]);
}

async function clearLoginAttempts(ip) {
  await pool.query('DELETE FROM admin_login_attempts WHERE ip = $1', [ip]);
}

function safeCompare(actual, expected) {
  const actualBytes = Buffer.from(actual);
  const expectedBytes = Buffer.from(expected);
  return actualBytes.length === expectedBytes.length && crypto.timingSafeEqual(actualBytes, expectedBytes);
}

function serveStatic(request, response, pathname) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end();
    return;
  }

  let file;
  if (pathname === '/' || pathname === '/index.html') file = path.join(ROOT, 'index.html');
  else if (pathname === '/styles.css') file = path.join(ROOT, 'styles.css');
  else if (pathname === '/app.js') file = path.join(ROOT, 'app.js');
  else if (pathname.startsWith('/img/')) {
    const relative = pathname.slice('/img/'.length);
    if (!relative || relative.includes('/') || relative.includes('\\')) {
      response.writeHead(404);
      response.end();
      return;
    }
    file = path.join(ROOT, 'img', relative);
  } else {
    response.writeHead(404);
    response.end();
    return;
  }

  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    response.writeHead(404);
    response.end();
    return;
  }
  const ext = path.extname(file).toLowerCase();
  const contentTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml'
  };
  response.writeHead(200, {
    'Content-Type': contentTypes[ext] || 'application/octet-stream',
    'X-Content-Type-Options': 'nosniff'
  });
  if (request.method === 'HEAD') response.end();
  else fs.createReadStream(file).pipe(response);
}

async function handleApi(request, response, pathname) {
  if (pathname === '/api/products' && request.method === 'GET') {
    sendJson(response, 200, { products: await getProducts() });
    return;
  }

  if (pathname === '/api/categories' && request.method === 'GET') {
    sendJson(response, 200, { categories: await getCategories() });
    return;
  }

  if (pathname === '/api/categories' && request.method === 'POST') {
    checkOrigin(request);
    if (!await isAuthenticated(request)) {
      sendJson(response, 401, { error: 'Admin session required.' });
      return;
    }
    const body = await readJson(request);
    const name = body && typeof body.name === 'string' ? body.name.trim() : '';
    const icon = body && typeof body.icon === 'string' && CATEGORY_ICONS.has(body.icon) ? body.icon : 'tag';
    if (!name || name.length > 60) {
      sendJson(response, 400, { error: 'Nama kategori harus diisi (maksimal 60 karakter).' });
      return;
    }
    const dup = await pool.query('SELECT 1 FROM categories WHERE LOWER(name) = LOWER($1)', [name]);
    if (dup.rowCount > 0) {
      sendJson(response, 400, { error: 'Kategori dengan nama tersebut sudah ada.' });
      return;
    }
    await pool.query('INSERT INTO categories (name, icon, sort_order) VALUES ($1, $2, 50)', [name, icon]);
    sendJson(response, 200, { categories: await getCategories() });
    return;
  }

  if (pathname === '/api/categories' && request.method === 'PUT') {
    checkOrigin(request);
    if (!await isAuthenticated(request)) {
      sendJson(response, 401, { error: 'Admin session required.' });
      return;
    }
    const body = await readJson(request);
    const oldName = body && typeof body.oldName === 'string' ? body.oldName.trim() : '';
    const name = body && typeof body.name === 'string' ? body.name.trim() : '';
    const icon = body && typeof body.icon === 'string' && CATEGORY_ICONS.has(body.icon) ? body.icon : 'tag';
    if (!oldName || !name || name.length > 60) {
      sendJson(response, 400, { error: 'Nama kategori tidak valid.' });
      return;
    }
    if (oldName === 'Lainnya' && name !== 'Lainnya') {
      sendJson(response, 400, { error: 'Kategori bawaan "Lainnya" tidak dapat diubah namanya.' });
      return;
    }
    const existing = await pool.query('SELECT name FROM categories WHERE name = $1', [oldName]);
    if (existing.rowCount === 0) {
      sendJson(response, 404, { error: 'Kategori tidak ditemukan.' });
      return;
    }
    if (oldName.toLowerCase() !== name.toLowerCase()) {
      const dup = await pool.query('SELECT 1 FROM categories WHERE LOWER(name) = LOWER($1)', [name]);
      if (dup.rowCount > 0) {
        sendJson(response, 400, { error: 'Nama kategori tersebut sudah digunakan.' });
        return;
      }
    }
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('UPDATE categories SET name = $1, icon = $2 WHERE name = $3', [name, icon, oldName]);
      if (oldName !== name) {
        await client.query('UPDATE products SET kategori = $1 WHERE kategori = $2', [name, oldName]);
      }
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
    sendJson(response, 200, { categories: await getCategories(), products: await getProducts() });
    return;
  }

  if (pathname === '/api/categories' && request.method === 'DELETE') {
    checkOrigin(request);
    if (!await isAuthenticated(request)) {
      sendJson(response, 401, { error: 'Admin session required.' });
      return;
    }
    const body = await readJson(request);
    const name = body && typeof body.name === 'string' ? body.name.trim() : '';
    if (!name) {
      sendJson(response, 400, { error: 'Nama kategori wajib diisi.' });
      return;
    }
    if (name === 'Lainnya') {
      sendJson(response, 400, { error: 'Kategori bawaan "Lainnya" tidak dapat dihapus.' });
      return;
    }
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query("INSERT INTO categories (name, icon, sort_order) VALUES ('Lainnya', 'box', 4) ON CONFLICT (name) DO NOTHING");
      await client.query("UPDATE products SET kategori = 'Lainnya' WHERE kategori = $1", [name]);
      await client.query('DELETE FROM categories WHERE name = $1', [name]);
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
    sendJson(response, 200, { categories: await getCategories(), products: await getProducts() });
    return;
  }

  if (pathname === '/api/session' && request.method === 'GET') {
    const authenticated = await isAuthenticated(request);
    const credentials = authenticated ? await getAdminCredentials() : null;
    sendJson(response, 200, {
      authenticated,
      ...(credentials ? { username: credentials.username } : {})
    });
    return;
  }

  if (pathname === '/api/session' && request.method === 'POST') {
    checkOrigin(request);
    const forwardedFor = request.headers['x-forwarded-for'];
    const ip = forwardedFor ? forwardedFor.split(',')[0].trim() : request.socket.remoteAddress || 'unknown';
    if (await loginIsLimited(ip)) {
      sendJson(response, 429, { error: 'Terlalu banyak percobaan. Coba lagi dalam 15 menit.' });
      return;
    }
    const body = await readJson(request);
    const credentials = await getAdminCredentials();
    const validUsername = !!(body && typeof body.username === 'string' && credentials &&
      body.username.length <= 50 &&
      safeCompare(body.username, credentials.username));
    const validPassword = !!(body && typeof body.password === 'string' && credentials &&
      body.password.length <= 128 &&
      await verifyPassword(body.password, credentials.password_salt, credentials.password_hash));
    if (!validUsername || !validPassword) {
      await recordFailedLogin(ip);
      sendJson(response, 401, { error: 'Username atau password salah.' });
      return;
    }
    await clearLoginAttempts(ip);
    const token = crypto.randomBytes(32).toString('base64url');
    await pool.query(
      'INSERT INTO admin_sessions (token_hash, expires_at) VALUES ($1, $2)',
      [hashSessionToken(token), new Date(Date.now() + SESSION_TTL)]
    );
    setSessionCookie(response, token, SESSION_TTL / 1000);
    sendJson(response, 200, { authenticated: true, username: credentials.username });
    return;
  }

  if (pathname === '/api/admin/credentials' && request.method === 'POST') {
    checkOrigin(request);
    const token = getSessionToken(request);
    if (!token || !await isAuthenticated(request)) {
      sendJson(response, 401, { error: 'Admin session required.' });
      return;
    }
    const body = await readJson(request);
    const username = body && typeof body.username === 'string' ? body.username.trim() : '';
    const currentPassword = body && typeof body.currentPassword === 'string' ? body.currentPassword : '';
    const newPassword = body && typeof body.newPassword === 'string' ? body.newPassword : '';
    const confirmPassword = body && typeof body.confirmPassword === 'string' ? body.confirmPassword : '';
    if (!username || username.length > 50) {
      sendJson(response, 400, { error: 'Username wajib diisi dan maksimal 50 karakter.' });
      return;
    }
    if (!currentPassword || currentPassword.length > 128) {
      sendJson(response, 400, { error: 'Password saat ini wajib diisi.' });
      return;
    }
    if (newPassword && (newPassword.length < 8 || newPassword.length > 128)) {
      sendJson(response, 400, { error: 'Password baru harus terdiri dari 8-128 karakter.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      sendJson(response, 400, { error: 'Konfirmasi password baru tidak cocok.' });
      return;
    }

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const current = await client.query(
        'SELECT username, password_salt, password_hash FROM admin_credentials WHERE id = 1 FOR UPDATE'
      );
      if (current.rowCount === 0) throw new Error('Admin credentials are not initialized.');
      if (!await verifyPassword(currentPassword, current.rows[0].password_salt, current.rows[0].password_hash)) {
        const error = new Error('Password saat ini salah.');
        error.status = 403;
        throw error;
      }
      let salt = current.rows[0].password_salt;
      let passwordHash = current.rows[0].password_hash;
      if (newPassword) {
        salt = crypto.randomBytes(16).toString('hex');
        passwordHash = await hashPassword(newPassword, salt);
      }
      await client.query(
        'UPDATE admin_credentials SET username = $1, password_salt = $2, password_hash = $3 WHERE id = 1',
        [username, salt, passwordHash]
      );
      await client.query(
        'DELETE FROM admin_sessions WHERE token_hash <> $1',
        [hashSessionToken(token)]
      );
      await client.query('COMMIT');
      sendJson(response, 200, { username });
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
    return;
  }

  if (pathname === '/api/session' && request.method === 'DELETE') {
    checkOrigin(request);
    const token = getSessionToken(request);
    if (token) await pool.query('DELETE FROM admin_sessions WHERE token_hash = $1', [hashSessionToken(token)]);
    setSessionCookie(response, '', 0);
    sendJson(response, 200, { authenticated: false });
    return;
  }

  if (pathname === '/api/products' && request.method === 'POST') {
    checkOrigin(request);
    if (!await isAuthenticated(request)) {
      sendJson(response, 401, { error: 'Admin session required.' });
      return;
    }
    const body = await readJson(request);
    const products = normalizeProducts(body && body.products);
    try {
      validateProducts(products);
    } catch (error) {
      sendJson(response, 400, { error: error.message });
      return;
    }
    await replaceProducts(products);
    await pool.query(
      `INSERT INTO app_settings (key, value) VALUES ('legacy-imported', 'saved')
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`
    );
    sendJson(response, 200, { products: await getProducts() });
    return;
  }

  if (pathname === '/api/products/migrate' && request.method === 'POST') {
    checkOrigin(request);
    if (!await isAuthenticated(request)) {
      sendJson(response, 401, { error: 'Admin session required.' });
      return;
    }
    const marker = await pool.query("SELECT 1 FROM app_settings WHERE key = 'legacy-imported'");
    if (marker.rowCount > 0) {
      sendJson(response, 200, { imported: false });
      return;
    }
    const body = await readJson(request);
    const legacyProducts = body && body.products;
    const products = normalizeProducts(legacyProducts);
    try {
      validateProducts(products);
    } catch (error) {
      sendJson(response, 400, { error: error.message });
      return;
    }
    const merged = new Map((await getProducts()).map((product) => [product.kode, product]));
    products.forEach((product, index) => {
      const current = merged.get(product.kode);
      const hasStock = legacyProducts[index] && legacyProducts[index].stok !== undefined;
      merged.set(product.kode, current
        ? Object.assign({}, current, product, { stok: hasStock ? product.stok : current.stok })
        : product);
    });
    await replaceProducts(Array.from(merged.values()));
    await pool.query(
      `INSERT INTO app_settings (key, value) VALUES ('legacy-imported', 'migrated')
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`
    );
    sendJson(response, 200, { imported: true });
    return;
  }

  sendJson(response, 404, { error: 'API route not found.' });
}

async function handleRequest(request, response) {
  try {
    const url = new URL(request.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) await handleApi(request, response, url.pathname);
    else serveStatic(request, response, decodeURIComponent(url.pathname));
  } catch (error) {
    if (response.headersSent) {
      response.destroy();
      return;
    }
    sendJson(response, error.status || 500, {
      error: error.status ? error.message : 'Server error.'
    });
    if (!error.status) console.error(error);
  }
}

async function handleApiRequest(request, response) {
  try {
    await ensureDatabase();
    const url = new URL(request.url, 'http://localhost');
    await handleApi(request, response, url.pathname);
  } catch (error) {
    if (response.headersSent) {
      response.destroy();
      return;
    }
    sendJson(response, error.status || 500, {
      error: error.status ? error.message : 'Server error.'
    });
    if (!error.status) console.error(error);
  }
}

const server = http.createServer(handleRequest);

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  ensureDatabase().then(() => {
    server.listen(port, '0.0.0.0', () => {
      console.log('Toko Merah available at http://localhost:' + port);
    });
  }).catch(async (error) => {
    console.error('Failed to initialize the Neon database.', error);
    await pool.end();
    process.exitCode = 1;
  });
}

module.exports = { handleApiRequest };
