import amqp from "amqplib";

export const sentNotification = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "notification_exchange_fanout";
    const exchangeType = "fanout";

    await channel.assertExchange(exchange, exchangeType, { durable: true });

    const queue = await channel.assertQueue("", { exclusive: true }); // connection banda vayo bahen queue pani banda hunxa exclusive true
    console.log("waiting for messages", queue);
    await channel.bindQueue(queue.queue, exchange, "");

    await channel.consume(queue.queue, (message) => {
      if (message !== null) {
        const msg = JSON.parse(message.content.toString());
        channel.ack(message);
        console.log("Push notification send:", msg.name);
      }
    });
  } catch (error) {
    console.log("messange cannot be sent", error);
  }
};

sentNotification();
