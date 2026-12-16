# 📬 E2E WMQ Reader

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Consumes messages from an **IBM MQ** queue.

## 🎯 When to use it

- Your data is on IBM MQ

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Queue manager, host, port, channel | Connection details |
| Queue | Queue name |
| Credentials / TLS | Provided through the E2E request process |

## ⚙️ Under the hood (NiFi 2)

`ConsumeJMS` + `JMSConnectionFactoryProvider` with the IBM MQ **Jakarta** client. See [Read from IBM MQ](../../08-flows/readers/read-from-ibm-mq.md).

## 🔄 NiFi 2 impact for you

⚠️ NiFi 2 needs the IBM MQ **9.3+ Jakarta** client. We handle the client; if your **queue manager** is older than 9.x, let us know so we can test compatibility before the migration.

⬅️ Back to [E2E home](../README.md)
