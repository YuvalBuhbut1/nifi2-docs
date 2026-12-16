# ⚖️ E2E Distribute To Writers

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Spreads your data between **several writers** (destinations), for example 3 HTTP endpoints or 2 Kafka clusters.

## 🎯 When to use it

- You have several equivalent destinations and want to share the load
- You want a **primary / fallback** setup

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Writers | The list of writers to distribute to |
| Strategy | Round robin, next available, or primary/overflow |
| Weights (optional) | Give a writer a bigger share |

## ⚙️ Under the hood (NiFi 2)

`DistributeLoad` (round robin / next available / overflow) in front of the writers. See [Distributing load between targets](../../07-logics/distributing-load-between-targets.md).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
