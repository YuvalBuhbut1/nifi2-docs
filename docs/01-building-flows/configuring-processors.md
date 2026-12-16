# ⚙️ Configuring processors

A processor is one step of work in your flow: read from Kafka, convert JSON to CSV, write to S3... This page walks through **every tab of the processor dialog** and explains which settings matter and when to change them.

Open the dialog by **double‑clicking** a processor, or right‑click ➡️ **Configure**. A running processor opens read‑only (**Processor Details**): stop it first to edit.

---

## 🚦 Processor states

| Icon | State | What it means |
|---|---|---|
| ▶️ green | **Running** | Scheduled and working |
| ⏹ red | **Stopped** | Valid, but not scheduled |
| ⚠️ yellow | **Invalid** | Something is missing or wrong. Hover over the icon to see what |
| 🚫 | **Disabled** | Cannot be started until enabled again. Useful to "park" a step |

💡 **Run Once** (right‑click ➡️ **Run Once**) runs the processor a single time and stops it again. Great for testing one FlowFile at a time 🧪.

---

## 1️⃣ Settings tab

![Processor Settings tab](../assets/screenshots/ui-processor-settings-tab.png)

| Field | What it does | Recommendation |
|---|---|---|
| **Name** | Label on the canvas, in bulletins, in provenance and in metrics | Say what the step does: `Extract order id` |
| **Penalty Duration** | How long a FlowFile waits before being retried after the processor **penalized** it (default `30 sec`) | Keep the default unless the target needs longer to recover |
| **Yield Duration** | How long the processor pauses after it **yields** because the target is unavailable (default `1 sec`) | Raise it (`10 sec`, `30 sec`) for systems that are often down, to avoid hammering them |
| **Bulletin Level** | Minimum level that shows up as a 🟥 bulletin on the processor | `WARN` (default). Use `ERROR` on noisy processors |

Penalize vs. yield, in detail: [Penalty & Yield](../02-nifi-basics/penalty-and-yield.md).

---

## 2️⃣ Scheduling tab

![Processor Scheduling tab](../assets/screenshots/ui-processor-scheduling-tab.png)

### Scheduling Strategy

| Strategy | When it runs | Use it for |
|---|---|---|
| **Timer driven** (default) | Every **Run Schedule** interval, as long as it has work | 95% of processors |
| **CRON driven** | At the times given by a CRON expression | Daily exports, nightly cleanups, "every hour on the hour" |

### Run Schedule

- `0 sec` (default) = **as fast as possible**. The processor runs whenever there's data in its incoming queue. Right for almost every processor in the middle of a flow.
- For **source** processors (the first step, with no incoming queue) set a real interval, such as `10 sec` or `1 min`. A `ListS3` or `QueryDatabaseTable` running every 0 sec hammers the source system for nothing 🔨.

### CRON expressions

NiFi uses **6 fields**: `second minute hour day-of-month month day-of-week`.

| Expression | Runs |
|---|---|
| `0 0 2 * * *` | Every day at 02:00 |
| `0 */15 * * * *` | Every 15 minutes |
| `0 0 * * * MON-FRI` | Every hour, Monday to Friday |
| `0 30 6 1 * *` | 06:30 on the 1st of every month |
| `0 0 8,20 * * *` | 08:00 and 20:00 every day |

⚠️ Times are in the **NiFi server's time zone**. <!-- TODO(sierra): state the time zone NaaS clusters run in. -->

### Concurrent Tasks

How many threads may run this processor **at the same time, on each node**.

- Default `1` is right for most processors.
- Raise it (2 to 8) for a processor that is the **bottleneck** (its incoming queue keeps growing) and spends time waiting on a remote system, such as `InvokeHTTP` or `PutDatabaseRecord`.
- ⚠️ More threads ≠ always faster. Threads are shared by the whole cluster. Raise one step at a time and watch [status history](../06-cheat-sheet/node-status-history.md).
- Source processors that list things (`ListS3`, `ListSmb`, `QueryDatabaseTable`) must stay at `1`.

