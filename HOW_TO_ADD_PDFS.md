# How to Add PDFs Using Google Drive

## Step-by-Step Guide:

### 1. Upload PDF to Google Drive
- Go to https://drive.google.com
- Click "New" → "File upload"
- Upload your PDF file

### 2. Make PDF Public (IMPORTANT!)
- Right-click on the uploaded PDF
- Click "Share"
- Under "General access" click "Restricted"
- Change to "Anyone with the link"
- Make sure role is set to "Viewer"
- Click "Done"

### 3. Get the File ID
- Right-click the PDF → "Get link"
- You'll get a link like: `https://drive.google.com/file/d/1ABC123xyz456/view?usp=sharing`
- Copy the FILE_ID part (the part between `/d/` and `/view`)
- Example: `1ABC123xyz456`

### 4. Create Direct View Link (NOT download)
Convert your link to:
```
https://drive.google.com/file/d/YOUR_FILE_ID/preview
```

Example:
```
https://drive.google.com/file/d/1ABC123xyz456/preview
```

**IMPORTANT:** Use `/preview` at the end, NOT `/view` or `uc?export=download`

### 5. Update books.json
Edit `data/books.json` and replace `YOUR_FILE_ID_HERE` with your actual File ID:

```json
{
  "books": [
    {
      "id": "1",
      "title": "The Forgotten Silk Road - Part 1",
      "cover": "🐫",
      "coverImage": null,
      "pdfPath": "https://drive.google.com/uc?export=download&id=1ABC123xyz456",
      "ageGroup": "3-5 years",
      "description": "Join an adventure through the ancient Silk Road filled with mystery and wonder.",
      "color": "#D4A574"
    }
  ]
}
```

### 6. Restart Your App
```bash
npm start
```
Then press `r` to reload.

## Alternative: Use Dropbox

If Google Drive doesn't work, you can also use Dropbox:

1. Upload PDF to Dropbox
2. Get sharing link
3. Change `www.dropbox.com` to `dl.dropboxusercontent.com`
4. Change `?dl=0` to `?dl=1`

Example:
- From: `https://www.dropbox.com/s/abc123/file.pdf?dl=0`
- To: `https://dl.dropboxusercontent.com/s/abc123/file.pdf?dl=1`

## Tips:
- Keep PDF file sizes under 10MB for better performance
- Compress PDFs before uploading
- Test the direct download link in your browser first
