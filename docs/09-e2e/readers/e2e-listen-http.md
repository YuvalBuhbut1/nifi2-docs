# 🌐 E2E Listen HTTP

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Exposes an **HTTP(S) endpoint** your system can POST data to.

## 🎯 When to use it

- Your system pushes data over HTTP

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Path | e.g. `/my-team/orders` |
| Client certificate(s) | Which client certs may send (mTLS) |
| Headers to keep (optional) | e.g. `X-Request-Id` |

## ⚙️ Under the hood (NiFi 2)

`ListenHTTP` (or `HandleHttpRequest`/`HandleHttpResponse`). See [Listen to HTTP](../../08-flows/readers/listen-to-http.md).

## 🔄 NiFi 2 impact for you

⚠️ The built‑in "max data per second" limit of `ListenHTTP` no longer exists in NiFi 2. If your endpoint had a rate limit, we enforce it with `ControlRate` instead; nothing changes on your side.

⬅️ Back to [E2E home](../README.md)
