# 🐇 E2E RabbitMQ Writer

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Publishes messages to a **RabbitMQ** exchange.

## 🎯 When to use it

- Downstream consumers read from RabbitMQ

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Broker(s) & virtual host | Where to publish |
| Exchange & routing key | e.g. `orders.x` / `order.new` |
| Delivery guarantee | At most once / at least once |

## ⚙️ Under the hood (NiFi 2)

`PublishAMQP`. See [Write to RabbitMQ](../../08-flows/writers/write-to-rabbitmq.md).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
