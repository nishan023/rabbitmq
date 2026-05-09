import amqp from "amqplib";

const consumeVideoNotification = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "header_exchange";

    await channel.assertExchange(exchange, "headers", { durable: true });
    const queue = await channel.assertQueue("", { exclusive: true });

    await channel.bindQueue(queue.queue, exchange, "", {
      "x-match": "all",
      notification_type: "new_video",
      content_type: "video",
    });

    console.log("Waiting for new video notifications...");

    await channel.consume(queue.queue, (msg) => {
      if (msg !== null) {
        console.log("Video Notification Received:", msg.content.toString());
        channel.ack(msg);
      }
    });
  } catch (err) {
    console.error("Error in video notification consumer:", err);
  }
};

consumeVideoNotification();
