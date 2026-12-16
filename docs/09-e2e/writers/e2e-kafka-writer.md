# 📨 E2E Kafka Writer

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Publishes your data to a **Kafka topic**.

## 🎯 When to use it

- Downstream consumers read from Kafka

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Kafka cluster & topic | Where to publish |
| Message key (optional) | e.g. an ID field, for ordering per key |
| Headers (optional) | Attributes to send as Kafka headers |

## ⚙️ Under the hood (NiFi 2)

`PublishKafka` + `Kafka3ConnectionService`. See [Write to Kafka](../../08-flows/writers/write-to-kafka.md).

## 🔄 NiFi 2 impact for you

⚠️ NiFi 2 publishes with **transactions** by default. If the E2E producer user lacks transactional ACLs on your cluster, we turn transactions off; tell us if your consumers rely on `read_committed`.

⬅️ Back to [E2E home](../README.md)
