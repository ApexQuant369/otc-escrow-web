# OTC Escrow Web — Static Prototype

Prototype frontend HTML/CSS/JS berdasarkan desain dark OTC Escrow.

## Halaman
- `index.html` — landing page
- `dashboard.html` — dashboard user
- `create-order.html` — buat order demo
- `orders.html` — daftar order
- `order-detail.html` — proses escrow
- `market.html` — pasar OTC
- `dispute.html` — dispute
- `admin.html` — ringkasan admin

## Menjalankan
Bisa langsung buka `index.html`, tetapi lebih baik jalankan melalui local HTTP server:

```bash
python -m http.server 8080
```

Lalu buka `http://localhost:8080`.

## Keamanan prototype
- Tanpa CDN/dependency eksternal.
- CSP ketat via meta tag.
- Tidak memakai inline JavaScript untuk logic utama.
- Data order demo hanya tersimpan di `localStorage`.
- Input yang dirender ke tabel di-escape sebelum masuk DOM.

## Penting sebelum produksi
HTML statis **bukan** tempat untuk menyimpan saldo, password, private key, seed phrase, atau logika release dana. Produksi perlu backend terpisah dengan:
- Argon2id password hashing
- HttpOnly + Secure + SameSite cookies
- CSRF protection
- server-side authorization/RBAC
- rate limiting dan anti-bruteforce
- PostgreSQL ledger double-entry / append-only
- audit log immutable
- idempotency keys pada perubahan finansial
- 2FA admin
- wallet/signing service terisolasi
- multisig / dual approval untuk release bernilai besar
- secret management, backup, monitoring, dan alerting

Prototype ini sengaja tidak melakukan transfer dana nyata.
