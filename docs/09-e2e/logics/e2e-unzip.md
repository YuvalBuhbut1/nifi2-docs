# 📂 E2E Unzip

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Extracts the files inside a **ZIP / TAR** archive, each as a separate item.

## 🎯 When to use it

- A source delivers zipped batches of files

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Format | zip / tar |
| File filter (optional) | e.g. only `.csv` files |
| Password (optional) | For protected ZIPs |

## ⚙️ Under the hood (NiFi 2)

`UnpackContent`. See [Zip / Compress](../../07-logics/zip-compress.md).

## 🔄 NiFi 2 impact for you

✅ **None.** This building block behaves the same after the move to NiFi 2.

⬅️ Back to [E2E home](../README.md)
