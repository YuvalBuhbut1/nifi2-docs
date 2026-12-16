# 🧓 NiFi Registry (legacy)

On NiFi 1, our NaaS clusters versioned flows in **NiFi Registry**, a separate service with its own buckets. NiFi 2 still supports NiFi Registry through the `NifiRegistryFlowRegistryClient`, but **NiFi Registry was deprecated in NiFi 2.8** 📉.

👉 **New flows should use GitLab.** See [Connect your NaaS to a GitLab repo](connect-naas-to-gitlab.md).

## 🆚 NiFi Registry vs GitLab

| | NiFi Registry | GitLab registry client |
|---|---|---|
| Extra service to run | Yes | No |
| Code review (merge requests) | ❌ | ✅ |
| Branches | ❌ | ✅ |
| CI on flows | ❌ | ✅ |
| Future in Apache NiFi | ⚠️ Deprecated | ✅ Recommended |

## 🚚 Moving from NiFi Registry to GitLab

For each versioned process group:

```mermaid
flowchart LR
    A[PG versioned in<br/>NiFi Registry] --> B[Make sure it's<br/>up to date ✅]
    B --> C[Version ➡️<br/>Stop version control]
    C --> D[Version ➡️<br/>Start version control<br/>with GitLab client]
    D --> E[🎉 Versioned in GitLab]
```

1. Make sure the group has **no local changes** (✅ icon, no ⭐).
2. Right‑click ➡️ **Version** ➡️ **Stop version control**. The flow and its history stay in NiFi Registry.
3. Right‑click ➡️ **Version** ➡️ **Start version control** ➡️ choose the **GitLab** client, a bucket (folder) and a name.
4. Repeat for nested versioned groups, starting with the **innermost** ones.

> ℹ️ The history from NiFi Registry is **not** copied to Git; GitLab starts from the current version. Keep NiFi Registry read‑only for a while if you need the old versions.

<!-- TODO(sierra): if the team offers a bulk migration script for Registry ➡️ GitLab, link it here. Also state until when NiFi Registry stays available on NaaS. -->

See also: [NiFi Registry bucket](../10-naas/nifi-registry-bucket.md)
