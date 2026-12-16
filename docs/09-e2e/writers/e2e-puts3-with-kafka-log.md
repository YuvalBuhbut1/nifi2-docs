# 🪣📨 E2E PutS3WithKafkaLog

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Writes each item to **S3**, then publishes a **Kafka event** (log) pointing to the new object.

## 🎯 When to use it

- Consumers need to know when a new file lands in S3 (claim‑check pattern)

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Bucket & key pattern | e.g. `orders/${now():format('yyyy/MM/dd')}/${uuid}.json` |
| Kafka cluster & topic | Where to publish the event |
| Event format | Which fields the event contains |

## ⚙️ Under the hood (NiFi 2)

`PutS3Object` ➡️ `ReplaceText` (build the event) ➡️ `PublishKafka`. See [Write to Kafka‑S3](../../08-flows/writers/write-to-kafka-s3.md).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
