# How to Add Your PDF Books

## Important: PDF Hosting Options

For React Native apps, PDFs need to be hosted online or bundled properly. Here are your options:

### Option 1: Host PDFs Online (Recommended)
- Upload your PDFs to a cloud storage service (AWS S3, Firebase Storage, etc.)
- Get the public URL for each PDF
- Update `data/books.json` with the PDF URLs

### Option 2: Bundle PDFs in App (For Development)
- Place PDFs in `assets/books/pdfs/` folder
- Note: This increases app size significantly
- Better for testing with a few small PDFs

## Folder Structure
```
assets/books/
├── book-covers/          # Place book cover images here (optional)
│   ├── magic-forest.png
│   └── ocean-adventures.png
└── pdfs/                 # Place your PDF files here (for bundling)
    ├── The Forgotten Silk Road - The Part 1 _compressed.pdf
    └── your-book.pdf
```

## Steps to Add Books:

### 1. Prepare Your PDFs
- Optimize PDFs for mobile (compress if needed)
- Keep file sizes under 10MB for better performance
- Name files clearly (no special characters except hyphens and underscores)

### 2. Host PDFs (Recommended)
Upload to a hosting service and get URLs like:
- `https://yourdomain.com/books/magic-forest.pdf`
- Or use Firebase Storage, AWS S3, etc.

### 3. Update Books Data
Edit `data/books.json`:

```json
{
  "id": "7",
  "title": "Your Book Title",
  "cover": "📚",
  "coverImage": null,
  "pdfPath": "your-book.pdf",
  "ageGroup": "3-5 years",
  "description": "A brief description of your book",
  "color": "#FF5722"
}
```

### 4. Update PDF Reader
In `app/pdf-reader.tsx`, update the source to use your hosted URLs:
```javascript
const source = { 
  uri: `https://yourdomain.com/books/${pdfPath}`,
  cache: true 
};
```

### 5. Restart the App
```bash
npm start
```
Then press `r` to reload.

## Notes:
- **Web version**: Uses iframe to display PDFs
- **Mobile version**: Uses react-native-pdf library
- Use emoji as `cover` if you don't have cover images
- The `color` field sets the background color of the book card
- Age groups: "0-2 years", "3-5 years", "6-8 years", "9-12 years"

## Current Setup:
The app currently uses a dummy PDF for testing. Replace the URL in `pdf-reader.tsx` with your actual PDF hosting URLs.
