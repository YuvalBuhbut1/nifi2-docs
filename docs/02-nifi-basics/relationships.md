# 🔀 Relationships

When a processor finishes with a FlowFile, it sends it to a **relationship**: a named exit like `success`, `failure`, `matched`, `retry`. You connect each relationship to the next step, or **auto‑terminate** it.

```mermaid
flowchart LR
    I[InvokeHTTP] -->|Response| A[Process response]
    I -->|Retry| R[RetryFlowFile]
    I -->|Failure| F[Error handling]
    I -->|No Retry| F
    I -->|Original| X((auto-terminate))
```

## 🧩 The rules

1. Every relationship must be **connected** or **auto‑terminated**, otherwise the processor is ⚠️ invalid.
2. One connection can carry **several** relationships (e.g. `failure` + `unmatched` to one logger).
3. One relationship can go to **several** connections: the FlowFile is **cloned** to each.

## 📋 Common relationships

| Relationship | Usually means |
|---|---|
| `success` | Done ✅ |
| `failure` | Something went wrong ❌, handle it! |
| `original` | The input FlowFile, after the processor created new ones (splits, merges, HTTP responses) |
| `retry` | A temporary error; trying again may work |
| `matched` / `unmatched` | Did the FlowFile match the condition? |
| `split` / `splits` / `merged` | The output of split / merge processors |
| `invalid` / `valid` | Validation results |
| Dynamic names | `RouteOnAttribute`, `RouteOnContent`, `QueryRecord`... create one per property you add |

Check each processor's documentation (right‑click ➡️ **View Documentation**) for the exact list.

## ⚙️ Auto‑terminate & retry

In the processor's **Relationships** tab:

![Relationships tab](../assets/screenshots/ui-processor-relationships-tab.png)

- ☑️ **terminate:** drop FlowFiles sent to this relationship (a `DROP` provenance event is recorded).
- 🔁 **retry:** keep retrying inside the processor (with penalty or yield back‑off) for a number of attempts before routing. See [Penalty & Yield](penalty-and-yield.md).

## ⚠️ Golden rule: never auto‑terminate `failure` blindly

Auto‑terminating `failure` means **silently losing data** 😱. At least route it to a `LogMessage` / `LogAttribute`, or better, to a retry and error‑handling path (see [Retry attempts](../07-logics/retry-attempts.md)).

`original` is usually safe to auto‑terminate once you've verified the outputs.

## 🧱 Patterns you'll use again and again

### 1. One error handler for many processors

Send the `failure` of every writer to a [funnel](../01-building-flows/process-groups-and-ports.md#-funnels), then into one error‑handling path:

```mermaid
flowchart LR
    A[PutS3Object] -->|failure| F((🔻))
    B[PutElasticsearchJson] -->|failure| F
    C[PublishKafka] -->|failure| F
    F --> U[UpdateAttribute<br/>error.step = ...] --> L[LogMessage error] --> P[Park for retry]
```

### 2. Send the same data to two places

Connect `success` to **two** connections. Each target gets its own copy, and a slow target doesn't block the other one (until its queue hits back pressure).

```mermaid
flowchart LR
    C[ConvertRecord] -->|success| S[PutS3Object]
    C -->|success| K[PublishKafka]
```

### 3. Keep the original after a transformation

Processors such as `InvokeHTTP`, `SplitRecord` and `MergeContent` emit both the **result** and the **original**. Route `original` to an archive (or auto‑terminate it once you trust the flow) and the result onward.

## 🔍 Which relationship did my FlowFile take?

Open [Data Provenance](data-provenance.md) for the processor: the `ROUTE` and `SEND` events show the relationship each FlowFile was sent to, and **Show Lineage** draws the whole path 🌳.
