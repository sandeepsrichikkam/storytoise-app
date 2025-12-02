// Simple HTTP server to serve PDFs for testing
// Run with: node serve-pdfs.js

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;
const PDF_DIR = path.join(__dirname, 'assets', 'books', 'pdfs');

const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Get filename from URL
  const filename = decodeURIComponent(req.url.slice(1));
  const filePath = path.join(PDF_DIR, filename);

  console.log(`Request for: ${filename}`);

  // Check if file exists
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('File not found');
    return;
  }

  // Serve the PDF
  res.setHeader('Content-Type', 'application/pdf');
  const fileStream = fs.createReadStream(filePath);
  fileStream.pipe(res);
});

server.listen(PORT, () => {
  console.log(`PDF Server running at http://localhost:${PORT}`);
  console.log(`Serving PDFs from: ${PDF_DIR}`);
  console.log('\nAvailable PDFs:');
  fs.readdirSync(PDF_DIR).forEach(file => {
    console.log(`  - http://localhost:${PORT}/${encodeURIComponent(file)}`);
  });
});
