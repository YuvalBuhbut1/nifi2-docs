# 🔄 Migration guide: NiFi 1 ➡️ NiFi 2

Moving to NiFi 2 is a big step, but with a bit of preparation it's smooth sailing ⛵. This guide walks you through the whole journey, from "what do I need to check?" to "my flows run on NiFi 2" 🎉.

> 🟦 This guide is mainly for **NaaS** customers. 🟩 **E2E** customers: we migrate for you, see [E2E and NiFi 2](../09-e2e/e2e-and-nifi-2.md).

## 🗺️ The roadmap

```mermaid
flowchart LR
    A[1️⃣ Prepare<br/>requirements] --> B[2️⃣ Scan your flows<br/>for removed components]
    B --> C[3️⃣ Fix on NiFi 1<br/>while still on 1.x]
    C --> D[4️⃣ Version flows<br/>in GitLab]
    D --> E[5️⃣ We upgrade /<br/>create the NiFi 2 env]
    E --> F[6️⃣ Import & verify<br/>flows on NiFi 2]
    F --> G[7️⃣ Cut over<br/>& monitor 🎉]
```

| Step | What you do | Guide |
|---|---|---|
| 1️⃣ Prepare | Make sure you meet all prerequisites | [Requirements before migration](requirements-before-migration.md) |
| 2️⃣ Scan | Find removed/changed components in your flows | [Flow migration checklist](flow-migration-checklist.md) · [Deprecated components](deprecated-components.md) |
| 3️⃣ Fix on 1.x | Replace what you can **before** the upgrade (e.g. variables ➡️ parameters, templates ➡️ Git) | [Variables ➡️ Parameters](variables-to-parameters.md) · [Templates ➡️ Flow Definitions](templates-to-flow-definitions.md) · [Scripts](scripting-migration.md) · [Kafka](kafka-migration.md) |
| 4️⃣ Version | Put every process group under version control | [Version Control](../03-version-control/README.md) |
| 5️⃣ Upgrade | Request the migration of your NaaS environment | [NaaS environment migration](naas-environment-migration.md) |
| 6️⃣ Verify | Check every flow is valid, enable services, test with sample data | [Flow migration checklist](flow-migration-checklist.md#-after-the-upgrade) |
| 7️⃣ Cut over | Start flows, monitor closely for the first days | [Things you must monitor](../04-monitoring/things-you-must-monitor.md) |

## 🧠 The golden rule

> 💡 **Fix everything you can while you're still on NiFi 1.**
>
> The latest NiFi 1.x versions already contain most of the replacement components (parameters, `InvokeHTTP`, `PutElasticsearchJson`, `ConsumeJMS`, Groovy...). If your flow is clean on NiFi 1.28, the upgrade itself is a non‑event ✅.

## ⏱️ How long does it take?

| Your flows use... | Typical effort |
|---|---|
| Only standard processors, parameters, no templates/variables | 🟢 Minutes: just verify after the upgrade |
| Variables or templates | 🟡 Hours: convert to parameters / flow definitions |
| `ExecuteScript` with Jython / JavaScript | 🟠 A day or two: rewrite in Groovy or Python |
| Custom NARs | 🔴 Needs a rebuild for NiFi 2 + Java 21. Talk to us early! |

## ❓ Questions?

Check the [NiFi FAQ](../12-more/nifi-faq.md) or [contact us](../00-start-here/when-to-contact-whom.md) 💬.
