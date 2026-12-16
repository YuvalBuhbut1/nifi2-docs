# 🏷️ Extract content to attributes

Pull a few values out of the content into **attributes**, so you can route on them, name files with them, or use them in properties 🎯.

> ⚠️ Extract only **small** values (IDs, types, dates). Never copy whole payloads into attributes, see [Attributes](../02-nifi-basics/attributes.md#%EF%B8%8F-good-practices).

## 🧾 From JSON: `EvaluateJsonPath`

```mermaid
flowchart LR
    A["📄 JSON content<br/>orderId: 1001<br/>status: NEW"] --> E[EvaluateJsonPath]
    E -->|matched| B["🏷️ order.id = 1001<br/>order.status = NEW"]
    E -->|unmatched / failure| X[⚠️]
```

| Property | Value |
|---|---|
| `Destination` | `flowfile-attribute` |
| `Return Type` | `auto-detect` |
| `Path Not Found Behavior` | `ignore` / `warn` / `skip` |
| ➕ `order.id` *(dynamic)* | `$.orderId` |
| ➕ `order.status` *(dynamic)* | `$.status` |
| ➕ `customer.city` *(dynamic)* | `$.customer.address.city` |

Each **dynamic property** (➕) becomes an attribute. Here's the processor in our demo flow:

![EvaluateJsonPath properties](../assets/screenshots/ui-processor-properties-tab.png)

JsonPath cheat sheet:

| JsonPath | Selects |
|---|---|
| `$.orderId` | Top‑level field |
| `$.customer.name` | Nested field |
| `$.items[0].sku` | First item's sku |
| `$.items.length()` | Number of items |
| `$.items[*].sku` | All skus (returns a JSON array) |

## 🧾 From XML: `EvaluateXPath`

| Property | Value |
|---|---|
| `Destination` | `flowfile-attribute` |
| `Return Type` | `string` |
| ➕ `order.id` | `/order/@id` |
| ➕ `order.status` | `/order/status/text()` |

## 🔤 From text: `ExtractText`

Uses **regular expressions** with capture groups:

| Property | Value |
|---|---|
| ➕ `invoice` | `Invoice number: (\d+)` |

Produces `invoice` (whole match), `invoice.1` (first group)... Set `Include Capture Group 0` = `false` to skip the full match.

💡 Raise `Maximum Buffer Size` (default `1 MB`) only if the value can appear late in a big file.

## 📑 From records (many records per FlowFile)

Attributes are per FlowFile, not per record. Options:
- **Same value for all records?** `QueryRecord` with `SELECT ...` and `PartitionRecord` (partitioning on a field also adds it as an attribute ✅).
- **Need per‑record routing?** `PartitionRecord` by that field, then `RouteOnAttribute`.

## 🔁 The opposite

Attributes ➡️ content: `AttributesToJSON` / `AttributesToCSV`. Attributes ➡️ record fields: `UpdateRecord` with `/field` = `${attribute}`.
