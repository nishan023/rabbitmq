// const amqp = require("amqplib");
import amqp from "amqplib"


const receiveMessage = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "notification_exchange";
    const exchangeType = "topic";
    const queue = "payment_queue";
    const routingKeyPattern="payment.*"

    await channel.assertExchange(exchange, exchangeType, { durable: true });
    await channel.assertQueue(queue, { durable: true });
    await channel.bindQueue(queue, exchange, routingKeyPattern);

    console.log("waiting for messages");

    await channel.consume(queue, (message) => {
      if (message != null) {
        const msg = JSON.parse(message.content);
        channel.ack(message);
        console.log("Received message for payment", msg);
      }
    });
  } catch (error) {
    console.log("Error while receiving message in payment", error);
  }
};

receiveMessage();
