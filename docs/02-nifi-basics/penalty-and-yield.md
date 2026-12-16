# ⏸️ Penalty & Yield

Two settings in every processor's **Settings** tab that control **what happens when things go wrong**. Understanding them saves you from flooding a broken system with retries 🌊.

![Processor settings tab](../assets/screenshots/ui-processor-settings-tab.png)

## 🟥 Penalty: "this FlowFile has a problem"

When a processor **penalizes** a FlowFile (for example `PutSFTP` failed to write *that* file), the FlowFile is sent to its relationship but **won't be processed by the next processor** until the **Penalty Duration** has passed (default `30 sec`).

The processor keeps working on **other** FlowFiles in the meantime ✅.

```mermaid
sequenceDiagram
    participant Q as Queue
    participant P as PutSFTP
    Q->>P: file-1
    P-->>Q: ❌ failure (penalized 30s)
    Q->>P: file-2 ✅
    Q->>P: file-3 ✅
    Note over Q: 30 seconds later
    Q->>P: file-1 (retry)
```

**Use it for:** problems specific to one FlowFile (bad data, a file that already exists).

## 🟨 Yield: "the destination has a problem"

When a processor **yields**, the **whole processor** pauses for the **Yield Duration** (default `1 sec`), because something outside is broken (the database is down, Kafka is unreachable). No point hammering it 🔨.

**Use it for:** problems that affect every FlowFile.

## 🆚 Side by side

| | Penalty | Yield |
|---|---|---|
| Who waits? | One **FlowFile** | The whole **processor** |
| Typical cause | Bad data / one file | External system down |
| Setting | `Penalty Duration` | `Yield Duration` |
| Who decides? | The processor's code | The processor's code |

## 🔁 Retry relationships (NiFi 1.16+ and NiFi 2)

In the **Relationships** tab you can mark a relationship (e.g. `failure`) as **retry**: NiFi keeps the FlowFile in the processor and tries again with a **back‑off** (Penalize or Yield) up to a number of attempts, before routing it.

![Relationships tab](../assets/screenshots/ui-processor-relationships-tab.png)

For more control (counting attempts, sending to an error flow after N tries) use `RetryFlowFile`, see [Retry attempts](../07-logics/retry-attempts.md).

## 💡 Tips

- ⏳ For flaky external systems, raise the **Penalty Duration** (e.g. `1 min`) on the failure path to avoid tight retry loops.
- 👀 A processor that's constantly yielding shows bulletins and low throughput: check the [Bulletin Board](../04-monitoring/what-is-a-bulletin.md).
