# 🎨 A tour of the new NiFi 2 UI

NiFi 2 comes with a completely rebuilt user interface. The concepts are the same (canvas, processors, connections, process groups), but many buttons moved. This tour will get you comfortable in 10 minutes ⏱️.

> 📸 All screenshots were taken on Apache NiFi 2.13.0.

## 🔐 1. Logging in

![NiFi 2 login page](../assets/screenshots/ui-login.png)

<!-- TODO(sierra): replace with a screenshot of the NaaS login (OIDC / certificate) if it differs, or link to the Auto Login extension. -->
On our NaaS clusters you'll usually be logged in automatically, see [NiFi Auto Login](../11-extensions/nifi-auto-login.md).

## 🖼️ 2. The canvas

![The NiFi 2 canvas with process groups](../assets/screenshots/ui-canvas-root-with-groups.png)

| Area | What it's for |
|---|---|
| 🔝 **Top toolbar** | Drag components onto the canvas: Processor, Input/Output Port, Process Group, Remote Process Group, Funnel, **Import from Registry**, Label. |
| 📊 **Status bar** (under the toolbar) | Active threads, queued FlowFiles, running/stopped/invalid/disabled counts, version‑control state, last refresh time. |
| 🧭 **Navigation panel** (left) | Zoom, fit, actual size, mini‑map. |
| 🕹️ **Operation panel** (left) | Configure, enable/disable, start/stop, copy, group, change color, delete the **selected** component. |
| 🍞 **Breadcrumbs** (bottom) | Where you are in the process group hierarchy. Click to go up. |
| 🔍 **Search** (top‑right) | Find any component by name, ID or property value. |

## ➕ 3. Adding a processor

Drag the **Processor** icon (first icon in the toolbar) onto the canvas. The **Add Processor** dialog opens:

![Add Processor dialog](../assets/screenshots/ui-add-processor-dialog.png)

Type in the filter box to search by name or tag, for example `kafka`:

![Searching for Kafka processors](../assets/screenshots/ui-add-processor-search-kafka.png)

💡 **Tip:** the description at the bottom of the dialog tells you exactly what the processor does. Double‑click a row to add it.

## ⚙️ 4. Configuring a processor

Double‑click a processor (or right‑click ➡️ **Configure**). The dialog has 5 tabs:

| Tab | What you set there |
|---|---|
| **Settings** | Name, penalty duration, yield duration, bulletin level |
| **Scheduling** | Run schedule, concurrent tasks, execution node (All nodes / Primary node) |
| **Properties** | The processor's own configuration |
| **Relationships** | Which relationships to **auto‑terminate** or **retry** |
| **Comments** | Free text, use it! 📝 |

![Processor Settings tab](../assets/screenshots/ui-processor-settings-tab.png)

![Processor Properties tab](../assets/screenshots/ui-processor-properties-tab.png)

![Processor Relationships tab](../assets/screenshots/ui-processor-relationships-tab.png)

> ℹ️ When a processor is **running**, the dialog opens as read‑only **Processor Details**. Stop the processor to edit it.

## 🖱️ 5. Context menus

Right‑click anything on the canvas to see what you can do with it.

**Processor menu:** configure, start/stop, view data provenance, **replay last event**, view status history, view documentation, view connections, center in view, change color, copy...

![Processor context menu](../assets/screenshots/ui-processor-context-menu.png)

**Process group menu:** configure, controller services, parameters, **Version**, enter group, start/stop, enable/disable controller services, **Download Flow Definition**, empty all queues...

![Process group context menu](../assets/screenshots/ui-process-group-context-menu.png)

## ☰ 6. The global menu

The ☰ button (top‑right) opens the global menu: Summary, Counters, Bulletin Board, Data Provenance, Controller Settings, Parameter Contexts, Flow Configuration History, Node Status History, System Diagnostics, Help, About.

![Global menu](../assets/screenshots/ui-global-menu.png)

## 🧾 7. Useful pages at a glance

| Page | Screenshot | Read more |
|---|---|---|
| 📋 Summary | ![Summary](../assets/screenshots/ui-summary.png) | [Status monitoring](../04-monitoring/status-monitoring.md) |
| 🔔 Bulletin Board | ![Bulletins](../assets/screenshots/ui-bulletin-board.png) | [What is a Bulletin?](../04-monitoring/what-is-a-bulletin.md) |
| 🧬 Data Provenance | ![Provenance](../assets/screenshots/ui-provenance.png) | [Data Provenance](../02-nifi-basics/data-provenance.md) |
| 🧮 Counters | ![Counters](../assets/screenshots/ui-counters.png) | [Counters](../02-nifi-basics/counters.md) |
| 🔑 Parameter Contexts | ![Parameter contexts](../assets/screenshots/ui-parameter-contexts-list.png) | [Parameter Contexts](../02-nifi-basics/parameter-contexts.md) |
| 🕰️ Flow Configuration History | ![History](../assets/screenshots/ui-flow-configuration-history.png) | Who changed what and when |

## 🔄 Where did it go? (NiFi 1 ➡️ NiFi 2)

| In NiFi 1 you used... | In NiFi 2 you'll find it... |
|---|---|
| Right‑click canvas ➡️ **Upload template** / Templates menu | ❌ Gone. Use **Download / Upload Flow Definition** or **Import from Registry**. See [Templates ➡️ Flow Definitions](../01-migration/templates-to-flow-definitions.md) |
| Process group ➡️ **Variables** | ❌ Gone. Use **Parameters**. See [Variables ➡️ Parameters](../01-migration/variables-to-parameters.md) |
| Operate palette on the left | **Operation** panel, same place |
| Controller Settings ➡️ Registry Clients (NiFi Registry only) | ☰ ➡️ **Controller Settings** ➡️ **Registry Clients** (now also GitLab, GitHub...) |
| Processor ➡️ Scheduling ➡️ **Event driven** | ❌ Gone. Use **Timer driven** |
