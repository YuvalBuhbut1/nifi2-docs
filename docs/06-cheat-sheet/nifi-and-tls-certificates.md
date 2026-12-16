# 🪪 NiFi and TLS: working with certificates

Everything you need to know to make NiFi talk TLS with other systems, without tears 😭➡️😊.

## 🧠 The 30‑second theory

| Thing | Contains | Answers |
|---|---|---|
| 🔑 **Keystore** | **Your** certificate + **private key** | "Who am I?" (needed when the other side checks *you*: servers, mTLS clients) |
| 🛡️ **Truststore** | **CA certificates** you trust | "Whom do I trust?" (needed to check the *other* side) |

```mermaid
flowchart LR
    subgraph NiFi
      KS[🔑 Keystore<br/>nifi-client.p12]
      TS[🛡️ Truststore<br/>truststore.p12<br/>Org Root CA]
    end
    NiFi -- "I am nifi-client (keystore)" --> API[🌐 Server]
    API -- "I am api.example, signed by Org Root CA" --> NiFi
    TS -. verifies .-> API
```

## 🧰 SSL Context Service options in NiFi 2

| Service | When |
|---|---|
| `StandardSSLContextService` | You have **PKCS12 / JKS / BCFKS** keystore & truststore files ✅ most common |
| `StandardRestrictedSSLContextService` | Same, limited to TLS 1.2+ (deprecated in 2.7, prefer `StandardSSLContextService` with `TLS Protocol` = `TLSv1.3`/`TLSv1.2`) |
| `PEMEncodedSSLContextProvider` | You have **PEM** files (cert + key + CA), e.g. from Kubernetes secrets 🆕 |

`StandardSSLContextService` properties:

| Property | Example |
|---|---|
| `Keystore Filename` | `/opt/nifi/certs/client.p12` |
| `Keystore Password` / `Key Password` | `#{tls.keystore.password}` 🔒 |
| `Keystore Type` | `PKCS12` |
| `Truststore Filename` | `/opt/nifi/certs/truststore.p12` |
| `Truststore Password` | `#{tls.truststore.password}` 🔒 |
| `Truststore Type` | `PKCS12` |
| `TLS Protocol` | `TLS` (negotiates the best) |

<!-- TODO(sierra): document where certificate files live on NaaS pods (mount path), and how customers request a certificate / add a CA. -->

## 🔧 openssl / keytool recipes

```bash
# 👀 Look at a certificate
openssl x509 -in cert.pem -noout -subject -issuer -dates -ext subjectAltName

# 🌐 See the certificate chain a server presents
openssl s_client -connect api.example:443 -showcerts </dev/null

# 📦 PEM cert + key ➡️ PKCS12 keystore
openssl pkcs12 -export -in client.crt -inkey client.key -certfile ca.crt \
        -name nifi-client -out client.p12

# 🛡️ CA cert ➡️ PKCS12 truststore
keytool -importcert -noprompt -alias org-root-ca -file ca.crt \
        -keystore truststore.p12 -storetype PKCS12 -storepass changeit

# 📋 List what's inside a keystore / truststore
keytool -list -v -keystore truststore.p12 -storetype PKCS12

# 🔁 PKCS1 ("BEGIN RSA PRIVATE KEY") ➡️ PKCS8 ("BEGIN PRIVATE KEY"), needed from NiFi 2.13
openssl pkcs8 -topk8 -nocrypt -in key-pkcs1.pem -out key-pkcs8.pem
```

## ⚠️ NiFi 2 changes

- 🆕 **PKCS8 only** for PEM private keys from 2.13 (`StandardPrivateKeyService`). Keys starting with `-----BEGIN RSA PRIVATE KEY-----` must be converted (recipe above).
- ❌ **OCSP** checking of client certificates was removed (2.7).
- ✅ `PEMEncodedSSLContextProvider` makes using Kubernetes TLS secrets much simpler.

## 🧯 Troubleshooting

| Symptom | Check |
|---|---|
| `PKIX path building failed` | Truststore is missing the server's **CA** (or an intermediate). Use `openssl s_client -showcerts` to see the chain |
| `No subject alternative names` | You call the server by a name that's not in its certificate's SAN |
| `bad_certificate` from the server | Server doesn't trust your client cert's CA, or you sent no cert (keystore missing) |
| `Keystore was tampered with, or password was incorrect` | Wrong password, or wrong `Keystore Type` |
| Certificate **expired** 📅 | `openssl x509 -noout -dates`. Rotate it, then disable/enable the SSL service |
