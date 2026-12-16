# 🔎 OTel me what

What you'll see in a trace, and how to read it.

<!-- TODO(sierra): add the tracing backend link and a real screenshot of a NiFi trace. -->
<!-- SCREENSHOT-NEEDED: a trace in the tracing UI showing Kafka ➡️ NiFi processors ➡️ Elasticsearch. -->

## 🧱 Anatomy of a trace

| Element | What it is |
|---|---|
| **Trace** | The whole journey of one piece of data, identified by a **trace ID** |
| **Span** | One step: a service call, or one NiFi processor handling a FlowFile |
| **Parent / child** | Which step caused which |
| **Attributes** (span tags) | Details like processor name, process group, FlowFile UUID |
| **Status** | `OK` or `ERROR` ❌ |

## 🔗 Jumping between a trace and NiFi

- From the **trace**: copy the FlowFile UUID or filename from the span attributes, then search it in NiFi's [Data Provenance](../02-nifi-basics/data-provenance.md).
- From **NiFi**: open the FlowFile's attributes (queue listing or provenance), copy the `traceparent` value; the 32 hex characters after `00-` are the **trace ID** to search in the tracing UI.

## 🧠 Reading tips

- 🐢 A long span on `PutSomething` = the destination is slow.
- ⏳ A long **gap** between spans = the FlowFile waited in a **queue** (backpressure, too few concurrent tasks).
- 🍴 Many child spans from one parent = a **split** (`SplitJson`, `SplitRecord`...).
- 🧵 A trace that "stops" in the middle of NiFi = context was lost, see [processors that break context](processors-that-break-context.md).
