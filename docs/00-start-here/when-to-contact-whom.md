# ☎️ When to contact whom

Something isn't working? Before you open a ticket, this page helps you reach the right people **fast** ⚡.

<!-- TODO(sierra): fill in the real channels, phone numbers, links and the names of neighboring teams. The structure below mirrors the NiFi 1 docs page. -->

## 🧭 Quick decision guide

```mermaid
flowchart TD
    A[Something is wrong 😟] --> B{Is the NiFi UI<br/>reachable?}
    B -- No --> C[🔴 Platform issue<br/>Contact team Sierra]
    B -- Yes --> D{Are bulletins pointing to<br/>an external system?<br/>e.g. Kafka, DB, S3}
    D -- Yes --> E[🟠 Contact the owner<br/>of that system]
    D -- No --> F{Is it about flow design<br/>or a processor config?}
    F -- Yes --> G[🟡 Check the Cheat Sheet,<br/>then ask the NiFi community]
    F -- No --> C
```

## 📇 Contacts

| Topic | Who | How |
|---|---|---|
| NaaS cluster down, UI unreachable, pods restarting | Team Sierra on‑call | `<phone / VoIP>` · `<help link>` |
| Request a new NaaS environment, upgrade, NAR plugin, resources | Team Sierra | ServiceNow request: `<form link>` |
| E2E flow not delivering / new E2E flow | Team Sierra | ServiceNow request: `<form link>` |
| Flow design questions, best practices | NiFi community in the org | `<community channel>` |
| Kafka / S3 / DB / Elastic / IBM MQ issues | The owner of the external system | their own support channel |
| Certificates (TLS) | `<PKI team>` | `<link>` |

## 📝 What to include in your request

To help us help you faster, always include:

- 🏷️ Your **environment name** (NaaS cluster name or E2E flow ID)
- 🔢 Your **NiFi version** (top‑right menu ☰ ➡️ **About**)
- 🧩 The **process group / processor** name and ID
- 📋 The **bulletin text** (copy it from the [Bulletin Board](../04-monitoring/what-is-a-bulletin.md))
- 🕒 **When** it started and whether anything changed (deploy, new version, certificate rotation)
