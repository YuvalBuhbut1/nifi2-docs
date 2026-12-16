# 🔒 Deadlock

A **deadlock** happens when FlowFiles wait for each other in a loop and **nothing can move**. All queues in the loop are full, every processor is waiting for room downstream 😵‍💫.

## 🔁 The classic: a retry loop with backpressure

```mermaid
flowchart LR
    A[InvokeHTTP] -->|failure| Q1[(🟥 full)]
    Q1 --> R[RetryFlowFile]
    R -->|retry| Q2[(🟥 full)]
    Q2 --> A
    S[Source] --> Q0[(🟥 full)] --> A
```

`InvokeHTTP` can't output to `failure` (full), so it stops. `RetryFlowFile` can't output to `retry` (full), so it stops. Nobody moves 🧊.

## 🧰 How to get out

1. **Raise the backpressure threshold** of one queue in the loop a little (e.g. the `retry` queue), so things can move again.
2. Or **temporarily** route part of the queue elsewhere: add a connection from the stuck queue's destination to a holding funnel.
3. Fix the root cause (usually the destination is down).

## 🛡️ How to prevent it

| Do | Why |
|---|---|
| Use `RetryFlowFile` with a **maximum** (`Maximum Retries`) and route `retries_exceeded` **out** of the loop | The loop always drains ✅ |
| Give loop‑back connections **higher** backpressure than the main path | Room to circulate |
| Use the **retry** option in the Relationships tab instead of a visual loop | No extra queue in the loop |
| Avoid loops that **multiply** FlowFiles (split inside a loop) | They grow until they choke |
| Watch out for `Wait`/`Notify`, `MergeContent` (Defragment) and `EnforceOrder` | They hold FlowFiles until a condition is met; if the condition never comes and the queue fills, everything stops |

## 🧩 Merge deadlock

`MergeContent` / `MergeRecord` waits until a bin is full. If the **upstream queue reaches backpressure before the bin is full**, no more FlowFiles arrive and the bin never completes.

✅ Fix: make sure `Maximum Number of Entries` < the upstream **object threshold**, and always set **`Max Bin Age`** (e.g. `5 min`) so bins are released anyway. See [Merge Content / Record](../../07-logics/merge-content-record.md).
