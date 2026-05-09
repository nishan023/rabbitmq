import amqp from "amqplib";

const sendMessage = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "nishan_exchange";
    const exchangeType="direct";
    const routingKey1 = "nishan_routing_key";
    const routingKey2 = "nishan_routing_key2";
    const message = {
      to: "abcd@gmail.com",
      from: "nissandhakal11@gmail.com",
      subject: "Testing RabbitMQ",
      body: "Hello this is a test message",
    };

    const message2 = {
      to: "test@gmail.com",
      from: "test@gmail.com",
      subject: "Testing RabbitMQ2",
      body: "Hello this is a test message2",
      subject: "Testing RabbitMQ2",
    };

    await channel.assertExchange(exchange, exchangeType, { durable: false });
    await channel.assertQueue("mail_queue", { durable: false });
    await channel.assertQueue("mail_queue2", { durable: false });
    await channel.bindQueue("mail_queue", exchange, routingKey1);
    await channel.bindQueue("mail_queue2", exchange, routingKey2);

    channel.publish(
      exchange,
      routingKey1,
      Buffer.from(JSON.stringify(message))
    );

    console.log("Message sent for consumer:", message);
    console.log("Waiting for 5 seconds before closing the connection...");

    setTimeout(() => {
      connection.close();
    }, 5000);
  } catch (error) {
    console.log("Error in sending message:", error);
  }
};

sendMessage();
