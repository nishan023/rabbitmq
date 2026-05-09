import amqp from "amqplib";

const receiveMessage = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const queue = "priority_queue";

    // Ensure the queue is declared with the 'x-max-priority' argument.
    await channel.assertQueue(queue, {
      durable: true,
      arguments: {
        "x-max-priority": 10,
      },
    });

    // Consume the message from the queue
    await channel.consume(queue, (message) => {
      if (message !== null) {
        const msg = message.content.toString(); // Message is sent as a string
        console.log("Received message:", msg);
        channel.ack(message); // Acknowledge the message after processing
      }
    });

    console.log("Waiting for messages in the queue...");
  } catch (error) {
    console.log("Error in receiving message:", error);
  }
};

receiveMessage();
