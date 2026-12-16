# 🧬 Provenance monitoring

[Data Provenance](../02-nifi-basics/data-provenance.md) in the UI is great for investigating one FlowFile, but it's **kept only for a limited time**. If you need long‑term auditing ("did record X reach the destination last month?") or dashboards on provenance, ship the events out 📤.

## 🛠️ How

The `SiteToSiteProvenanceReportingTask` sends provenance events (as JSON records) to a NiFi input port, where a flow can filter them and write them anywhere: Elasticsearch, Kafka, S3...

```mermaid
flowchart LR
    RT[📡 SiteToSiteProvenance<br/>ReportingTask] -->|site-to-site| IP[📥 Input Port<br/>provenance-in]
    IP --> F[🔍 QueryRecord<br/>keep SEND / DROP / EXPIRE]
    F --> E[(🔎 Elasticsearch<br/>provenance-*)]
```

<!-- TODO(sierra): document whether provenance export is offered on NaaS (reporting tasks are managed by the platform team), and the request process. -->

## 🎯 What to keep

Provenance is **very** chatty. Keep only what you need:

| Event | Why keep it |
|---|---|
| `RECEIVE` | Proof that data **entered** |
| `SEND` | Proof that data **left** ✅ |
| `DROP` | Data that ended (normal at the end of a flow, suspicious elsewhere) |
| `EXPIRE` | 🚨 Data **lost** to FlowFile expiration |

Example `QueryRecord` SQL:
```sql
SELECT eventType, timestampMillis, componentName, entityId, details,
       updatedAttributes['filename'] AS filename
FROM FLOWFILE
WHERE eventType IN ('RECEIVE', 'SEND', 'EXPIRE')
```

## 💡 Tips

- 🏷️ Add a business key as an attribute early in the flow (`order.id`), so you can search events by it later.
- 🚨 Alert on any `EXPIRE` event in production: it means data was deleted by an expiration setting.
