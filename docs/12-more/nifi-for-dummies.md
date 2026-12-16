# 🐣 NiFi for Dummies

Never used NiFi? No problem! In 10 minutes you'll know the 5 ideas that explain 90% of NiFi 🧠✨.

## 💧 What is NiFi?

**Apache NiFi** moves data from place to place and transforms it on the way, through a **visual drag‑and‑drop** interface. Think of it as **plumbing for data** 🚰: pipes, valves, filters, and a dashboard that shows what flows where.

## 🧩 The 5 ideas

### 1. 📦 FlowFile = a piece of data
Every piece of data (a file, a message, a record batch) is a **FlowFile**: **content** (the bytes) + **attributes** (key/value metadata like `filename`).
➡️ [Attributes](../02-nifi-basics/attributes.md)

### 2. ⚙️ Processor = a step
A **processor** does one thing: read from Kafka, convert CSV to JSON, write to S3... NiFi 2 comes with ~300 of them.

### 3. 🔀 Relationship = an exit
When a processor is done with a FlowFile it sends it to a **relationship**: `success`, `failure`, `matched`...
➡️ [Relationships](../02-nifi-basics/relationships.md)

### 4. 🚰 Connection = a queue
You connect relationships to the next processor. A **connection** is a queue that buffers FlowFiles, with **backpressure** so nothing overflows.
➡️ [Backpressure](../06-cheat-sheet/common-difficulties/backpressure.md)

### 5. 📁 Process Group = a folder
Group processors into **process groups** to keep things organized, version them, and reuse them.

```mermaid
flowchart LR
    subgraph PG[📁 Process Group: orders]
      A[⚙️ ConsumeKafka] -->|success| Q1[(🚰 queue)] --> B[⚙️ ConvertRecord]
      B -->|success| Q2[(🚰 queue)] --> C[⚙️ PutS3Object]
      B -->|failure| Q3[(🚰 queue)] --> D[⚙️ LogMessage]
    end
```

## 🖱️ Your first flow (5 minutes)

1. Drag a **Processor** onto the canvas ➡️ choose `GenerateFlowFile`. In **Properties** set `Custom Text` = `Hello NiFi 2 👋`; in **Scheduling** set `Run Schedule` = `10 sec`.
2. Add a second processor: `LogAttribute`. In **Relationships** tick **terminate** on `success`.
3. Hover `GenerateFlowFile`, drag the arrow ➡️ onto `LogAttribute`, choose `success` ➡️ **Add**.
4. Select both ➡️ ▶️ **Start**.
5. Right‑click the connection ➡️ **List queue** (or ☰ ➡️ **Data Provenance**) to see your FlowFiles 🎉.

![A simple flow](../assets/screenshots/ui-canvas-demo-flow.png)

## 🧰 Words you'll hear

| Word | Meaning |
|---|---|
| **Canvas** | The big grid where you build flows |
| **Controller Service** | A shared resource (DB pool, SSL, reader/writer) ➡️ [more](../02-nifi-basics/controller-services.md) |
| **Parameter** | A named value like `#{db.url}` ➡️ [more](../02-nifi-basics/parameter-contexts.md) |
| **Provenance** | The history of every FlowFile ➡️ [more](../02-nifi-basics/data-provenance.md) |
| **Bulletin** | An error/warning message ➡️ [more](../04-monitoring/what-is-a-bulletin.md) |
| **Expression Language** | `${...}` dynamic values ➡️ [more](../02-nifi-basics/expression-language.md) |
| **Record** | Structured data processed in bulk ➡️ [more](../02-nifi-basics/records.md) |

## 🎓 Next steps

1. 🎨 [NiFi 2 UI tour](../00-start-here/nifi-2-ui-tour.md)
2. 🔌 Pick a [Reader](../08-flows/readers/README.md) and a [Writer](../08-flows/writers/README.md)
3. 🧠 Add [Logics](../07-logics/README.md)
4. 🗂️ [Version it in GitLab](../03-version-control/README.md)
5. 🥷 Level up with [NiFi Ninja](nifi-ninja.md)
