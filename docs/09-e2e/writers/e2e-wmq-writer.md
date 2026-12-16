# 📬 E2E WMQ Writer

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Puts messages on an **IBM MQ** queue.

## 🎯 When to use it

- The destination reads from IBM MQ

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Queue manager, host, port, channel | Connection details |
| Queue | Queue name |
| Message type | Text or bytes |
| Non‑JMS consumer? | We can drop the JMS (RFH2) header |

## ⚙️ Under the hood

`PublishJMS` + `JMSConnectionFactoryProvider` with the IBM MQ **Jakarta** client. See [Write to IBM MQ](../../08-flows/writers/write-to-ibm-mq.md).

## 💡 Good to know

⚠️ We connect with the IBM MQ **9.3+ Jakarta** client. If your **queue manager** is older than 9.x, let us know so we can test compatibility first.

⬅️ Back to [E2E home](../README.md)
