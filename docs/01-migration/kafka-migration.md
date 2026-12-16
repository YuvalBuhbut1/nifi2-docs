# 📨 Kafka migration

NiFi 2 replaces all the version‑specific Kafka processors (`ConsumeKafka_2_6`, `PublishKafkaRecord_2_6`...) with just **two processors** and one **controller service**:

```mermaid
flowchart LR
    S[🔌 Kafka3ConnectionService<br/>brokers, security, SASL/SSL]
    C[ConsumeKafka] -.uses.-> S
    P[PublishKafka] -.uses.-> S
```

| NiFi 1 | NiFi 2 |
|---|---|
| `ConsumeKafka_2_6` | `ConsumeKafka`, **Processing Strategy** = `FLOW_FILE` (one message per FlowFile) or `DEMARCATOR` (many messages per FlowFile) |
| `ConsumeKafkaRecord_2_6` | `ConsumeKafka`, **Processing Strategy** = `RECORD` |
| `PublishKafka_2_6` | `PublishKafka` (no Record Reader) |
| `PublishKafkaRecord_2_6` | `PublishKafka` with **Record Reader** + **Record Writer** |
| Broker / security properties on every processor | Once, on `Kafka3ConnectionService` 🙌 |

## 🔌 Step 1: create the connection service

Right‑click your process group ➡️ **Controller Services** ➡️ ➕ ➡️ `Kafka3ConnectionService`.

![Kafka3ConnectionService properties](../assets/screenshots/ui-kafka3-connection-service.png)

| Property | Value | Notes |
|---|---|---|
| `bootstrap.servers` | `#{kafka.bootstrap.servers}` | Comma‑separated `host:port` |
| `security.protocol` | `SSL` / `SASL_SSL` / `PLAINTEXT` | Default is `SSL` |
| `sasl.mechanism` | `GSSAPI` / `PLAIN` / `SCRAM-SHA-512`... | Only for `SASL_*` |
| `kerberos-user-service` | `KerberosKeytabUserService` | Only for `GSSAPI` |
| `SSL Context Service` | `StandardSSLContextService` | For `SSL` / `SASL_SSL` |
| `isolation.level` | `read_committed` | Default |

## 📥 Step 2: replace the consumer

| `ConsumeKafka_2_6` property | `ConsumeKafka` property |
|---|---|
| Kafka Brokers, Security Protocol, SASL... | ➡️ `Kafka Connection Service` |
| Topic Name(s) | `Topics` |
| Topic Name Format | `Topic Format` (`names` / `pattern`) |
| Group ID | `Group ID` |
| Offset Reset | `auto.offset.reset` |
| Message Demarcator | `Message Demarcator` (with Processing Strategy = `DEMARCATOR`) |
| Headers to Add as Attributes (Regex) | `Header Name Pattern` |
| Record Reader / Writer (Record variant) | `Record Reader` / `Record Writer` (with Processing Strategy = `RECORD`) |
| — | `Output Strategy`: `USE_VALUE` (default), `USE_WRAPPER` (key + value + headers + metadata in each record) |

⚠️ **Keep the same `Group ID`** if you want NiFi 2 to continue from the offsets NiFi 1 committed. Use a **new** group ID only if you want to re‑read from `auto.offset.reset`.

## 📤 Step 3: replace the publisher

| `PublishKafka(Record)_2_6` property | `PublishKafka` property |
|---|---|
| Kafka Brokers, Security... | ➡️ `Kafka Connection Service` |
| Topic Name | `Topic Name` |
| Delivery Guarantee | `acks` (`all` / `1` / `0`) |
| Use Transactions | `Transactions Enabled` (default `true`) |
| Kafka Key | `Kafka Key` |
| Message Key Field (Record) | `Message Key Field` |
| Attributes to Send as Headers (Regex) | `FlowFile Attribute Header Pattern` |
| Compression Type | `compression.type` |

> 💡 `Transactions Enabled` is `true` by default. If your Kafka user isn't allowed to use transactions (you'll see `TransactionalIdAuthorizationException`), set it to `false` or ask the Kafka owners for the `Transactional ID` ACL.

## ✅ Checklist
- [ ] One `Kafka3ConnectionService` per Kafka cluster (not per processor)
- [ ] Same `Group ID` as before (unless you want to re‑read)
- [ ] Record processors: Processing Strategy = `RECORD`
- [ ] Transactions: enabled only if ACLs allow it

👉 See it in action: [Read from Kafka](../08-flows/readers/read-from-kafka.md) · [Write to Kafka](../08-flows/writers/write-to-kafka.md)
