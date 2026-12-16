# 🛠️ Building flows in NiFi 2

This section teaches you to **build, run and organize data flows** in NiFi 2, from your very first processor to a tidy, production‑ready flow 💪.

If you have never built a flow before, read the pages in order. If you already know NiFi, jump to whatever you need.

## 🧭 Your learning path

```mermaid
flowchart LR
    A[🐣 Your first flow] --> B[⚙️ Configuring processors]
    B --> C[🚰 Connections & queues]
    C --> D[📦 Process groups & ports]
    D --> E[🔑 Parameters]
    E --> F[🗂️ Version control]
```

| Step | Page | You will learn |
|---|---|---|
| 1 | [🐣 Your first flow, step by step](your-first-flow.md) | Build, run and inspect a 3‑processor flow in 15 minutes |
| 2 | [⚙️ Configuring processors](configuring-processors.md) | Every tab of the processor dialog: scheduling, concurrency, relationships, retries |
| 3 | [🚰 Connections and queues](connections-and-queues.md) | Back pressure, expiration, prioritizers, load balancing, looking inside a queue |
| 4 | [📦 Process groups, ports and funnels](process-groups-and-ports.md) | Organizing a flow, passing data between groups, group‑level settings |
| 5 | [🔑 Parameter Contexts](../02-nifi-basics/parameter-contexts.md) | Making a flow reusable across DEV / PROD |
| 6 | [🗂️ Version control](../03-version-control/README.md) | Saving versions of your flow, sharing it as a flow definition |

When you need custom logic that no processor provides:
- 🐍 [Python processors](python-processors.md): write your own processor in Python.
- 📜 [Execute Script (Groovy)](../07-logics/execute-script.md): small scripted steps.

## 🧱 Golden rules for good flows

1. 📦 **One process group per business flow**, with a clear name (`Orders - Kafka to S3`, not `New Group 3`).
2. 🔑 **No hard‑coded hosts, passwords or topic names.** Use [parameters](../02-nifi-basics/parameter-contexts.md).
3. 🚦 **Every relationship goes somewhere.** Route `failure` to a retry or to an error handler, never auto‑terminate it "for now".
4. 🧾 **Prefer record processors** (`ConvertRecord`, `QueryRecord`, `PutDatabaseRecord`...) over splitting data into one FlowFile per line. See [Records](../02-nifi-basics/records.md).
5. 🗂️ **Put every group under version control** from day one.
6. 🏷️ **Name your processors** for what they do (`Extract order id`), not what they are (`EvaluateJsonPath`).
