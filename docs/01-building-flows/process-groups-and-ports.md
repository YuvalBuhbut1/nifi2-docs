# 📦 Process groups, ports and funnels

As a flow grows, a flat canvas with 40 processors becomes impossible to read 😵. **Process groups** let you put related steps in a box, give the box a name, and treat it as one unit: start it, stop it, version it, give it its own parameters.

---

## 📦 Process groups

### Creating and entering a group

- Drag the **Process Group** icon (4th in the toolbar) onto the canvas, give it a name, click **Add**.
- **Double‑click** a group to enter it. The **breadcrumbs** at the bottom show where you are: click a name to go back up.
- Already built something flat? Select the components (Shift + drag a box around them), right‑click ➡️ **Group**. NiFi moves them into a new group and keeps their connections.

### What the group box tells you

The group on the canvas shows a summary of everything inside it: how many components are running ▶, stopped ⏹, invalid ⚠️ and disabled, how much is **queued** inside, and how much went **in** and **out** in the last 5 minutes.

### Right‑click menu

![Process group context menu](../assets/screenshots/ui-process-group-context-menu.png)

The most useful items:

| Item | What it does |
|---|---|
| **Configure** | Group settings ([below](#️-group-settings)) |
| **Start / Stop** | Starts or stops **everything** inside, including nested groups |
| **Enable / Disable** | Enables or disables all components inside |
| **Enable / Disable all controller services** | Handy before starting a freshly imported flow |
| **Version** | Put the group under version control, commit, revert ([Version Control](../03-version-control/README.md)) |
| **Download Flow Definition** | Save the group as a JSON file ([Flow definitions](../03-version-control/flow-definitions.md)) |
| **View status history** / **View data provenance** | Metrics and history for the whole group |

### ⚙️ Group settings

Right‑click the group ➡️ **Configure**:

![Process group settings](../assets/screenshots/ui-process-group-settings.png)

| Setting | What it does |
|---|---|
| **Parameter Context** | The set of [parameters](../02-nifi-basics/parameter-contexts.md) (`#{...}`) that components in this group can use. Tick **Apply Recursively** to set it on all nested groups too |
| **Execution Engine** | **Standard** (default, inherited from the parent) or **Stateless**: the whole group runs as one transaction ([below](#-stateless-groups)) |
| **Process Group FlowFile Concurrency** | **Unbounded** (default), **Single FlowFile Per Node** or **Single Batch Per Node**: how much data may be inside the group at once |
| **Process Group Outbound Policy** | **Stream When Available** (default) or **Batch Output**: hold data at the output ports until everything that came in together is done |
| **Default FlowFile Expiration**, **Default Back Pressure** thresholds | Defaults for **new** connections created inside this group |
| **Log File Suffix** | Write this group's log messages to their own log file. <!-- TODO(sierra): say whether customers can read per-group log files on NaaS. --> |

💡 **Single FlowFile Per Node** + **Batch Output** together give you "process one file completely, then the next one". Useful when the steps inside must not mix data from different files.

---

## 🚪 Input and output ports

Ports are how data **enters and leaves** a process group.

```mermaid
flowchart LR
    subgraph P[📦 Parent group]
      S[ConsumeKafka] --> IN
      OUT --> W[PutS3Object]
      subgraph C[📦 Child group: Clean orders]
        IN[🚪 Input port: in] --> V[ValidateRecord] --> T[JoltTransformRecord] --> OUT[🚪 Output port: out]
      end
    end
```

1. Inside the child group, drag an **Input Port** (2nd toolbar icon) and an **Output Port** (3rd) onto the canvas and give them clear names (`in`, `valid`, `invalid`).
2. Connect them to the processors inside.
3. Go back up to the parent. You can now draw connections **to** the group (pick the input port) and **from** the group (pick the output port).

💡 A group can have several output ports, such as `success` and `failure`, just like a processor has relationships.

⚠️ Ports on the **top‑level** canvas are special: they receive data from **other NiFi clusters** (site‑to‑site). Talk to us before using them. <!-- TODO(sierra): site-to-site policy on NaaS. -->

---

## 🔻 Funnels

A **funnel** (6th toolbar icon) merges several connections into one. It doesn't do any processing.

```mermaid
flowchart LR
    A[PutS3Object] -->|failure| F((🔻 Funnel))
    B[PutElasticsearchJson] -->|failure| F
    C[InvokeHTTP] -->|failure| F
    F --> E[Handle errors]
```

Use it to send the `failure` of many processors into one error handler, or to keep the canvas tidy.

---

## 🏷️ Labels

A **label** (last toolbar icon) is a colored note on the canvas. Use labels to explain sections of a flow ("⬇️ retries", "📤 output to partner"). Resize by dragging the corner. Right‑click ➡️ **Configure** to change text, color and font size.

---

## ⚡ Stateless groups

With **Execution Engine** = **Stateless**, the whole group runs like **one big transaction**: data goes in, runs through every step, and is committed only if everything succeeded. If any step fails, the whole run is rolled back and the input is retried.

| ✅ Good for | ❌ Not for |
|---|---|
| "Consume from Kafka, transform, publish to Kafka" with exactly‑once style guarantees | Flows that need to wait (`Wait`/`Notify`, `MergeContent` with long bin ages) |
| Short, fast flows where partial results are worse than a retry | Very large files |

When you choose Stateless, two more settings appear: **Max Concurrent Tasks** and **Stateless Flow Timeout**.

<!-- TODO(sierra): state whether stateless groups are allowed / recommended on NaaS. -->

---

## 🧱 How to organize a real flow

```text
📦 Orders - Kafka to S3            ← one group per business flow, under version control
 ├── 📦 1. Consume                   ← sources
 ├── 📦 2. Validate & transform      ← business logic
 ├── 📦 3. Write                     ← targets
 └── 📦 9. Error handling            ← retries, dead letters, alerts
```

- 🔢 Prefix group names with numbers to show the reading order.
- 🔑 Set the **parameter context** on the top group with **Apply Recursively**.
- 🗂️ Version the **top group** only. Nested groups are saved with it.
