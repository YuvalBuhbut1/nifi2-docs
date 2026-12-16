# 📑 Records

**Record‑oriented processing** is the most efficient way to work with structured data (JSON, CSV, Avro, Parquet, XML) in NiFi. Instead of splitting a file into thousands of tiny FlowFiles, you keep **one FlowFile with many records** and let a **Reader** and a **Writer** handle the format 🚀.

```mermaid
flowchart LR
    IN[📄 CSV FlowFile<br/>10,000 rows] --> R[🔍 CSVReader]
    R --> P[⚙️ Record processor<br/>UpdateRecord / QueryRecord / ...]
    P --> W[✍️ JsonRecordSetWriter]
    W --> OUT[📄 JSON FlowFile<br/>10,000 records]
```

## 🆚 Why records?

| | Split into many FlowFiles ❌ | Records ✅ |
|---|---|---|
| FlowFiles for 1M rows | 1,000,000 | 1 (or a few) |
| Memory & repo pressure | 😰 High | 😌 Low |
| Format conversion | Manual | Change the Writer |
| Throughput | Slow | Very fast |

## 🔍 Readers and ✍️ Writers

| Format | Reader | Writer |
|---|---|---|
| JSON | `JsonTreeReader` (or `JsonPathReader`) | `JsonRecordSetWriter` |
| CSV | `CSVReader` | `CSVRecordSetWriter` |
| Avro | `AvroReader` | `AvroRecordSetWriter` |
| XML | `XMLReader` | `XMLRecordSetWriter` |
| Parquet | `ParquetReader` ¹ | `ParquetRecordSetWriter` ¹ |
| Excel | `ExcelReader` | — |
| Logs / text | `GrokReader`, `SyslogReader` | `FreeFormTextRecordSetWriter` |
| Protobuf | `ProtobufReader` | `StandardProtobufWriter` |

¹ The Parquet NAR is not part of the default Apache NiFi 2 build. Ask us if you need it on your NaaS (see [NAR plugins](../10-naas/nar-plugins.md)).

## 📐 Schemas

Every record has a **schema** (field names and types). Readers get it via **Schema Access Strategy**:

| Strategy | When to use |
|---|---|
| `infer-schema` (default for JSON/CSV) | Quick start, flexible data |
| `embedded-avro-schema` | Avro files (schema is inside) |
| `schema-text-property` | You paste an Avro schema in `Schema Text` |
| `schema-name` + Schema Registry | Shared schemas managed centrally |
| `csv-header-derived` | CSV with a header line, all fields as strings |

Writers usually use **Inherit Record Schema** to write the same schema they received.

Example Avro schema:
```json
{
  "type": "record",
  "name": "order",
  "fields": [
    { "name": "orderId",  "type": "string" },
    { "name": "amount",   "type": ["null", "double"], "default": null },
    { "name": "created",  "type": { "type": "long", "logicalType": "timestamp-millis" } }
  ]
}
```

## 🧰 Record processors you'll love

| Processor | Does |
|---|---|
| `ConvertRecord` | Change format (CSV ➡️ JSON...). [Guide](../07-logics/conversion-of-file-format.md) |
| `UpdateRecord` | Set / compute field values with RecordPath |
| `QueryRecord` | Run **SQL** over the records. [Guide](../07-logics/sql-over-flowfiles.md) |
| `PartitionRecord` | Group records by a field value into separate FlowFiles |
| `SplitRecord` | Split into smaller batches |
| `MergeRecord` | Combine small FlowFiles into big ones. [Guide](../07-logics/merge-content-record.md) |
| `LookupRecord` | Enrich records from a lookup service |
| `ValidateRecord` | Check records against a schema |
| `RemoveRecordField` / `RenameRecordField` | Remove / rename fields |
| `JoltTransformRecord` | Reshape with Jolt |

## 🛣️ RecordPath in 30 seconds

RecordPath points to fields inside a record, like XPath for records:

```text
/orderId                     ➡️ top-level field
/customer/address/city       ➡️ nested field
/items[0]/sku                ➡️ first element of an array
/items[*]/price              ➡️ all prices
//city                       ➡️ any "city" field at any depth
toUpperCase(/customer/name)
format(/created, "yyyy-MM-dd")
```

> ⚠️ **NiFi 2.10+:** `format()` and `toString()` return a **STRING**, `toDate()` returns a **TIMESTAMP**, `toBytes()` returns an **ARRAY[BYTE]**. If your flow checked these field types, re‑test it.

💡 Tip: if a processor name ends with `Record`, it's record‑aware. Prefer it over the split/merge approach whenever you can.
