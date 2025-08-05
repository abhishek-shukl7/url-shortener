require('dotenv').config();
const { receiveMessages, deleteMessage } = require('../services/sqs');
const { incrementClicks } = require('../services/dynamo');

const processBatch = async () => {
  const data = await receiveMessages();
  if (!data.Messages || data.Messages.length === 0) return;

  for (const msg of data.Messages) {
    const { shortCode, increment } = JSON.parse(msg.Body);
    await incrementClicks(shortCode, increment);
    await deleteMessage(msg.ReceiptHandle);
  }
};

// Run every 5 seconds
setInterval(processBatch, 5000);
