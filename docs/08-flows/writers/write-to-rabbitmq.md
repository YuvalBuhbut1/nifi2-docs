# 🐇 Write to RabbitMQ

Publish messages to a RabbitMQ exchange with `PublishAMQP` 🐇.

```mermaid
flowchart LR
    A[FlowFile] --> P[PublishAMQP<br/>exchange = orders.x<br/>routing key = order.new]
    P --> X{{🐇 Exchange}} --> Q1[(queue A)]
    X --> Q2[(queue B)]
```

## ⚙️ `PublishAMQP`

| Property | Value | Notes |
|---|---|---|
| `Brokers` | `rabbit1:5671,rabbit2:5671` | Or `Host Name` + `Port` |
| `Virtual Host` | `/orders` | |
| `Username` / `Password` | `#{rabbit.user}` / `#{rabbit.password}` 🔒 | |
| `SSL Context Service` | for `amqps` | |
| `Exchange Name` | `orders.x` | Empty = default exchange (routing key = queue name) |
| `Routing Key` | `order.${order.status}` | Expression Language ✅ |
| `Delivery Guarantee` | `AT_LEAST_ONCE` ✅ | Uses publisher confirms. Default `AT_MOST_ONCE` doesn't wait for confirmation |
| `Headers Source` | `FLOWFILE_ATTRIBUTES` | Send attributes as AMQP headers… |
| `Headers Pattern` | `traceparent\|source\..*` | …only those matching this regex |
| `Maximum Input FlowFile Size` | `128 MB` | |

💡 AMQP properties like `amqp$contentType`, `amqp$deliveryMode` (`2` = persistent), `amqp$correlationId` are taken from FlowFile **attributes** with those names. Set them with `UpdateAttribute`.

## 🔄 Coming from NiFi 1?

`PublishAMQP` works the same way. Worth checking:
- `Delivery Guarantee` = `AT_LEAST_ONCE` if you can't afford to lose messages.
- `Headers Source` / `Headers Pattern` let you send selected FlowFile attributes as AMQP headers.

## 🧯 Troubleshooting

| Error | Fix |
|---|---|
| `NOT_FOUND - no exchange` | Create the exchange / check the vhost |
| `ACCESS_REFUSED` | User lacks `write` permission on the exchange |
| Messages "disappear" | No queue is bound to the exchange with that routing key 🕳️. With `AT_MOST_ONCE` they're only logged as a warning and routed to `success`; with `AT_LEAST_ONCE` they go to `failure` ✅ |
