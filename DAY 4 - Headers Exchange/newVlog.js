import amqp from "amqplib";

const consumeVlogNotification = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "header_exchange";

    await channel.assertExchange(exchange, "headers", { durable: true });
    const queue = await channel.assertQueue("", { exclusive: true });

    await channel.bindQueue(queue.queue, exchange, "", {
      "x-match": "all",
      notification_type: "new_vlog",
      content_type: "vlog",
    });

    console.log("Waiting for new vlog notifications...");

    await channel.consume(queue.queue, (msg) => {
      if (msg !== null) {
        console.log("Vlog Notification Received:", msg.content.toString());
        channel.ack(msg);
      }
    });
  } catch (err) {
    console.error("Error in vlog notification consumer:", err);
  }
};

consumeVlogNotification();
