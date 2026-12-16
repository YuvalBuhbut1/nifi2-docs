# 🐢 Limiting rates

Protect a destination (an API with a quota, a fragile database) by sending **at most X per period** ⏱️.

## ⚙️ `ControlRate`

```mermaid
flowchart LR
    S[Source] --> C[ControlRate<br/>max 100 FlowFiles / 1 min]
    C -->|success| D[InvokeHTTP ➡️ partner API]
```

| Property | Value |
|---|---|
| `Rate Control Criteria` | `flowfile count` / `data rate` / `attribute value` / `data rate or flowfile count` |
| `Time Duration` | `1 min` |
| `Maximum FlowFile Rate` | `100` (for `flowfile count`) |
| `Maximum Data Rate` | `10 MB` (for `data rate`) |
| `Rate Controlled Attribute` | e.g. `record.count` (for `attribute value`: sums that attribute) |
| `Grouping Attribute` | e.g. `customer.id`: a **separate** limit per customer 👥 |
| `Rate Exceeded Strategy` | `Hold FlowFile` (default, wait) or `Route to 'rate exceeded'` |

## 🍳 Recipes

| Goal | Settings |
|---|---|
| ≤ 10 requests / second | `flowfile count`, `Maximum FlowFile Rate` = `10`, `Time Duration` = `1 sec` |
| ≤ 50 MB / minute | `data rate`, `Maximum Data Rate` = `50 MB`, `Time Duration` = `1 min` |
| ≤ 1,000 **records** / minute | `attribute value`, `Rate Controlled Attribute` = `record.count`, `Maximum Rate` = `1000` |
| Per customer limit | Any of the above + `Grouping Attribute` = `customer.id` |
| Drop instead of waiting | `Rate Exceeded Strategy` = `Route to 'rate exceeded'` ➡️ log / park them |

## ⚠️ Things to know

- **Per node!** In a 3‑node cluster each node allows the rate ➡️ 3x in total. Either divide the limit by the number of nodes, or route to a **single node** first (connection ➡️ Load Balance Strategy = `Single node`).
- With `Hold FlowFile`, waiting FlowFiles stay in the **incoming queue**: expect it to grow and set backpressure accordingly 🚦.
- 🆕 NiFi 2.4 removed `ListenHTTP`'s *Max Data to Receive per Second*. Put `ControlRate` right after `ListenHTTP` instead.

## 🕰️ Simpler alternative: the Run Schedule

For "one call every 5 seconds" you can just set the processor's **Run Schedule** to `5 sec` with `Concurrent Tasks` = `1`. Less flexible, but zero extra processors.
