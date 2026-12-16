# 🆙 E2E and NiFi 2

The central E2E environments are being upgraded to **NiFi 2**. Since you never touch NiFi directly, **we do the migration for you** 🙌. This page tells you what (little) you might notice.

## ✅ What stays the same

- Your **flow definitions** (reader ➡️ logics ➡️ writer) and their behavior
- **Kafka consumer groups**: consumption continues from the same offsets, no re‑reads, no gaps
- **Endpoints** you push to (HTTP listeners, shares, queues)
- **Monitoring** access

## ⚠️ What might need your attention

| If your flow uses... | What to check | Page |
|---|---|---|
| 📬 IBM MQ (reader or writer) | Queue manager version (NiFi 2 uses the MQ 9.3+ Jakarta client) | [WMQ Reader](readers/e2e-wmq-reader.md) · [WMQ Writer](writers/e2e-wmq-writer.md) |
| 📨 Kafka writer | Transactions are on by default in NiFi 2: needs ACLs, or we turn them off | [Kafka Writer](writers/e2e-kafka-writer.md) |
| 🧾 XML with a `<!DOCTYPE>` | DTDs are rejected by default | [Extract Attributes From XML](logics/e2e-extract-attributes-from-xml.md) |
| 🐍 Custom scripts (if we built one for you) | We rewrite Jython/JavaScript scripts in Groovy or Python | [Scripting migration](../01-migration/scripting-migration.md) |
| 🧠 Redis (dedup / cache) | Redis user needs `EVAL` permission | [Redis](../08-flows/writers/write-to-distributed-map-cache-redis.md) |

## 🗓️ Timeline

<!-- TODO(sierra): add the E2E migration dates, the freeze window for new requests, and how customers are notified. -->
We'll notify you before your flows move, and we'll be extra attentive to your monitoring right after 👀.
