const { SQSClient, SendMessageCommand, ReceiveMessageCommand, DeleteMessageCommand } = require('@aws-sdk/client-sqs');

const sqs = new SQSClient({ region: process.env.AWS_REGION });
const QUEUE_URL = process.env.SQS_QUEUE_URL;

// Send click increment message
exports.sendClickMessage = async (shortCode) => {
  const params = {
    QueueUrl: QUEUE_URL,
    MessageBody: JSON.stringify({ shortCode, increment: 1 })
  };
  await sqs.send(new SendMessageCommand(params));
};

// Receive messages from SQS
exports.receiveMessages = async () => {
  const params = {
    QueueUrl: QUEUE_URL,
    MaxNumberOfMessages: 10,
    WaitTimeSeconds: 10
  };
  return await sqs.send(new ReceiveMessageCommand(params));
};

// Delete processed message
exports.deleteMessage = async (receiptHandle) => {
  await sqs.send(new DeleteMessageCommand({
    QueueUrl: QUEUE_URL,
    ReceiptHandle: receiptHandle
  }));
};
