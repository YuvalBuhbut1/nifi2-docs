# 🔁 E2E Replace Attributes

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Replaces values of **attributes** (metadata), using text or regular expressions.

## 🎯 When to use it

- Normalize values (e.g. `IL` ➡️ `Israel`)
- Fix a file name before writing

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Attribute | Which attribute to change |
| New value | Text or an Expression Language value, e.g. `${filename:replace(' ', '_')}` |

## ⚙️ Under the hood (NiFi 2)

`UpdateAttribute` with Expression Language. See [Expression Language](../../02-nifi-basics/expression-language.md).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
