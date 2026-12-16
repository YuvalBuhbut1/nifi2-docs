# 🍃 E2E Mongo Writer

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Inserts or upserts documents into a **MongoDB** collection.

## 🎯 When to use it

- Your data should end up in Mongo

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Database & collection | e.g. `orders.orders` |
| Mode | Insert / upsert |
| Key fields | For upsert |

## ⚙️ Under the hood (NiFi 2)

`PutMongoRecord` with `MongoDBControllerService`. See [Write to Mongo](../../08-flows/writers/write-to-mongo.md).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
