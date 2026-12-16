# 🏷️ E2E Update Attributes

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Adds or sets **attributes** (metadata) with fixed values or expressions, e.g. a source system name or a date‑based folder.

## 🎯 When to use it

- Tag data with its origin
- Build dynamic paths / names for writers

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Attribute name | e.g. `target.folder` |
| Value | e.g. `orders/${now():format('yyyy/MM/dd')}` |

## ⚙️ Under the hood (NiFi 2)

`UpdateAttribute`.

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
