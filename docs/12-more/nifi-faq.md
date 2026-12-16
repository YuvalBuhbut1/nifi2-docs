# ❓ NiFi FAQ

Quick answers to the questions we get the most 🙋.

<!-- TODO(sierra): merge in the questions from the NiFi 1 "NiFi FAQ" page. -->

## 🔄 NiFi 2 migration

**Do I have to migrate to NiFi 2?**
Yes 🙂. NiFi 1.x reached its last release (1.28) and gets no more fixes. All NaaS and E2E environments move to NiFi 2. [Migration guide](../01-migration/README.md)

**Will my flows just work?**
Most do! Flows using only standard processors and parameters usually migrate without changes. Check the [requirements](../01-migration/requirements-before-migration.md) and run the [checklist](../01-migration/flow-migration-checklist.md).

**Where did templates go?**
Replaced by Flow Definitions and Git. [Guide](../01-migration/templates-to-flow-definitions.md)

**Where did variables go?**
Replaced by parameters. [Guide](../01-migration/variables-to-parameters.md)

**My Jython script doesn't work anymore.**
Jython was removed. Rewrite in Groovy or as a Python processor. [Guide](../01-migration/scripting-migration.md)

**My Kafka processors are "ghosts" (missing).**
`*_2_6` processors were replaced by `ConsumeKafka`/`PublishKafka`. [Guide](../01-migration/kafka-migration.md)

**IBM MQ fails with `ClassCastException ... jakarta.jms`.**
Use the Jakarta IBM MQ client. [Guide](../08-flows/readers/read-from-ibm-mq.md)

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
