# 📏 E2E Filter By Size

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Passes or drops data according to its **size**, e.g. drop empty files or send files above 100 MB to a different writer.

## 🎯 When to use it

- Skip empty (0 byte) files
- Protect a destination that can't handle very big files

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Minimum size | e.g. `1 B` |
| Maximum size | e.g. `100 MB` |
| What to do with the rest | Drop, or send to another writer |

## ⚙️ Under the hood (NiFi 2)

`RouteOnAttribute` on the `fileSize` attribute, e.g. `${fileSize:gt(104857600)}`. See [Route on attribute](../../07-logics/route-on-attribute.md).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
