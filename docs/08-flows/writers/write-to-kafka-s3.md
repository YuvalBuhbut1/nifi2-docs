# 🪣📨 Write to Kafka‑S3

The **claim‑check** pattern, writer side: store the (big) payload in **S3**, then publish a **small Kafka event** that points to it 🎟️. Consumers read the event and fetch the object only if they need it.

```mermaid
flowchart LR
    A[Big FlowFile] --> S["PutS3Object<br/>key = orders/${now():format('yyyy/MM/dd')}/${uuid}.json"]
    S -->|success| J[ReplaceText<br/>content = event JSON]
    J --> K[PublishKafka<br/>topic = orders-s3-events]
    S -->|failure| R[Retry]
```

## ⚙️ Steps

1. **`PutS3Object`**: see [Write to S3](write-to-s3.md). Set `Object Key` to a unique key, e.g. `orders/${now():format('yyyy/MM/dd')}/${uuid}.json`. After success, NiFi adds attributes like `s3.bucket`, `s3.key`, `s3.etag`, `s3.url`.
2. **`ReplaceText`** to build the event:

| Property | Value |
|---|---|
| `Replacement Strategy` | `Always Replace` |
| `Evaluation Mode` | `Entire text` |
| `Replacement Value` | see below |

```json
{"bucket":"${s3.bucket}","key":"${s3.key}","size":${fileSize},"etag":"${s3.etag}","producedAt":"${now():format("yyyy-MM-dd'T'HH:mm:ssXXX")}"}
```

3. **`PublishKafka`**: see [Write to Kafka](write-to-kafka.md). Use `Kafka Key` = `${s3.key}`.

## 💡 Tips

- ✅ Publish the event **only after** `PutS3Object` succeeded, so consumers never get a pointer to a missing object.
- 🔁 If `PublishKafka` fails, retry it; don't re‑upload to S3 (the FlowFile still has the S3 attributes).
- 🧹 Agree on a **retention / lifecycle** policy for the bucket with consumers.

📖 Reading side: [Read from Kafka‑S3](../readers/read-from-kafka-s3.md)
