// This router handles all /secret/...

const express = require('express');
const router = express.Router();
const path = require('path');

const pages = [
  { "slug": "link", "file": "level3-hold_and_drag.html"},
]

// Return page if exist. If doesn't - skip
router.get('/:slug', (req, res, next) => {
  const slug = req.params.slug;
  const page = pages.find(p => p.slug === slug);

  if (!page) return next(); // no level? - 404

  res.sendFile(path.join(__dirname, '..', 'private', 'pages', page.file));
});


module.exports = router;