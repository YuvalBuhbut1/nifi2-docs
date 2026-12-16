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

## ⚠️ Things to know

- Counters are **in memory**: they reset when NiFi restarts.
- They're **per node**; the UI shows the cluster total.
- For long‑term trends, use [metrics](../04-monitoring/metrics-breakdown.md) instead.

💡 **Use case:** add `UpdateCounter` on the `failure` path of each critical processor, and you get a quick "error counter" per step 🔢.
