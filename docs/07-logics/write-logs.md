# 📝 Write logs

Logging helps you see what's flowing and why something failed. NiFi 2 gives you two processors: `LogAttribute` and `LogMessage` 🗒️.

| Processor | Logs | Best for |
|---|---|---|
| `LogAttribute` | All (or selected) **attributes**, optionally the **content** | Debugging: "what does this FlowFile look like?" |
| `LogMessage` | A **custom message** you write with Expression Language | Business events: "order 1001 sent to Elastic" |

## 🧾 `LogMessage`

| Property | Value |
|---|---|
| `Log Level` | `info` / `warn` / `error` / `debug` / `trace` |
| `Log Prefix` | `[orders-flow]` |
| `Log Message` | `Order ${order.id} for ${customer.id} failed at ${error.step}: ${error.message}` |

## 🧾 `LogAttribute`

| Property | Value |
|---|---|
| `Log Level` | `info` |
| `Attributes to Log` / `Attributes to Log Regular Expression` | Which attributes (default: all `.*`) |
| `Attributes to Ignore` / `...Regular Expression` | Skip noisy ones |
| `Log Payload` | `false` ⚠️ (`true` logs the **content**: only for small test data!) |
| `Log FlowFile Properties` | `true` (UUID, size, entry date...) |
| `Output Format` | `Line per Attribute` or `Single Line` (easier to search 🔍) |
| `Log Prefix` | `[orders-debug]` |

## 📍 Where do the logs go?

To the NiFi application log (`nifi-app.log`) of the node that processed the FlowFile. Also, a `warn`/`error` log message shows up as a **bulletin** on the processor (if its Bulletin Level allows it) 🔔.

<!-- TODO(sierra): explain how customers search NiFi logs on NaaS (e.g. Kibana index / OpenShift logging) and the retention. -->

## 🧭 Patterns

```mermaid
flowchart LR
    P[PutElasticsearchJson] -->|successful| OK["LogMessage info<br/>Indexed ${order.id}"]
    P -->|failure / errors| U[UpdateAttribute<br/>error.step = PutElastic]
    U --> E["LogMessage error<br/>Failed ${order.id}"]
    E --> D[🅿️ DLQ]
```

## ⚠️ Good practices

- 🔇 Don't log **every** FlowFile at `info` on high‑volume flows: logs fill up fast. Use `LogMessage` on **failures** and summaries.
- 🔐 Never log content or attributes with **personal or secret data**.
- 🧹 Use `LogAttribute` for debugging, then **remove** it (or set its level to `debug`).
- 📊 For counts, prefer [counters](../02-nifi-basics/counters.md) or [metrics](../04-monitoring/metrics-breakdown.md) over logs.
