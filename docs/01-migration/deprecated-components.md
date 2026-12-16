# 🧩 Deprecated & removed components

These processors and controller services **don't exist in NiFi 2**. If your flow uses one of them, the component will show up as a "ghost" (⚠️ missing bundle) and the flow won't run.

Good news: almost every one of them has a replacement that **already exists in NiFi 1.2x**, so you can switch before the upgrade 🙌.

> ✅ Verified against the component list of **Apache NiFi 2.13.0**.

## 🌐 HTTP

| ❌ Removed | ✅ Use instead | How to configure |
|---|---|---|
| `GetHTTP` | `InvokeHTTP` | `HTTP Method` = `GET`, `Response FlowFile Naming Strategy` = `URL_PATH` |
| `PostHTTP` | `InvokeHTTP` | `HTTP Method` = `POST`. The "send as FlowFile" packaging has no direct equivalent, use `MergeContent` (FlowFile Stream v3) + `InvokeHTTP` if you need it |
| `InvokeHTTP` proxy properties (Proxy Host, Port...) | `Proxy Configuration Service` property | Create a `StandardProxyConfigurationService` |
| `ListenHTTP` ➡️ *Max Data to Receive per Second* | `ControlRate` after `ListenHTTP` | Removed in 2.4.0, see [Limiting rates](../07-logics/limiting-rates.md) |

## 📨 Kafka

| ❌ Removed | ✅ Use instead |
|---|---|
| `ConsumeKafka_1_0`, `ConsumeKafka_2_0`, `ConsumeKafka_2_6` | `ConsumeKafka` (Processing Strategy = `FLOW_FILE` / `DEMARCATOR`) + `Kafka3ConnectionService` |
| `ConsumeKafkaRecord_1_0` / `_2_0` / `_2_6` | `ConsumeKafka` (Processing Strategy = `RECORD`) + `Kafka3ConnectionService` |
| `PublishKafka_1_0` / `_2_0` / `_2_6` | `PublishKafka` + `Kafka3ConnectionService` |
| `PublishKafkaRecord_1_0` / `_2_0` / `_2_6` | `PublishKafka` with a Record Reader/Writer + `Kafka3ConnectionService` |
| `KafkaRecordSink_*` | `PutRecord` with a Kafka record sink |

👉 Full walkthrough: [Kafka migration](kafka-migration.md)

## 📬 JMS / IBM MQ

| ❌ Removed | ✅ Use instead |
|---|---|
| `GetJMSQueue` | `ConsumeJMS` (Destination Type = `QUEUE`) + `JMSConnectionFactoryProvider` |
| `GetJMSTopic` | `ConsumeJMS` (Destination Type = `TOPIC`) + `JMSConnectionFactoryProvider` |
| `PutJMS` | `PublishJMS` + `JMSConnectionFactoryProvider` |

⚠️ NiFi 2 uses **Jakarta JMS** (`jakarta.jms`). IBM MQ needs the **Jakarta** client jar (`com.ibm.mq.jakarta.client`, MQ 9.3+). See [Read from IBM MQ](../08-flows/readers/read-from-ibm-mq.md).

## 🔎 Elasticsearch

| ❌ Removed | ✅ Use instead |
|---|---|
| `PutElasticsearchHttp` | `PutElasticsearchJson` |
| `PutElasticsearchHttpRecord` | `PutElasticsearchRecord` |
| `FetchElasticsearchHttp` | `GetElasticsearch` |
| `QueryElasticsearchHttp` | `PaginatedJsonQueryElasticsearch` / `JsonQueryElasticsearch` |
| `ScrollElasticsearchHttp` | `SearchElasticsearch` |

All new processors share an `ElasticSearchClientServiceImpl` controller service. See [Write to Elastic](../08-flows/writers/write-to-elastic.md).

## 🔐 Hashing & encoding

| ❌ Removed | ✅ Use instead |
|---|---|
| `Base64EncodeContent` | `EncodeContent` (Mode = `Encode`, Encoding = `base64`) |
| `HashContent` | `CryptographicHashContent` (output attribute is `content_<algorithm>`; rename with `UpdateAttribute` if needed) |
| `HashAttribute` | `UpdateAttribute` with the `${attr:hash('SHA-256')}` expression |

## 🗄️ Data stores

| ❌ Removed | ✅ Use instead |
|---|---|
| All **Hive** components (`PutHiveQL`, `SelectHiveQL`, `PutHive3Streaming`, `Hive3ConnectionPool`...) | `PutIcebergRecord`, or JDBC: `PutDatabaseRecord` / `ExecuteSQLRecord` |
| `PutIceberg` (Hive catalog) | `PutIcebergRecord` + `RESTIcebergCatalog` + `ParquetIcebergWriter`. See [Write to Iceberg](../08-flows/writers/write-to-iceberg.md) |
| `PutMongo` ➡️ *Mongo URI* property | `Client Service` property ➡️ `MongoDBControllerService` |
| Solr processors (`PutSolrRecord`, `QuerySolr`...) | No replacement in Apache NiFi. Talk to us 💬 |
| InfluxDB processors | No replacement in Apache NiFi |

## 🧠 Cache

| ❌ Renamed / removed | ✅ Use instead |
|---|---|
| `DistributedMapCacheClientService` | `MapCacheClientService` |
| `DistributedMapCacheServer` | `MapCacheServer` |
| `DistributedSetCacheClientService` / `DistributedSetCacheServer` | `SetCacheClientService` / `SetCacheServer` |

> 💡 On NaaS we recommend **Redis** (`RedisDistributedMapCacheClientService`) for shared caches. See [Write to Distributed Map Cache (Redis)](../08-flows/writers/write-to-distributed-map-cache-redis.md).

## 📜 Scripting

| ❌ Removed | ✅ Use instead |
|---|---|
| `ExecuteScript` with **Jython (python)**, **ECMAScript / JavaScript**, **Lua**, **Ruby** | `ExecuteScript` / `ExecuteGroovyScript` with **Groovy**, or a native **Python processor** |
| `ExecuteStateless` | **Stateless** execution engine on a process group |

👉 [Scripting migration](scripting-migration.md)

## 🔑 Kerberos & credentials

| ❌ Removed | ✅ Use instead |
|---|---|
| *Kerberos Principal* / *Kerberos Keytab* / *Kerberos Password* properties on processors | `Kerberos User Service` property ➡️ `KerberosKeytabUserService` or `KerberosPasswordUserService` |
| `KeytabCredentialsService` | `KerberosKeytabUserService` |
| `FileParameterProvider` | `KubernetesSecretParameterProvider` (renamed) |

## 🧾 Other

| ❌ Removed | ✅ Use instead |
|---|---|
| `GetTwitter` | `ConsumeTwitter` (only in some distributions) |
| `GetAsanaObject` (removed in 2.8) | — |
| Bootstrap notification services | Monitoring & alerting on metrics (see [Monitoring](../04-monitoring/things-you-must-monitor.md)) |

## 🔎 How do I know what's in my flow?

1. Use the 🔍 search on the canvas with each removed name above.
2. Or download your flow definition (right‑click PG ➡️ **Download Flow Definition**) and search the JSON for `"type"` values.
3. Or ask us 💬: we can scan your environment for you.

📚 **Sources:** [Apache NiFi: Migrating Deprecated Components and Features for 2.0.0](https://cwiki.apache.org/confluence/spaces/NIFI/pages/240883792/Migrating+Deprecated+Components+and+Features+for+2.0.0) · [Apache NiFi: Deprecated Components and Features](https://cwiki.apache.org/confluence/display/NIFI/Deprecated+Components+and+Features)
