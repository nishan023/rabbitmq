import amqp from "amqplib";

const sendMessage = async () => {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const exchange = "my_delayed_exchange";
  const queue = "final_queue";

  await channel.assertExchange(exchange, "x-delayed-message", {
    durable: true,
    arguments: { "x-delayed-type": "direct" },
  });

  await channel.assertQueue(queue, { durable: true });

  await channel.bindQueue(queue, exchange, "");

  const msg = { text: "Hello after delay!" };
  const delay = 5000; // 5 seconds delayed

  channel.publish(exchange, "", Buffer.from(JSON.stringify(msg)), {
    headers: { "x-delay": delay },
  });

  console.log(`Message sent with ${delay} ms delay.`);

  setTimeout(() => {
    connection.close();
  }, 1000);
};

sendMessage();
