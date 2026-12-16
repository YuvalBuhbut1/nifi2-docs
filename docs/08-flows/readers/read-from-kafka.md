# 📨 Read from Kafka

Consume messages from Kafka topics with `ConsumeKafka` and a shared `Kafka3ConnectionService` 🎧.

```mermaid
flowchart LR
    K[(📨 Kafka topic<br/>orders-events)] --> C[ConsumeKafka<br/>runs on all nodes]
    S[🔌 Kafka3ConnectionService] -.-> C
    C -->|success| P[Process...]
```

## 1️⃣ Controller services

**`Kafka3ConnectionService`**

![Kafka3ConnectionService](../../assets/screenshots/ui-kafka3-connection-service.png)

| Property | Value |
|---|---|
| `bootstrap.servers` | `#{kafka.bootstrap.servers}` |
| `security.protocol` | `SASL_SSL` / `SSL` / `PLAINTEXT` |
| `sasl.mechanism` | `SCRAM-SHA-512` / `PLAIN` / `GSSAPI` (Kerberos) / `OAUTHBEARER` |
| `sasl.username` / `sasl.password` | `#{kafka.user}` / `#{kafka.password}` 🔒 (for PLAIN / SCRAM) |
| `kerberos-user-service` | `KerberosKeytabUserService` (for GSSAPI) |
| `SSL Context Service` | `StandardSSLContextService` with the Kafka CA in the truststore |

## 2️⃣ `ConsumeKafka`

| Property | Value | Notes |
|---|---|---|
| `Kafka Connection Service` | the service above | |
| `Group ID` | `my-team.orders-consumer` | One group per flow. Same group on all nodes = they **share** partitions ✅ |
| `Topic Format` | `names` / `pattern` | |
| `Topics` | `orders-events` (comma‑separated) or a regex | |
| `auto.offset.reset` | `latest` / `earliest` | Only used when the group has **no** committed offset yet |
| `Processing Strategy` | `FLOW_FILE` / `DEMARCATOR` / `RECORD` | See below 👇 |
| `Header Name Pattern` | `traceparent\|tracestate` | Kafka headers ➡️ attributes |
| `Commit Offsets` | `true` | |
| `Max Uncommitted Time` | `100 millis` | Batch window |

### Processing Strategy

| Strategy | Output | Use when |
|---|---|---|
| `FLOW_FILE` | 1 message = 1 FlowFile | Low volume, or each message is a "file" |
| `DEMARCATOR` | Many messages per FlowFile, separated by `Message Demarcator` (e.g. `\n`) | High volume of text/JSON lines |
| `RECORD` ✅ | Many messages parsed as **records** (set `Record Reader` / `Record Writer`) | High volume structured data. Best performance 🚀 |

With `RECORD`, `Output Strategy` = `USE_WRAPPER` gives you each record as `{key, value, headers, metadata}`, handy when you need the key or offset.

## 🏷️ Attributes you get

`kafka.topic`, `kafka.partition`, `kafka.offset`, `kafka.max.offset`, `kafka.key`, `kafka.timestamp`, `kafka.count` (number of messages), `kafka.tombstone`, `record.count` (RECORD strategy), plus your headers.

## ⚙️ Scheduling tips

- Run on **all nodes**; `Concurrent Tasks` ≤ number of partitions ÷ number of nodes.
- Partitions are the unit of parallelism: 6 partitions = at most 6 active consumers in the group.

## 💡 Good to know

- The **Group ID** decides where you continue reading from. Keep it the same when you rebuild or move a flow, and you continue from the last committed offset.
- Two flows with the same Group ID **share** the topic's partitions, they don't each get a copy. Want a second copy of the data? Use a different Group ID.

## 🧯 Troubleshooting

| Symptom | Fix |
|---|---|
| Nothing consumed, no errors | Offsets at the end (`latest`) and no new messages, or another consumer in the same group owns the partitions |
| `TopicAuthorizationException` / `GroupAuthorizationException` | ACLs, ask the Kafka owners |
| Lag keeps growing | More partitions / concurrent tasks, `RECORD` strategy, check downstream [backpressure](../../06-cheat-sheet/common-difficulties/backpressure.md) |
| Duplicates after restart | Normal "at‑least‑once" behavior. Make the destination idempotent (upsert by key) |
