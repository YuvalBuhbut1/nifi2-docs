# ✂️ E2E Remove Column - Avro

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Removes one or more **fields** from Avro records (e.g. sensitive columns) before writing.

## 🎯 When to use it

- Strip personal or internal fields before sending data on

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Fields to remove | Field names / record paths, e.g. `/ssn`, `/internalNotes` |

## ⚙️ Under the hood (NiFi 2)

`RemoveRecordField` with `AvroReader` / `AvroRecordSetWriter`.

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