### Execution

| Value | Meaning |
|---|---|
| **All nodes** (default) | Each node in the cluster runs the processor |
| **Primary node** | Only one node runs it |

✅ Use **Primary node** for **source processors that list or poll** a shared system (`ListS3`, `ListSmb`, `ListSFTP`, `QueryDatabaseTable`, `GenerateTableFetch`). Otherwise every node picks up the same files and you get duplicates 👯. Then spread the work with **load balancing** on the next connection ([how](connections-and-queues.md#️-load-balancing)).

### Run Duration

Shown only for processors that support it. It lets the processor work on **many FlowFiles in one go** before committing.

- `0ms` (default): lowest latency.
- `25ms` to `100ms`: much higher throughput for small, fast processors (`UpdateAttribute`, `RouteOnAttribute`, `EvaluateJsonPath`), at the cost of a tiny delay.

---

## 3️⃣ Properties tab

![Processor Properties tab](../assets/screenshots/ui-processor-properties-tab.png)

- **Bold** properties are **required**.
- Hover over ⓘ to read what a property does, its default value, and whether it supports the **Expression Language** (`${...}`) or **parameters** (`#{...}`).
- Click ➕ to add a **dynamic property**, when the processor supports them (`UpdateAttribute`, `RouteOnAttribute`, `EvaluateJsonPath`, `InvokeHTTP` headers...).
- Properties that point to a **controller service** (a Record Reader, a Kafka connection, a DB pool) show a dropdown. Use **Create new service** right from there, or pick an existing one. See [Controller Services](../02-nifi-basics/controller-services.md).
- 🔐 **Sensitive** properties (passwords, tokens) are never shown again after you set them. Best practice: reference a sensitive **parameter** instead of typing the value.
- ✅ The **Verification** panel (check icon, top right) runs the processor's own checks, such as "can I connect to this bucket?", before you start it. Use it!

---

## 4️⃣ Relationships tab

![Processor Relationships tab](../assets/screenshots/ui-processor-relationships-tab.png)

Every relationship a processor has must either go into a **connection** or be handled here:

| Option | Effect |
|---|---|
| **terminate** | FlowFiles sent to this relationship are dropped 🗑️. Use only when you really don't need them, such as `original` after a split |
| **retry** | FlowFiles sent to this relationship are given back to the processor and tried again, up to **Number of Retry Attempts** times, before they finally go to the relationship |

When **retry** is ticked you also set:

| Setting | Meaning |
|---|---|
| **Number of Retry Attempts** | How many times to retry (default `10`) |
| **Retry Back Off Policy** | **Penalize** = only that FlowFile waits, others continue. **Yield** = the whole processor pauses. Prefer **Penalize** |
| **Retry Maximum Back Off Period** | The longest wait between attempts. The wait doubles on each attempt until it reaches this value |

💡 Built‑in retry is the easiest way to survive short outages of a target system. For more complex patterns (counting attempts, alerting after N failures) see [Retry attempts](../07-logics/retry-attempts.md).

⚠️ Never auto‑terminate `failure` on a writer. Failed data would silently disappear.

---

## 5️⃣ Comments tab

Free text. Write **why** this step exists, who owns the target system, or a ticket number. Comments are saved with the flow in version control 📝.

---

## 🧯 Troubleshooting

| Symptom | Check |
|---|---|
| ⚠️ Processor stays invalid | Hover over the triangle. Usually a required property, a disabled controller service, or an unconnected relationship |
| Processor is running but nothing happens | Is there data in the incoming queue? Is the **Run Schedule** very long? Is it set to **Primary node** and you're looking at another node? |
| 🟥 Bulletin on the processor | Hover over it, or open the [Bulletin Board](../04-monitoring/what-is-a-bulletin.md) |
| Queue in front keeps growing | The processor is a bottleneck: see [Backpressure](../06-cheat-sheet/common-difficulties/backpressure.md) |
| Need to see what a processor does with one FlowFile | [Debugging a processor](../06-cheat-sheet/debugging-a-processor.md) |
