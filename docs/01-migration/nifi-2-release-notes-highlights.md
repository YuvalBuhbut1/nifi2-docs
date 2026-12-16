# 📰 NiFi 2.x release notes highlights

NiFi 2 keeps evolving 🌱. This page lists the changes **that matter for our customers** in each 2.x release. For the full notes, see the [official release notes](https://cwiki.apache.org/confluence/display/NIFI/Release+Notes) and [migration guidance](https://cwiki.apache.org/confluence/display/NIFI/Migration+Guidance).

Legend: 💥 breaking · ✨ new · ⚠️ deprecated

| Version | Highlights |
|---|---|
| **2.0.0** | 💥 Java 21, `flow.json.gz` only, no templates, no variables, no event‑driven scheduling, no Jython/JS scripting, new Kafka components. ✨ New UI, Python processors, Git registry clients, stateless process groups. 💥 Distributed cache services renamed to `MapCache*` / `SetCache*`. |
| **2.4.0** | 💥 `ListenHTTP` ➡️ *Max Data to Receive per Second* removed (no built‑in rate limit, use [`ControlRate`](../07-logics/limiting-rates.md)). |
| **2.7.0** | 💥 Many **property names** were renamed across components. Flows are migrated automatically, but scripts or API calls that set properties by name must use the new names. 💥 `ListenSyslog` *Port* split into *TCP Port* / *UDP Port*. 💥 OCSP client‑certificate validation removed. |
| **2.8.0** | ⚠️ **NiFi Registry deprecated**, use GitLab/GitHub registry clients. 💥 Jolt moved to a maintained library: custom Jolt transforms in external jars must be recompiled. |
| **2.10.0** | 💥 RecordPath `format()` and `toString()` return **STRING**, `toDate()` returns **TIMESTAMP**, `toBytes()` returns **ARRAY[BYTE]**. Flows that check field types may behave differently. 💥 Component‑level authorization removed. |
| **2.12.0** | 💥 With TLS, cluster node and load‑balance addresses must be **DNS hostnames** (handled by us). 💥 Metric `cluster_connected_node_count` lost its `connected_nodes` label: update dashboards. |
| **2.13.0** | ✨ Metrics `cluster_is_primary_node`, `cluster_is_cluster_coordinator`. 💥 PEM private keys must be **PKCS8**. 💥 New local state format: you can't downgrade without a state backup. 💥 Redis cache uses Lua scripts: the Redis user needs `EVAL`, `GET`, `SET`. |

## 🧭 What this means for you

- 🟦 **NaaS:** we always tell you which version you're getting and link back here. Read the rows between your current and target version before an upgrade.
- 🔧 Use [Upgrade your environment](../10-naas/upgrade-your-environment.md) to plan.

<!-- TODO(sierra): add a row whenever the platform moves to a new 2.x version. Last updated for 2.13.0 (Dec 2026). -->
