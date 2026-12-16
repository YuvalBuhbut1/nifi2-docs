# 🔔 What is a Bulletin?

A **bulletin** is a short message a component shows when something noteworthy happens, usually a **warning or an error** ⚠️. It's the first place to look when a flow misbehaves.

## 👀 Where do I see bulletins?

| Where | What you see |
|---|---|
| 🟥 **On the component** | A red/yellow square in the top‑right corner of the processor. Hover it to read the last bulletins |
| 📦 **On the process group** | A bulletin icon if anything inside has bulletins |
| 🔔 **Bulletin Board** (☰ ➡️ Bulletin Board) | All bulletins of the cluster, newest first, with search & auto‑refresh |
| 📊 **Status bar** (top‑right icon) | Controller‑level bulletins (e.g. disk space) |

![Bulletin Board](../assets/screenshots/ui-bulletin-board.png)

In this example, `InvokeHTTP` can't resolve the host `unreachable-api.invalid` (`UnknownHostException`). The message tells you **which FlowFile**, **which component** (click its ID to jump there) and **why** 🔍.

![A flow with a failing processor](../assets/screenshots/ui-troubleshooting-flow.png)

## 📏 Bulletin levels

Each processor has a **Bulletin Level** (Settings tab), default `WARN`:

| Level | Shows |
|---|---|
| `DEBUG` | Everything (very noisy) |
| `INFO` | Informational and above |
| `WARN` ✅ default | Warnings and errors |
| `ERROR` | Errors only |
| `NONE` | Nothing |

## ⏳ How long do bulletins stay?

Bulletins are kept **in memory for 5 minutes** (and up to a fixed number per component). After that they disappear, even if the problem continues 😬. That's why you should also [monitor](things-you-must-monitor.md) them, not just look at the UI.

## 🧯 Reading a bulletin like a pro

```text
10:26:21 UTC  ERROR  7e6102cc-01a2-1000-2738-5dd0610db4ce
InvokeHTTP[id=7e6102cc-...] Request Processing failed: FlowFile[filename=a1b2...]: java.net.UnknownHostException: unreachable-api.invalid
```

| Part | Tells you |
|---|---|
| `ERROR` | Severity |
| `InvokeHTTP[id=...]` | Processor type and ID (click the ID in the UI to go there) |
| `FlowFile[filename=...]` | Which FlowFile was involved, search it in [provenance](../02-nifi-basics/data-provenance.md) |
| `java.net.UnknownHostException` | The root cause, search it in the [Cheat Sheet](../06-cheat-sheet/common-difficulties/bulletin-errors.md) 🔎 |

📖 Common errors and fixes: [Bulletin errors](../06-cheat-sheet/common-difficulties/bulletin-errors.md)
