# 🌐 E2E HTTP Output

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Sends each item to an **HTTP(S) endpoint** (POST/PUT).

## 🎯 When to use it

- The destination is a REST API

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| URL | e.g. `https://api.example/orders` |
| Method | POST / PUT |
| Headers | Static or from attributes |
| Client certificate | For mTLS endpoints |

## ⚙️ Under the hood

`InvokeHTTP` with an SSL Context Service. See [Read/Write with HTTPS & TLS](../../06-cheat-sheet/read-write-with-https-tls.md).

⬅️ Back to [E2E home](../README.md)
