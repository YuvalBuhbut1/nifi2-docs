# 🔄 Conversion of file format

Convert data between **JSON, CSV, Avro, XML** (and more) with **one processor**: `ConvertRecord` ✨.

```mermaid
flowchart LR
    A[📄 orders.csv] --> C[ConvertRecord<br/>Reader: CSVReader<br/>Writer: JsonRecordSetWriter]
    C -->|success| B[📄 orders.json]
    C -->|failure| E[⚠️ error handling]
```

## ⚙️ Configuration

**`ConvertRecord`**

| Property | Value |
|---|---|
| `Record Reader` | Reader for the **input** format (e.g. `CSVReader`) |
| `Record Writer` | Writer for the **output** format (e.g. `JsonRecordSetWriter`) |
| `Include Zero Record FlowFiles` | `true` (default) / `false` to drop empty results |

**`CSVReader`** (example)

| Property | Value |
|---|---|
| `Schema Access Strategy` | `Use String Fields From Header` (all strings) or `Infer Schema` (detects numbers/dates) |
| `Treat First Line as Header` | `true` |
| `Value Separator` | `,` (or `;`, `\t`) |
| `Character Set` | `UTF-8` |

**`JsonRecordSetWriter`**

| Property | Value |
|---|---|
| `Schema Write Strategy` | `Do Not Write Schema` |
| `Schema Access Strategy` | `Inherit Record Schema` |
| `Output Grouping` | `Array` (`[{...},{...}]`) or `One Line Per Object` (NDJSON) |
| `Pretty Print JSON` | `false` |

## 🧪 Example

Input:
```csv
orderId,customer,amount
1001,acme,250.5
1002,globex,99
```

Output (`Output Grouping` = `Array`):
```json
[{"orderId":"1001","customer":"acme","amount":"250.5"},
 {"orderId":"1002","customer":"globex","amount":"99"}]
```

> 💡 Numbers came out as strings because the CSV reader used header‑derived (string) fields. Use `Infer Schema` or provide an Avro schema in `Schema Text` to get real numbers.

## 🧭 Common conversions

| From ➡️ To | Reader | Writer |
|---|---|---|
| CSV ➡️ JSON | `CSVReader` | `JsonRecordSetWriter` |
| JSON ➡️ CSV | `JsonTreeReader` | `CSVRecordSetWriter` |
| JSON ➡️ Avro | `JsonTreeReader` | `AvroRecordSetWriter` |
| Avro ➡️ JSON | `AvroReader` | `JsonRecordSetWriter` |
| XML ➡️ JSON | `XMLReader` | `JsonRecordSetWriter` |
| Excel ➡️ CSV | `ExcelReader` | `CSVRecordSetWriter` |
| Log lines ➡️ JSON | `GrokReader` | `JsonRecordSetWriter` |

## 🧩 Not record‑shaped?

- Re‑shape JSON structure ➡️ `JoltTransformJSON`
- Change the **character set** ➡️ `ConvertCharacterSet` (e.g. `windows-1255` ➡️ `UTF-8`)
- Base64 / hex ➡️ `EncodeContent`

📖 [Records](../02-nifi-basics/records.md)
