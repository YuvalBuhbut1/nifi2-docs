# 📰 NiFi 2 release notes, in short

A quick, customer‑friendly summary of what each NiFi 2 version brought, from **2.0.0** to **2.13.0**. Only the highlights that matter when you build and run flows are listed here, not every fix.

📚 Full details: [Apache NiFi release notes](https://cwiki.apache.org/confluence/display/NIFI/Release+Notes).

<!-- TODO(sierra): mark which version each NaaS / E2E environment runs. -->

| Version | Released | In one line |
|---|---|---|
| [2.13.0](#2130) | Nov 2026 | Gitea registry client, virtual‑thread scheduling, Protobuf writer |
| [2.12.0](#2120) | Sep 2026 | SQS visibility processor, `PutUDP` deprecated |
| [2.11.0](#2110) | Aug 2026 | Rebase for versioned flows, backlog view |
| [2.10.0](#2100) | Jun 2026 | Create Git branches from NiFi, more flexible JSON |
| [2.9.0](#290) | Apr 2026 | Connectors (first version), GCS for Iceberg |
| [2.8.0](#280) | Feb 2026 | NiFi Registry deprecated in favor of Git, `UpdateGauge` |
| [2.7.x](#27x) | Dec 2025 | Clear bulletins, stack traces in bulletins, Parquet viewer |
| [2.6.0](#260) | Sep 2025 | Azure DevOps registry client, Protobuf reader |
| [2.5.0](#250) | Jul 2025 | Kafka OAuth, XLS in `ExcelReader`, Elasticsearch 9 |
| [2.4.0](#240) | May 2025 | Bitbucket registry client, OAuth 2.0 service, faster Python installs |
| [2.3.0](#230) | Mar 2025 | Box processors, S3 object tags |
| [2.2.0](#220) | Jan 2025 | Database Dialect Service, paste versioned flows |
| [2.1.0](#210) | Dec 2024 | Copy/paste between clusters, PEM TLS service, Python state |
| [2.0.0](#200) | Nov 2024 | The first NiFi 2 release: new UI, Git registry, Python processors |

---

## 2.13.0

📅 November 2026

- 🦊 **Gitea Flow Registry Client**: version flows in Gitea, next to GitLab, GitHub, Bitbucket and Azure DevOps.
- ⚡ **Virtual Thread** scheduling strategy for processors: many waiting tasks (HTTP calls, DB calls) with fewer real threads.
- 🧾 **Protobuf Record Writer**, to go with the Protobuf reader from 2.6.
- 🗄️ **Azure Entra Database Password Provider** for passwordless Azure SQL connections.
- 🚀 Stateless process groups can keep FlowFile content **in memory**.
- ⚠️ Good to know: PEM private keys must be **PKCS8** ([how to convert](../06-cheat-sheet/nifi-and-tls-certificates.md)); the Redis cache needs the **`EVAL`** permission ([details](../08-flows/writers/write-to-distributed-map-cache-redis.md)); new metrics `cluster_is_primary_node` and `cluster_is_cluster_coordinator`.

## 2.12.0

📅 September 2026

- 📨 New `ChangeSQSMessageVisibilityTimeout` processor for AWS SQS.
- 🔐 Pluggable encryption of sensitive properties.
- 🗑️ Deprecated: `PutUDP`, FlowFile Packaging Format versions 1 and 2.
- ⚠️ Good to know: TLS certificates must match **DNS host names**; the `connected_nodes` label was removed from the `cluster_connected_node_count` metric.

## 2.11.0

📅 August 2026

- 🔀 **Rebase** for versioned process groups: bring in the latest changes from Git before you commit your own.
- 📊 **Backlog** information for processors, to see how much work is waiting.

## 2.10.0

📅 June 2026

- 🌿 **Create Git branches** straight from NiFi when versioning a flow.
- 🧾 **More lenient JSON readers** and a more flexible JSON writer.
- 🔑 Parameters can reference values from **inherited parameter contexts**.
- 👤 Commits to Git now record both **author and committer**.
- 💾 Better reclaiming of content repository disk space.
- ⚠️ Good to know: some RecordPath functions return clearer types (`format()` / `toString()` ➡️ string, `toDate()` ➡️ timestamp).

## 2.9.0

📅 April 2026

- 🔌 First version of **Connectors**: packaged, ready‑made integrations.
- 🧊 **Google Cloud Storage** support for Iceberg.
- 🐛 Fixed duplicates in `ConsumeKafka` during consumer rebalances.

## 2.8.0

📅 February 2026

- 🗂️ **NiFi Registry is deprecated.** Use the Git‑based registry clients instead ([Version control](../03-version-control/README.md)).
- 📏 New `UpdateGauge` processor for custom metrics.
- 🌳 The provenance lineage graph shows the **component type** of each step.
- 🔑 Tags support for the AWS Secrets Manager parameter provider.
- 🐛 Fixed: Parquet reader date/time types, `RenameRecordField` with many records.

## 2.7.x

📅 December 2025 (2.7.0, then fix releases 2.7.1 and 2.7.2)

- 🧹 **Clear bulletins** from the UI, and see the **stack trace** of a bulletin.
- 👀 **Parquet** content viewer.
- 🧊 `PutIcebergRecord` gained **AWS and Azure** storage providers.
- 🌊 New `ConsumeKinesis` built on KCL 3.
- ✅ Registry clients can be **verified** before use.
- 🔐 More passwordless options: Snowflake key pair, GCP Workload Identity, AWS web identity, IAM auth for AWS RDS in the DB connection pool, OAuth for Azure Event Hubs.
- ⚠️ Good to know: some **property names changed** (existing flows are updated automatically); prefer 2.7.2 over 2.7.0.

## 2.6.0

📅 September 2025

- ☁️ **Azure DevOps** Flow Registry Client.
- 🧾 **Protobuf** record reader with schema registry support.
- 🔒 SFTP processors moved to a new SSH library (Apache MINA SSHD).
- 🗑️ Deprecated: `CompressContent` (use `ModifyCompression`), `GetAzureEventHub` (use `ConsumeAzureEventHub`), `ConvertAvroToParquet`.

## 2.5.0

📅 July 2025

- 🔐 **OAuth (SASL/OAUTHBEARER)** for Kafka processors.
- 📊 `ExcelReader` reads old binary **`.xls`** files too.
- 🏷️ `ConsumeKafka` can inject Kafka metadata into records (**Inject Metadata** output strategy).
- 📚 AWS Glue schema registry support.
- 🔎 Works with **Elasticsearch 9**.

## 2.4.0

📅 May 2025

- 🪣 **Bitbucket** Flow Registry Client.
- 🔑 **OAuth 2.0** access token controller service (JWT bearer flow).
- 🐍 Python processor dependencies install much faster (uses `uv`).
- 📨 Kafka processors reworked; AWS MSK IAM authentication.
- ⏱️ Registry clients check for new flow versions every **30 minutes** (was 1 minute).
- ⚠️ Good to know: `ListenHTTP` no longer has a rate limit property, use `ControlRate` ([Limiting rates](../07-logics/limiting-rates.md)).

## 2.3.0

📅 March 2025

- 📦 **Box** processors (events, file info, collaborators, group members).
- 🏷️ S3 object tagging processor.
- 📨 `ConsumeGCPubSub` supports records.
- 🔐 JWT authentication for Elasticsearch.
- 🐛 Fixed: load‑balanced connections not spreading FlowFiles evenly.

## 2.2.0

📅 January 2025

- 🗄️ **Database Dialect Service** for the SQL processors.
- 📋 Paste **versioned** flow definitions onto the canvas.
- 🧭 New RecordPath function `arrayOf`.
- 🔐 OAuth for the Workday processor; GCP domain‑wide delegation.

## 2.1.0

📅 December 2024

- 📋 **Copy and paste** flows between NiFi clusters.
- 🔐 `PEMEncodedSSLContextProvider`: use PEM certificate files (for example Kubernetes secrets) directly.
- 🐍 Python processors can keep **state**.

## 2.0.0

📅 November 2024: the first NiFi 2 release 🎉

- 🎨 A completely **new user interface** ([UI tour](../00-start-here/nifi-2-ui-tour.md)).
- 🦊 Version flows **directly in GitLab** (and GitHub) with Git registry clients.
- 🐍 **Python processors** ([guide](../01-building-flows/python-processors.md)).
- ⚡ **Stateless** process groups.
- 🧪 **Flow Analysis Rules** to enforce flow conventions.
- 📨 New `ConsumeKafka` / `PublishKafka` with a shared Kafka connection service.
- 👀 Redesigned content viewer.
- ☕ Runs on **Java 21**.
- 🗑️ Removed: templates (use [flow definitions](../03-version-control/flow-definitions.md)), variables (use [parameters](../02-nifi-basics/parameter-contexts.md)), and many old components such as HBase, Kudu, `PutIceberg`, `ListenSMTP` and the old Kafka 2.6 processors.
