# 💧 NiFi 2 Docs by Team Sierra

Welcome! 👋 This is the home of our customer documentation for **Apache NiFi 2**, written by team **Sierra** (Data in Motion).

Here you'll find detailed explanations of NiFi concepts, step‑by‑step guides for **building your own flows**, ready recipes for common systems, and troubleshooting tips 🚀.

> 🧭 **New to NiFi?** Start with [NiFi for Dummies](docs/12-more/nifi-for-dummies.md), then build [your first flow](docs/01-building-flows/your-first-flow.md).
> 🆘 **Something is broken?** Jump to the [Cheat Sheet](docs/06-cheat-sheet/README.md) or see [when to contact whom](docs/00-start-here/when-to-contact-whom.md).

🌐 **Prefer a website?** The same docs are built into a searchable Docusaurus site, see [website/README.md](website/README.md).

All examples and screenshots were taken on **Apache NiFi 2.13.0** (the current release at the time of writing).

---

## 📚 Table of contents

### 🏁 Start here
- [Welcome to the NiFi 2 docs](docs/00-start-here/welcome.md)
- [When to contact whom](docs/00-start-here/when-to-contact-whom.md)
- [A tour of the NiFi 2 UI](docs/00-start-here/nifi-2-ui-tour.md)

### 🛠️ Building flows
- [Building flows in NiFi 2 (overview)](docs/01-building-flows/README.md)
- [Your first flow, step by step](docs/01-building-flows/your-first-flow.md)
- [Configuring processors](docs/01-building-flows/configuring-processors.md)
- [Connections and queues](docs/01-building-flows/connections-and-queues.md)
- [Process groups, ports and funnels](docs/01-building-flows/process-groups-and-ports.md)
- [Python processors](docs/01-building-flows/python-processors.md)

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
- [Flow definitions: download and upload](docs/03-version-control/flow-definitions.md)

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
- [E2E terms of use](docs/09-e2e/e2e-terms-of-use.md) · [Migrate E2E to NaaS](docs/09-e2e/migrate-e2e-to-naas.md)

### ☁️ NaaS (NiFi as a Service)
- [What is NaaS?](docs/10-naas/what-is-naas.md)
- [Add a GitLab registry: operation guide](docs/10-naas/add-gitlab-registry-operation-guide.md)
- [NaaS terms of use](docs/10-naas/naas-terms-of-use.md)
- [NAR plugins](docs/10-naas/nar-plugins.md)

### 📰 Release notes
- [NiFi 2 release notes, in short (2.0.0 ➡️ 2.13.0)](docs/13-release-notes/README.md)

### 🧩 Extensions & more
- [NiFi Auto Login](docs/11-extensions/nifi-auto-login.md)
- [NiFi for Dummies](docs/12-more/nifi-for-dummies.md)
- [NiFi Ninja 🥷](docs/12-more/nifi-ninja.md)
- [NiFi FAQ](docs/12-more/nifi-faq.md)
- [Migrating from NiFi 1 (coming soon)](docs/12-more/migrating-from-nifi-1.md)

---

## ✍️ Contributing

Found a mistake or want to add a guide? See [CONTRIBUTING.md](CONTRIBUTING.md). Screenshots that are still missing are tracked in [SCREENSHOTS.md](SCREENSHOTS.md).

Enjoy! 💖
