# 🔕 No OTel: removing processor spans

Sometimes you **don't** want a span for every processor: very high‑volume flows, internal "plumbing" processors (logging, routing) or flows where tracing adds noise rather than value 🙉.

<!-- TODO(sierra): fill in the actual mechanism the platform supports to exclude processors/process groups from tracing (e.g. a naming convention, a property, a comment tag, or an exclusion list in the agent config) and how customers request it. -->

## 🤔 When to remove spans

| Situation | Remove spans? |
|---|---|
| A flow with millions of FlowFiles per hour | ✅ Probably, or sample |
| `LogAttribute`, `LogMessage`, `UpdateCounter`, funnels | ✅ They add little value |
| Your **source** and **destination** processors | ❌ Keep them, they're the most valuable spans |
| Error handling paths | ❌ Keep them, you want to see failures |

## 🛠️ How

On NaaS, tracing exclusions are configured by **`<mechanism>`**. Typical options:

1. **Exclude a whole process group**, e.g. a high‑volume ingest group.
2. **Exclude by processor type**, e.g. all `LogAttribute` processors.
3. **Keep the context but skip the span**: the `traceparent` attribute still flows through, so downstream spans stay linked ✅.

> 💡 Removing spans ≠ breaking the trace. As long as the `traceparent` **attribute** is preserved, the trace continues on the other side.
