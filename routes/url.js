const express = require('express');
const router = express.Router();
const { nanoid } = require('nanoid');
const { setCache, getCache } = require('../services/redis');
const { saveURL, getURL , incrementClicks} = require('../services/dynamo');
const { sendClickMessage } = require('../services/sqs');

const BASE_URL = process.env.BASE_URL;

// POST /shorten
router.post('/shorten', async (req, res) => {
  const { originalUrl } = req.body;
  if (!originalUrl) return res.status(400).json({ error: 'originalUrl is required' });

  const shortCode = nanoid(7);
  const shortUrl = `${BASE_URL}/${shortCode}`;

  await saveURL(shortCode, originalUrl);
  await setCache(shortCode, originalUrl);

  res.json({ shortUrl });
});


router.get('/:code', async (req, res) => {
  const { code } = req.params;

  let originalUrl = await getCache(code);
  if (!originalUrl) {
    originalUrl = await getURL(code);
    if (!originalUrl) return res.status(404).send('URL not found');
    await setCache(code, originalUrl);
  }

  await sendClickMessage(code);
  res.redirect(originalUrl);
});

module.exports = router;
