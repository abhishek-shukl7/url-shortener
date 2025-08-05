const { createClient } = require('redis');
const client = createClient({ url: process.env.REDIS_URL });

client.on('error', (err) => console.error('Redis Error:', err));

client.connect();

exports.setCache = async (key, value, ttlSeconds = 86400) => {
  await client.set(key, value, { EX: ttlSeconds });
};

exports.getCache = async (key) => {
  return await client.get(key);
};
