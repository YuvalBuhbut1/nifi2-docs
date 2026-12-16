# 📁 E2E Share Reader

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Picks up files from a **Windows / SMB share**.

## 🎯 When to use it

- Files are dropped in a shared folder

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Share path | e.g. `\\server\share\folder` |
| File filter | e.g. `*.csv` |
| After reading | Delete, move to a folder, or keep |
| Service account | The account E2E uses to access the share |

## ⚙️ Under the hood (NiFi 2)

`ListSmb` (primary node) ➡️ load‑balanced ➡️ `FetchSmb`, with `SmbjClientProviderService`. See [Read from SMB share](../../08-flows/readers/read-from-smb-share.md).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
