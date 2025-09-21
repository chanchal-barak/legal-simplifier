const fs = require('fs');
const pdfParse = require('pdf-parse');
const Tesseract = require('tesseract.js');
const path = require('path');

async function extractTextFromFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.pdf') {
    const data = fs.readFileSync(filePath);
    const pdfData = await pdfParse(data);
    return pdfData.text || '';
  }
  // for images & others, use tesseract
  const { data: { text } } = await Tesseract.recognize(filePath, 'eng', {
    logger: m => console.log('Tesseract', m)
  });
  return text || '';
}

module.exports = { extractTextFromFile };
