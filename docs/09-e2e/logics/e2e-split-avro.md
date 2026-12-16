# 🍴 E2E Split Avro

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Splits an Avro file into **smaller** Avro files (e.g. one record or N records each).

## 🎯 When to use it

- The destination needs one record per message

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Records per split | e.g. `1` or `1000` |

## ⚙️ Under the hood (NiFi 2)

`SplitAvro` (or `SplitRecord` with Avro reader/writer).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
