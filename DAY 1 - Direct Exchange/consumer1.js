import amqp from "amqplib";

const receiveMessage = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    await channel.assertQueue("mail_queue", { durable: false });

    await channel.consume("mail_queue", (message) => {
      if (message !== null) {
        const msg = JSON.parse(message.content);
        console.log("Received message:", msg);
        channel.ack(message); // Acknowledge the message
      }
    });

    console.log("Waiting for messages in the queue...");
  } catch (error) {
    console.log("Error in receiving message:", error);
  }
};
receiveMessage();
