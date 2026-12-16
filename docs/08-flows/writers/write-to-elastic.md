# 🔎 Write to Elastic

Index documents into Elasticsearch, into a regular **index** or a **data stream** 🔎.

```mermaid
flowchart LR
    A[JSON FlowFiles] --> P[PutElasticsearchJson<br/>or PutElasticsearchRecord]
    S[🔌 ElasticSearchClientServiceImpl] -.-> P
    P -->|successful / original| OK[✅]
    P -->|errors| E[Documents Elastic rejected]
    P -->|retry| R[Retry later]
    P -->|failure| F[⚠️]
```

## 🧭 Which processor?

| Processor | Input | Use when |
|---|---|---|
| `PutElasticsearchRecord` ✅ | Any record format (many docs per FlowFile) | High volume, structured data 🚀 |
| `PutElasticsearchJson` | One JSON doc per FlowFile, or NDJSON / JSON array | Simple JSON in, JSON out |

## 1️⃣ `ElasticSearchClientServiceImpl`

| Property | Value |
|---|---|
| `HTTP Hosts` | `https://es-1:9200,https://es-2:9200` |
| `Authorization Scheme` | `BASIC` / `API_KEY` / `PKI` (client cert) / `JWT` / `NONE` |
| `Username` / `Password` | `#{es.user}` / `#{es.password}` 🔒 (BASIC) |
| `API Key ID` / `API Key` | for `API_KEY` |
| `SSL Context Service` | truststore with the Elastic CA (+ keystore for PKI) |
| `Connect Timeout` / `Read Timeout` | `5000` / `60000` ms |
| `Suppress Null and Empty Values` | `always-suppress` |
| `Enable Compression` | `true` for big batches |

## 2️⃣ Writing to an **index**

**`PutElasticsearchRecord`**

| Property | Value |
|---|---|
| `Client Service` | the service above |
| `Record Reader` | `JsonTreeReader` |
| `Result Record Writer` | `JsonRecordSetWriter` (for the `errors` / `successful` outputs) |
| `Index` | `orders-${now():format('yyyy.MM')}` |
| `Index Operation` | `index` (create or replace) / `create` / `update` / `upsert` / `delete` |
| `ID Record Path` | `/orderId` (makes writes **idempotent** ✅) |
| `Batch Size` | `100` ‑ `1000` |
| `Log Error Responses` | `true` while testing |

**`PutElasticsearchJson`** (same idea): `Index`, `Index Operation`, `Identifier Attribute` or `Identifier Field`, `Input Content Format` = `Single JSON` / `NDJSON` / `JSON Array`, `Max FlowFiles Per Batch`.

## 3️⃣ Writing to a **data stream** 🌊

Data streams are append‑only time series (logs, events). Two rules:

1. `Index Operation` = **`create`** (data streams don't accept `index` with an ID).
2. Every document needs an **`@timestamp`** field.

| Property | Value |
|---|---|
| `Index` | `logs-orders-prod` (the data stream name) |
| `Index Operation` | `create` |
| `ID Record Path` | *(empty)* |

Add `@timestamp` if your data doesn't have it, with `UpdateRecord`:
| Property | Value |
|---|---|
| `Replacement Value Strategy` | `literal-value` |
| ➕ `/@timestamp` | `${now():format("yyyy-MM-dd'T'HH:mm:ss.SSSXXX")}` |

<!-- TODO(sierra): add the org's naming convention for data streams / index templates. -->

## 📤 Outputs

| Relationship | Contains |
|---|---|
| `successful` | Documents that were indexed (Record variant) |
| `errors` | Documents **rejected** by Elastic (mapping errors etc.) with the reason ⚠️ |
| `original` | The input FlowFile |
| `retry` | Elastic was busy / unavailable (429, 5xx), try again |
| `failure` | Everything else |

## 🔄 Coming from NiFi 1?

- ❌ `PutElasticsearchHttp` ➡️ `PutElasticsearchJson`
- ❌ `PutElasticsearchHttpRecord` ➡️ `PutElasticsearchRecord`
- All connection settings moved to `ElasticSearchClientServiceImpl`.
- `Type` is not needed for Elasticsearch 7+ (leave empty).

## 🧯 Troubleshooting

| Error | Fix |
|---|---|
| `mapper_parsing_exception` (in `errors`) | Field type mismatch with the index mapping |
| `only write ops with an op_type of create are allowed in data streams` | Set `Index Operation` = `create` |
| `data stream timestamp field [@timestamp] is missing` | Add `@timestamp` (see above) |
| `es_rejected_execution_exception` / 429 | Cluster overloaded: smaller batches, fewer concurrent tasks, use `retry` |
| `security_exception ... unauthorized` | User lacks `create_doc` / `index` privilege on the index |
