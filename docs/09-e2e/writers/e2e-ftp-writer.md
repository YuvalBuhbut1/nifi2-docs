# 📤 E2E FTP Writer

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Uploads files to an **FTP / SFTP** server.

## 🎯 When to use it

- The destination is a file server

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Host, port, protocol | FTP or SFTP |
| Remote folder | e.g. `/incoming/orders` |
| File name | Keep the original or build one |
| Conflict resolution | Replace / ignore / fail / rename |

## ⚙️ Under the hood (NiFi 2)

`PutFTP` / `PutSFTP`.

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
