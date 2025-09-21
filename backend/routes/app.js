const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const { extractTextFromFile } = require('../services/ocr');
const { simplifyText } = require('../services/aiClient');

const router = express.Router();

// simple disk storage
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.random().toString(36).slice(2,8);
    cb(null, unique + '-' + file.originalname);
  }
});
const upload = multer({ storage });

/**
 * POST /api/simplify
 * form-data { file }
 */
router.post('/simplify', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    // 1) Extract text (OCR or PDF parse)
    const filePath = req.file.path;
    const extractedText = await extractTextFromFile(filePath);

    // 2) Call LLM to simplify & highlight clauses
    const simplified = await simplifyText(extractedText);

    // Optionally: remove uploaded file
    // fs.unlinkSync(filePath);

    res.json({
      originalTextSnippet: extractedText.slice(0, 1000),
      simplified
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Processing failed' });
  }
});

module.exports = router;
