import { ApiGatewayManagementApiClient, PostToConnectionCommand } from "@aws-sdk/client-apigatewaymanagementapi";

export const handler = async (event) => {
    const client = new ApiGatewayManagementApiClient({
        endpoint: `https://${event.requestContext.domainName}/${event.requestContext.stage}`
    });

    const connectionId = event.requestContext.connectionId;

    const body = JSON.parse(event.body);

    const sender = body.sender || "User";
    const message = body.message;

    await client.send(new PostToConnectionCommand({
        ConnectionId: connectionId,
        Data: JSON.stringify({
            sender,
            content: message
        })
    }));

    return { statusCode: 200 };
};