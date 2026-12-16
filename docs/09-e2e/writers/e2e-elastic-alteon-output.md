# 🔎 E2E Elastic Alteon Output

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Indexes data into **Elasticsearch** through the organization's **Alteon** load balancer (HTTPS).

## 🎯 When to use it

- Your data should be searchable in Elastic

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Elastic cluster | Which cluster (behind Alteon) |
| Index / data stream | e.g. `orders-*` |
| Operation | index / create (data streams) |
| Document ID field (optional) | For idempotent writes |

## ⚙️ Under the hood (NiFi 2)

`PutElasticsearchJson` / `PutElasticsearchRecord` with `ElasticSearchClientServiceImpl` pointed at the Alteon VIP. See [Write to Elastic](../../08-flows/writers/write-to-elastic.md).

## 🔄 NiFi 2 impact for you

✅ No change for you. Behind the scenes `PutElasticsearchHttp` was replaced by `PutElasticsearchJson`/`Record`.

⬅️ Back to [E2E home](../README.md)
