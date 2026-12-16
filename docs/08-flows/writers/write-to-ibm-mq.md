# 📬 Write to IBM MQ (WMQ)

Put messages on IBM MQ queues with `PublishJMS` and a `JMSConnectionFactoryProvider` 📬.

```mermaid
flowchart LR
    A[FlowFile] --> P[PublishJMS<br/>ORDERS.OUT]
    F[🔌 JMSConnectionFactoryProvider<br/>IBM MQ Jakarta client] -.-> P
    P -->|success| OK[✅]
    P -->|failure| R[Retry]
```

## 1️⃣ `JMSConnectionFactoryProvider`

Exactly as for reading, including the **Jakarta** client: see [Read from IBM MQ](../readers/read-from-ibm-mq.md#1️⃣-jmsconnectionfactoryprovider) ⚠️.

## 2️⃣ `PublishJMS`

| Property | Value | Notes |
|---|---|---|
| `Connection Factory Service` | your provider | |
| `Destination Name` | `ORDERS.OUT` | |
| `Destination Type` | `QUEUE` | |
| `User Name` / `Password` | `#{mq.user}` / `#{mq.password}` 🔒 | |
| `Message Body Type` | `bytes` / `text` | `text` for JSON/XML consumers that expect TextMessage |
| `Character Set` | `UTF-8` | For `text` |
| `Attributes to Send as JMS Headers` | `traceparent\|correlationId` (regex) | Default `.*` sends **all** attributes as JMS properties |
| `Maximum Batch Size` | `1` | |
| `Record Reader` / `Record Writer` | optional | One message per record |

💡 Standard JMS headers come from attributes named `jms_correlationId`, `jms_priority`, `jms_deliveryMode`, `jms_type`, `jms_replyTo`… Set them with `UpdateAttribute`.

💡 Sending to an MQ consumer that isn't JMS (e.g. a mainframe app)? Set `Destination Name` = `queue:///ORDERS.OUT?targetClient=1`. This tells IBM MQ to drop the JMS (RFH2) header, so the consumer gets only your payload.

## 🔄 Coming from NiFi 1?

1. `PutJMS` ➡️ `PublishJMS`.
2. Switch to the **Jakarta** IBM MQ client and class `com.ibm.mq.jakarta.jms.MQConnectionFactory`.
3. Review `Attributes to Send as JMS Headers`: `.*` sends every attribute, which some consumers don't like 🙈.

## 🧯 Troubleshooting

| Error | Fix |
|---|---|
| `MQRC_NOT_AUTHORIZED (2035)` | Put permission on the queue / channel auth |
| `MQRC_Q_FULL (2053)` | Queue is full: consumers too slow. Retry with a delay |
| `MQRC_MSG_TOO_BIG_FOR_Q (2030)` | Message bigger than the queue's MAXMSGL |
| `ClassCastException ... jakarta.jms.ConnectionFactory` | Use the Jakarta client, see [Read from IBM MQ](../readers/read-from-ibm-mq.md) |
| Consumer sees strange header bytes | RFH2 header: use `targetClient=1` (see above) |
