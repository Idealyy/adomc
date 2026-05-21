/**
 * cups.js
 * Route GET /api/cups — retourne la liste brute des tasses mock.
 */

const express = require('express');
const router  = express.Router();
const cups    = require('../data/cups.json');

router.get('/', (_req, res) => {
  res.json(cups);
});

module.exports = router;
