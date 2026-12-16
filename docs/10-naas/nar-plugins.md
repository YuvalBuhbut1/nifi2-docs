# 🧩 NAR plugins

A **NAR** (NiFi Archive) is a package of custom processors, controller services or reporting tasks. If NiFi doesn't ship a component you need, a NAR (or a [Python processor](../01-migration/scripting-migration.md#-option-2-native-python-processor)) adds it 🔌.

## ⚠️ NiFi 2 changes for NARs

NARs built for NiFi 1 **won't load** in NiFi 2. To work on NiFi 2 a NAR must be:

| Requirement | Why |
|---|---|
| ☕ Built with **Java 21** | NiFi 2 runs on Java 21 |
| 🧱 Compiled against the **NiFi 2 API** (`nifi-api` 2.x) | APIs changed |
| 🔤 No `ExpressionLanguageScope.VARIABLE_REGISTRY` | Removed, use `ENVIRONMENT` |
| 🔐 No `context.encrypt/decrypt`, use **sensitive** property descriptors | Removed |
| 📨 `jakarta.*` instead of `javax.*` for Servlet / JMS APIs | NiFi 2 moved to Jakarta EE |
| 📝 `additionalDetails.md` instead of `additionalDetails.html` | Docs format changed |
| 🗓️ `DateTimeFormatter` instead of `SimpleDateFormat` | Date handling changed |
| 🧩 Custom UIs open at the web app root and render in an iframe | UI rewrite |

## 🧭 Should it be a NAR at all?

| Option | Best for |
|---|---|
| ✅ A **standard processor** | Most needs, check [Logics](../07-logics/README.md) first! |
| 🟢 **Groovy** in `ExecuteScript` | Small glue logic |
| 🐍 **Python processor** | Python libraries, data science, quick development |
| 🧩 **NAR (Java)** | Performance‑critical or complex components, reusable across teams |

## 📦 Requesting a NAR on NaaS

<!-- TODO(sierra): describe the request process, the review / security scan, where NARs are stored (artifact repo), and how long it takes. -->
1. Build the NAR for NiFi 2 / Java 21 and publish it to `<artifact repository>`.
2. Open a request with the NAR coordinates and the NiFi version it was built for.
3. We review, install it on your cluster, and let you know when it's available in **Add Processor** 🎉.

## 🧪 Test locally

You can try a NAR on your laptop with the official image:
```bash
docker run --name nifi -p 8443:8443 \
  -e SINGLE_USER_CREDENTIALS_USERNAME=admin \
  -e SINGLE_USER_CREDENTIALS_PASSWORD=<choose-a-long-password> \
  -v $PWD/my-nars:/opt/nifi/nifi-current/nar_extensions \
  apache/nifi:2.13.0
```
NiFi picks up NARs dropped into `nar_extensions` automatically (no restart) 🔄. Open `https://localhost:8443/nifi`.
