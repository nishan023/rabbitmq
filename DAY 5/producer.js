import amqp from "amqplib";

const sentMessage = async () => {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();
  const exchange = "priority_exchange";
  const exchangeType = "direct";
  const queue = "priority_queue";
  const routingKey = "priority_key";

  // Delete the queue if it already exists
  await channel.deleteQueue(queue).catch((error) => {
    console.log("Queue doesn't exist, no need to delete:", error.message);
  });

  // Declare the exchange and queue with priority
  await channel.assertExchange(exchange, exchangeType, { durable: true });
  await channel.assertQueue(queue, {
    durable: true,
    arguments: {
      "x-max-priority": 10, // Set max priority to 10
    },
  });

  // Bind the queue to the exchange
  await channel.bindQueue(queue, exchange, routingKey);

  // Prepare messages with different priority
  const data = [
    { msg: "hello low", priority: 1 },
    { msg: "hello high", priority: 6 },
    { msg: "hello mid", priority: 4 },
  ];

  // Publish messages with different priorities
  data.forEach((msg) => {
    channel.publish(exchange, routingKey, Buffer.from(msg.msg), {
      priority: msg.priority,
    });
  });

  console.log("All messages sent");

  // Close the connection after a delay
  setTimeout(() => {
    connection.close();
  }, 5000);
};

sentMessage();
