# 🏷️ E2E Extract Attributes From XML

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Reads values from your **XML** messages (with XPath) into metadata (attributes).

## 🎯 When to use it

- Route XML messages by a header field
- Use an XML value in the output file name

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Attribute name | e.g. `doc.type` |
| XPath | e.g. `/order/@type` or `/order/status/text()` |

## ⚙️ Under the hood (NiFi 2)

`EvaluateXPath` with `Destination` = `flowfile-attribute`, `Return Type` = `string`.

## 🔄 NiFi 2 impact for you

⚠️ **Check for DTDs.** NiFi 2 does not allow DTDs by default (`Allow DTD` = `false`), to protect against XML attacks. If your XML includes a `<!DOCTYPE ...>`, tell us before the migration.

⬅️ Back to [E2E home](../README.md)
