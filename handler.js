const AWS = require("aws-sdk");

const dynamo = new AWS.DynamoDB.DocumentClient();

const CONNECTIONS_TABLE = "connections";
const MESSAGES_TABLE = "chat-messages";

// ================= CONNECT / DISCONNECT =================
exports.connectionHandler = async (event) => {
  const connectionId = event.requestContext.connectionId;
  const routeKey = event.requestContext.routeKey;

  try {
    if (routeKey === "$connect") {
      await dynamo.put({
        TableName: CONNECTIONS_TABLE,
        Item: { connectionId }
      }).promise();

      console.log("Connected:", connectionId);
      return { statusCode: 200 };
    }

    if (routeKey === "$disconnect") {
      await dynamo.delete({
        TableName: CONNECTIONS_TABLE,
        Key: { connectionId }
      }).promise();

      console.log("Disconnected:", connectionId);
      return { statusCode: 200 };
    }

    return { statusCode: 400 };

  } catch (err) {
    console.error("Connection error:", err);
    return { statusCode: 500 };
  }
};


// ================= SEND MESSAGE =================
exports.sendMessage = async (event) => {
  const connectionId = event.requestContext.connectionId;
  const endpoint = event.requestContext.domainName + "/" + event.requestContext.stage;

  const apigw = new AWS.ApiGatewayManagementApi({
    endpoint: endpoint
  });

  let body = {};
  try {
    body = JSON.parse(event.body);
  } catch (e) {
    console.log("Invalid JSON");
  }

  const message = body.message;
  const sender = body.sender || "User";

  try {
    // 1. Save message
    await dynamo.put({
      TableName: MESSAGES_TABLE,
      Item: {
        messageId: Date.now().toString(),
        sender: sender,
        content: message,
        timestamp: new Date().toISOString()
      }
    }).promise();

    // 2. Get all connections
    const connections = await dynamo.scan({
      TableName: CONNECTIONS_TABLE
    }).promise();

    // 3. Send message to all users
    const sendMessages = connections.Items.map(async ({ connectionId }) => {
      try {
        await apigw.postToConnection({
          ConnectionId: connectionId,
          Data: JSON.stringify({
            sender: sender,
            content: message
          })
        }).promise();
      } catch (err) {
        console.log("Error sending:", err);
      }
    });

    await Promise.all(sendMessages);

    return { statusCode: 200 };

  } catch (err) {
    console.error("SendMessage Error:", err);
    return { statusCode: 500 };
  }
};