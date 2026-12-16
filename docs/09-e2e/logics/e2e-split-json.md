# 🍴 E2E Split JSON

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Splits a JSON array into **separate messages**, one per element.

## 🎯 When to use it

- You receive `[ {...}, {...} ]` and each element must be its own message

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| JsonPath of the array | e.g. `$` or `$.items` |

## ⚙️ Under the hood (NiFi 2)

`SplitJson` (or `SplitRecord` for large volumes).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
