// This router handles all /animeiscool/...

const express = require('express');
const router = express.Router();
const path = require('path');

const pages = [
  { "slug": "aot", "file": "level5-aot.html"},
]

// Redirect /animeiscool to /animeiscool/aot
router.get('/', (req, res, next) => {
  res.redirect(302, '/animeiscool/aot')
})

// Return page if exist. If doesn't - skip
router.get('/:slug', (req, res, next) => {
  const slug = req.params.slug;
  const page = pages.find(p => p.slug === slug);

  if (!page) return next(); // no level? - 404

  res.sendFile(path.join(__dirname, '..', 'private', 'pages', page.file));
});


module.exports = router;