# 🐇 Read from RabbitMQ

Consume messages from a RabbitMQ queue with `ConsumeAMQP` (AMQP 0.9.1) 🐇.

```mermaid
flowchart LR
    Q[(🐇 Queue<br/>orders.q)] --> C[ConsumeAMQP]
    C -->|success| P[Process...]
```

## ⚙️ `ConsumeAMQP`

| Property | Value | Notes |
|---|---|---|
| `Brokers` | `rabbit1:5671,rabbit2:5671` | Or `Host Name` + `Port` for one broker |
| `Virtual Host` | `/orders` | |
| `Username` / `Password` | `#{rabbit.user}` / `#{rabbit.password}` 🔒 | |
| `SSL Context Service` | `StandardSSLContextService` | For `amqps` (port 5671) |
| `Client Certificate Authentication Enabled` | `false` / `true` | `true` = authenticate with the client cert (EXTERNAL) |
| `Queue` | `orders.q` | The queue must already exist |
| `Auto-Acknowledge Messages` | `false` ✅ | `false` = ack only after NiFi safely stored the message |
| `Batch Size` | `10` | Messages per session |
| `Prefetch Count` | `0` (unlimited) or e.g. `100` | Limit unacked messages per consumer |
| `Header Output Format` | `FlowFile Attributes` | Each AMQP header becomes an attribute (handy for `traceparent`) |
| `Header Key Prefix` | `consume.amqp` | Prefix for header attributes |
| `Max Inbound Message Body Size` | `64 MB` | |

## 🏷️ Attributes you get

`amqp$routingKey`, `amqp$exchange`, `amqp$messageId`, `amqp$correlationId`, `amqp$contentType`, `amqp$timestamp`, `amqp$headers`, … and your headers (with the prefix).

## ⚙️ Scheduling tips

- Runs on all nodes; RabbitMQ distributes messages between consumers ✅.
- Use **quorum queues** on the RabbitMQ side for durability.

## 🔄 Coming from NiFi 1?

`ConsumeAMQP` works the same way in NiFi 2, so most flows need no change ✅. Properties worth a look if you came from an older NiFi 1 version:
- `Brokers`: list several brokers for failover.
- `Header Output Format` = `FlowFile Attributes`: each header in its own attribute, instead of one comma‑separated string.
- `Max Inbound Message Body Size`: protects NiFi from huge messages.

## 🧯 Troubleshooting

| Symptom | Fix |
|---|---|
| `ACCESS_REFUSED` | User has no `read` permission on the vhost / queue |
| `NOT_FOUND - no queue` | Create the queue / check the vhost |
| Messages re‑delivered | NiFi didn't ack (restart, failure). Expected with at‑least‑once, make processing idempotent |
