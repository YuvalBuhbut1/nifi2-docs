# ⚖️ Distributing load between targets

You have **several destinations** (e.g. 3 API servers, 2 SFTP servers, several Kafka topics) and want to **spread** data between them 🧺🧺🧺.

## 🅰️ Round robin with `DistributeLoad`

```mermaid
flowchart LR
    S[Source] --> D[DistributeLoad<br/>Number of Relationships = 3]
    D -->|1| T1[InvokeHTTP ➡️ server-a]
    D -->|2| T2[InvokeHTTP ➡️ server-b]
    D -->|3| T3[InvokeHTTP ➡️ server-c]
```

| Property | Value |
|---|---|
| `Number of Relationships` | `3` ➡️ creates relationships `1`, `2`, `3` |
| `Distribution Strategy` | `round robin` / `next available` / `overflow` |

| Strategy | Behavior |
|---|---|
| `round robin` | 1, 2, 3, 1, 2, 3... Skips a target whose queue is full (backpressure) |
| `next available` | Sends to whichever target has room. Fast targets get more ⚡ |
| `overflow` | Always `1`, unless it's full, then `2`, then `3`... (primary / fallback) |

💡 Add **dynamic properties** to weight targets: property `1` = `3` means relationship 1 gets 3x the share.

## 🅱️ One processor, dynamic target (no copy‑paste)

Instead of 3 copies of the same processor, put the target in an **attribute**:

```mermaid
flowchart LR
    S[Source] --> U[UpdateAttribute<br/>target.host =<br/>random ➡️ a / b / c]
    U --> I["InvokeHTTP<br/>URL = https://${target.host}/api"]
```

`UpdateAttribute`:
```text
target.index = ${random():mod(3)}
target.host  = ${target.index:equals(0):ifElse('server-a', ${target.index:equals(1):ifElse('server-b','server-c')})}
```

✅ One processor to maintain · ❌ No automatic skip when one target is down (handle with [retries](retry-attempts.md)).

## 🅲 By content / key

To send related data to the same target (e.g. by customer), use [Route on attribute](route-on-attribute.md) or `PartitionRecord` + `RouteOnAttribute`.

## 🛟 Failover pattern

```mermaid
flowchart LR
    S[Source] --> P[PutSFTP ➡️ primary]
    P -->|failure| B[PutSFTP ➡️ backup]
    B -->|failure| R[RetryFlowFile]
```

Or use `DistributeLoad` with `overflow`.

## 🤔 Distribute between **NiFi nodes**?

That's a different thing: see [Load balancing FlowFiles](../06-cheat-sheet/common-difficulties/load-balancing-flowfiles.md).
