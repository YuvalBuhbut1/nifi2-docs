# 🗜️ Zip / Compress

Make data smaller before sending it, or unpack archives you receive 📦.

## 🧭 Which processor?

| I want to... | Use |
|---|---|
| Compress **one** FlowFile (gzip, bzip2, xz, lz4, snappy, zstd...) | `CompressContent` (Mode = `compress`) or `ModifyCompression` |
| Decompress one FlowFile | `CompressContent` (Mode = `decompress`) or `ModifyCompression` |
| Change compression (e.g. gzip ➡️ zstd) in one step | `ModifyCompression` 🆕 |
| Put **many** FlowFiles into one **ZIP / TAR** | `MergeContent` (Merge Format = `ZIP` / `TAR`) |
| **Unzip / untar** an archive into individual files | `UnpackContent` |
| Compress records while writing | `JsonRecordSetWriter` ➡️ `Compression Format` |

## 🗜️ `CompressContent`

| Property | Value |
|---|---|
| `Mode` | `compress` / `decompress` |
| `Compression Format` | `gzip`, `bzip2`, `xz-lzma2`, `lzma`, `snappy`, `lz4-framed`, `zstd`, `brotli`, or `use mime.type attribute` |
| `Compression Level` | `1` (fast) … `9` (small) |
| `Update Filename` | `true` adds/removes the extension (`.gz`) |

## 🔁 `ModifyCompression`

| Property | Value |
|---|---|
| `Input Compression Strategy` | e.g. `gzip` / `use mime.type attribute` / `no compression` |
| `Output Compression Strategy` | e.g. `zstd` / `no compression` |
| `Output Compression Level` | `1`‑`9` |
| `Output Filename Strategy` | `UPDATED` / `ORIGINAL` |

## 📦 Create a ZIP from many files

```mermaid
flowchart LR
    L[ListSmb ➡️ FetchSmb] --> U["UpdateAttribute<br/>zip.group = ${now():format('yyyyMMddHH')}"]
    U --> M[MergeContent<br/>Merge Format = ZIP<br/>Correlation = zip.group<br/>Max Bin Age = 10 min]
    M -->|merged| P["PutS3Object<br/>Object Key = export-${zip.group}.zip"]
```

`MergeContent` properties: `Merge Format` = `ZIP`, `Compression Level` = `6`, `Keep Path` = `false`, `Max Bin Age` = `10 min`. See [Merge Content / Record](merge-content-record.md).

## 📂 Unzip

`UnpackContent`:

| Property | Value |
|---|---|
| `Packaging Format` | `zip` / `tar` / `use mime.type attribute` |
| `File Filter` | `.*\.csv` to keep only CSV files |
| `Password` | For password‑protected ZIPs 🔒 |

Relationships: `success` (each extracted file), `original` (the archive), `failure`. Each output gets `fragment.*` attributes and the file's `filename` / `path` ✅.

## 💡 Tips

- 🏎️ `zstd` and `lz4` are fast; `gzip` is the most compatible; `xz` is the smallest but slow.
- 🔁 Compressing already‑compressed data (ZIP, JPG, Parquet) gains almost nothing.
