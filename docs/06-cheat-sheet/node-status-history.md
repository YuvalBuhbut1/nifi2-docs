# 📈 Node status history

Sometimes the problem isn't your flow, it's the **node**: memory pressure, full disk, too many threads. **Node Status History** shows that at a glance 👀.

☰ ➡️ **Node Status History**

![Node status history](../assets/screenshots/ui-node-status-history.png)

Pick a **metric** from the dropdown. In a cluster each node is a separate line, so you can compare them.

| Metric | What to look for |
|---|---|
| **Free Heap** / **Used Heap** | A saw‑tooth is normal 🪚. Used heap that keeps climbing and never drops = trouble |
| **Heap Utilization** | Sustained > 85% 🔴 |
| **Sum content Repository Free Space** | Dropping steadily = data piling up ([Content PVC](common-difficulties/content-pvc-utilization-high.md)) |
| **FlowFile Repository Free Space** / **Sum provenance Repository Free Space** | Same idea |
| **Number of total threads** / **Number of time driven threads** | A sudden jump = many concurrent tasks or a stuck processor |
| **Processor Load Average** | CPU pressure |
| **Open File Handles** | Near the limit = file leaks or very many FlowFiles |
| **G1 Old Generation Collection Time** | Long or frequent old‑gen GC = heap too small for the workload |

## 🖥️ System Diagnostics

For the **current** values (not history): ☰ ➡️ **System Diagnostics**.

![System diagnostics](../assets/screenshots/ui-system-diagnostics.png)

Tabs: **JVM** (heap, non‑heap, GC), **System** (CPUs, load, repository usage), **Version** (NiFi, Java, OS).

## 🧭 What next?

| You see | Do |
|---|---|
| One node much busier than others | [Load balance](common-difficulties/load-balancing-flowfiles.md) |
| Heap always high | Look for large attributes, huge splits, `MergeContent` with very big bins |
| Repositories filling up | Find the biggest queues ([Backpressure](common-difficulties/backpressure.md)) |
| All of the above on all nodes | You may need more resources, [contact us](../00-start-here/when-to-contact-whom.md) |
