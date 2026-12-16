# 📨🪣 Read from Kafka‑S3

The **claim‑check** pattern: big files are stored in **S3**, and a small **Kafka event** tells you where. NiFi consumes the event and fetches the object 🎟️➡️📦.

```mermaid
flowchart LR
    K[(📨 Kafka<br/>s3-events)] --> C[ConsumeKafka]
    C --> E[EvaluateJsonPath<br/>s3.bucket, s3.key]
    E -->|⚖️ round robin| F["FetchS3Object<br/>Bucket = ${s3.bucket}<br/>Object Key = ${s3.key}"]
    F -->|success| P[Process...]
    F -->|failure| R[Retry / DLQ]
```

## 📨 The event

Example event on the topic:
```json
{ "bucket": "orders-archive", "key": "2026/12/16/orders-1001.json", "size": 5242880 }
```

## ⚙️ Configuration

1. **`ConsumeKafka`**: see [Read from Kafka](read-from-kafka.md). `Processing Strategy` = `FLOW_FILE` (one event = one object).
2. **`EvaluateJsonPath`**: `Destination` = `flowfile-attribute`, ➕ `s3.bucket` = `$.bucket`, ➕ `s3.key` = `$.key`.
3. **Connection** to `FetchS3Object`: load balance **round robin** ⚖️.
4. **`FetchS3Object`**:

| Property | Value |
|---|---|
| `Bucket` | `${s3.bucket}` |
| `Object Key` | `${s3.key}` |
| `Region` / `Custom Region` | Your region (for on‑prem S3 use `Custom Region` if needed) |
| `AWS Credentials Provider Service` | `AWSCredentialsProviderControllerService` |
| `Endpoint Override URL` | `https://s3.internal.example` (on‑prem S3) |
| `Use Path Style Access` | `true` for most on‑prem S3 |
| `SSL Context Service` | If the S3 endpoint uses an internal CA |

The FlowFile's **content is replaced** with the object, and all attributes from the event are kept ✅.

## 🔄 Coming from NiFi 1?

- Kafka: see [Kafka migration](../../01-migration/kafka-migration.md).
- S3: AWS credentials are configured only through the `AWSCredentialsProviderControllerService`: the processors no longer have their own Access Key / Secret Key properties.

## 🧯 Troubleshooting

| Symptom | Fix |
|---|---|
| `NoSuchKey` / 404 | The event points to a key that doesn't exist (yet). Retry with a delay ([Retry attempts](../../07-logics/retry-attempts.md)) |
| `AccessDenied` / 403 | Credentials lack `s3:GetObject` on that bucket |
| `UnknownHostException <bucket>.s3...` | Set `Use Path Style Access` = `true` for on‑prem S3 |

📖 See also: [Read from S3](read-from-s3.md) · [Write to Kafka‑S3](../writers/write-to-kafka-s3.md)
