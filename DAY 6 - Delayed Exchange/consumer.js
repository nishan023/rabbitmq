import amqp from "amqplib";

const receiveMessage = async () => {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const queue = "final_queue";

  await channel.assertQueue(queue, { durable: true });

  console.log("Waiting for delayed messages...");

  await channel.consume(queue, (msg) => {
    if (msg !== null) {
      const content = JSON.parse(msg.content.toString());
      console.log("Received delayed message:", content);
      channel.ack(msg);
    }
  });
};

receiveMessage();
