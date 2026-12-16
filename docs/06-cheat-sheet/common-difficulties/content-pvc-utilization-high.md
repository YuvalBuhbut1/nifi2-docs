# 💽 Content PVC utilization is high

On NaaS, each NiFi node stores FlowFile **content** on a persistent volume (PVC): the **content repository**. When it fills up, NiFi slows down and eventually **stops accepting data** 🛑.

## 🧠 What's using the space?

```mermaid
pie title Content repository usage
    "Content of queued FlowFiles" : 60
    "Archived content (for provenance view/replay)" : 30
    "Content still referenced by other FlowFiles" : 10
```

| Cause | How to check |
|---|---|
| 📦 **Large queues** | Summary page ➡️ Connections, sort by **Queued** size |
| 🗃️ **Archive** (old content kept for replay) | Normal; NiFi deletes it first when space runs low |
| 🧩 **Shared claims**: one small FlowFile keeps a big file alive | Many small FlowFiles from `SplitText` / `SplitJson` that wait in a queue keep the **whole original** file on disk |
| 🔄 **Retry loops** | FlowFiles circulating forever |

## 🛠️ Fix it

1. 🔍 **Find the biggest queues:** ☰ ➡️ **Summary** ➡️ **Connections** ➡️ sort by *Queued*.
2. 🚿 **Unblock the bottleneck** after them (see [Backpressure](backpressure.md)).
3. ✂️ **Avoid huge splits**: prefer record processors instead of `SplitText`/`SplitJson` on large files ([Records](../../02-nifi-basics/records.md)). If you must split, split in **two stages** (e.g. 10,000 lines, then 1).
4. 🗑️ If the data is not needed: **List queue** to confirm, then **Empty queue** ⚠️ (permanent).
5. 📈 Need more space long‑term? [Contact us](../../00-start-here/when-to-contact-whom.md) to resize the PVC.

## 🧪 Watch it

```promql
100 * nifi_content_repo_used_space_bytes / nifi_content_repo_total_space_bytes
```
Alert above 80% 🚨, see [Things you must monitor](../../04-monitoring/things-you-must-monitor.md).

<!-- TODO(sierra): add the NaaS PVC sizes per tier and the archive settings (nifi.content.repository.archive.max.usage.percentage). -->
