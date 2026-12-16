# 📊 Metrics breakdown

NiFi exposes **Prometheus metrics** for every component: processors, connections, process groups, the JVM and the repositories. On NaaS these feed the dashboards and alerts 📈.

<!-- TODO(sierra): link the NaaS Grafana dashboards and explain how customers get access. -->
<!-- SCREENSHOT-NEEDED: the main NaaS Grafana dashboard. -->

- 📍 Endpoint: `https://<nifi-host>/nifi-api/flow/metrics/prometheus`

## 🏷️ Labels

Each component metric carries labels to slice by:

| Label | Example |
|---|---|
| `component_type` | `Processor`, `Connection`, `ProcessGroup`, `RootProcessGroup` |
| `component_name` | `Extract Order Fields` |
| `component_id` | `7e5f4f8e-...` |
| `parent_id` | ID of the parent process group |
| `source_name` / `destination_name` | For connections |

## 📦 Flow metrics

| Metric | Meaning |
|---|---|
| `nifi_amount_items_queued` | FlowFiles waiting in a connection / group ⏳ |
| `nifi_size_content_queued_total` | Bytes waiting |
| `nifi_percent_used_count` / `nifi_percent_used_bytes` | How full a connection is vs. its **backpressure** threshold (0‑100) 🚦 |
| `nifi_backpressure_enabled` | 1 when backpressure is currently applied |
| `nifi_time_to_count_backpressure_prediction` / `nifi_time_to_bytes_backpressure_prediction` | Predicted ms until backpressure kicks in 🔮 |
| `nifi_amount_flowfiles_received` / `_sent` / `_transferred` / `_removed` | FlowFile counts (last 5 min) |
| `nifi_amount_bytes_read` / `_written` / `_received` / `_sent` | Byte counts (last 5 min) |
| `nifi_amount_items_input` / `_output` | Items in / out |
| `nifi_amount_threads_active` | Threads currently running |
| `nifi_total_task_duration` | Time spent working (last 5 min) |
| `nifi_average_lineage_duration` | How long data takes from entry to this point ⏱️ |
| `nifi_bulletin` | Bulletins, with `level`, `category`, `source_name`, `source_id` labels 🔔 |
| `nifi_processor_counters` | Your [counters](../02-nifi-basics/counters.md) |

## 🖥️ Platform metrics

| Metric | Meaning |
|---|---|
| `nifi_content_repo_used_space_bytes` / `_free_space_bytes` | Content repository disk 💽 |
| `nifi_flow_file_repo_used_space_bytes` | FlowFile repository disk |
| `nifi_provenance_repo_used_space_bytes` | Provenance repository disk |
| `nifi_jvm_heap_used` / `nifi_jvm_heap_usage` | Memory 🧠 |
| `nifi_jvm_gc_time` / `nifi_jvm_gc_runs` | Garbage collection |
| `nifi_jvm_thread_count` | Threads |
| `cluster_connected_node_count` / `cluster_total_node_count` | Cluster health |
| `cluster_is_primary_node` / `cluster_is_cluster_coordinator` | 🆕 2.13: which node has which role |
| `nifi_version_info` | NiFi version |

## 🔄 Changes from NiFi 1

- `cluster_connected_node_count` **no longer has the `connected_nodes` label** (2.12). To get the share of connected nodes, use:
  ```promql
  cluster_connected_node_count / cluster_total_node_count
  ```
- 🆕 `cluster_is_primary_node`, `cluster_is_cluster_coordinator` (2.13).

## 🧪 Useful PromQL

```promql
# Top 10 fullest connections
topk(10, nifi_percent_used_count{component_type="Connection"})

# Queued FlowFiles per process group
nifi_amount_items_queued{component_type="ProcessGroup"}

# Content repository usage %
100 * nifi_content_repo_used_space_bytes / nifi_content_repo_total_space_bytes

# Processors with error bulletins
count by (source_name) (nifi_bulletin{level="ERROR"})
```
