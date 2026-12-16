# 🔎 E2E Elastic TCP Writer

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Sends data line by line over **TCP** to an Elastic ingest endpoint (e.g. a Logstash TCP input).

## 🎯 When to use it

- Log‑style data that an ingest pipeline parses

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Host & port | The TCP ingest endpoint |
| Delimiter | Usually a newline |
| TLS | Whether the endpoint uses TLS |

## ⚙️ Under the hood (NiFi 2)

`PutTCP` (with an optional SSL Context Service).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
