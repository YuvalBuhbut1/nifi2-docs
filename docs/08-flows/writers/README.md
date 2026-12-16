# 📤 Writers: sending data out of NiFi

Step‑by‑step recipes for writing to the systems our customers use most. Checked against **NiFi 2.13** ✅, each with a **"Coming from NiFi 1?"** section 🔄.

| Destination | Recipe | Main processors |
|---|---|---|
| 🧠 Redis cache | [Write to Distributed Map Cache (Redis)](write-to-distributed-map-cache-redis.md) | `PutDistributedMapCache`, `RedisDistributedMapCacheClientService` |
| 🔎 Elasticsearch (index & data stream) | [Write to Elastic](write-to-elastic.md) | `PutElasticsearchJson`, `PutElasticsearchRecord` |
| 🛡️ IBM DataPower | [Write to DataPower](write-to-datapower.md) | `InvokeHTTP` |
| 🧊 Apache Iceberg | [Write to Iceberg](write-to-iceberg.md) | `PutIcebergRecord` |
| 📨🪣 S3 object + Kafka event | [Write to Kafka‑S3](write-to-kafka-s3.md) | `PutS3Object`, `PublishKafka` |
| 📨 Kafka | [Write to Kafka](write-to-kafka.md) | `PublishKafka` + `Kafka3ConnectionService` |
| 🍃 MongoDB | [Write to Mongo](write-to-mongo.md) | `PutMongo`, `PutMongoRecord` |
| 🐇 RabbitMQ | [Write to RabbitMQ](write-to-rabbitmq.md) | `PublishAMQP` |
| 🪣 S3 | [Write to S3](write-to-s3.md) | `PutS3Object` |
| 🗄️ SQL database | [Write to SQL DB](write-to-sql-db.md) | `PutDatabaseRecord` |
| 📁 Windows share (SMB) | [Write to SMB share](write-to-smb-share.md) | `PutSmbFile` |
| 📬 IBM MQ | [Write to IBM MQ](write-to-ibm-mq.md) | `PublishJMS` |

> 💡 In NiFi 1 the docs had separate pages for Elastic "Index" and "Data Stream", Iceberg "PutIcebergRecord" and "Iceberg‑S3", and "WMQ" vs "WMQ in NiFi 2". Each pair is one page here.
