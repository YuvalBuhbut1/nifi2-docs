# 📝 E2E Replace Text

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Searches and replaces text in the **content** of your data (literal or regex), or adds text at the start/end.

## 🎯 When to use it

- Mask values, fix delimiters, wrap content in a header/footer

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Search value | Text or regex |
| Replacement | Text (regex groups like `$1` allowed) |
| Mode | Line by line, or the entire text |

## ⚙️ Under the hood (NiFi 2)

`ReplaceText`.

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
