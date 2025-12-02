# Easy Ways to Host Your PDFs

## Option 1: GitHub (Recommended - Free & Easy)

### Steps:
1. Create a GitHub account (if you don't have one): https://github.com
2. Create a new repository (can be private or public)
3. Upload your PDF files to the repository
4. Get the raw file URL

### Getting the Raw URL:
- After uploading, click on the PDF file in GitHub
- Click the "Raw" button
- Copy the URL from the address bar
- It will look like: `https://raw.githubusercontent.com/username/repo/main/filename.pdf`

### Example:
```
https://raw.githubusercontent.com/yourusername/storytoise-pdfs/main/The%20Forgotten%20Silk%20Road.pdf
```

---

## Option 2: Dropbox (Simple)

### Steps:
1. Upload PDF to Dropbox
2. Right-click → Share → Create link
3. You'll get: `https://www.dropbox.com/s/abc123/file.pdf?dl=0`
4. Change to: `https://dl.dropboxusercontent.com/s/abc123/file.pdf`
   - Replace `www.dropbox.com` with `dl.dropboxusercontent.com`
   - Remove `?dl=0`

---

## Option 3: Cloudinary (Free Tier)

### Steps:
1. Sign up at https://cloudinary.com (free tier available)
2. Upload your PDF
3. Get the public URL
4. Use the URL directly

---

## Option 4: Local Server (For Testing Only)

### Steps:
1. Run the included server:
   ```bash
   node serve-pdfs.js
   ```
2. Find your computer's IP address:
   ```bash
   ipconfig
   ```
3. Use URL: `http://YOUR_IP:8080/filename.pdf`
4. Make sure your phone and computer are on the same WiFi

**Note:** This only works for testing, not for production!

---

## Recommended: GitHub

GitHub is the easiest and most reliable option. It's free, fast, and works perfectly with mobile apps.
