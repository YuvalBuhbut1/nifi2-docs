# 🔔 Bulletin errors

The most common error messages we see, what they mean and how to fix them. Use your browser's search (`Ctrl/⌘ + F`) with a word from your bulletin 🔍.

> 📖 New to bulletins? Start with [What is a Bulletin?](../../04-monitoring/what-is-a-bulletin.md)

## 🌐 Network & connectivity

| Bulletin contains | Meaning | Fix |
|---|---|---|
| `UnknownHostException` | The hostname can't be resolved (DNS) | Check the spelling, that the host exists, and that the NiFi nodes can resolve it |
| `Connection refused` | Host reachable, nothing listening on that port | Check port, that the service is up |
| `connect timed out` / `SocketTimeoutException` | Network path blocked or service too slow | Check firewall rules / network policy, raise timeouts |
| `No route to host` | Network path blocked | Firewall / network policy request |
| `Connection reset` | The other side closed the connection | Check the other side's logs, TLS mismatch, proxy |

## 🔐 TLS / certificates

| Bulletin contains | Meaning | Fix |
|---|---|---|
| `PKIX path building failed` / `unable to find valid certification path` | NiFi doesn't trust the server's certificate | Add the CA to the **truststore** of your `SSL Context Service` ([guide](../nifi-and-tls-certificates.md)) |
| `No subject alternative names matching` / `hostname verification` | Certificate doesn't match the hostname | Use the hostname in the cert, or ask for a new cert |
| `bad_certificate` / `certificate_unknown` | The **server** doesn't trust **your** client cert | Send your cert's CA to the server owner |
| `Received fatal alert: handshake_failure` | TLS version / cipher mismatch, or client cert required | Check `TLS Protocol`, add a keystore |
| `PKCS1` / `Unsupported private key` (2.13+) | PEM key is not PKCS8 | Convert: `openssl pkcs8 -topk8 -nocrypt -in key.pem -out key-pkcs8.pem` |

## 📨 Kafka

| Bulletin contains | Meaning | Fix |
|---|---|---|
| `TopicAuthorizationException` | No permission on the topic | Ask the Kafka owners for ACLs |
| `GroupAuthorizationException` | No permission on the consumer group | Ask for group ACLs |
| `TransactionalIdAuthorizationException` | `PublishKafka` uses transactions but has no ACL | Set `Transactions Enabled` = `false`, or ask for the ACL |
| `RecordTooLargeException` | Message bigger than `max.request.size` or the broker limit | Raise `max.request.size` (and the broker/topic limit), or split |
| `Timeout expired while fetching topic metadata` | Can't reach brokers / wrong security protocol | Check `bootstrap.servers`, `security.protocol` |

## 🗄️ Databases

| Bulletin contains | Meaning | Fix |
|---|---|---|
| `Cannot get a connection, pool error Timeout waiting for idle object` | Pool exhausted | Raise `Max Total Connections`, lower concurrent tasks, check slow queries |
| `ORA-00001` / `duplicate key` | Unique constraint violated | Use `UPSERT`, or dedupe first |
| `Unmatched column` | Record field has no matching column | Check `Unmatched Field/Column Behavior` and field names |
| `ClassNotFoundException: <driver>` | JDBC driver not found | Check `Database Driver Locations`: the driver `.jar` must exist at that path on every node |

## 🧱 Flow & content

| Bulletin contains | Meaning | Fix |
|---|---|---|
| `is not valid` / `invalid because` | Missing/wrong property | Hover the ⚠️ icon, fix the property |
| `Failed to parse` / `Unexpected character` (JSON) | Content isn't valid JSON | Check provenance content, add `ValidateJson` / `ValidateRecord` |
| `Schema ... not found` / `Cannot convert` | Record schema mismatch | Check reader schema strategy, see [Records](../../02-nifi-basics/records.md) |
| `OutOfMemoryError` | Heap exhausted | Huge attributes, too many FlowFiles held, `SplitText` on big files. Contact us + see [Investigation tools](investigation-tools.md) |
| `Unable to write to Content Repository` / `No space left` | Content repo full | See [Content PVC high](content-pvc-utilization-high.md) |
| `Administratively Yielded` | NiFi paused the processor after an unexpected exception | Look at the previous bulletin for the real cause |

## 📁 SMB, 📬 IBM MQ and others

- SMB errors: [SMB processors common errors](../smb-processors-common-errors.md)
- IBM MQ: [Read from IBM MQ](../../08-flows/readers/read-from-ibm-mq.md#-troubleshooting)

Didn't find yours? [Contact us](../../00-start-here/when-to-contact-whom.md) with the full bulletin text 💬, and we'll add it here.
