# 💧 NiFi 2 Docs by Team Sierra

Welcome! 👋 This is the home of our customer documentation for **Apache NiFi 2**, written by team **Sierra** (Data in Motion).

Here you'll find explanations of complex NiFi concepts, step‑by‑step guides for common flows, troubleshooting tips, and everything you need to **move your flows from NiFi 1 to NiFi 2** 🚀.

> 🧭 **New to NiFi?** Start with [NiFi for Dummies](docs/12-more/nifi-for-dummies.md).
> 🔄 **Migrating from NiFi 1?** Go straight to the [Migration Guide](docs/01-migration/README.md).
> 🆘 **Something is broken?** Jump to the [Cheat Sheet](docs/06-cheat-sheet/README.md) or see [when to contact whom](docs/00-start-here/when-to-contact-whom.md).

🌐 **Prefer a website?** The same docs are built into a searchable Docusaurus site, see [website/README.md](website/README.md).

All examples and screenshots were taken on **Apache NiFi 2.13.0** (the current release at the time of writing).

---

## 📚 Table of contents

### 🏁 Start here
- [Welcome to the NiFi 2 docs](docs/00-start-here/welcome.md)
- [When to contact whom](docs/00-start-here/when-to-contact-whom.md)
- [What's new in NiFi 2](docs/00-start-here/whats-new-in-nifi-2.md)
- [A tour of the new NiFi 2 UI](docs/00-start-here/nifi-2-ui-tour.md)

### 🔄 Migration from NiFi 1 to NiFi 2
- [Migration guide: overview and roadmap](docs/01-migration/README.md)
- [Requirements before migration](docs/01-migration/requirements-before-migration.md)
- [NaaS environment migration, step by step](docs/01-migration/naas-environment-migration.md)
- [Flow migration checklist](docs/01-migration/flow-migration-checklist.md)
- [Deprecated & removed components (and what replaces them)](docs/01-migration/deprecated-components.md)
- [Deprecated & removed features](docs/01-migration/deprecated-features.md)
- [Templates ➡️ Flow Definitions](docs/01-migration/templates-to-flow-definitions.md)
- [Variables ➡️ Parameter Contexts](docs/01-migration/variables-to-parameters.md)
- [Scripts: Jython / JavaScript ➡️ Groovy or Python processors](docs/01-migration/scripting-migration.md)
- [Kafka migration](docs/01-migration/kafka-migration.md)
- [NiFi 2.x release notes highlights](docs/01-migration/nifi-2-release-notes-highlights.md)

### 🧱 NiFi Basics
- [Attributes](docs/02-nifi-basics/attributes.md)
- [Controller Services](docs/02-nifi-basics/controller-services.md)
- [Counters](docs/02-nifi-basics/counters.md)
- [Data Provenance](docs/02-nifi-basics/data-provenance.md)
- [Expression Language](docs/02-nifi-basics/expression-language.md)
- [NiFi API](docs/02-nifi-basics/nifi-api.md)
- [Parameter Contexts](docs/02-nifi-basics/parameter-contexts.md)
- [Penalty & Yield](docs/02-nifi-basics/penalty-and-yield.md)
- [Records](docs/02-nifi-basics/records.md)
- [Relationships](docs/02-nifi-basics/relationships.md)

### 🗂️ Version Control
- [Version control in NiFi 2 (overview)](docs/03-version-control/README.md)
- [Connect your NaaS to a GitLab repo](docs/03-version-control/connect-naas-to-gitlab.md)
- [Working methodology](docs/03-version-control/working-methodology.md)
- [GitLab CI templates reference](docs/03-version-control/gitlab-ci-templates.md)
- [NiFi Registry (legacy)](docs/03-version-control/nifi-registry-legacy.md)

### 📈 Monitoring
- [What is a Bulletin?](docs/04-monitoring/what-is-a-bulletin.md)
- [Metrics breakdown](docs/04-monitoring/metrics-breakdown.md)
- [Provenance monitoring](docs/04-monitoring/provenance-monitoring.md)
- [Status monitoring](docs/04-monitoring/status-monitoring.md)
- [Things you must monitor](docs/04-monitoring/things-you-must-monitor.md)

### 🔭 OTel (OpenTelemetry)
- [OTel me why](docs/05-otel/otel-me-why.md)
- [OTel me how](docs/05-otel/otel-me-how.md)
- [OTel me what](docs/05-otel/otel-me-what.md)
- [Which processors fail to preserve context?](docs/05-otel/processors-that-break-context.md)
- [No OTel: removing processor spans](docs/05-otel/no-otel-remove-processor-spans.md)

### 🧰 Cheat Sheet
- [Cheat Sheet home](docs/06-cheat-sheet/README.md)
- Common difficulties: [Backpressure](docs/06-cheat-sheet/common-difficulties/backpressure.md) · [Bulletin errors](docs/06-cheat-sheet/common-difficulties/bulletin-errors.md) · [Content PVC utilization is high](docs/06-cheat-sheet/common-difficulties/content-pvc-utilization-high.md) · [Deadlock](docs/06-cheat-sheet/common-difficulties/deadlock.md) · [Investigation tools](docs/06-cheat-sheet/common-difficulties/investigation-tools.md) · [Load balancing FlowFiles](docs/06-cheat-sheet/common-difficulties/load-balancing-flowfiles.md)
- [Debugging a processor](docs/06-cheat-sheet/debugging-a-processor.md)
- [Read/Write with HTTPS & TLS](docs/06-cheat-sheet/read-write-with-https-tls.md)
- [SMB processors common errors](docs/06-cheat-sheet/smb-processors-common-errors.md)
- [NiFi and TLS: working with certificates](docs/06-cheat-sheet/nifi-and-tls-certificates.md)
- [Node status history](docs/06-cheat-sheet/node-status-history.md)

### 🧠 Logics (common patterns)
- [Logics home](docs/07-logics/README.md) — file format conversion, load distribution, scripts, extraction, rate limiting, merging, retries, routing, SQL over FlowFiles, logging, compression and more.

### 🔌 Documented Flows
- [Readers](docs/08-flows/readers/README.md) — HTTP, Kafka, Kafka‑S3, MongoDB, RabbitMQ, S3, SQL DB, SMB share, IBM MQ
- [Writers](docs/08-flows/writers/README.md) — Redis cache, Elasticsearch, DataPower, Iceberg, Kafka, Kafka‑S3, MongoDB, RabbitMQ, S3, SQL DB, SMB share, IBM MQ

### 🔁 Everything to Everything (E2E)
- [E2E home](docs/09-e2e/README.md) · [Logics](docs/09-e2e/logics/README.md) · [Readers](docs/09-e2e/readers/README.md) · [Writers](docs/09-e2e/writers/README.md)
- [E2E terms of use](docs/09-e2e/e2e-terms-of-use.md) · [Migrate E2E to NaaS](docs/09-e2e/migrate-e2e-to-naas.md) · [E2E and NiFi 2](docs/09-e2e/e2e-and-nifi-2.md)

### ☁️ NaaS (NiFi as a Service)
- [What is NaaS?](docs/10-naas/what-is-naas.md)
- [Add a GitLab registry: operation guide](docs/10-naas/add-gitlab-registry-operation-guide.md)
- [NaaS terms of use](docs/10-naas/naas-terms-of-use.md)
- [NAR plugins](docs/10-naas/nar-plugins.md)
- [NiFi Registry bucket (legacy)](docs/10-naas/nifi-registry-bucket.md)
- [Upgrade your environment](docs/10-naas/upgrade-your-environment.md)

### 🧩 Extensions & more
- [NiFi Auto Login](docs/11-extensions/nifi-auto-login.md)
- [NiFi for Dummies](docs/12-more/nifi-for-dummies.md)
- [NiFi Ninja 🥷](docs/12-more/nifi-ninja.md)
- [NiFi FAQ](docs/12-more/nifi-faq.md)

---

## ✍️ Contributing

Found a mistake or want to add a guide? See [CONTRIBUTING.md](CONTRIBUTING.md). Screenshots that are still missing are tracked in [SCREENSHOTS.md](SCREENSHOTS.md).

Enjoy! 💖
