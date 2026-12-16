# 🛡️ Write to DataPower

**IBM DataPower** is a gateway in front of many organizational services. From NiFi you talk to it over **HTTPS** with `InvokeHTTP`, usually with **mutual TLS** 🔐.

<!-- TODO(sierra): fill in the org-specific DataPower endpoints, required headers, certificate process and response codes from the NiFi 1 "Write To DataPower" page. -->

```mermaid
flowchart LR
    A[FlowFile] --> I[InvokeHTTP<br/>POST https://datapower/...]
    T[🔐 SSL Context Service<br/>keystore: our client cert<br/>truststore: DataPower CA] -.-> I
    I -->|Response 2xx| OK[✅ LogMessage]
    I -->|Retry 5xx| R[RetryFlowFile]
    I -->|No Retry 4xx| E[🅿️ Park + alert]
    I -->|Failure| R
```

## 1️⃣ SSL Context Service

`StandardSSLContextService` with:
- **Keystore:** your service's client certificate (issued for DataPower access)
- **Truststore:** the CA that signed DataPower's certificate

See [NiFi and TLS](../../06-cheat-sheet/nifi-and-tls-certificates.md).

## 2️⃣ `InvokeHTTP`

| Property | Value |
|---|---|
| `HTTP Method` | `POST` |
| `HTTP URL` | `https://<datapower-host>:<port>/<service-path>` |
| `SSL Context Service` | the service above |
| `Request Content-Type` | `application/json` / `application/xml` / `text/xml; charset=utf-8` (SOAP) |
| `Request Header Attributes Pattern` | `X-.*\|traceparent` (send selected attributes as headers) |
| `Connection Timeout` / `Socket Read Timeout` | `10 secs` / `60 secs` |
| `Response Generation Required` | `false` |
| ➕ `SOAPAction` *(dynamic)* | `"urn:submitOrder"` (SOAP services only) |

## 🧾 Sending SOAP

If the service expects SOAP, wrap your XML with `ReplaceText` (Replacement Strategy = `Surround`, or a template in `Always Replace`):

```xml
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/">
  <soapenv:Body>
    <!-- your XML here -->
  </soapenv:Body>
</soapenv:Envelope>
```

## 🔄 Coming from NiFi 1?

- `PostHTTP` ➡️ `InvokeHTTP` with `HTTP Method` = `POST`.
- Proxy settings ➡️ `Proxy Configuration Service`.

## 🧯 Troubleshooting

| Symptom | Fix |
|---|---|
| `bad_certificate` / handshake failure | DataPower doesn't accept your client cert, check its CA and validity |
| `PKIX path building failed` | Add DataPower's CA to the truststore |
| `500` with a SOAP fault | Read the fault in the `Response` content (provenance) |
