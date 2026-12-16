# ☁️ What is NaaS?

**NaaS (NiFi as a Service)** gives your team its **own dedicated NiFi cluster**, running on our OpenShift platform and managed by team Sierra 🚀. You build and own your flows; we take care of the platform.

```mermaid
flowchart TB
    subgraph You[👩‍💻 Your team]
      F[Flows, parameters,<br/>controller services]
      G[🦊 GitLab project<br/>versioned flows]
    end
    subgraph Sierra[🛠️ Team Sierra]
      P[NiFi 2 cluster on OpenShift<br/>nodes, storage, TLS, upgrades]
      M[📈 Monitoring & alerts]
    end
    F --> P
    G <--> P
    P --> M
```

## 🤝 Who does what

| | 🟦 You | 🛠️ Team Sierra |
|---|---|---|
| Design, build and run flows | ✅ | Advice 💬 |
| Parameters, credentials of your systems | ✅ | |
| Version control of flows (GitLab) | ✅ | Registry client setup help |
| Cluster, nodes, storage, networking | | ✅ |
| NiFi upgrades (e.g. NiFi 1 ➡️ 2) | Verify your flows | ✅ Perform |
| NAR plugins / Python processors | Request | ✅ Install |
| Platform monitoring & alerts | Your flows | ✅ Platform |

## 🆚 NaaS or E2E?

See the comparison in [Migrate E2E to NaaS](../09-e2e/migrate-e2e-to-naas.md#-e2e-or-naas).

## 📚 NaaS pages

| Page | |
|---|---|
| 🦊 [Add a GitLab registry: operation guide](add-gitlab-registry-operation-guide.md) | Connect your cluster to GitLab |
| 📜 [NaaS terms of use](naas-terms-of-use.md) | Rules and responsibilities |
| 🧩 [NAR plugins](nar-plugins.md) | Custom processors |
| 🧓 [NiFi Registry bucket (legacy)](nifi-registry-bucket.md) | Old versioning, and moving off it |
| ⬆️ [Upgrade your environment](upgrade-your-environment.md) | Versions, upgrades, NiFi 2 |

<!-- TODO(sierra): add how to request a NaaS (form link), sizes/tiers, and the URL pattern of NaaS clusters. -->
