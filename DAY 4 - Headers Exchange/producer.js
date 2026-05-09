import amqp from "amqplib";

const sentNotification = async (headers, message) => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "header_exchange";
    const exchangeType = "headers";

    await channel.assertExchange(exchange, exchangeType, { durable: true });

    channel.publish(exchange, "", Buffer.from(JSON.stringify(message)), {
      persistent: true,
      headers,
    });

    console.log("Message sent with headers:", headers);
    setTimeout(() => {
      connection.close();
    }, 5000);
  } catch (error) {
    console.log("Error while sending message", error);
  }
};

sentNotification(
  { "x-match": "all", notification_type: "new_video", content_type: "video" },
  "New Video just uploaded"
);

sentNotification(
  { "x-match": "all", notification_type: "new_vlog", content_type: "vlog" },
  "New vlog just uploaded"
);

sentNotification(
  { "x-match": "any", notification_type: "new_like", content_type: "like" },
  "Someone liked your comment"
);

sentNotification(
  {
    "x-match": "any",
    notification_type: "new_comment",
    content_type: "comment",
  },
  "Someone replied to your comment"
);
