# 🚦 Backpressure

Every connection (queue) has two limits. When a queue reaches either of them, NiFi **stops scheduling the processor that feeds it**. That's **backpressure**: a safety valve that keeps a slow destination from flooding NiFi 🌊🛑.

| Limit | Default | Where |
|---|---|---|
| **Back Pressure Object Threshold** | `10000` FlowFiles | Connection ➡️ Configure ➡️ Settings |
| **Back Pressure Data Size Threshold** | `1 GB` | Same place |

![Connection settings](../../assets/screenshots/ui-connection-settings.png)

## 👀 How do I recognize it?

- The queue's bar turns **orange → red** 🟧🟥
- The upstream processor is running but **does nothing** (no tasks)
- Metric `nifi_percent_used_count` near `100`, `nifi_backpressure_enabled = 1`

## 🧭 Diagnose: who's the bottleneck?

Follow the full queues **downstream**. The bottleneck is the **first processor after the last full queue** 🎯.

```mermaid
flowchart LR
    A[Source] --> Q1[(🟥 full)] --> B[Transform] --> Q2[(🟥 full)] --> C[PutElastic 🐢] --> Q3[(🟩 empty)] --> D[Log]
    style C fill:#ffd6d6
```

Then ask:

| Question | Fix |
|---|---|
| Is it **stopped / invalid / disabled**? | Start / fix it |
| Does it have **bulletins**? | The destination may be failing, see [bulletin errors](bulletin-errors.md) |
| Is the **destination slow**? | Talk to its owner, batch more (bigger `Batch Size`), or use a record‑based processor |
| Is it **CPU‑bound** with 1 concurrent task? | Raise **Concurrent Tasks** (Scheduling tab) step by step: 2, 4, 8 |
| Is **one node** doing all the work? | [Load balance](load-balancing-flowfiles.md) the queue |
| Are FlowFiles **penalized** and retrying forever? | Check the retry loop, see [Retry attempts](../../07-logics/retry-attempts.md) |

## ⚠️ Don't just raise the thresholds

Raising thresholds hides the problem and moves it to the **disk and heap** 💽🧠. Do it only if you have a real burst pattern (e.g. a big hourly batch) and you checked the [content repository](content-pvc-utilization-high.md) has room.

## 🗑️ Emptying a queue

Right‑click the connection ➡️ **Empty queue**. ⚠️ **This deletes data permanently.** Consider **List queue** first to see what's inside.

## 🧪 FlowFile expiration

The same Settings tab has **FlowFile Expiration**. If set (e.g. `1 hour`), FlowFiles older than that are **deleted** from the queue. Default `0 sec` = never. Use it only where losing old data is acceptable, and [monitor `EXPIRE` events](../../04-monitoring/provenance-monitoring.md).
