# 🔐 Read/Write with HTTPS & TLS

How to **call** HTTPS endpoints and **expose** HTTPS endpoints from NiFi 2.

## 📤 Calling an HTTPS API (`InvokeHTTP`)

```mermaid
flowchart LR
    N[💧 NiFi<br/>InvokeHTTP] -- TLS --> A[🌐 https://api.example]
    S[🔐 SSL Context Service<br/>truststore: CA of api.example<br/>keystore: client cert optional] -.-> N
```

1. Create a `StandardSSLContextService` (see [certificates](nifi-and-tls-certificates.md)):
   - **Truststore** with the CA that signed the API's certificate ✅ required
   - **Keystore** with your client certificate, only if the API requires **mutual TLS (mTLS)**
2. In `InvokeHTTP`:

| Property | Value |
|---|---|
| `HTTP Method` | `GET` / `POST` / `PUT` ... |
| `HTTP URL` | `https://api.example/orders/${order.id}` |
| `SSL Context Service` | your service |
| `Request Content-Type` | `application/json` |
| `Connection Timeout` / `Socket Read Timeout` | Raise for slow APIs |
| `Request OAuth2 Access Token Provider` | For OAuth2 APIs (`StandardOauth2AccessTokenProvider`) |
| `Proxy Configuration Service` | If a proxy is needed |

3. Route `Response` (2xx), `Retry` (5xx), `No Retry` (4xx), `Failure` (connection errors) and `Original`.

💡 Custom headers: add a **dynamic property** (➕) named like the header, e.g. `X-Request-Id` = `${uuid}`.

## 📥 Exposing an HTTPS endpoint (`ListenHTTP` / `HandleHttpRequest`)

| | `ListenHTTP` | `HandleHttpRequest` + `HandleHttpResponse` |
|---|---|---|
| Use for | Simple "receive and acknowledge" | Full control: custom responses, any method, REST APIs |
| Response | Fixed `Return Code` (200 by default) | Whatever your flow decides |

For HTTPS set `SSL Context Service` (with a **keystore**: the server certificate). For mTLS set `Client Authentication` = `REQUIRED` (ListenHTTP) / `Need Authentication` (HandleHttpRequest) and a **truststore** with your clients' CA.

👉 Step by step: [Listen to HTTP](../08-flows/readers/listen-to-http.md)

<!-- TODO(sierra): explain how a NaaS listener is exposed outside the cluster (OpenShift Route / Service, allowed ports, request process). -->

## 🧯 Common errors

See [Bulletin errors ➡️ TLS](common-difficulties/bulletin-errors.md#-tls--certificates).
