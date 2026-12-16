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

- **In a queue:** right‑click the connection ➡️ **List Queue** ➡️ **⋮** ➡️ **View details** ➡️ **Attributes** tab.

![FlowFile attributes](../assets/screenshots/ui-flowfile-attributes.png)

- **In history:** [Data Provenance](data-provenance.md) shows attributes **before and after** every step.

## 🛠️ Walkthrough: pull a value out of JSON and route on it

A very common pattern: the content is JSON, and you want to make a decision based on one field.

```mermaid
flowchart LR
    A[ConsumeKafka] --> E[EvaluateJsonPath<br/>Extract order fields]
    E -->|matched| R[RouteOnAttribute<br/>By status]
    R -->|new| N[Handle new orders]
    R -->|cancelled| C[Handle cancellations]
    R -->|unmatched| U[Log unknown status]
```

**1. `EvaluateJsonPath`** copies fields from the content into attributes:

| Property | Value |
|---|---|
| `Destination` | `flowfile-attribute` |
| `Return Type` | `auto-detect` |
| `Path Not Found Behavior` | `ignore` (or `warn` while testing) |
| ➕ `order.id` | `$.order.id` |
| ➕ `order.status` | `$.order.status` |

Each ➕ dynamic property becomes one attribute. The content is not changed.

**2. `RouteOnAttribute`** sends the FlowFile on by attribute value:

| Property | Value |
|---|---|
| `Routing Strategy` | `Route to Property name` |
| ➕ `new` | `${order.status:equals('NEW')}` |
| ➕ `cancelled` | `${order.status:equals('CANCELLED')}` |

Each ➕ property becomes a **relationship** with the same name. FlowFiles that match none go to `unmatched`.

**3. Check it:** stop the processors after `RouteOnAttribute`, let a few FlowFiles queue, and [list the queue](../01-building-flows/connections-and-queues.md#-looking-inside-a-queue) to see the new attributes 👀.

More routing patterns: [Route on attribute](../07-logics/route-on-attribute.md).

## 🧭 Attributes that matter to writers

Many writers use attributes **by default**, so setting them earlier in the flow changes the output:

| Attribute | Used by |
|---|---|
| `filename` | File name for `PutSmbFile`, `PutSFTP`, `PutFile`, and the default `Object Key` of `PutS3Object` |
| `mime.type` | `Content-Type` of `InvokeHTTP` and `PutS3Object` |
| `kafka.key` | Message key for `PublishKafka` (when `Kafka Key` is not set) |

💡 Set them with `UpdateAttribute` right before the writer, for example `filename` = `${order.id}.json`.

## ⚠️ Good practices

- 🪶 **Keep attributes small.** Never put a whole JSON payload in an attribute: it lives in memory and is copied with every FlowFile clone. A few hundred bytes per attribute is fine; megabytes are not.
- 🏷️ Use **namespaced names**: `orders.customer.id`, not `id`.
- 🧹 Delete attributes you no longer need (`UpdateAttribute` ➡️ *Delete Attributes Expression*), especially before merging.

📖 Next: [Expression Language](expression-language.md) lets you read and transform attributes in any property.
