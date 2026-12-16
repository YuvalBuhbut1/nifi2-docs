# 📨🪣 E2E GetS3ByKafkaEvent

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Listens to a **Kafka topic** for events that point to **S3 objects**, and fetches each object.

## 🎯 When to use it

- A producer stores big files in S3 and announces them on Kafka (claim‑check pattern)

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Kafka cluster & topic | Where the events are |
| Consumer group | Your E2E consumer group |
| Event fields | Which JSON fields hold the bucket and key |
| S3 endpoint & credentials | Provided through the E2E request process |

## ⚙️ Under the hood (NiFi 2)

`ConsumeKafka` + `Kafka3ConnectionService` ➡️ `EvaluateJsonPath` ➡️ `FetchS3Object`. See [Read from Kafka‑S3](../../08-flows/readers/read-from-kafka-s3.md).

## 🔄 NiFi 2 impact for you

✅ No change for you. Behind the scenes the Kafka processors were replaced by the NiFi 2 `ConsumeKafka`; your **consumer group** stays the same, so consumption continues from the same offsets.

⬅️ Back to [E2E home](../README.md)
