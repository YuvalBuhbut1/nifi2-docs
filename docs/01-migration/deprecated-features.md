# 🧹 Deprecated & removed features

Besides components, NiFi 2 also removes a few **framework features**. Here's what they were and what to do instead.

| ❌ Feature | ✅ Replacement | Guide |
|---|---|---|
| 📄 XML **Templates** | Flow Definitions (JSON) & Git version control | [Templates ➡️ Flow Definitions](templates-to-flow-definitions.md) |
| 🔤 **Variables** / Variable Registry | Parameter Contexts | [Variables ➡️ Parameters](variables-to-parameters.md) |
| ⏱️ **Event Driven** scheduling | Timer Driven (with a small run schedule like `0 sec`) | below |
| 🗓️ Quartz **CRON** syntax | Spring CRON syntax | below |
| 📜 Jython, JavaScript, Lua, Ruby script engines | Groovy, Python processors | [Scripting migration](scripting-migration.md) |
| 🔒 Repository encryption | Encrypted storage at the platform level (handled by us) | — |
| 🔑 Old sensitive‑property algorithms (PBE...) | `NIFI_PBKDF2_AES_GCM_256` (handled by us) | — |
| 🗂️ NiFi Registry (deprecated in 2.8) | Git flow registry clients (GitLab) | [Version Control](../03-version-control/README.md) |
| 🛂 Component‑level authorization (NIP‑24, removed in 2.10) | Process‑group‑level policies | — |
| 🪪 OCSP validation of client certificates (removed in 2.7) | — | — |

## ⏱️ Event Driven scheduling

In NiFi 1 some processors could run "event driven" (only when data arrives). In NiFi 2 this mode is gone.

**What to do:** open the processor ➡️ **Scheduling** tab ➡️ set **Scheduling Strategy** = `Timer driven`, and **Run Schedule** = `0 sec`. NiFi automatically backs off when there's no data, so this doesn't waste CPU 💚.

## 🗓️ CRON scheduling

NiFi 2 parses CRON expressions with Spring's `CronExpression` instead of Quartz. The differences:

| | NiFi 1 (Quartz) | NiFi 2 (Spring) |
|---|---|---|
| Fields | 6 or **7** (optional year) | **6** only: `sec min hour day-of-month month day-of-week` |
| Day of week numbers | 1‑7 (1 = Sunday) | 0‑7 (0 or 7 = Sunday) |
| `?` | Required in day‑of‑month or day‑of‑week | Allowed, but not required |

✅ **Best practice:** use named days, which mean the same thing in both:

```text
0 0 2 * * MON-FRI      ➡️ every weekday at 02:00:00
0 */15 * * * *         ➡️ every 15 minutes
0 30 6 1 * *           ➡️ the 1st of every month at 06:30
```

⚠️ An expression like `0 0 2 ? * 2-6 *` (Quartz, Monday‑Friday) must become `0 0 2 * * MON-FRI`.

## 🔁 Behavior changes worth knowing

- **Parameters from Parameter Providers** are no longer stored in the flow; they're fetched at startup, so the source (e.g. Kubernetes secret) must be available.
- **IPv4 is no longer forced**; hosts that resolve to IPv6 may behave differently.
- **Date formats** use Java's `DateTimeFormatter` instead of `SimpleDateFormat`. Most patterns are the same, but exotic ones (e.g. `YYYY` vs `yyyy`) behave differently. Double‑check date patterns in Expression Language and record readers 📅.
