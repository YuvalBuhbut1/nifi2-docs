# 🍃 Read from Mongo

Query documents from MongoDB with `GetMongo` (JSON documents) or `GetMongoRecord` (records) 🍃.

```mermaid
flowchart LR
    T[⏰ Run schedule / incoming FlowFile] --> G[GetMongo]
    S[🔌 MongoDBControllerService] -.-> G
    G -->|success| P[Process...]
    G -->|original| O((auto‑terminate))
    G -->|failure| E[⚠️]
```

## 1️⃣ `MongoDBControllerService`

| Property | Value |
|---|---|
| `Mongo URI` | `mongodb://host1:27017,host2:27017/?replicaSet=rs0&authSource=admin` |
| `Database User` / `Password` | `#{mongo.user}` / `#{mongo.password}` 🔒 |
| `SSL Context Service` | if Mongo uses TLS |
| `Write Concern` | `ACKNOWLEDGED` (only matters for writers) |

## 2️⃣ `GetMongo`

| Property | Value | Notes |
|---|---|---|
| `Client Service` | the service above | |
| `Mongo Database Name` | `orders` | |
| `Mongo Collection Name` | `orders` | |
| `Query` | `{ "status": "NEW" }` | Supports Expression Language, e.g. `{ "customer": "${customer.id}" }` |
| `Projection` | `{ "_id": 0, "orderId": 1, "amount": 1 }` | Only these fields |
| `Sort` | `{ "created": -1 }` | |
| `Limit` | `1000` | |
| `Results Per FlowFile` | `100` | Bundle documents in a JSON array |
| `JSON Type` | `Standard` (plain JSON) / `Extended` (Mongo types like `$date`) | |
| `Send Empty Result` | `false` | `true` emits an empty FlowFile when nothing matched |

`GetMongoRecord` works the same but writes **records** with a `Record Writer` 🚀.

## ⏱️ Incremental reads

`GetMongo` doesn't remember what it already read. For "only new documents":
- Query on a timestamp with a parameter/attribute: `{ "created": { "$gt": { "$date": "${last.run}" } } }`, keeping `last.run` with `UpdateAttribute` (**Store State** = `Store state locally`) or a [cache](../writers/write-to-distributed-map-cache-redis.md).
- Or have the producer publish changes to Kafka (Change Streams ➡️ Kafka) and [read from Kafka](read-from-kafka.md) ✅ the most robust option.

## 💡 Good to know

- The connection (URI, user, password) lives in a `MongoDBControllerService`, selected in **Client Service**. One service can serve every Mongo processor in the group.

## 🧯 Troubleshooting

| Symptom | Fix |
|---|---|
| `Authentication failed` | Check user/password and `authSource` in the URI |
| `Timed out after 30000 ms while waiting to connect` | Network / TLS / wrong hosts |
| Dates look like `{"$date": ...}` | Set `JSON Type` = `Standard` |
