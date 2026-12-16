# 📥 Readers: getting data into NiFi

Step‑by‑step recipes for reading from the systems our customers use most. Every recipe was checked against **NiFi 2.13** component properties ✅, and has a **"Coming from NiFi 1?"** section 🔄.

| Source | Recipe | Main processors |
|---|---|---|
| 🌐 HTTP (others push to you) | [Listen to HTTP](listen-to-http.md) | `ListenHTTP`, `HandleHttpRequest` |
| 📨 Kafka | [Read from Kafka](read-from-kafka.md) | `ConsumeKafka` + `Kafka3ConnectionService` |
| 📨🪣 Kafka event ➡️ S3 object | [Read from Kafka‑S3](read-from-kafka-s3.md) | `ConsumeKafka`, `FetchS3Object` |
| 🍃 MongoDB | [Read from Mongo](read-from-mongo.md) | `GetMongo`, `GetMongoRecord` |
| 🐇 RabbitMQ | [Read from RabbitMQ](read-from-rabbitmq.md) | `ConsumeAMQP` |
| 🪣 S3 | [Read from S3](read-from-s3.md) | `ListS3`, `FetchS3Object` |
| 🗄️ SQL database | [Read from SQL DB](read-from-sql-db.md) | `QueryDatabaseTableRecord`, `ExecuteSQLRecord` |
| 📁 Windows share (SMB) | [Read from SMB share](read-from-smb-share.md) | `ListSmb`, `FetchSmb` |
| 📬 IBM MQ | [Read from IBM MQ](read-from-ibm-mq.md) | `ConsumeJMS` + `JMSConnectionFactoryProvider` |

> 💡 The NiFi 1 docs had separate pages for "Read From WMQ" and "Read From WMQ In NiFi 2". In this repo there's one page for NiFi 2, with a migration section.
