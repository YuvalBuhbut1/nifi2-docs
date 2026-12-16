# 🧭 Working methodology

How we recommend working with versioned flows, so that dev, test and prod stay in sync and nobody overwrites anybody 🤝.

## 🏗️ Structure

```text
nifi-flows/                  ← one GitLab project per team
└── flows/
    ├── orders/              ← bucket = business domain
    │   ├── orders-ingest.json
    │   └── orders-enrich.json
    ├── payments/
    │   └── payments-to-elastic.json
    └── building-blocks/     ← reusable pieces (retry, error handling...)
        └── retry-with-backoff.json
```

- 📦 **One flow = one process group** with a single purpose.
- 🧱 Put shared logic in `building-blocks/` and import it as a **nested versioned group**.

## 🌳 Environments

```mermaid
flowchart LR
    D[🧪 DEV NaaS<br/>params: orders-dev] -- commit --> G[(🦊 GitLab<br/>main)]
    G -- change version --> T[🧷 TEST NaaS<br/>params: orders-test]
    G -- change version --> P[🚀 PROD NaaS<br/>params: orders-prod]
```

1. ✍️ **Build and change flows only in DEV.** Commit with a clear message.
2. 🧪 In TEST, **Change version** to the new version, test.
3. 🚀 In PROD, **Change version** to the tested version.
4. 🔑 The **same flow** runs everywhere; only the **parameter context** differs (`orders-dev`, `orders-test`, `orders-prod`).

> ⚠️ **Never edit a flow directly in PROD.** If you must hot‑fix, commit right away and bring the change back to DEV.

## 🌿 Branches (optional)

NiFi 2 Git clients support branches. A simple model that works:

| Branch | Used by |
|---|---|
| `main` | TEST and PROD import from here |
| `feature/<name>` | Big changes developed in DEV, merged with a GitLab **merge request** 🔍 |

💡 Use merge requests to get a review of `flows/**/*.json` diffs before they reach `main`.

## ✍️ Commit messages

Write them for the person on‑call at 3 AM 🌙:

```text
✅ Add retry (3x, 1 min) before writing to S3
✅ Change Kafka group id to orders-v2 (re-reads from latest)
❌ update
❌ fix
```

## 🔁 Upgrading a running flow safely

1. Check the group isn't **locally modified** (⭐). Revert or commit first.
2. **Change version** ➡️ pick the new version. NiFi stops only the components that change, updates them and restarts them.
3. Watch the [bulletins](../04-monitoring/what-is-a-bulletin.md) for a few minutes 👀.

## 🧹 Housekeeping

- Delete flows you no longer use (from GitLab, with a merge request).
- Rotate the GitLab access token before it expires 📅 and update it in the registry client.
