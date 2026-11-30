# Toko Merah Condongcatur

The site now uses a small Node.js server for private admin authentication and product storage. Do not open `index.html` directly or host it as a static-only site.

1. Install Node.js 18 or newer.
2. Run `npm.cmd install` in PowerShell to install the PostgreSQL client.
3. Ensure `.env` contains `ADMIN_USERNAME`, an `ADMIN_PASSWORD` with at least 8 characters, and the Neon `DATABASE_URL`. This local file is excluded from Git; create it on a fresh checkout and fill in those values.
4. Run `node server.js`.
5. Open `http://localhost:3000`. The admin username and password are set in `.env`.

Products are stored in the Neon `products` table. On startup, the app adds the `stok` column if it does not exist. You can manage stock quantities through the admin product form; new products start at zero stock. Public product pages show availability without exposing the exact quantity. Products saved in this browser's local storage are imported once after the first successful admin login.

For Vercel, set the project Root Directory to the folder containing `index.html`, `server.js`, `package.json`, and `api/`. Deploy with `api/[...route].js` included. In Project Settings > Environment Variables, set `DATABASE_URL` (the Neon connection string), `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `APP_ORIGIN` to the exact production origin, such as `https://toko-merah.vercel.app` (no trailing slash). Redeploy after changing environment variables.
