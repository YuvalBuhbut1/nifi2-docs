# 🚦 Status monitoring

Quick ways to answer "is my flow healthy right now?" directly in the NiFi UI 👀.

## 📊 The status bar

Right under the toolbar, always visible:

![Canvas with status bar](../assets/screenshots/ui-canvas-root.png)

| Icon | Meaning |
|---|---|
| 🧵 | Active threads |
| 📋 `35 / 2.19 KB` | Queued FlowFiles / bytes in the whole cluster |
| ▶️ / ⏹️ / ⚠️ / 🚫 | Running / stopped / invalid / disabled components |
| ✅ ⭐ ⬆️ ❗ ❓ | Version control states: up to date / modified / stale / sync failure / not versioned |
| 🔄 time | Last refresh |

Each **process group** box shows the same counts for its content, plus **Queued / In / Read‑Write / Out** for the last 5 minutes.

## 📋 Summary page

☰ ➡️ **Summary**: a table of **every** processor, connection, port and group, sortable and filterable. Perfect to find "which processor is stopped?" or "which queue is the biggest?" 🔍.

![Summary page](../assets/screenshots/ui-summary.png)

💡 Click a row's ➡️ icon to jump to the component on the canvas.

## 📈 Status history

Right‑click a processor, connection or group ➡️ **View Status History**: charts of the last 24 hours (by default) for any metric: FlowFiles in/out, bytes read/written, queued count, task time...

![Status history](../assets/screenshots/ui-status-history.png)

In a cluster, each node gets its own line, so you can spot a node that's behaving differently 🕵️.

## 🖥️ System diagnostics

☰ ➡️ **Summary** ➡️ **System Diagnostics** (or ☰ menu): heap, garbage collection, repository disk usage, versions.

![System diagnostics](../assets/screenshots/ui-system-diagnostics.png)

## 🧭 Node status history

☰ ➡️ **Node Status History**: charts for the whole node (heap, free disk, threads...). See [Node status history](../06-cheat-sheet/node-status-history.md).
