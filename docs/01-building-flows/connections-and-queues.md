# 🚰 Connections and queues

A **connection** links one component to the next, and holds a **queue** of FlowFiles waiting to be processed. Queues are what make NiFi resilient: when a target is slow or down, data waits safely in the queue instead of being lost 🛟.

---

## ➕ Creating a connection

1. Hover over the source processor. An arrow icon ➡️ appears in its center.
2. Drag the arrow onto the destination and release.
3. In the **Create Connection** dialog, tick the **relationships** that should go into this connection (for example `success`). You can tick several.
4. Click **Add**.

💡 To change which relationships go into an existing connection, stop the source, then right‑click the connection ➡️ **Configure** ➡️ **Details**.

💡 To make a long connection readable, **double‑click** on its line to add a **bend point**, then drag it. Double‑click a bend point to remove it.

---

## ⚙️ Connection settings

Right‑click a connection ➡️ **Configure** ➡️ **Settings**:

![Connection settings](../assets/screenshots/ui-connection-settings.png)

| Setting | Default | What it does |
|---|---|---|
| **Name** | empty | Shown on the connection. Name important queues (`to-retry`, `dead-letter`) |
| **FlowFile Expiration** | `0 sec` (never) | FlowFiles older than this are **deleted** from the queue ⚠️ |
| **Back Pressure Object Threshold** | `10000` | When the queue holds this many FlowFiles, the source processor stops being scheduled |
| **Size Threshold** | `1 GB` | Same, by total size |
| **Load Balance Strategy** | Do not load balance | Spreads FlowFiles across cluster nodes ([below](#️-load-balancing)) |
| **Prioritizers** | none | The order FlowFiles leave the queue ([below](#-prioritizers)) |

### 🛑 Back pressure

Back pressure is NiFi's built‑in brake. When a queue reaches its threshold, the processor **feeding** it stops running until the queue drains below the threshold. The brake travels upstream all the way to the source, so a slow target slows the whole flow down instead of flooding NiFi's disk.

- The bar under the queue shows how full it is: 🟩 green ➡️ 🟨 yellow ➡️ 🟥 red at the threshold.
- ✅ The defaults are fine for most connections.
- Lower them in front of a processor that must not get too much at once.
- Don't set them to huge numbers "to make the warning go away": that only hides the problem. See [Backpressure](../06-cheat-sheet/common-difficulties/backpressure.md).

### ⏳ FlowFile expiration

⚠️ Expired FlowFiles are **dropped without an error**. Use it only for data that is worthless after a while (live metrics, heartbeats), never for business data.

The age counts from when the FlowFile **entered NiFi**, not from when it entered this queue.

### 🔢 Prioritizers

Drag prioritizers into the **selected** list. When several are selected, the first one wins, and the next ones break ties.

| Prioritizer | Order |
|---|---|
| `FirstInFirstOutPrioritizer` | In the order they entered **this queue** |
| `OldestFlowFileFirstPrioritizer` | Oldest in the **whole flow** first |
| `NewestFlowFileFirstPrioritizer` | Newest first. Good for "latest value wins" data |
| `PriorityAttributePrioritizer` | By the `priority` attribute: lower values first (`1` before `5`) |

💡 Pattern: set `priority` = `1` with `UpdateAttribute` on urgent data, `5` on the rest, and add `PriorityAttributePrioritizer` on the busy queue.

### ⚖️ Load balancing

On a cluster, FlowFiles stay on the node that created them unless you load balance them.

| Strategy | Use it when |
|---|---|
| **Do not load balance** | Default. Data already arrives on all nodes (Kafka, HTTP behind a load balancer) |
| **Round robin** | After a **Primary node** source (`ListS3`, `ListSmb`...), to spread the fetching across all nodes |
| **Partition by attribute** | FlowFiles with the same attribute value must end up on the same node, for example before `MergeContent` grouping by `customer.id` |
| **Single node** | Everything must be processed on one node, for example to keep a strict order |

Details and diagrams: [Load balancing FlowFiles](../06-cheat-sheet/common-difficulties/load-balancing-flowfiles.md).

---

## 🔍 Looking inside a queue

Right‑click a connection ➡️ **List Queue**:

![Queue listing](../assets/screenshots/ui-queue-listing.png)

- The list shows the first 100 FlowFiles, with position, size and age.
- **⋮** ➡️ **View details**: all the FlowFile's attributes.
- **⋮** ➡️ **View content** / **Download content**: the data itself 👀.
- **⋮** ➡️ **Provenance**: this FlowFile's history.

🕵️ Tip: **stop** the processor after a queue to let data pile up there, then list the queue to check that the data looks right before it goes further.

## 🗑️ Emptying a queue

Right‑click the connection ➡️ **Empty Queue**. ⚠️ This **permanently deletes** every FlowFile in the queue. There is no undo. Make sure it's test data or data you can re‑send.

## ✂️ Deleting a connection

A connection can be deleted only when its queue is **empty** and both ends are **stopped**.

---

## 🧯 Troubleshooting

| Symptom | Likely cause |
|---|---|
| Queue is red and the flow upstream stopped moving | Back pressure. Find the slow processor after the queue |
| FlowFiles "disappear" from a queue | **FlowFile Expiration** is set |
| Only one node is doing all the work | Missing **Round robin** after a Primary node source |
| Can't delete a connection | Queue not empty, or one end still running |
