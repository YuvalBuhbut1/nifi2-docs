# 🔁 Retry attempts

External systems fail sometimes 🌩️. A good flow **retries a few times**, then **parks** the data somewhere safe and **alerts**, instead of losing it or retrying forever.

## 🥇 Option 1: built‑in retry (simplest)

In the failing processor ➡️ **Relationships** tab ➡️ tick **retry** on `failure`:

![Relationships tab with retry](../assets/screenshots/ui-processor-relationships-tab.png)

| Setting | Example |
|---|---|
| Number of Retry Attempts | `3` |
| Retry Back Off Policy | `Penalize` (wait per FlowFile) / `Yield` (pause the processor) |
| Retry Maximum Back Off Period | `10 min` |

✅ No extra processors. After the last attempt the FlowFile goes to `failure` as usual.

## 🥈 Option 2: `RetryFlowFile` (more control)

```mermaid
flowchart LR
    S[Source] --> P[PutDatabaseRecord]
    P -->|failure / retry| R[RetryFlowFile<br/>Maximum Retries = 3]
    R -->|retry| P
    R -->|retries_exceeded| E[🅿️ Park: PutFile / Kafka DLQ<br/>+ alert 📣]
    R -->|failure| E
    P -->|success| D[✅ Done]
```

This is exactly the "Troubleshooting Demo" flow:

![Retry flow](../assets/screenshots/ui-troubleshooting-flow.png)

| Property | Value |
|---|---|
| `Retry Attribute` | `flowfile.retries` (the counter attribute) |
| `Maximum Retries` | `3` |
| `Penalize Retries` | `true` ⏳ (uses the processor's Penalty Duration as the wait) |
| `Reuse Mode` | `fail` / `warn` / `reset` (what to do if the FlowFile arrives from a **different** RetryFlowFile with the same attribute) |

Set the **Penalty Duration** of `RetryFlowFile` (Settings tab) to the wait between attempts, e.g. `1 min`.

## 🅿️ Where to park failed data

| Option | Good for |
|---|---|
| A **Kafka DLQ topic** (`orders-dlq`) | Replay later by consuming the topic |
| `PutFile` / `PutS3Object` to an `errors/` folder | Manual inspection |
| A stopped processor ("parking lot") + backpressure alert | Quick and visual, but holds data in NiFi |

Add the error details as attributes before parking (`UpdateAttribute`: `error.step` = `PutDatabaseRecord`, `error.time` = `${now()}`).

## ⚠️ Pitfalls

- ♾️ **Never** loop `failure` straight back into the same processor without a counter: if the error is permanent (bad data), the FlowFile loops forever and can cause a [deadlock](../06-cheat-sheet/common-difficulties/deadlock.md).
- 🧭 Distinguish **retryable** (timeouts, 5xx) from **non‑retryable** errors (4xx, bad data). `InvokeHTTP` already does: `Retry` vs `No Retry` 👍.
