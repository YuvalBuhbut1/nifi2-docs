# 🏷️ E2E Extract Attributes From JSON

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Reads values from your **JSON** messages (with JsonPath) and keeps them as **metadata (attributes)**, so later steps can route on them or use them in names and paths.

## 🎯 When to use it

- Route by a field value (e.g. `type`, `country`)
- Name output files by an ID from the message

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Attribute name | The name to store the value under, e.g. `order.id` |
| JsonPath | Where the value is, e.g. `$.orderId` |
| If not found | Ignore / fail |

## ⚙️ Under the hood (NiFi 2)

`EvaluateJsonPath` with `Destination` = `flowfile-attribute`. See [Extract content to attributes](../../07-logics/extract-content-to-attributes.md).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
