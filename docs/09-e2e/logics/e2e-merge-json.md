# 🧲 E2E Merge JSON

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Combines many small JSON items into **bigger batches** before writing them.

## 🎯 When to use it

- The destination prefers fewer, bigger files (S3, databases, data lakes)
- You receive many tiny messages

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Minimum / maximum count | e.g. 1,000 / 10,000 items |
| Maximum size | e.g. `64 MB` |
| Max wait time | Release a batch after e.g. `5 min` even if it's not full |
| Group by (optional) | Merge only items with the same value of an attribute |

## ⚙️ Under the hood (NiFi 2)

`MergeRecord` with `JsonTreeReader` / `JsonRecordSetWriter`: one valid JSON array (or NDJSON). See [Merge Content / Record](../../07-logics/merge-content-record.md).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
