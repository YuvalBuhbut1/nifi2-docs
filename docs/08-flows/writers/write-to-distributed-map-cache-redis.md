# 🧠 Write to Distributed Map Cache (Redis)

Store key/value pairs in **Redis** so any flow, on any node, can look them up later: deduplication, enrichment, "last seen" values, sharing state between flows 🧠.

```mermaid
flowchart LR
    A[FlowFile<br/>customer.id = 42] --> P["PutDistributedMapCache<br/>key = ${customer.id}"]
    P --> R[(🧠 Redis)]
    R --> F[FetchDistributedMapCache<br/>in another flow]
```

## 1️⃣ Controller services

**`RedisConnectionPoolService`**

| Property | Value |
|---|---|
| `Redis Mode` | `Standalone` / `Sentinel` / `Cluster` |
| `Connection String` | `redis-1:6379` (Cluster/Sentinel: `host1:6379,host2:6379`) |
| `Database Index` | `0` |
| `Username` / `Password` | `#{redis.user}` / `#{redis.password}` 🔒 |
| `Sentinel Master` | for Sentinel mode |
| `SSL Context Service` | for TLS |

**`RedisDistributedMapCacheClientService`**

| Property | Value |
|---|---|
| `Redis Connection Pool` | the pool above |
| `TTL` | `0 secs` (never expire) or e.g. `24 hours` ⏳ |

## 2️⃣ `PutDistributedMapCache`

| Property | Value | Notes |
|---|---|---|
| `Cache Entry Identifier` | `${customer.id}` | The key |
| `Distributed Cache Service` | the Redis client service | |
| `Cache Update Strategy` | `replace` / `keeporiginal` | `keeporiginal` = only set if missing |
| `Max Cache Size` | `1 MB` | The **content** of the FlowFile is the value |

## 🔍 Reading it back

| Processor | Does |
|---|---|
| `FetchDistributedMapCache` | Gets the value into the content or an attribute |
| `DetectDuplicate` | Routes to `duplicate` / `non-duplicate` using the cache ✨ |
| `LookupRecord` + `DistributedMapCacheLookupService` | Enrich **records** from the cache |
| `Wait` / `Notify` | Coordinate flows through the cache |

## 🧪 Deduplication recipe

`DetectDuplicate`: `Cache Entry Identifier` = `${order.id}`, `Age Off Duration` = `1 hour`, `Distributed Cache Service` = Redis client ➡️ route `duplicate` to log / drop.

## 🔄 Coming from NiFi 1? ⚠️

- `DistributedMapCacheClientService` / `DistributedMapCacheServer` were **renamed** `MapCacheClientService` / `MapCacheServer`. On NaaS we recommend **Redis** instead (shared, persistent, survives restarts).
- 🆕 **NiFi 2.13:** the Redis cache uses **Lua scripts** instead of `WATCH/MULTI/EXEC`. If Redis uses ACLs, the NiFi user needs **`EVAL`**, **`GET`**, **`SET`** on the cache keys, or you'll see `NOPERM` errors:
  ```text
  ACL SETUSER nifi on >secret ~* +get +set +eval +del +exists +scan +ping
  ```
  <!-- TODO(sierra): confirm the exact ACL list required on the org's Redis. -->

## 🧯 Troubleshooting

| Error | Fix |
|---|---|
| `NOPERM this user has no permissions to run the 'eval' command` | Add `+eval` to the Redis ACL (2.13+) |
| `WRONGPASS` | Username/password |
| `MOVED` / `CLUSTERDOWN` | Use `Redis Mode` = `Cluster` for Redis Cluster |
