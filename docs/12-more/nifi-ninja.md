# 🥷 NiFi Ninja

Tips and tricks for people who already know NiFi and want to build **faster, cleaner, more robust** flows 💪.

<!-- TODO(sierra): merge in the tips from the NiFi 1 "NiFi Ninja" page. -->

## ⚡ Performance

- 📑 **Records over splits.** `ConvertRecord`/`QueryRecord`/`PartitionRecord` on one big FlowFile beat `SplitJson` ➡️ 100,000 FlowFiles every time. [Records](../02-nifi-basics/records.md)
- 🧵 **Concurrent tasks:** raise them on the bottleneck only, step by step (1 ➡️ 2 ➡️ 4). More threads ≠ faster if the destination is the limit.
- ⏱️ **Run Duration** (Scheduling tab): for lightweight processors (`UpdateAttribute`, `RouteOnAttribute`) set it to `25 ms` ‑ `100 ms`. NiFi batches many FlowFiles per session ➡️ much higher throughput.
- 🪶 **Small attributes.** Attributes live in memory. Keep payloads in content.
- 🐘 **Big batches to sinks.** Merge before S3 / Iceberg / databases. [Merge](../07-logics/merge-content-record.md)

## 🧱 Design

- 📦 **One process group = one purpose.** Inputs and outputs through **ports**.
- 🧩 **Parameters everywhere.** Zero hard‑coded hosts, topics or paths. [Parameters](../02-nifi-basics/parameter-contexts.md)
- 🎨 **Colors & labels:** e.g. 🟩 sources, 🟦 transforms, 🟥 error handling. Labels explaining *why*, not *what*.
- 💬 **Comments tab:** write what the processor is for and who to call.
- 🧯 **Every `failure` goes somewhere.** [Retry attempts](../07-logics/retry-attempts.md)
- 🔁 **Make writes idempotent** (upsert by key, deterministic S3 keys) so retries and replays are safe.

## 🛠️ Productivity

- 🔍 **Search** (top‑right) finds components by name, ID, **property value** or parameter: great for "where do we use topic X?"
- 🖱️ **Shift + drag** to select an area; **Ctrl/⌘ + C / V** to copy‑paste between groups.
- ▶️ **Run Once** on a stopped processor to test one batch.
- 🔁 **Replay** from provenance after fixing a bug.
- 📥 **Download Flow Definition** to share a quick example with a colleague.
- 🧪 Keep a personal **sandbox** process group for experiments (and stop it when done 😉).

## 🆕 NiFi 2 superpowers

- 🐍 **Python processors** for anything pip can do. [How](../01-migration/scripting-migration.md#-option-2-native-python-processor)
- 🗂️ **Git branches + merge requests** for flows. [Methodology](../03-version-control/working-methodology.md)
- ⚡ **Stateless process groups**: run a group as one transaction, all‑or‑nothing (process group ➡️ Configure ➡️ Execution Engine = `Stateless`).
- 🧪 **Flow Analysis Rules** to enforce team conventions automatically.
- 🔑 **Parameter Providers** to pull secrets from Kubernetes / Vault.
