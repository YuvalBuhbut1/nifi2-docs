# 🚨 Things you must monitor

If you only set up a few alerts, make it these. Each one catches a problem **before** it becomes data loss or an outage 🛡️.

| # | What | Why it matters | Metric / where | Suggested alert |
|---|---|---|---|---|
| 1 | 🚦 **Backpressure** on connections | Upstream stops; sources may drop or fall behind | `nifi_percent_used_count{component_type="Connection"}` | `> 80` for 10 min |
| 2 | ⏳ **Queued FlowFiles** growing | Something downstream is stuck or too slow | `nifi_amount_items_queued` | Steady growth for 30 min |
| 3 | 🔔 **Error bulletins** | Failures are happening | `nifi_bulletin{level="ERROR"}` | Any, on prod flows |
| 4 | 🛑 **Stopped / invalid** processors | Someone stopped it, or a config broke | Summary page, status bar | Any unexpected in prod |
| 5 | 💽 **Content repository** usage | When full, NiFi stops accepting data | `nifi_content_repo_used_space_bytes` | `> 80%` |
| 6 | 🧠 **Heap** usage & GC | Too many/too large attributes, too many FlowFiles | `nifi_jvm_heap_usage`, `nifi_jvm_gc_time` | `> 85%` sustained |
| 7 | ⌛ **Lineage duration** | Data takes longer to flow through | `nifi_average_lineage_duration` | Above your SLA |
| 8 | 🗑️ **Expired FlowFiles** | Data was deleted by FlowFile expiration | Provenance `EXPIRE` events | Any, in prod |
| 9 | 🧩 **Cluster nodes** | A node disconnected = less capacity, stuck data on it | `cluster_connected_node_count / cluster_total_node_count` | `< 1` |
| 10 | 📭 **No data** where data is expected | The source stopped sending, silently | `MonitorActivity` processor, or `nifi_amount_flowfiles_received == 0` | No input for N minutes |

<!-- TODO(sierra): link the ready-made NaaS alert rules / dashboards and how to subscribe to them. -->

## 📭 Detecting "no data" with `MonitorActivity`

Put `MonitorActivity` right after your source:

| Property | Value |
|---|---|
| `Threshold Duration` | `15 min` |
| `Continually Send Messages` | `false` |
| `Copy Attributes` | `true` |
| `Monitoring Scope` | `cluster` (so one quiet node doesn't trigger an alert) |
| `Reporting Node` | `primary` |

It emits an `inactive` FlowFile when nothing passed for 15 minutes, and an `activity.restored` FlowFile when data comes back. Route those to an alerting flow (email, Teams/Slack webhook with `InvokeHTTP`, a Kafka alerts topic...) 📣.

## 🧪 A healthy flow looks like

- Queues near **zero**, short spikes are fine
- **No** error bulletins
- In ≈ Out over time
- Repository usage **stable**

📖 More: [Metrics breakdown](metrics-breakdown.md) · [Bulletins](what-is-a-bulletin.md) · [Cheat Sheet](../06-cheat-sheet/README.md)
