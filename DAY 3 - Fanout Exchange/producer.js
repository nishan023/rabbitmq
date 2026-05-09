import amqp from "amqplib";

export const sentNotification = async (product) => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "notification_exchange_fanout";
    const exchangeType = "fanout";

    await channel.assertExchange(exchange, exchangeType, { durable: true });
    const message=JSON.stringify(product);
    await channel.publish(exchange, "", Buffer.from(message), {
      persistent: true,
    });
    console.log("message sent:",message );
    console.log("Waiting for 5 seconds before closing connection...");
    setTimeout(() => {
      connection.close();
    }, 5000);
  } catch (error) {
    console.log("messange cannot be sent", error);
  }
};

sentNotification({
  id: 12,
  name: "Redmi Note 9",
  price: "40000",
});
