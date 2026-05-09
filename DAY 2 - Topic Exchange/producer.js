import amqp from "amqplib";

const sendMessage = async (routingKey, message) => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "notification_exchange";
    const exchangeType = "topic";

    await channel.assertExchange(exchange, exchangeType, { durable: true });

    channel.publish(
      exchange,
      routingKey,
      Buffer.from(JSON.stringify(message)),
      { persistent: true }
    );

    console.log("Message sent to consumer:", message);
    console.log("Waiting for 5 seconds before closing connection...");

    setTimeout(() => {
      connection.close();
    }, 5000);
  } catch (error) {
    console.log("Error while sending message:", message);
    console.error(error);
  }
};

sendMessage("order.placed", { orderId: 123, status: "processed" });
sendMessage("payment.processed", { paymentId: 234, status: "processed" });
