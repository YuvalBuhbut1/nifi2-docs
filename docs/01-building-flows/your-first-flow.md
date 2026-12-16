# 🐣 Your first flow, step by step

In this tutorial you build a small flow that **creates a sample order, tags it with attributes, and logs it**. It takes about 15 minutes and teaches you the moves you'll use in every flow: adding processors, connecting them, configuring, starting, and looking at the data 👀.

Here is what you'll have at the end:

![The finished first flow: three processors connected top to bottom](../assets/screenshots/ui-first-flow-canvas.png)

```mermaid
flowchart TD
    G[🧪 Create sample order<br/>GenerateFlowFile] -->|success| U[🏷️ Tag the order<br/>UpdateAttribute]
    U -->|success| L[📝 Log the order<br/>LogAttribute]
```

> 💡 Nothing here touches a real system, so it is safe to try on any environment you have access to. Delete the group when you're done.

---

## 🧰 Before you start: the canvas in 30 seconds

![The NiFi 2 canvas](../assets/screenshots/ui-canvas-root.png)

- 🔝 **Top toolbar:** the components you can drag onto the canvas. From left to right: **Processor**, **Input Port**, **Output Port**, **Process Group**, **Remote Process Group**, **Funnel**, **Import from Registry** and **Label**.
- 🔢 **Status bar** (under the toolbar): how many processors are running ▶, stopped ⏹, invalid ⚠️, and how much data is queued.
- 🧭 **Navigation panel** (left): zoom and a mini‑map.
- 🎮 **Operation panel** (left): start ▶, stop ⏹, configure ⚙️ and more for whatever is selected.
- 🍞 **Breadcrumbs** (bottom): where you are. Click **NiFi Flow** to go back to the top.
- ☰ **Global menu** (top right): Summary, Bulletin Board, Data Provenance, Parameter Contexts, Controller Settings and more.

Full tour: [NiFi 2 UI tour](../00-start-here/nifi-2-ui-tour.md).

---

## 1️⃣ Create a process group for your flow

Always build inside a **process group**, never directly on the top‑level canvas. It keeps your flow in one box that you can start, stop, version and delete as a unit.

1. Drag the **Process Group** icon (4th in the toolbar) onto the canvas.
2. Name it `My First Flow` and click **Add**.
3. **Double‑click** the new group to enter it. The breadcrumbs now show `NiFi Flow » My First Flow`.

## 2️⃣ Add a processor that creates data

`GenerateFlowFile` creates FlowFiles out of thin air. It's perfect for testing 🧪.

1. Drag the **Processor** icon (1st in the toolbar) onto the canvas.
2. In the **Add Processor** dialog, type `GenerateFlowFile` in the filter box.
3. Select it and click **Add**.

![The Add Processor dialog](../assets/screenshots/ui-add-processor-dialog.png)

💡 The filter searches names, tags and descriptions. Try typing `kafka`, `json` or `s3` to see what's available.

The processor appears with a ⚠️ yellow triangle. That's normal: it means **invalid**, something still needs to be configured. Hover over the triangle to see what.

## 3️⃣ Configure it

Double‑click the processor (or right‑click ➡️ **Configure**).

**Settings tab:** set **Name** to `Create sample order`. A good name says what the step does.

**Scheduling tab:** set **Run Schedule** to `10 sec`, so it creates one FlowFile every 10 seconds instead of thousands per second 😅.

![Scheduling tab with Run Schedule 10 sec](../assets/screenshots/ui-first-flow-generate-scheduling.png)

**Properties tab:** set **Custom Text** to:

```json
{"customer":"Dana","order":1001,"amount":250}
```

![GenerateFlowFile properties](../assets/screenshots/ui-first-flow-generate-properties.png)

Click **Apply**.

## 4️⃣ Add a processor that tags the data

`UpdateAttribute` adds or changes **attributes**: the key/value labels that travel with every FlowFile ([what are attributes?](../02-nifi-basics/attributes.md)).

1. Add an `UpdateAttribute` processor below the first one and name it `Tag the order`.
2. In **Properties**, click the ➕ button to add two new properties:

