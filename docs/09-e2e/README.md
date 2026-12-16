# 🔁 Everything to Everything (E2E)

**E2E** lets you move and process data **from any source to any destination** without running NiFi yourself. You describe *what* you need, we build and run it on our central NiFi environments 🪄.

```mermaid
flowchart LR
    R[📥 Reader<br/>Kafka, HTTP, SMB,<br/>IBM MQ, RabbitMQ, S3] --> L[🧠 Logics<br/>extract, filter, merge,<br/>split, transform]
    L --> W[📤 Writer<br/>DB, Elastic, Kafka, S3,<br/>SMB, HTTP, FTP, MQ]
```

## 🧱 Building blocks

| | |
|---|---|
| 📥 [Readers](readers/README.md) | Where the data comes from |
| 🧠 [Logics](logics/README.md) | What happens to it on the way |
| 📤 [Writers](writers/README.md) | Where it goes |

## 🚀 How to get an E2E flow

<!-- TODO(sierra): describe the real request process (ServiceNow form / GitLab request repo), required approvals and SLA. -->
1. 📝 Pick a reader, the logics you need and a writer from the lists above.
2. 📨 Open an E2E request with the details each building block asks for.
3. 🛠️ We build, test and deploy the flow.
4. 📈 You get access to its monitoring.

## 📜 Rules of the game

Please read the [E2E terms of use](e2e-terms-of-use.md) 🙏.

## 🆙 E2E and NiFi 2

The central E2E environments are moving to NiFi 2. For you, **almost nothing changes** 🎉. Details: [E2E and NiFi 2](e2e-and-nifi-2.md).

## 🤔 Outgrowing E2E?

Need custom logic, your own scripts, or full control? Consider a dedicated NiFi cluster: [Migrate E2E to NaaS](migrate-e2e-to-naas.md).
