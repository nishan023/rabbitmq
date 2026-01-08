import amqp from "amqplib";

const consumeLikeCommentNotification = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "header_exchange";

    await channel.assertExchange(exchange, "headers", { durable: true });
    const queue = await channel.assertQueue("", { exclusive: true });

    await channel.bindQueue(queue.queue, exchange, "", {
      "x-match": "any",
      notification_type: "new_like",
      content_type: "like",
    });

    await channel.bindQueue(queue.queue, exchange, "", {
      "x-match": "any",
      notification_type: "new_comment",
      content_type: "comment",
    });

    console.log("Waiting for new like/comment notifications...");

    await channel.consume(queue.queue, (msg) => {
      if (msg !== null) {
        const messages = JSON.parse(msg.content.toString());
        console.log("Like/Comment Notification Received:", messages);
        channel.ack(msg);
      }
    });
  } catch (err) {
    console.error("Error in like/comment notification consumer:", err);
  }
};

consumeLikeCommentNotification();
