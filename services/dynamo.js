const { DynamoDBClient, PutItemCommand, GetItemCommand , UpdateItemCommand} = require('@aws-sdk/client-dynamodb');

const client = new DynamoDBClient({ region: process.env.AWS_REGION });
const TABLE_NAME = process.env.DYNAMO_TABLE;

exports.saveURL = async (shortCode, originalUrl) => {
  const params = {
    TableName: TABLE_NAME,
    Item: {
      shortCode: { S: shortCode },
      originalUrl: { S: originalUrl },
      createdAt: { S: new Date().toISOString() },
      expiresAt: { N: (Math.floor(Date.now() / 1000) + 10 * 365 * 24 * 60 * 60).toString() }, // 10 years
      clicks: { N: '0' }
    }
  };

  await client.send(new PutItemCommand(params));
};

exports.getURL = async (shortCode) => {
  const params = {
    TableName: TABLE_NAME,
    Key: {
      shortCode: { S: shortCode }
    }
  };

  const result = await client.send(new GetItemCommand(params));
  return result.Item ? result.Item.originalUrl.S : null;
};

exports.incrementClicks = async (shortCode, increment = 1) => {
  const params = {
    TableName: process.env.DYNAMO_TABLE,
    Key: {
      shortCode: { S: shortCode }
    },
    UpdateExpression: 'SET clicks = if_not_exists(clicks, :zero) + :inc',
    ExpressionAttributeValues: {
      ':inc': { N: increment.toString() },
      ':zero': { N: '0' }
    }
  };

  await client.send(new UpdateItemCommand(params));
};