# 🧮 SQL over FlowFiles

`QueryRecord` lets you run **SQL on the records inside a FlowFile**: filter, select fields, aggregate, split into several outputs, all without writing code 🤯.

```mermaid
flowchart LR
    I[📄 orders.json<br/>1,000 records] --> Q[QueryRecord]
    Q -->|big_orders| A[amount ≥ 1000]
    Q -->|by_customer| B[totals per customer]
    Q -->|original| O((auto‑terminate))
```

## ⚙️ Configuration

| Property | Value |
|---|---|
| `Record Reader` | e.g. `JsonTreeReader` |
| `Record Writer` | e.g. `JsonRecordSetWriter` (can be a different format!) |
| `Include Zero Record FlowFiles` | `true` / `false` (set `false` to skip empty results) |
| ➕ `big_orders` *(dynamic)* | `SELECT * FROM FLOWFILE WHERE amount >= 1000` |
| ➕ `by_customer` *(dynamic)* | `SELECT customer, COUNT(*) AS cnt, SUM(amount) AS total FROM FLOWFILE GROUP BY customer` |

Each dynamic property = one query = one **relationship** with the same name. The table is always called **`FLOWFILE`**.

## 🍳 Query cookbook

✅ Every query below was tested on NiFi 2.13 with `JsonTreeReader` (inferred schema) and `JsonRecordSetWriter`.

```sql
-- Filter
SELECT * FROM FLOWFILE WHERE status = 'NEW'

-- Select and rename fields
SELECT orderId AS id, customer, amount * 1.17 AS amount_with_vat FROM FLOWFILE

-- Use an attribute or parameter in the query
SELECT * FROM FLOWFILE WHERE customer = '${customer.id}'
SELECT * FROM FLOWFILE WHERE region = '#{region}'

-- Nested fields (RPATH functions)
SELECT orderId, RPATH_STRING(customer, '/address/city') AS city FROM FLOWFILE

-- Remove duplicates inside the FlowFile
SELECT DISTINCT orderId, customer FROM FLOWFILE

-- Top N
SELECT * FROM FLOWFILE ORDER BY amount DESC LIMIT 10

-- Dates
SELECT * FROM FLOWFILE WHERE CAST(created AS TIMESTAMP) > TIMESTAMPADD(DAY, -1, CURRENT_TIMESTAMP)

-- Aggregate
SELECT status, COUNT(*) AS cnt, SUM(amount) AS total FROM FLOWFILE GROUP BY status
```

## 📌 Good to know

- 🧠 The SQL engine is **Apache Calcite**: standard SQL, quote reserved words with double quotes: `"timestamp"`.
- 🔒 It works **inside one FlowFile** only. To query across FlowFiles, [merge](merge-content-record.md) them first.
- 🧾 The result has a `record.count` attribute: handy for routing (`${record.count:gt(0)}`).
- 🆚 Simple filtering of a single condition? `QueryRecord` is still the easiest. Need to **change** field values? Use `UpdateRecord`.
