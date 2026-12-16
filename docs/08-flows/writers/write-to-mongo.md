# 🍃 Write to Mongo

Insert or update MongoDB documents with `PutMongo` (one JSON doc per FlowFile) or `PutMongoRecord` (many records) 🍃.

```mermaid
flowchart LR
    A[JSON / records] --> P[PutMongoRecord]
    S[🔌 MongoDBControllerService] -.-> P
    P -->|success| OK[✅]
    P -->|failure| R[Retry / DLQ]
```

## 1️⃣ `MongoDBControllerService`

See [Read from Mongo](../readers/read-from-mongo.md#1️⃣-mongodbcontrollerservice). For writes, choose the **`Write Concern`**: `ACKNOWLEDGED` (default), `MAJORITY` (safest ✅), `W1`/`W2`/`W3`, `JOURNALED`.

## 2️⃣ `PutMongoRecord` ✅ recommended

| Property | Value | Notes |
|---|---|---|
| `Client Service` | your service | |
| `Mongo Database Name` / `Mongo Collection Name` | `orders` / `orders` | |
| `Record Reader` | `JsonTreeReader` | |
| `Batch Size` | `100` | |
| `Ordered` | `False` | `True` stops at the first error in a batch |
| `Update Key Fields` | `orderId` | Empty = **insert**. Set = **upsert** by these fields ✅ idempotent |
| `Update Mode` | `one` / `many` / `flowfile-attribute` | |
| `Bypass Validation` | `False` | |

## 3️⃣ `PutMongo`

| Property | Value |
|---|---|
| `Mode` | `insert` / `update` |
| `Upsert` | `true` (with `update`) |
| `Update Query Key` | `orderId` (or `Update Query` = `{ "orderId": "${order.id}" }`) |
| `Update Mode` | `doc` (replace the doc) / `operators` (content uses `$set`, `$inc`...) |
| `Update Method` | `one` / `many` |

## 🔄 Coming from NiFi 1?

- The processor‑level `Mongo URI` (and user/password) properties are gone ➡️ use `Client Service`.
- 💡 `PutMongoBulkOperations` handles mixed insert/update/delete batches.

## 🧯 Troubleshooting

| Error | Fix |
|---|---|
| `E11000 duplicate key error` | Use upsert (`Update Key Fields`) instead of insert |
| `not authorized on orders to execute command { insert` | Grant `readWrite` on the DB |
| `Document failed validation` | Collection schema validation, fix data or `Bypass Validation` (with care) |
