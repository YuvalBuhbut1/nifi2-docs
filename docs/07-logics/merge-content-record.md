# 🧲 Merge Content / Merge Record

Combine many small FlowFiles into fewer, bigger ones. Destinations like S3, HDFS‑style storage, Iceberg and databases **love** big batches and **hate** millions of tiny files 🐜🐜🐜 ➡️ 🐘.

| Use | When the data is |
|---|---|
| `MergeRecord` ✅ | Structured (JSON, CSV, Avro...). Produces a **valid** file of the output format |
| `MergeContent` | Anything (binary, text, files to ZIP/TAR). Concatenates bytes |

## 🧲 `MergeRecord`

```mermaid
flowchart LR
    S[1,000s of small<br/>JSON FlowFiles] --> M[MergeRecord]
    M -->|merged| P[PutS3Object]
    M -->|original| X((auto‑terminate))
    M -->|failure| E[⚠️ errors]
```

| Property | Value | Notes |
|---|---|---|
| `Record Reader` / `Record Writer` | `JsonTreeReader` / `JsonRecordSetWriter` | Can change format while merging ✨ |
| `Merge Strategy` | `Bin-Packing Algorithm` | |
| `Minimum Number of Records` | `10000` | A bin is ready when it reaches this... |
| `Maximum Number of Records` | `50000` | ...and never goes above this |
| `Minimum Bin Size` / `Maximum Bin Size` | `64 MB` / `128 MB` | Size‑based limits |
| `Max Bin Age` | `5 min` | ⚠️ **Always set it!** Releases a bin even if it's not full |
| `Maximum Number of Bins` | `10` | |
| `Correlation Attribute Name` | e.g. `customer.id` | Only FlowFiles with the same value are merged together |

## 📦 `MergeContent`

| Property | Value |
|---|---|
| `Merge Format` | `Binary Concatenation` / `ZIP` / `TAR` / `FlowFile Stream, v3` / `Avro` |
| `Minimum Number of Entries` / `Maximum Number of Entries` | e.g. `100` / `1000` |
| `Minimum Group Size` / `Maximum Group Size` | e.g. `10 MB` / `100 MB` |
| `Max Bin Age` | `5 min` ⚠️ always |
| `Delimiter Strategy` | `Text` + `Demarcator` = `\n` to put a newline between entries (NDJSON) |
| `Header` / `Footer` / `Demarcator` | Wrap the result, e.g. `[`, `]`, `,` for a JSON array |
| `Attribute Strategy` | `Keep Only Common Attributes` (default) / `Keep All Unique Attributes` |

### Defragment (re‑assemble splits)
After a `Split*` processor, `Merge Strategy` = `Defragment` puts the pieces back together in the original order, using the `fragment.*` attributes. All fragments must reach the **same node** (see [load balancing](../06-cheat-sheet/common-difficulties/load-balancing-flowfiles.md)).

## 🧮 How bins are released

A bin is merged when **one** of these happens:
1. It reaches the **minimum** count **and** minimum size, or
2. It reaches the **maximum** count or size, or
3. It's older than **`Max Bin Age`** ⏰, or
4. NiFi needs a free bin (`Maximum Number of Bins` reached) ➡️ the oldest is merged.

## ⚠️ Avoid the merge deadlock

If `Minimum Number of Entries` is **bigger** than the upstream queue's backpressure threshold (default 10,000), the bin can never fill up: the queue stops at 10,000 and nothing moves 🧊. Keep the minimum **below** the threshold and always set `Max Bin Age`. See [Deadlock](../06-cheat-sheet/common-difficulties/deadlock.md).

## 💡 Tips

- 🧠 Bins are held **in memory (attributes)** while waiting, so avoid huge counts of FlowFiles with big attributes.
- 🗂️ Want one file per hour per customer? `Correlation Attribute Name` = `${customer.id}-${now():format('yyyyMMddHH')}` (set it with `UpdateAttribute` first) and `Max Bin Age` = `1 hour`.
