# 🧾 E2E Extract Avro Metadata

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Reads the **metadata** of Avro files (schema fingerprint, codec, item count, custom metadata keys) into attributes.

## 🎯 When to use it

- Route Avro files by schema
- Log or validate how many records a file has

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Metadata keys | Which custom metadata keys to extract (optional) |
| Fingerprint algorithm | CRC-64-AVRO (default), MD5 or SHA-256 |
| Count items | Whether to count the records |

## ⚙️ Under the hood (NiFi 2)

`ExtractAvroMetadata`.

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
