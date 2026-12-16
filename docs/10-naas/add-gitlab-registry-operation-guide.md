# 🦊 Add a GitLab registry: operation guide

This is the **operational checklist** for connecting a NaaS cluster to a GitLab project. The step‑by‑step UI guide is in [Connect your NaaS to a GitLab repo](../03-version-control/connect-naas-to-gitlab.md).

<!-- TODO(sierra): merge in the platform-side steps from the NiFi 1 "Add Gitlab Registry Operation Guide" (network policy / egress to GitLab, CA bundle, who creates the token, naming conventions). -->

## ✅ Checklist

| # | Step | Who |
|---|---|---|
| 1 | Create a GitLab project for flows (e.g. `<group>/nifi-flows`) | 🟦 You |
| 2 | Create a **project access token** (role Maintainer, scope `api`), store it safely, note its expiry date 📅 | 🟦 You |
| 3 | Make sure the NaaS cluster can reach GitLab (network / CA) | 🛠️ Sierra |
| 4 | Add a `GitLabFlowRegistryClient` in ☰ ➡️ Controller Settings ➡️ Registry Clients | 🟦 You |
| 5 | Create bucket folders in the repo (`flows/<bucket>/.gitkeep`) | 🟦 You |
| 6 | Start version control on your process groups | 🟦 You |
| 7 | Put a reminder to **rotate the token** before it expires 🔁 | 🟦 You |

![GitLab registry client properties](../assets/screenshots/ui-gitlab-registry-client.png)

## 🏷️ Naming conventions (suggested)

| Item | Convention | Example |
|---|---|---|
| Registry client | `<team> GitLab - <purpose>` | `Orders GitLab - flows` |
| Repository path | `flows` | |
| Bucket | business domain | `orders`, `payments` |
| Flow | `<domain>-<what>` | `orders-ingest` |

## 🔁 Token rotation

1. Create a new token in GitLab.
2. ☰ ➡️ Controller Settings ➡️ Registry Clients ➡️ ⋮ ➡️ **Edit** ➡️ `Access Token` ➡️ paste ➡️ **Apply**.
3. Check that process groups show ✅ (not ❗).
4. Revoke the old token.
