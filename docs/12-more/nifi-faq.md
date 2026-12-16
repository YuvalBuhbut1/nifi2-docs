# ❓ NiFi FAQ

Quick answers to the questions we get the most 🙋.

<!-- TODO(sierra): merge in the questions from the NiFi 1 "NiFi FAQ" page. -->

## 🐣 Getting started

**Where do I start if I've never used NiFi?**
Read [NiFi for Dummies](nifi-for-dummies.md), then build [your first flow](../01-building-flows/your-first-flow.md) step by step 🐣.

**How do I save and share my flow?**
Put the process group under [version control in GitLab](../03-version-control/README.md). For a one‑off copy, [download a flow definition](../03-version-control/flow-definitions.md).

**How do I keep DEV and PROD values apart?**
With [Parameter Contexts](../02-nifi-basics/parameter-contexts.md): the same flow, a different context per environment.

**Which scripting languages can I use?**
`ExecuteScript` supports **Groovy** (recommended) and **Clojure** ([Execute Script](../07-logics/execute-script.md)). For bigger logic, write a [Python processor](../01-building-flows/python-processors.md) 🐍.

**How do I connect to Kafka?**
`ConsumeKafka` / `PublishKafka` with a `Kafka3ConnectionService`. [Read from Kafka](../08-flows/readers/read-from-kafka.md) · [Write to Kafka](../08-flows/writers/write-to-kafka.md)

**IBM MQ fails with `ClassCastException ... jakarta.jms`.**
Use the Jakarta IBM MQ client. [Guide](../08-flows/readers/read-from-ibm-mq.md)

**My processor shows as a "ghost" (dashed border, missing bundle).**
Its NAR is not installed on this cluster. See [Debugging a processor](../06-cheat-sheet/debugging-a-processor.md).

## 🧱 Everyday NiFi

**My processor has a ⚠️ and won't start.**
Hover the ⚠️ to see why. Usually a missing property, an unconnected relationship, or a disabled controller service. [Debugging](../06-cheat-sheet/debugging-a-processor.md)

**I can't edit my processor.**
It's running. Stop it first (or the controller service it uses is enabled, disable it to edit).

**My queue is full and nothing moves.**
That's backpressure. Find the bottleneck. [Backpressure](../06-cheat-sheet/common-difficulties/backpressure.md) · [Deadlock](../06-cheat-sheet/common-difficulties/deadlock.md)

**Where did my FlowFile go?**
☰ ➡️ Data Provenance, search by filename or UUID, open its lineage. [Data Provenance](../02-nifi-basics/data-provenance.md)

**How do I re‑send data after fixing a bug?**
Provenance ➡️ event ➡️ Content ➡️ **Replay**.

**`${...}` or `#{...}`?**
`${...}` is Expression Language (attributes, functions). `#{...}` is a parameter. You can combine them. [Expression Language](../02-nifi-basics/expression-language.md)

**Same file processed twice in my cluster?**
Your `List*` processor runs on all nodes. Set Execution = Primary node. [Load balancing](../06-cheat-sheet/common-difficulties/load-balancing-flowfiles.md)

**Can NiFi store my data long‑term?**
No 🙅. NiFi is for data **in motion**. Write it to a real store (S3, DB, Kafka...).

## ☎️ Still stuck?

[When to contact whom](../00-start-here/when-to-contact-whom.md) 💬
