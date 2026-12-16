# 📨 Write to Kafka

Publish messages to Kafka with `PublishKafka` and a shared `Kafka3ConnectionService` 📣.

```mermaid
flowchart LR
    A[FlowFiles] --> P[PublishKafka<br/>topic = orders-out]
    S[🔌 Kafka3ConnectionService] -.-> P
    P -->|success| OK[✅]
    P -->|failure| R[Retry / DLQ]
```

## 1️⃣ `Kafka3ConnectionService`

Same as for reading: see [Read from Kafka ➡️ controller services](../readers/read-from-kafka.md#1️⃣-controller-services). You can share **one** service between consumers and publishers of the same cluster ♻️.

## 2️⃣ `PublishKafka`

| Property | Value | Notes |
|---|---|---|
| `Kafka Connection Service` | your service | |
| `Topic Name` | `orders-out` or `orders-${region}` | Expression Language allowed |
| `acks` | `all` ✅ | `1` = leader only, `0` = fire & forget |
| `Transactions Enabled` | `true` (default) | Needs `Transactional ID` ACLs; set `false` if not granted |
| `Transactional ID Prefix` | `my-team-orders-` | Optional, matches ACL prefixes |
| `Failure Strategy` | `Route to Failure` / `Rollback` | `Rollback` keeps order by retrying in place |
| `compression.type` | `none` / `gzip` / `snappy` / `lz4` / `zstd` | |
| `max.request.size` | `1 MB` | Raise for bigger messages (and on the broker!) |
| `Kafka Key` | `${order.id}` | Same key ➡️ same partition ➡️ ordering per key ✅ |
| `FlowFile Attribute Header Pattern` | `traceparent\|tracestate\|source\..*` | Attributes ➡️ Kafka headers |
| `partitioner.class` | default | Round robin or by key |

### One FlowFile = many messages

| Want | Set |
|---|---|
| One message per **line** | `Message Demarcator` = `\n` |
| One message per **record** ✅ | `Record Reader` + `Record Writer` |
| Key from a record field | `Message Key Field` = `orderId` (with records) |
| Send key/value/headers from a wrapper record | `Publish Strategy` = `USE_WRAPPER` |

## 🔄 Coming from NiFi 1?

`PublishKafka_2_6` / `PublishKafkaRecord_2_6` ➡️ `PublishKafka`. Property mapping: [Kafka migration](../../01-migration/kafka-migration.md#-step-3-replace-the-publisher).

⚠️ `Transactions Enabled` is **on** by default in NiFi 2. If your producer user has no transactional ACLs you'll see `TransactionalIdAuthorizationException`.

## 🧯 Troubleshooting

| Error | Fix |
|---|---|
| `TransactionalIdAuthorizationException` | `Transactions Enabled` = `false` or request the ACL |
| `RecordTooLargeException` | Raise `max.request.size` (+ topic `max.message.bytes`) or split |
| `TopicAuthorizationException` | Write ACL on the topic |
| `TimeoutException: Expiring N record(s)` | Brokers slow/unreachable; check network, raise `max.block.ms` / `ack.wait.time` on the service |
