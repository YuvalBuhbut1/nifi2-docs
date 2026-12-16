# 🧮 Counters

**Counters** are simple named numbers that processors increase or decrease. They're a quick way to answer "how many X went through my flow?" without building dashboards 📊.

## 👀 Viewing counters

☰ ➡️ **Counters**

![Counters page](../assets/screenshots/ui-counters.png)

Each row shows a **context** (which processor updated it), a **name** and a **value**. You can reset counters from this page.

## ➕ Creating your own counters

Use the `UpdateCounter` processor:

| Property | Example |
|---|---|
| `Counter Name` | `orders.${order.status}` |
| `Delta` | `1` (or `${record.count}` to count records) |

Some processors also update counters on their own (for example `ExecuteScript` via `session.adjustCounter(...)`).

## 🛠️ Example: count orders per status

```mermaid
flowchart LR
    E[EvaluateJsonPath<br/>order.status] --> C["UpdateCounter<br/>orders.${order.status}"] --> N[next step]
```

| Property | Value |
|---|---|
| `Counter Name` | `orders.${order.status}` |
| `Delta` | `1` |

After a while ☰ ➡️ **Counters** shows `orders.NEW`, `orders.PAID`, `orders.CANCELLED` with their totals. To count **records** in a record‑based flow, use `Delta` = `${record.count}`.

## 🤖 Reading counters from a script

```bash
curl -s -H "Authorization: Bearer $TOKEN" "https://<your-nifi-host>/nifi-api/counters" \
  | jq '.counters.aggregateSnapshot.counters[] | {name, value}'
```

See [NiFi API](nifi-api.md) for how to authenticate.

## ⚠️ Things to know

- Counters are **in memory**: they reset when NiFi restarts.
- They're **per node**; the UI shows the cluster total.
- For long‑term trends, use [metrics](../04-monitoring/metrics-breakdown.md) instead.

💡 **Use case:** add `UpdateCounter` on the `failure` path of each critical processor, and you get a quick "error counter" per step 🔢.
