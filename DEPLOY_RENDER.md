# 🚀 Deploy Bot WhatsApp H20V20 ke Render.com

Panduan lengkap untuk mendeploy bot WhatsApp ke Render.com (Server Gratis 24/7).

---

## 📋 Prerequisites

Sebelum memulai, pastikan Anda sudah memiliki:

- ✅ Akun GitHub (gratis) - [Daftar di sini](https://github.com/signup)
- ✅ Akun Render.com (gratis) - [Daftar di sini](https://render.com/signup)
- ✅ WhatsApp untuk scan QR Code
- ✅ Kode bot sudah siap di komputer lokal

---

## 🔧 Langkah 1: Persiapan GitHub

### 1.1 Install Git (jika belum)
Download dan install Git dari: https://git-scm.com/downloads

### 1.2 Buat Repository Baru di GitHub

1. Buka **GitHub.com** dan login
2. Klik tombol **"+"** di kanan atas → **"New repository"**
3. Isi form:
   - **Repository name**: `h20v20-bot` (atau nama lain)
   - **Visibility**: **Public** atau **Private** (pilih salah satu)
   - ❌ **Jangan centang** "Add a README file"
4. Klik **"Create repository"**

### 1.3 Upload Kode ke GitHub

Buka **Command Prompt** atau **PowerShell** di folder bot Anda, lalu jalankan:

```bash
# Initialize Git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit - H20V20 WhatsApp Bot"

# Add remote repository (ganti URL dengan repository Anda)
git remote add origin https://github.com/USERNAME/h20v20-bot.git

# Push to GitHub
git branch -M main
git push -u origin main
```

> **PENTING**: Ganti `USERNAME/h20v20-bot.git` dengan URL repository GitHub Anda!

---

## 🌐 Langkah 2: Deploy ke Render.com

### 2.1 Login ke Render.com

1. Buka **https://render.com** dan login
2. Klik tombol **"New +"** → **"Web Service"**

### 2.2 Connect Repository

1. Pilih **"Connect a repository"**
2. Pilih **GitHub** → Authorize Render untuk akses GitHub Anda
3. Pilih repository bot Anda (`h20v20-bot`)
4. Klik **"Connect"**

### 2.3 Konfigurasi Service

Isi form dengan data berikut:

| Field | Value |
|-------|-------|
| **Name** | `h20v20-whatsapp-bot` (atau nama lain) |
| **Region** | `Singapore` (atau terdekat) |
| **Branch** | `main` |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |

### 2.4 Set Environment Variables

Scroll ke bawah ke section **"Environment Variables"**, lalu tambahkan:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `OWNER_NUMBER` | `6285724875555` (ganti dengan nomor Anda) |
| `BOT_NAME` | `H20 [BOT]` |
| `SESSION_NAME` | `session` |

### 2.5 Select Plan

- Pilih **"Free"** plan ($0/month)
- Scroll ke bawah dan klik **"Create Web Service"**

---

## 📱 Langkah 3: Scan QR Code

### 3.1 Lihat Logs

1. Setelah deployment selesai, klik tab **"Logs"** di dashboard Render
2. Tunggu beberapa saat hingga bot mulai running
3. **QR Code** akan muncul di logs (berbentuk kotak-kotak ASCII art)

### 3.2 Scan QR Code

1. Buka **WhatsApp** di HP Anda
2. Tap **Menu (⋮)** → **Linked Devices** (Perangkat Tertaut)
3. Tap **"Link a Device"** (Tautkan Perangkat)
4. **Scan QR Code** yang muncul di Render logs

### 3.3 Bot Terhubung! ✅

Jika berhasil, akan muncul pesan:
```
✅ Connected... { connection: 'open' }
```

Bot Anda sekarang **ONLINE 24/7** di server Render.com! 🎉

---

## 🔍 Monitoring & Troubleshooting

### Cek Status Bot

1. Buka **Render Dashboard** → Pilih service Anda
2. Tab **"Logs"** - untuk lihat aktivitas real-time
3. Tab **"Events"** - untuk lihat history deploy

### Masalah Umum

#### ❌ QR Code tidak muncul

**Solusi:**
- Check logs untuk error messages
- Pastikan `npm install` berhasil (tidak ada error di build logs)
- Restart service: Klik **"Manual Deploy"** → **"Clear build cache & deploy"**

#### ❌ Bot tidak merespon pesan

**Solusi:**
- Cek apakah QR code sudah di-scan dengan benar
- Lihat logs untuk error messages
- Pastikan nomor yang Anda gunakan sudah terdaftar sebagai owner di `config.js`

#### ❌ Session terputus setelah restart

**Catatan:** Render.com menggunakan **ephemeral storage**. Setiap kali service restart (otomatis atau manual), session akan hilang dan Anda perlu **scan QR code ulang**.

**Solusi untuk Session Permanen** (Advanced):
- Gunakan MongoDB untuk menyimpan session
- Atau upgrade ke Render paid plan dengan persistent disk

#### ❌ Service Sleep/Tidak Aktif

**Catatan:** Free plan Render akan sleep setelah 15 menit tidak ada HTTP request.

**Solusi:**
- Tambahkan cron job atau uptime monitor (contoh: UptimeRobot)
- Atau upgrade ke paid plan

---

## 📊 Tips & Best Practices

### 1. Keep Bot Active

Gunakan layanan monitoring gratis seperti:
- **UptimeRobot** - https://uptimerobot.com
- **Cron-job.org** - https://cron-job.org

Set untuk ping URL service Render Anda setiap 5 menit.

### 2. Update Bot

Untuk update bot dengan kode terbaru:

```bash
# Di folder bot lokal
git add .
git commit -m "Update bot features"
git push origin main
```

Render akan **auto-deploy** setiap kali ada push ke GitHub! 🚀

### 3. Backup Session

Jika Anda ingin backup session sebelum restart:
1. Download folder `session` dari logs (advanced)
2. Atau gunakan database untuk persistent storage

---

## 🆘 Butuh Bantuan?

- **Render Docs**: https://render.com/docs
- **Baileys Docs**: https://github.com/WhiskeySockets/Baileys
- **Issues**: Buat issue di GitHub repository Anda

---

## ✨ Selamat! Bot Anda Sudah Online 24/7!

Nikmati bot WhatsApp yang berjalan terus-menerus tanpa perlu komputer/laptop menyala! 🎊

---

**Dibuat dengan ❤️ oleh H20 STUDIO**