| Property name | Value |
|---|---|
| `source.system` | `my-first-flow` |
| `mime.type` | `application/json` |

![UpdateAttribute with two added properties](../assets/screenshots/ui-first-flow-updateattribute-properties.png)

Every property you add to `UpdateAttribute` becomes an attribute on each FlowFile that passes through. Values can use the [Expression Language](../02-nifi-basics/expression-language.md), for example `${now():format('yyyy-MM-dd')}`.

## 5️⃣ Connect the two processors

1. Hover over `Create sample order`. An arrow icon ➡️ appears in its middle.
2. Drag the arrow onto `Tag the order` and release.
3. In the **Create Connection** dialog, tick the **success** relationship and click **Add**.

<!-- SCREENSHOT-NEEDED: the Create Connection dialog with the success relationship ticked. -->

You now have a **connection**: a queue that holds FlowFiles between the two processors 🚰. The triangle on `Create sample order` disappears, because every relationship is now handled.

💡 Each processor has **relationships**: named exits such as `success`, `failure`, `matched`. Every relationship must either go into a connection, or be **auto‑terminated** (thrown away). Read more in [Relationships](../02-nifi-basics/relationships.md).

## 6️⃣ Add the last step and finish the wiring

1. Add a `LogAttribute` processor and name it `Log the order`.
2. Connect `Tag the order` ➡️ `Log the order` with the **success** relationship.
3. Configure `Log the order` ➡️ **Relationships** tab ➡️ tick **terminate** on `success`. This is the end of the line, so we're done with the FlowFile after logging it.

![LogAttribute relationships tab with success terminated](../assets/screenshots/ui-first-flow-logattribute-relationships.png)

All three processors should now be ⏹ **stopped** (red square) with no ⚠️ triangle.

## 7️⃣ Run it and watch the data

1. Right‑click `Create sample order` ➡️ **Start**, then do the same for `Tag the order`.
2. **Leave `Log the order` stopped** for now.
3. Wait 30 seconds. The queue in front of `Log the order` fills up: `Queued 3`, `Queued 4`...

This "start everything except the last step" trick lets you inspect the data before it leaves 🕵️.

## 8️⃣ Look inside the queue

Right‑click the connection in front of `Log the order` ➡️ **List Queue**.

![The queue listing](../assets/screenshots/ui-first-flow-queue.png)

Click the **⋮** at the end of a row:
- **View details** shows the FlowFile's size, age and **Attributes**. You'll find `source.system` and `mime.type` that you added 🎉.
- **View content** opens the JSON you typed.

| Details | Attributes |
|---|---|
| ![FlowFile details](../assets/screenshots/ui-flowfile-details.png) | ![FlowFile attributes](../assets/screenshots/ui-flowfile-attributes.png) |

## 9️⃣ Finish the run

Start `Log the order`. The queue drains, and the attributes are written to the NiFi log. To see what happened to a specific FlowFile afterwards, right‑click any processor ➡️ **View Data Provenance** ([Data Provenance](../02-nifi-basics/data-provenance.md)).

When you're done, select the whole group and stop it ⏹ (Operation panel, or right‑click the group ➡️ **Stop**).

---

## 🎓 What you just learned

| Concept | Where you met it |
|---|---|
| **FlowFile** = content + attributes | Steps 2, 4 and 8 |
| **Processor** = one step of work | Steps 2, 4, 6 |
| **Relationship** = a processor's exit | Steps 5 and 6 |
| **Connection** = a queue between steps | Steps 5 and 8 |
| **Process group** = a box around a flow | Step 1 |
| **Scheduling** = how often a processor runs | Step 3 |

## 🚀 Where to go next

- ⚙️ [Configuring processors](configuring-processors.md): concurrency, CRON, retries.
- 🚰 [Connections and queues](connections-and-queues.md): back pressure and load balancing.
- 🔌 Swap `GenerateFlowFile` for a real source: [Readers](../08-flows/readers/README.md), and `LogAttribute` for a real target: [Writers](../08-flows/writers/README.md).
