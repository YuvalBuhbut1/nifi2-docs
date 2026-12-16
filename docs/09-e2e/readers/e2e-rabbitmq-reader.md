# 🐇 E2E RabbitMQ Reader

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Consumes messages from a RabbitMQ queue.

## 🎯 When to use it

- Your data is published to RabbitMQ

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Broker(s) & virtual host | Where the queue lives |
| Queue | Queue name |
| Credentials | Provided through the E2E request process |

## ⚙️ Under the hood (NiFi 2)

`ConsumeAMQP`. See [Read from RabbitMQ](../../08-flows/readers/read-from-rabbitmq.md).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
