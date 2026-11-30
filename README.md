# Toko Merah Condongcatur

The site now uses a small Node.js server for private admin authentication and product storage. Do not open `index.html` directly or host it as a static-only site.

1. Install Node.js 18 or newer.
2. Run `npm.cmd install` in PowerShell to install the PostgreSQL client.
3. Ensure `.env` contains `ADMIN_USERNAME`, an `ADMIN_PASSWORD` with at least 8 characters, and the Neon `DATABASE_URL`. This local file is excluded from Git; create it on a fresh checkout and fill in those values.
4. Run `node server.js`.
5. Open `http://localhost:3000`. The admin username and password are set in `.env`.

Products are stored in the Neon `products` table. On startup, the app adds the `stok` column if it does not exist. You can manage stock quantities through the admin product form; new products start at zero stock. Public product pages show availability without exposing the exact quantity. Products saved in this browser's local storage are imported once after the first successful admin login.

For production, use HTTPS and a persistent writable disk for the `data` directory. The in-memory admin sessions are cleared when the server restarts.
If TLS is terminated by a reverse proxy, set `NODE_ENV=production` and set `APP_ORIGIN` to the public site origin (for example `https://toko.example`) in the server environment.
