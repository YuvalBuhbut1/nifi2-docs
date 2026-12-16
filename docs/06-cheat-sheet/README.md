# 🧰 NiFi Cheat Sheet

Something's wrong and you need answers **now**? You're in the right place 🚑.

## 🔥 Quick triage

```mermaid
flowchart TD
    A[😟 My flow isn't working] --> B{Red squares /<br/>bulletins?}
    B -- Yes --> C[📖 Bulletin errors]
    B -- No --> D{Queues full /<br/>growing?}
    D -- Yes --> E[🚦 Backpressure]
    D -- No --> F{Processors stopped<br/>or invalid ⚠️?}
    F -- Yes --> G[🔧 Debugging a processor]
    F -- No --> H{Data doesn't<br/>arrive at all?}
    H -- Yes --> I[🧬 Investigation tools<br/>provenance & lineage]
    H -- No --> J[💽 Content PVC high /<br/>🔒 Deadlock]
```

## 📚 Pages

### Common difficulties
| Page | When |
|---|---|
| 🚦 [Backpressure](common-difficulties/backpressure.md) | Queues are full, upstream stopped |
| 🔔 [Bulletin errors](common-difficulties/bulletin-errors.md) | A list of common error messages and their fixes |
| 💽 [Content PVC utilization is high](common-difficulties/content-pvc-utilization-high.md) | Disk alert on the content repository |
| 🔒 [Deadlock](common-difficulties/deadlock.md) | Everything's full and nothing moves |
| 🕵️ [Investigation tools](common-difficulties/investigation-tools.md) | Where to look, in which order |
| ⚖️ [Load balancing FlowFiles](common-difficulties/load-balancing-flowfiles.md) | One node does all the work |

### More
| Page | When |
|---|---|
| 🐛 [Debugging a processor](debugging-a-processor.md) | A specific processor misbehaves |
| 🔐 [Read/Write with HTTPS & TLS](read-write-with-https-tls.md) | Calling or exposing HTTPS endpoints |
| 📁 [SMB processors common errors](smb-processors-common-errors.md) | Windows shares |
| 🪪 [NiFi and TLS: working with certificates](nifi-and-tls-certificates.md) | Keystores, truststores, PEM, PKCS12 |
| 📈 [Node status history](node-status-history.md) | Is the node itself healthy? |

## ⌨️ Handy shortcuts

| Shortcut | Does |
|---|---|
| `Ctrl/⌘ + A` | Select all on the canvas |
| `Ctrl/⌘ + C` / `V` | Copy / paste components |
| `Delete` | Delete selection (stopped components, empty queues) |
| `Esc` | Close dialog / deselect |
| Double‑click | Configure (or enter a process group) |
| Shift + drag | Select a region |
