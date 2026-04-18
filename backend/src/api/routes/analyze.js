const express = require('express');
const LinkAnalyzer = require('../../services/linkAnalyzer');
const router = express.Router();

const analyzer = new LinkAnalyzer();

router.post('/analyze-link', async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const result = await analyzer.analyze(url);

    res.json(result);
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;