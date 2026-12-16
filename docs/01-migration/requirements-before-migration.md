# ✅ Requirements before migration

Before we migrate your NaaS environment to NiFi 2, please make sure **all** of the following are true. Tick them off one by one ☑️.

## 📋 The checklist

### 🧱 Flows
- [ ] **No templates** are needed anymore. Any template you still use is exported as a Flow Definition or stored in Git. ([how](templates-to-flow-definitions.md))
- [ ] **No variables** are used. All `${my.variable}` references were moved to **parameters** `#{my.parameter}`. ([how](variables-to-parameters.md))
- [ ] **No Event Driven** processors. Switch them to **Timer Driven**.
- [ ] **No removed processors** (e.g. `GetHTTP`, `PostHTTP`, `*_2_6` Kafka processors, `PutElasticsearchHttp`, `GetJMSQueue`). ([full list](deprecated-components.md))
- [ ] **`ExecuteScript`** only uses **Groovy** (or is replaced by a Python processor). ([how](scripting-migration.md))
- [ ] **Cron** schedules are valid for NiFi 2 (no 7th "year" field; see [deprecated features](deprecated-features.md#%EF%B8%8F-cron-scheduling)).
- [ ] Every process group you care about is **under version control** in GitLab. ([how](../03-version-control/connect-naas-to-gitlab.md))

### 🔐 Security & connectivity
- [ ] **Kerberos** settings use a **Kerberos User Service** controller service (not principal/keytab properties on the processor).
- [ ] **Private keys** in PEM format are **PKCS8** (NiFi 2.13+ dropped PKCS1). ([details](../06-cheat-sheet/nifi-and-tls-certificates.md))
- [ ] **Redis** users (if you use the Redis cache) are allowed to run `EVAL`, `GET` and `SET`. ([details](../08-flows/writers/write-to-distributed-map-cache-redis.md))
- [ ] **IBM MQ** client is version **9.3+** with the **Jakarta** client library. ([details](../08-flows/readers/read-from-ibm-mq.md))

### 🧩 Extensions
- [ ] **Custom NARs** were rebuilt against the NiFi 2 API with **Java 21**. ([details](../10-naas/nar-plugins.md))
- [ ] You know which **downstream systems** your flows touch, in case their owners need to be in the loop.

### 👥 People
- [ ] A **migration window** was agreed with team Sierra.
- [ ] Someone from your team is **available after the upgrade** to verify flows.

## 🧪 Recommended: a test run

If possible, ask us for a **NiFi 2 test environment** first. Import your flows from GitLab, fix what breaks, and only then schedule the production upgrade 🛡️.

<!-- TODO(sierra): confirm whether test NiFi 2 environments are offered and how to request them (ServiceNow form link). -->

➡️ Next: [NaaS environment migration](naas-environment-migration.md)
