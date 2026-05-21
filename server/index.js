/**
 * index.js
 * Point d'entrée du serveur Express pour Cup Comparator.
 * Expose les routes /api/cups et /api/compute sur le port 3001.
 */

const express = require('express');
const cors    = require('cors');

const cupsRouter    = require('./routes/cups');
const computeRouter = require('./routes/compute');

const app  = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/cups',    cupsRouter);
app.use('/api/compute', computeRouter);

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`[Cup Comparator API] Serveur démarré sur http://localhost:${PORT}`);
});
