# Toko Merah Condongcatur

The site now uses a small Node.js server for private admin authentication and product storage. Do not open `index.html` directly or host it as a static-only site.

1. Install Node.js 18 or newer.
2. Run `npm.cmd install` in PowerShell to install the PostgreSQL client.
3. Ensure `.env` contains the Neon `DATABASE_URL`. For the first database setup only, also set `ADMIN_USERNAME` and an `ADMIN_PASSWORD` with 8-128 characters; these values initialize the admin account if none exists. The password is stored as a scrypt hash in PostgreSQL. This local file is excluded from Git.
4. Run `node server.js`.
5. Open `http://localhost:3000` and sign in with the initial admin credentials. After that, update the username or password from **Pengaturan Akun** in the admin panel; those credentials are stored in PostgreSQL and no longer depend on `.env`.

Products are stored in the Neon `products` table. On startup, the app adds the `stok` column if it does not exist. You can manage stock quantities through the admin product form; new products start at zero stock. Public product pages show availability without exposing the exact quantity. Products saved in this browser's local storage are imported once after the first successful admin login.

For Vercel, set the project Root Directory to the folder containing `index.html`, `server.js`, `package.json`, and `api/`. Deploy with `api/[...route].js` included. In Project Settings > Environment Variables, set `DATABASE_URL` (the Neon connection string) and `APP_ORIGIN` to the exact production origin, such as `https://toko-merah.vercel.app` (no trailing slash). On a new database, also set `ADMIN_USERNAME` and `ADMIN_PASSWORD` for initial setup. Redeploy after changing environment variables.
