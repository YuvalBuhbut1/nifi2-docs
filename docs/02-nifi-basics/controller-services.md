# 🔌 Controller Services

A **Controller Service** is a shared resource that many processors can use: a database connection pool, an SSL context, a Kafka connection, a record reader... You configure it **once** and reference it from every processor that needs it ♻️.

```mermaid
flowchart TB
    DB[(🗄️ DBCPConnectionPool)]
    P1[ExecuteSQLRecord] --> DB
    P2[PutDatabaseRecord] --> DB
    P3[LookupRecord] --> DB
    SSL[🔐 StandardSSLContextService]
    DB -. TLS .-> SSL
```

## 📍 Where they live

Controller services belong to a **process group** and are visible to that group and all its children.

- Right‑click a process group ➡️ **Controller Services**, or
- Inside a group: right‑click the empty canvas ➡️ **Controller Services**.

![Controller services of a process group](../assets/screenshots/ui-controller-services-list.png)

There are also **Management Controller Services** (☰ ➡️ Controller Settings) used by reporting tasks; on NaaS those are managed by us.

## 🔄 Lifecycle

| State | Meaning |
|---|---|
| ⚪ **Disabled** | Configured but not running. You can edit it. |
| 🟡 **Enabling** | Starting up (e.g. connecting to the database). |
| 🟢 **Enabled** | Running. Processors can use it. You **can't edit** it until you disable it. |
| ⚠️ **Invalid** | Missing or wrong configuration. Hover the icon for details. |

💡 To edit an enabled service: disable it (this stops the processors that reference it), edit, enable again, then start the processors. NiFi offers to do this for you in the **Disable** dialog.

💡 Right‑click a process group ➡️ **Enable All Controller Services** after importing a flow.

## 🧰 The services you'll use the most

| Service | For |
|---|---|
| `JsonTreeReader`, `CSVReader`, `AvroReader`, `XMLReader` | Reading [records](records.md) |
| `JsonRecordSetWriter`, `CSVRecordSetWriter`, `AvroRecordSetWriter` | Writing records |
| `DBCPConnectionPool` | JDBC databases |
| `StandardSSLContextService` | TLS certificates ([guide](../06-cheat-sheet/nifi-and-tls-certificates.md)) |
| `Kafka3ConnectionService` | Kafka ([guide](../08-flows/readers/read-from-kafka.md)) |
| `JMSConnectionFactoryProvider` | IBM MQ / JMS |
| `ElasticSearchClientServiceImpl` | Elasticsearch |
| `MongoDBControllerService` | MongoDB |
| `AWSCredentialsProviderControllerService` | S3 |
| `RedisConnectionPoolService` + `RedisDistributedMapCacheClientService` | Shared cache |
| `KerberosKeytabUserService` | Kerberos |
| `StandardProxyConfigurationService` | HTTP proxies |

## ✅ Good practices

- 🏠 Define services at the **highest group that needs them**, and no higher.
- 🏷️ Give them clear names: `DB - orders (prod)` beats `DBCPConnectionPool`.
- 🔑 Put connection details in [parameters](parameter-contexts.md).
- 🔍 Use **View Usage / Referencing Components** before changing or deleting a service.
