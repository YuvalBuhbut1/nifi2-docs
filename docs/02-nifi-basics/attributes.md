# 🏷️ Attributes

Every piece of data in NiFi is a **FlowFile**, and every FlowFile has two parts:

```mermaid
flowchart LR
    subgraph FF[📦 FlowFile]
        A[🏷️ Attributes<br/>key = value<br/>small, in memory]
        C[📄 Content<br/>the actual bytes<br/>any size, on disk]
    end
```

**Attributes** are key/value metadata about the data: file name, where it came from, its size, a customer ID you extracted... They're kept in memory, so they're fast to read and route on 🏎️.

## 🧾 Core attributes every FlowFile has

| Attribute | Meaning |
|---|---|
| `uuid` | Unique ID of the FlowFile |
| `filename` | A name for the data (set by the source, or a UUID) |
| `path` | A relative path, used by file‑based processors |
| `entryDate` | When the FlowFile entered NiFi |
| `lineageStartDate` | When its oldest ancestor entered NiFi |
| `fileSize` | Content size in bytes |
| `mime.type` | Content type, if known (e.g. `application/json`) |

Processors add their own: `kafka.topic`, `s3.bucket`, `http.headers.*`, `record.count`... Check the processor's **Writes Attributes** section in its documentation (right‑click ➡️ **View Documentation**).

## ✍️ Working with attributes

| I want to... | Use |
|---|---|
| Add / change / delete attributes | `UpdateAttribute` |
| Copy values **from JSON content** into attributes | `EvaluateJsonPath` (Destination = `flowfile-attribute`) |
| Copy values from XML content | `EvaluateXPath` |
| Extract with a regex | `ExtractText` |
| Route by attribute value | `RouteOnAttribute` ([guide](../07-logics/route-on-attribute.md)) |
| Turn attributes into content | `AttributesToJSON` / `AttributesToCSV` |
| Log attributes | `LogAttribute` |
| Keep only some attributes | `FilterAttribute` |

## 👀 Viewing attributes

- **In a queue:** right‑click the connection ➡️ **List queue** ➡️ click a FlowFile's ℹ️ icon ➡️ **Attributes** tab.

![Queue listing](../assets/screenshots/ui-queue-listing.png)

- **In history:** [Data Provenance](data-provenance.md) shows attributes **before and after** every step.

## ⚠️ Good practices

- 🪶 **Keep attributes small.** Never put a whole JSON payload in an attribute: it lives in memory and is copied with every FlowFile clone. A few hundred bytes per attribute is fine; megabytes are not.
- 🏷️ Use **namespaced names**: `orders.customer.id`, not `id`.
- 🧹 Delete attributes you no longer need (`UpdateAttribute` ➡️ *Delete Attributes Expression*), especially before merging.

📖 Next: [Expression Language](expression-language.md) lets you read and transform attributes in any property.
