# ✨ What's new in NiFi 2

NiFi 2 is the first major NiFi release in years. It's faster, more secure and much nicer to use, but it also **removes** several old features. This page is the 5‑minute summary; the [Migration guide](../01-migration/README.md) has the details.

## 🎉 The good stuff

| Feature | What it gives you |
|---|---|
| 🎨 **Brand new UI** | A modern, faster web UI (rebuilt in Angular). Same canvas concepts, cleaner dialogs, deep links to every component. See the [UI tour](nifi-2-ui-tour.md). |
| ☕ **Java 21** | Better performance and memory use, virtual threads under the hood. |
| 🐍 **Native Python processors** | Write processors in real Python 3 (with pip packages!) instead of Jython. See [Scripting migration](../01-migration/scripting-migration.md). |
| 🗂️ **Git‑based version control** | Version your flows directly in **GitLab**, GitHub, Bitbucket, Azure DevOps or Gitea, no NiFi Registry server needed. See [Version Control](../03-version-control/README.md). |
| ⚡ **Stateless process groups** | Run a process group as a single transaction: all‑or‑nothing delivery from source to destination. |
| 🧪 **Flow Analysis Rules** | Automatic "linting" for flows, e.g. forbid a processor type or enforce backpressure limits. |
| 🔑 **Parameter Providers** | Pull parameters from Kubernetes secrets, HashiCorp Vault, environment variables and more. |
| 🔌 **New Kafka components** | `ConsumeKafka` / `PublishKafka` backed by a shared `Kafka3ConnectionService`. See [Kafka migration](../01-migration/kafka-migration.md). |
| 🧊 **Apache Iceberg** | `PutIcebergRecord` with a REST catalog. See [Write to Iceberg](../08-flows/writers/write-to-iceberg.md). |
| 📊 **Better metrics** | More Prometheus metrics (cluster, primary node, coordinator). |

## 💔 What's gone

| Removed | Use instead |
|---|---|
| 📄 XML **Templates** | **Flow Definitions** (JSON) or Git version control. [Guide](../01-migration/templates-to-flow-definitions.md) |
| 🔤 **Variables** (Variable Registry) | **Parameter Contexts**. [Guide](../01-migration/variables-to-parameters.md) |
| ⏱️ **Event Driven** scheduling | **Timer Driven** |
| 📜 Jython, JavaScript (Nashorn), Lua, Ruby in `ExecuteScript` | **Groovy** or native **Python processors** |
| 🧓 `ConsumeKafka_2_6`, `PublishKafka_2_6`, etc. | `ConsumeKafka` / `PublishKafka` + `Kafka3ConnectionService` |
| 🌐 `GetHTTP` / `PostHTTP` | `InvokeHTTP` |
| 🔎 `PutElasticsearchHttp` & friends | `PutElasticsearchJson` / `PutElasticsearchRecord` |
| 🐝 Hive components | Iceberg, JDBC (`PutDatabaseRecord`) |
| 🗃️ `flow.xml.gz` | `flow.json.gz` (handled by us on NaaS) |

Full list: [Deprecated & removed components](../01-migration/deprecated-components.md) · [Deprecated & removed features](../01-migration/deprecated-features.md).

## 🤔 What does this mean for me?

- 🟦 **NaaS customers:** your flows need a short review before the upgrade. Follow the [Migration guide](../01-migration/README.md), most flows migrate with few or no changes 🙌.
- 🟩 **E2E customers:** we migrate the central environments for you. Read [E2E and NiFi 2](../09-e2e/e2e-and-nifi-2.md) to see if anything changes on your side (spoiler: almost nothing 😉).
