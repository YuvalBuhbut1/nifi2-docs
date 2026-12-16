# 🕵️ Investigation tools

Something's off, where do you look? Here's the toolbox, in the order we use it ourselves 🧰.

| # | Tool | Answers | How |
|---|---|---|---|
| 1 | 🔔 **Bulletins** | What is failing, right now? | Red squares on components, ☰ ➡️ Bulletin Board |
| 2 | 📊 **Status bar & Summary** | What is stopped / invalid / full? | Top bar; ☰ ➡️ Summary |
| 3 | 📋 **List queue** | What's waiting, and since when? | Right‑click connection ➡️ List queue |
| 4 | 🧬 **Data Provenance** | What happened to **this** FlowFile? | Right‑click processor ➡️ View data provenance |
| 5 | 🌳 **Lineage** | Where did it come from / go to? | Provenance event ➡️ lineage icon |
| 6 | 📈 **Status history** | Since when? Is it trending? | Right‑click ➡️ View status history |
| 7 | 🕰️ **Flow Configuration History** | Who changed what, when? | ☰ ➡️ Flow Configuration History |
| 8 | 🖥️ **Node status history / System diagnostics** | Is the node itself OK? | ☰ menu |
| 9 | 🔭 **Traces** | Where across systems? | [OTel](../../05-otel/otel-me-what.md) |
| 10 | 📜 **Logs** | Full stack traces | `LogAttribute`/`LogMessage` output, platform logs |

## 📋 Queue listing

![Queue listing](../../assets/screenshots/ui-queue-listing.png)

Shows up to 100 FlowFiles: position, UUID, filename, size, **queued duration**, **lineage duration**, and whether it's **penalized**. Click ℹ️ to see attributes and view/download the content 👀.

## 🕰️ Flow Configuration History

"It worked yesterday" 🤔? Check who changed what:

![Flow configuration history](../../assets/screenshots/ui-flow-configuration-history.png)

Filter by component name or ID, user, and time range.

## 🧪 The "sandbox" trick

To test a hypothesis without touching production:
1. Copy the suspicious processor (Ctrl/⌘ + C) into a new test process group.
2. Feed it with `GenerateFlowFile` using a copy of the real content (download it from provenance).
3. Change one thing at a time ✅.

<!-- TODO(sierra): document how customers access NiFi logs on NaaS (log forwarding / Kibana / OpenShift console). -->
