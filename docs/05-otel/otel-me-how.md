# 🛠️ OTel me how

How tracing context moves **through** NiFi.

## 🧵 The key idea: context travels in attributes

Tracing systems pass the **trace context** between services in a standard header called [`traceparent`](https://www.w3.org/TR/trace-context/) (W3C Trace Context):

```text
traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
             │  │                                │                └ flags (sampled)
             │  └ trace id                       └ parent span id
             └ version
```

Inside NiFi, the context is carried as a **FlowFile attribute**. Every processor that keeps the attributes keeps the trace going 🏃‍♀️➡️🏃.

```mermaid
flowchart LR
    K[(Kafka message<br/>header: traceparent)] --> C[ConsumeKafka<br/>header ➡️ attribute]
    C --> E[EvaluateJsonPath<br/>keeps attributes ✅]
    E --> P[PublishKafka<br/>attribute ➡️ header]
    P --> K2[(Kafka message<br/>header: traceparent)]
```

## 📥 Getting the context **into** NiFi

| Source | How |
|---|---|
| Kafka | `ConsumeKafka` ➡️ `Header Name Pattern` = `traceparent\|tracestate` |
| HTTP | `ListenHTTP` ➡️ `HTTP Headers for Attributes` = `traceparent,tracestate` (or `HandleHttpRequest`, which adds all headers as `http.headers.*`) |
| IBM MQ / JMS | JMS properties are added as attributes by `ConsumeJMS` |
| RabbitMQ | `ConsumeAMQP` ➡️ `Header Output Format` = `FlowFile Attributes` |

## 📤 Sending the context **out** of NiFi

| Destination | How |
|---|---|
| Kafka | `PublishKafka` ➡️ `FlowFile Attribute Header Pattern` = `traceparent\|tracestate` |
| HTTP | `InvokeHTTP` ➡️ `Request Header Attributes Pattern` = `traceparent\|tracestate` |
| IBM MQ / JMS | `PublishJMS` ➡️ `Attributes to Send as JMS Headers` |
| RabbitMQ | `PublishAMQP` ➡️ `Headers Source` = `FLOWFILE_ATTRIBUTES` + `Headers Pattern` |

## 🧩 Spans inside NiFi

<!-- TODO(sierra): describe how processor spans are created on NaaS (which component/agent creates them, which backend receives them, how to open a trace). -->
On NaaS, each processor that handles a traced FlowFile reports a **span** to the tracing backend, so you see every step of your flow in the trace 🔍.

➡️ Next: [OTel me what](otel-me-what.md)
