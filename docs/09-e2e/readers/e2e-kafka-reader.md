# 📨 E2E Kafka Reader

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Consumes messages from a Kafka topic.

## 🎯 When to use it

- Your data is published to Kafka

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Kafka cluster | Bootstrap servers / cluster name |
| Topic(s) | One or more topics, or a pattern |
| Consumer group | Group ID |
| Start from | Earliest / latest (first run only) |
| Headers to keep (optional) | e.g. `traceparent` |

## ⚙️ Under the hood (NiFi 2)

`ConsumeKafka` + `Kafka3ConnectionService`. See [Read from Kafka](../../08-flows/readers/read-from-kafka.md).

## 🔄 NiFi 2 impact for you

✅ No change for you: the consumer group is kept, so there's no re‑read and no gap.

⬅️ Back to [E2E home](../README.md)
