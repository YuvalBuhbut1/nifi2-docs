# 🗂️ Version control in NiFi 2

Version control lets you **save, compare, roll back and share** your flows, just like code 💾. In NiFi 2 you can version flows **directly in GitLab**: no separate NiFi Registry server needed 🎉.

```mermaid
flowchart LR
    subgraph NiFi[💧 Your NaaS]
        PG[📦 Process Group]
        RC[🔌 GitLab Registry Client]
    end
    subgraph GitLab[🦊 GitLab project]
        B1[📁 bucket: orders]
        B2[📁 bucket: payments]
        F1[📄 orders-ingest.json]
    end
    PG -- commit / pull --> RC
    RC -- REST API --> GitLab
    B1 --> F1
```

## 📖 Words you need to know

| Term | In GitLab it is... |
|---|---|
| **Registry Client** | The connection from NiFi to one GitLab project (URL, token, branch, path) |
| **Branch** | A Git branch. You can choose it when you start versioning or import a flow |
| **Bucket** | A **folder** in the repository (under the client's *Repository Path*) |
| **Flow** | A **JSON file** inside the bucket folder |
| **Version** | A **Git commit** that changed that file |

## 🚦 Version states on the canvas

| Icon | State | Meaning |
|---|---|---|
| ✅ | Up to date | Same as the latest version in Git |
| ⭐ (asterisk) | Locally modified | You changed something, not committed yet |
| ⬆️ | Stale | A newer version exists in Git |
| ⬆️⭐ | Locally modified **and** stale | Both. Revert or resolve before upgrading |
| ❗ | Sync failure | NiFi can't reach GitLab (token? network?) |

## 🧭 Everyday actions

Right‑click a process group ➡️ **Version**:

![Version menu](../assets/screenshots/ui-process-group-version-menu.png)

| Action | When |
|---|---|
| **Start version control** | First time: choose client, branch, bucket, flow name |
| **Commit local changes** | Save your changes as a new version (write a good message! ✍️) |
| **Show local changes** | See what you changed before committing |
| **Revert local changes** | Throw away uncommitted changes |
| **Change version** | Move to another version (upgrade / roll back) |
| **Stop version control** | Detach the group from Git (the flow in Git stays) |

To **import** a versioned flow, drag the **Import from Registry** icon (☁️) from the toolbar onto the canvas.

## 🔐 What is (and isn't) saved in Git

| Saved ✅ | Not saved ❌ |
|---|---|
| Processors, connections, ports, labels, child groups | FlowFiles in queues |
| Properties (non‑sensitive) | **Sensitive** property values (passwords) |
| Controller services inside the group | Services defined **outside** the group (only a reference) |
| Parameter context **names and non‑sensitive values** (configurable) | Sensitive parameter values |
| Positions, colors, comments, labels | Processor state (e.g. listing timestamps) |

## 📚 Next steps

- 🔌 [Connect your NaaS to a GitLab repo](connect-naas-to-gitlab.md)
- 🧭 [Working methodology](working-methodology.md): branches, buckets, dev ➡️ prod
- 🤖 [GitLab CI templates reference](gitlab-ci-templates.md)
- 🧓 [NiFi Registry (legacy)](nifi-registry-legacy.md) and how to move off it
