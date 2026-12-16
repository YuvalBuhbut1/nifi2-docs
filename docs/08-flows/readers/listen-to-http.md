# 🌐 Listen to HTTP

Let other systems **push** data to NiFi over HTTP(S) 📮.

```mermaid
flowchart LR
    C[🖥️ Client app] -- POST https://nifi-host:9443/orders --> L[ListenHTTP]
    L -->|success| P[Process...]
```

## 🅰️ `ListenHTTP`: receive and acknowledge

| Property | Value | Notes |
|---|---|---|
| `Base Path` | `orders` | URL = `https://<host>:<port>/orders` |
| `Listening Port` | `9443` | <!-- TODO(sierra): allowed port range on NaaS --> Ask us which ports are open on your NaaS |
| `SSL Context Service` | `StandardSSLContextService` (keystore = server cert) | Without it the endpoint is plain HTTP |
| `Client Authentication` | `REQUIRED` for mTLS, `NONE` otherwise | Needs a truststore in the SSL service |
| `Authorized Subject DN Pattern` | `CN=orders-app.*` | Only these client certs may send (mTLS) |
| `HTTP Headers for Attributes` | `X-Request-Id,traceparent` | Copy headers to attributes |
| `Return Code` | `200` | |
| `Max Unconfirmed Flowfile Time` | `60 secs` | |
| `Record Reader` / `Record Writer` | optional | Parse the body as records |
| `HTTP Protocols` | `HTTP_1_1` / `H2_HTTP_1_1` | |

Test it:
```bash
curl -X POST https://<host>:9443/orders \
     --cert client.pem --key client.key --cacert ca.pem \
     -H 'Content-Type: application/json' -d '{"orderId":"1001"}'
```

## 🅱️ `HandleHttpRequest` + `HandleHttpResponse`: a real API

Use it when the **response depends on the flow** (validation errors, returning an ID, a REST API with several paths).

```mermaid
flowchart LR
    R[HandleHttpRequest] --> V[ValidateJson]
    V -->|valid| P[Process] --> OK[HandleHttpResponse<br/>201]
    V -->|invalid| BAD[HandleHttpResponse<br/>400]
```

| `HandleHttpRequest` property | Value |
|---|---|
| `Listening Port` | `9443` |
| `SSL Context Service` | your service |
| `HTTP Context Map` | `StandardHttpContextMap` (shared with the response processor) |
| `Allowed Paths` | `/api/orders` (regex) |
| `Allow GET` / `POST` / `PUT` / `DELETE` | as needed |
| `Client Authentication` | `No Authentication` / `Want Authentication` / `Need Authentication` |

| `HandleHttpResponse` property | Value |
|---|---|
| `HTTP Status Code` | `201` (or `${http.status}`) |
| `HTTP Context Map` | the same `StandardHttpContextMap` |
| ➕ `Content-Type` *(dynamic)* | `application/json` |

⚠️ Every request **must** reach a `HandleHttpResponse` before the context map's timeout, or the client gets an error.

## 💼 Use case: receiving orders from a web shop

1. 🛒 The shop POSTs each order as JSON to `/orders`.
2. 🧾 `ListenHTTP` (mTLS, only the shop's certificate allowed) receives it and returns `200`.
3. 🏷️ `EvaluateJsonPath` extracts `order.id`.
4. 📨 `PublishKafka` sends it to `orders-incoming` with `traceparent` as a header.

## 🔄 Coming from NiFi 1?

- ❌ `Max Data to Receive per Second` was removed in 2.4.0: add `ControlRate` after `ListenHTTP` ([Limiting rates](../../07-logics/limiting-rates.md)).
- 💡 Good to know: `HTTP Protocols` enables HTTP/2, and `Listening Port for Health Check Requests` opens a separate port that answers health checks (for load balancers).

<!-- SCREENSHOT-NEEDED: how the NaaS listener is exposed (OpenShift Route/Service) if customers configure it themselves. -->

## 🧯 Troubleshooting

| Symptom | Fix |
|---|---|
| `Address already in use` | Another processor uses the port. One port per listener |
| Client gets TLS errors | See [HTTPS & TLS](../../06-cheat-sheet/read-write-with-https-tls.md) |
| `403` with mTLS | Client DN doesn't match `Authorized Subject DN Pattern` |
| Works on one node only | Clients must reach the port on **all** nodes (via the platform's load balancer) |
