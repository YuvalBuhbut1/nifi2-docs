# 🧊 Write to Iceberg

Write records into **Apache Iceberg** tables (stored on S3) with `PutIcebergRecord` and an Iceberg **REST catalog** 🧊.

```mermaid
flowchart LR
    A[Records<br/>JSON / Avro / CSV] --> M[MergeRecord<br/>big batches 🐘]
    M --> P[PutIcebergRecord]
    C[📚 RESTIcebergCatalog] -.-> P
    W[✍️ ParquetIcebergWriter] -.-> P
    F[🪣 S3IcebergFileIOProvider] -.-> C
    P -->|success| OK[✅]
    P -->|failure| E[⚠️]
```

## 🧱 The building blocks

| Component | Role |
|---|---|
| `PutIcebergRecord` | Appends records to a table |
| `RESTIcebergCatalog` | Talks to the **Iceberg REST catalog** (table metadata, commits) |
| `S3IcebergFileIOProvider` | Reads/writes the data files on **S3** |
| `ParquetIcebergWriter` | Writes the data files as **Parquet** |

## 1️⃣ `S3IcebergFileIOProvider`

| Property | Value |
|---|---|
| `Authentication Strategy` | `VENDED_CREDENTIALS` (the catalog gives temporary credentials, default) / `BASIC_CREDENTIALS` / `SESSION_CREDENTIALS` |
| `Access Key ID` / `Secret Access Key` | for `BASIC_CREDENTIALS` 🔒 |
| `Client Region` | your region |
| `Endpoint URL` | `https://s3.internal.example` (on‑prem S3) |
| `Path Style Access` | `true` for most on‑prem S3 |

## 2️⃣ `RESTIcebergCatalog`

| Property | Value |
|---|---|
| `Catalog URI` | `https://iceberg-catalog.internal/api/catalog` |
| `File IO Provider` | the S3 provider above |
| `Access Delegation Strategy` | `vended-credentials` / `disabled` |
| `Authentication Strategy` | `OAUTH2` (default) / `BEARER` |
| `Authorization Server URI` / `Client ID` / `Client Secret` | for OAuth2 client credentials 🔒 |
| `Access Token Scopes` | `catalog` |
| `Bearer Token` | for `BEARER` 🔒 |
| `Warehouse Location` | optional, depends on the catalog |

<!-- TODO(sierra): fill in the org's Iceberg REST catalog URL, auth method and how customers get a client ID / namespace. -->

## 3️⃣ `PutIcebergRecord`

| Property | Value |
|---|---|
| `Iceberg Catalog` | `RESTIcebergCatalog` |
| `Iceberg Writer` | `ParquetIcebergWriter` |
| `Record Reader` | e.g. `JsonTreeReader` / `AvroReader` |
| `Namespace` | `sales` |
| `Table Name` | `orders` |

The table must **already exist** with a schema that matches your records (field names and compatible types).

## 💡 Tips

- 🐘 **Batch!** Every `PutIcebergRecord` call creates data files and a commit. Put a [`MergeRecord`](../../07-logics/merge-content-record.md) in front (e.g. 50,000 records / 128 MB / `Max Bin Age` 5 min) to avoid thousands of tiny files.
- 🎯 Run `PutIcebergRecord` with **1 concurrent task** per table to reduce commit conflicts.
- 🧾 Use an **Avro schema** in the reader (`Schema Text`) so types match the table exactly (e.g. `timestamp-millis`, `decimal`).

## 🔄 Coming from NiFi 1? ⚠️

The NiFi 1 `PutIceberg` processor (with **Hive / Hadoop catalogs** and Hadoop configuration files) is **gone**. In NiFi 2:

| NiFi 1 | NiFi 2 |
|---|---|
| `PutIceberg` | `PutIcebergRecord` |
| `HiveCatalogService` / `HadoopCatalogService` | `RESTIcebergCatalog` (REST catalog only) |
| Hadoop config files + S3A properties | `S3IcebergFileIOProvider` (also ADLS / GCS providers) |
| `File Format` property | `Iceberg Writer` service (`ParquetIcebergWriter`) |

If your tables are registered in a **Hive Metastore**, you need a REST catalog in front of them (many catalogs offer one). Talk to us before migrating 💬.

## 🧯 Troubleshooting

| Error | Fix |
|---|---|
| `NoSuchTableException` | Wrong namespace / table, or table not created |
| `CommitFailedException` | Concurrent commits: fewer concurrent tasks, bigger batches |
| `401` / `403` from catalog | OAuth2 client / scopes / token |
| `AccessDenied` on S3 | Vended credentials not enabled, or S3 policy |
| Schema / type errors | Align the reader schema with the table schema |
