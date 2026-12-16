# 📬 Read from IBM MQ (WMQ)

Consume messages from IBM MQ queues with `ConsumeJMS` and a `JMSConnectionFactoryProvider` 📬.

```mermaid
flowchart LR
    Q[(📬 IBM MQ<br/>QM1 / ORDERS.IN)] --> C[ConsumeJMS]
    F[🔌 JMSConnectionFactoryProvider<br/>IBM MQ Jakarta client] -.-> C
    C -->|success| P[Process...]
```

## ⚠️ Use the Jakarta IBM MQ client

NiFi 2 uses **Jakarta Messaging** (`jakarta.jms`). The IBM MQ client must match:

| | Use |
|---|---|
| IBM MQ client jar | **`com.ibm.mq.jakarta.client`** |
| Connection factory class | **`com.ibm.mq.jakarta.jms.MQConnectionFactory`** |
| MQ client version | **9.3 or newer** |

With the older `javax` jar (`com.ibm.mq.allclient`) or class you'll get:
```text
ClassCastException: class com.ibm.mq.jms.MQConnectionFactory cannot be cast to class jakarta.jms.ConnectionFactory
```

<!-- TODO(sierra): fill in where the IBM MQ Jakarta client jar is available on NaaS (path for "JMS Client Libraries"). -->

## 1️⃣ `JMSConnectionFactoryProvider`

| Property | Value |
|---|---|
| `JMS Connection Factory Implementation Class` | `com.ibm.mq.jakarta.jms.MQConnectionFactory` |
| `JMS Client Libraries` | `<path to the com.ibm.mq.jakarta.client jar directory>` |
| `JMS Broker URI` | `mqhost1(1414),mqhost2(1414)` (connection name list) |
| `JMS SSL Context Service` | if the channel uses TLS |
| ➕ `channel` *(dynamic)* | `APP.SVRCONN` |
| ➕ `queueManager` *(dynamic)* | `QM1` |
| ➕ `transportType` *(dynamic)* | `1` (client mode) |
| ➕ `sSLCipherSuite` *(dynamic)* | e.g. `TLS_AES_256_GCM_SHA384` (TLS channels only) |

💡 Dynamic properties are passed as **setters** on the IBM MQ factory (`channel` ➡️ `setChannel(...)`), so any MQ factory property can be set this way.

## 2️⃣ `ConsumeJMS`

| Property | Value | Notes |
|---|---|---|
| `Connection Factory Service` | the provider above | |
| `Destination Name` | `ORDERS.IN` | |
| `Destination Type` | `QUEUE` | `TOPIC` for pub/sub |
| `User Name` / `Password` | `#{mq.user}` / `#{mq.password}` 🔒 | |
| `Acknowledgement Mode` | `2` (CLIENT_ACKNOWLEDGE) ✅ | Ack only after NiFi stored the message |
| `Maximum Batch Size` | `10` | Messages per session |
| `Character Set` | `UTF-8` | For text messages |
| `Error Queue Name` | `ORDERS.ERR` | Messages NiFi can't parse go here |
| `Record Reader` / `Record Writer` | optional | Parse messages as records, batched |
| `Message Selector` | `JMSType = 'order'` | Optional filter |

## 🏷️ Attributes you get

`jms_messageId`, `jms_correlationId`, `jms_timestamp`, `jms_priority`, `jms_redelivered`, `jms_destination`, `jms.messagetype`, plus every JMS **property** of the message as an attribute.

## ⚙️ Scheduling tips

- Runs on all nodes; MQ hands each message to one consumer ✅.
- `Concurrent Tasks` 1‑4 per node is usually plenty.

## 💡 Good to know

- Use the **Jakarta** IBM MQ client jar and the factory class from the table above. The older `javax` client will not load 🔁.
- The client should be **9.3+**. Older MQ servers usually work with a newer client, but test it first.

## 🧯 Troubleshooting

| Error | Fix |
|---|---|
| `ClassCastException ... cannot be cast to class jakarta.jms.ConnectionFactory` | You're using the non‑Jakarta client/class. See above ☝️ |
| `MQRC_NOT_AUTHORIZED (2035)` | User / channel auth. Ask the MQ admins |
| `MQRC_Q_MGR_NOT_AVAILABLE (2059)` / `(2538)` | Host/port/channel wrong or network blocked |
| `MQRC_UNKNOWN_OBJECT_NAME (2085)` | Queue name wrong |
| `MQRC_SSL_INITIALIZATION_ERROR (2393)` | TLS: check cipher (`sSLCipherSuite`) and truststore |
| `ClassNotFoundException: com.ibm.mq...` | `JMS Client Libraries` path is wrong |
