# 🧬 Data Provenance

**Data Provenance** is NiFi's flight recorder ✈️📼. For every FlowFile, NiFi records **what happened to it, when, and by which processor**, including its attributes and (for a while) its content.

It's the #1 tool to answer "where did my data go?" 🕵️.

## 📖 Event types

| Event | Meaning |
|---|---|
| `CREATE` | A FlowFile was created from nothing (e.g. `GenerateFlowFile`) |
| `RECEIVE` | Data was received from an external system (Kafka, HTTP, SMB...) |
| `FETCH` | Content was fetched from an external system to replace existing content |
| `SEND` | Data was sent to an external system ✅ |
| `ATTRIBUTES_MODIFIED` | Attributes changed |
| `CONTENT_MODIFIED` | Content changed |
| `ROUTE` | Sent to a relationship |
| `FORK` / `CLONE` / `JOIN` | Split into children / copied / merged |
| `DROP` | The FlowFile left the flow (auto‑terminated or queue expired) |
| `EXPIRE` | Removed because of FlowFile expiration on a connection ⚠️ |
| `REPLAY` | Replayed by a user |

## 🔍 Searching

☰ ➡️ **Data Provenance** shows the latest events. Use the 🔍 button to search by component, FlowFile UUID, filename, time range, or any **indexed attribute**.

![Data provenance page](../assets/screenshots/ui-provenance.png)

💡 **Quick path:** right‑click a processor ➡️ **View Data Provenance** to see only its events.

## 🔎 Inspecting an event

Click the **⋮** menu at the end of an event row ➡️ **View Details**:
- **Details:** time, type, component, FlowFile UUID, sizes
- **Attributes:** values **before and after** the event (toggle "show modified only")
- **Content:** download or **view** the input and output content 👀, and **Replay**

![Provenance event: Details tab](../assets/screenshots/ui-provenance-event-details.png)

![Provenance event: Attributes tab](../assets/screenshots/ui-provenance-event-attributes.png)

![Provenance event: Content tab with Download, View and Replay](../assets/screenshots/ui-provenance-event-content.png)

From the same **⋮** menu pick 🌳 **Show Lineage** to see the whole family tree of the FlowFile: where it came from, what it was split into, where each piece went. The slider at the bottom replays the timeline.

![Provenance lineage graph](../assets/screenshots/ui-provenance-lineage.png)

## 🔁 Replay

From the event's **Content** tab, **Replay** re‑sends the FlowFile (with its content at that point) into the same connection. Super useful after fixing a bug in a downstream processor 🐛➡️✅.

⚠️ Replay works only while the content is still in the content repository (see retention below), and never across a NiFi restart for content that was already deleted.

## ⏳ Retention

Provenance and old content are kept for a limited time / size. On NaaS:
<!-- TODO(sierra): fill in the NaaS provenance retention (time and size) and content archive retention. -->
- Provenance events: `<retention>`
- Content available for view/replay: `<retention>`

Need longer history? Use [Provenance monitoring](../04-monitoring/provenance-monitoring.md) to ship events elsewhere.
