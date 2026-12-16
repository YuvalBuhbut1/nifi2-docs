# 📝 Flow migration checklist

Use this page as a work sheet for **each** process group you migrate. Copy it into a GitLab issue and tick the boxes ✅.

## 🔍 Before the upgrade (on NiFi 1)

### 1. Find removed processors and services
Use the canvas **Search** 🔍 (top‑right) to search for each of these names. If something is found, replace it (see [Deprecated components](deprecated-components.md)).

```text
GetHTTP  PostHTTP  GetJMSQueue  GetJMSTopic  PutJMS
ConsumeKafka_2_6  ConsumeKafkaRecord_2_6  PublishKafka_2_6  PublishKafkaRecord_2_6
PutElasticsearchHttp  PutElasticsearchHttpRecord  FetchElasticsearchHttp  QueryElasticsearchHttp  ScrollElasticsearchHttp
Base64EncodeContent  HashContent  HashAttribute
PutHiveQL  SelectHiveQL  PutHive3Streaming  PutIceberg  DistributedMapCacheClientService  DistributedMapCacheServer
```

- [ ] No removed processors left
- [ ] No removed controller services left

### 2. Variables
- [ ] Right‑click each process group ➡️ **Variables** is empty
- [ ] No `${...}` reference points to a variable (attributes are fine!) ([guide](variables-to-parameters.md))

### 3. Templates
- [ ] Every template you still need is saved as a Flow Definition or in Git ([guide](templates-to-flow-definitions.md))

### 4. Scheduling
- [ ] No processor uses **Event driven**
- [ ] CRON expressions have 6 fields (no year), named days preferred (`MON-FRI`)

### 5. Scripts
- [ ] `ExecuteScript` / `InvokeScriptedProcessor` / `Scripted*` use **Groovy** only ([guide](scripting-migration.md))

### 6. Security
- [ ] Kerberos via **Kerberos User Service**
- [ ] PEM private keys are PKCS8
- [ ] IBM MQ uses the Jakarta client (9.3+)

### 7. Version control
- [ ] The process group is committed to GitLab, with a clear commit message like `pre-nifi2-migration` 🏷️

## 🚀 After the upgrade

- [ ] The process group shows **no ⚠️ invalid** components
- [ ] **Sensitive parameters** are filled in
- [ ] **Controller services** are enabled (right‑click PG ➡️ Enable All Controller Services)
- [ ] **Properties renamed in NiFi 2.7+** were migrated automatically, double‑check processors that are invalid
- [ ] **RecordPath** functions `format()`, `toString()`, `toDate()`, `toBytes()` behave as expected (their return types changed in 2.10, see [release notes](nifi-2-release-notes-highlights.md))
- [ ] Test data flows end‑to‑end, [provenance](../02-nifi-basics/data-provenance.md) looks right
- [ ] No new [bulletins](../04-monitoring/what-is-a-bulletin.md) 🔔
- [ ] Dashboards and alerts were updated (some metric labels changed, see [Metrics breakdown](../04-monitoring/metrics-breakdown.md))
- [ ] New version committed to GitLab: `migrated-to-nifi2` 🎉
