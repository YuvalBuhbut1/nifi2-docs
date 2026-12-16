# ⚖️ Load balancing FlowFiles

In a cluster, each node processes **the FlowFiles it holds**. Some sources (e.g. `ListSFTP`, `ListS3`, `ListSmb`, `GetSmbFile`, `QueryDatabaseTable`) must run on the **primary node only**, so all their output sits on **one node** while the others are idle 😴.

**Load balancing** a connection spreads FlowFiles across nodes 🧺➡️🧺🧺🧺.

## ⚙️ How

Right‑click the connection ➡️ **Configure** ➡️ **Settings** ➡️ **Load Balance Strategy**:

![Connection settings](../../assets/screenshots/ui-connection-settings.png)

| Strategy | What it does | Use when |
|---|---|---|
| `Do not load balance` | Default, FlowFiles stay on their node | Data already spread (e.g. Kafka consumers on all nodes) |
| `Round robin` | One by one across nodes | Most cases ✅ |
| `Partition by attribute` | Same attribute value ➡️ same node | You need related FlowFiles together (e.g. merging per customer) |
| `Single node` | Everything to one node | Ordering or a resource that only one node may use |

Optional **compression** saves network for big content.

## 🧭 The List / Fetch pattern

```mermaid
flowchart LR
    L[ListS3<br/>🎯 Primary node only] -->|⚖️ Round robin| F[FetchS3Object<br/>All nodes]
    F --> P[Process...]
```

1. `List*` runs on the **primary node** (Scheduling ➡️ Execution = `Primary node`). It only emits small "pointer" FlowFiles.
2. The connection to `Fetch*` is **load balanced** (round robin).
3. `Fetch*` runs on **all nodes** and does the heavy lifting 💪.

💡 NiFi 2 has a **Flow Analysis Rule** (`RequireLoadBalancedConnectionAfterPrimaryNodeSourceProcessor`, under ☰ ➡️ **Controller Settings** ➡️ **Flow Analysis Rules**) that can enforce this pattern.

## ⚠️ Gotchas

- A load‑balanced connection shows a ⚖️ icon; while data is moving between nodes you'll see it "in transit".
- If a node is **disconnected**, FlowFiles assigned to it wait until it's back.
- Don't load balance **right before** a processor that needs everything on one node (e.g. `MergeContent` with Defragment): use `Partition by attribute` or `Single node`.
