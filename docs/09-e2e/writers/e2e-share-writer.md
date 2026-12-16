# 📁 E2E Share Writer

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Writes files to a **Windows / SMB share**.

## 🎯 When to use it

- The destination reads files from a shared folder

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Share path | e.g. `\\server\share\folder` |
| File name | Keep the original or build one |
| Conflict resolution | Replace / ignore / fail |
| Temporary suffix | e.g. `.part`, renamed when complete |

## ⚙️ Under the hood (NiFi 2)

`PutSmbFile` with `SmbjClientProviderService`. See [Write to SMB share](../../08-flows/writers/write-to-smb-share.md).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
