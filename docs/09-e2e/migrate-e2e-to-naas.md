# 🚚 Migrate E2E to NaaS

Started with E2E and now need **more control**? Moving to your own **NaaS** cluster gives you full NiFi: custom logic, your own release cycle, dedicated resources 💪.

## 🤔 E2E or NaaS?

| | 🟩 E2E | 🟦 NaaS |
|---|---|---|
| You manage NiFi | ❌ We do | ✅ You build the flows |
| Custom logic / scripts | Limited to building blocks | ✅ Anything (Groovy, Python processors, NARs) |
| Resources | Shared | Dedicated |
| Change speed | Through requests | Immediate (with [version control](../03-version-control/README.md)) |
| Skills needed | None | NiFi knowledge (these docs! 📚) |

## 🛣️ Migration steps

```mermaid
flowchart LR
    A[📝 Request a NaaS<br/>NiFi 2 cluster] --> B[🧩 We export your E2E flow<br/>as a starting point]
    B --> C[🛠️ You import it<br/>and adjust]
    C --> D[🧪 Test side by side]
    D --> E[🔀 Cut over<br/>sources ➡️ NaaS]
    E --> F[🗑️ We remove<br/>the E2E flow]
```

1. **Request a NaaS environment** <!-- TODO(sierra): link the request form. -->
2. **Get your flow**: we can hand over your E2E flow as a **Flow Definition** or commit it to your GitLab project.
3. **Import it** on your NaaS: drag **Import from Registry** or upload the flow definition ([how](../01-migration/templates-to-flow-definitions.md#-step-2-on-nifi-2-use-a-flow-definition)).
4. **Fill in credentials** (sensitive parameters are never exported) and enable controller services.
5. **Test** with sample data.
6. **Cut over**: stop the E2E reader (we do it), start yours. For Kafka, use the **same consumer group** to continue from the same offsets; for queues/shares make sure only one side consumes.
7. **Decommission** the E2E flow.

## 📚 Start learning

- [NiFi for Dummies](../12-more/nifi-for-dummies.md)
- [NiFi 2 UI tour](../00-start-here/nifi-2-ui-tour.md)
- [What is NaaS?](../10-naas/what-is-naas.md)
