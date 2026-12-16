# 🔭 OTel me why

**OpenTelemetry (OTel)** is the open standard for **traces, metrics and logs**. On our platform we use it to give you **end‑to‑end tracing**: follow one piece of data from the system that produced it, through NiFi, to the system that consumed it 🧵.

<!-- TODO(sierra): align these OTel pages with the platform's actual tracing implementation (agent/extension name, tracing backend URL, attribute names, sampling). The concepts below are generic and must be validated on NiFi 2. -->

## 🤔 Why bother?

Without tracing, answering "where is my message?" means jumping between NiFi provenance, Kafka offsets, application logs... 😩

With tracing you get **one timeline**:

```mermaid
gantt
    dateFormat  X
    axisFormat  %L ms
    section Producer app
    publish order          :0, 40
    section NiFi
    ConsumeKafka           :40, 60
    EvaluateJsonPath       :60, 70
    RouteOnAttribute       :70, 75
    PutElasticsearchJson   :75, 140
    section Consumer
    search indexed         :140, 160
```

| Question | Answered by |
|---|---|
| 🐢 Where is the time spent? | Span durations |
| ❌ Where did it fail? | Span status & error events |
| 🔗 Which upstream request caused this FlowFile? | The trace ID, shared across systems |
| 📉 Did the last flow change make things slower? | Comparing traces over time |

## 🆚 OTel vs Provenance

| | Provenance | OTel tracing |
|---|---|---|
| Scope | Inside one NiFi | Across **all** systems |
| Retention | Short | Depends on the tracing backend |
| Content view & replay | ✅ | ❌ |
| Latency analysis | Basic | ✅ Rich |

They complement each other 🤝.

➡️ Next: [OTel me how](otel-me-how.md)
