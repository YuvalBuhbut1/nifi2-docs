# 🔀 Route on attribute

Send FlowFiles down different paths based on their **attributes**, the NiFi version of `if / else if / else` 🚦.

```mermaid
flowchart LR
    E[EvaluateJsonPath<br/>order.status] --> R[RouteOnAttribute]
    R -->|new_orders| A[Process new]
    R -->|cancelled| B[Archive]
    R -->|unmatched| C[Log & investigate]
```

This is the "Route by Status" step of our demo flow:

![Demo flow with RouteOnAttribute](../assets/screenshots/ui-canvas-demo-flow.png)

## ⚙️ Configuration

| Property | Value |
|---|---|
| `Routing Strategy` | `Route to Property name` ✅ (most common) |
| ➕ `new_orders` *(dynamic)* | `${order.status:equals('NEW')}` |
| ➕ `cancelled` *(dynamic)* | `${order.status:equals('CANCELLED')}` |

Every dynamic property becomes a **relationship** with that name. A FlowFile that matches **no** rule goes to `unmatched`.

## 🧭 Routing strategies

| Strategy | Behavior |
|---|---|
| `Route to Property name` | A relationship per rule. If several rules match, the FlowFile is **cloned** to each ⚠️ |
| `Route to 'match' if all match` | Just `matched` / `unmatched`: all rules must be true (AND) |
| `Route to 'match' if any matches` | `matched` / `unmatched`: at least one rule (OR) |

## 🍳 Handy expressions

```text
${fileSize:gt(10485760)}                               ➡️ bigger than 10 MB
${filename:endsWith('.csv')}
${mime.type:startsWith('application/json')}
${http.headers.X-Tenant:equals('acme')}
${order.amount:toNumber():ge(1000)}
${order.status:in('NEW','PENDING')}
${kafka.topic:matches('orders\..*')}
${now():format('HH'):toNumber():lt(6)}                 ➡️ between 00:00 and 05:59
${customer.id:isEmpty()}                               ➡️ missing value
```

## 💡 Tips

- 🛑 Never auto‑terminate `unmatched` silently, log it: it's how you discover new values you didn't expect.
- 🧮 Need to route on **content**? Extract first ([Extract content to attributes](extract-content-to-attributes.md)), or use `RouteOnContent` (regex on content), or `QueryRecord` for records ([SQL over FlowFiles](sql-over-flowfiles.md)).
- 🎯 Many values ➡️ many paths? Consider **one** path with the value in an attribute (`#{base.dir}/${order.status}`) instead of one relationship per value.
