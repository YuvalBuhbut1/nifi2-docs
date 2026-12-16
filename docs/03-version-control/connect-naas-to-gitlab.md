# 🔌 Connect your NaaS to a GitLab repo

This guide connects your NiFi 2 cluster to a GitLab project, so you can version your flows there. ⏱️ About 10 minutes.

> 🟦 NaaS only. On NiFi 1 this used NiFi Registry, see [NiFi Registry (legacy)](nifi-registry-legacy.md).

## ✅ Before you start

- A **GitLab project** for your flows, e.g. `my-team/nifi-flows` (one project per team is a good default).
- A **project access token** for it:
  - GitLab ➡️ your project ➡️ **Settings** ➡️ **Access tokens** ➡️ **Add new token**
  - Role: **Maintainer** (or Developer, if the target branch isn't protected)
  - Scope: **`api`**
  - Copy the token now, GitLab shows it only once 🔑
- Permission to edit **Controller Settings** on your NaaS.

<!-- TODO(sierra): confirm the GitLab URL, whether NaaS reaches GitLab directly, and whether the internal GitLab needs a custom CA (SSL Context Service). Also link the "Add Gitlab Registry Operation Guide" for the platform side. -->
<!-- SCREENSHOT-NEEDED: GitLab "Add project access token" page with role Maintainer and scope api selected. -->

## 1️⃣ Open the Registry Clients settings

☰ ➡️ **Controller Settings** ➡️ **Registry Clients** tab ➡️ ➕

![Registry Clients tab](../assets/screenshots/ui-registry-clients-empty.png)

## 2️⃣ Add a GitLab client

Choose **`GitLabFlowRegistryClient`** and give it a name, e.g. `Team GitLab - customer flows`.

## 3️⃣ Configure it

Click ⋮ ➡️ **Edit** ➡️ **Properties**:

![GitLab registry client properties](../assets/screenshots/ui-gitlab-registry-client.png)

| Property | Value | Notes |
|---|---|---|
| `GitLab API URL` | `https://<your-gitlab>/` | Base URL of GitLab (not the project URL) |
| `GitLab API Version` | `V4` | |
| `Repository Namespace` | `my-team` | The group (and subgroups) that owns the project, e.g. `data/my-team` |
| `Repository Name` | `nifi-flows` | The project name |
| `Authentication Type` | `ACCESS_TOKEN` | |
| `Access Token` | 🔑 your token | Sensitive, never shown again |
| `Default Branch` | `main` | |
| `Repository Path` | `flows` | Optional sub‑folder for all buckets. Empty = repo root |
| `Parameter Context Values` | `RETAIN` | `RETAIN` keeps non‑sensitive values in Git, `REMOVE` strips them, `IGNORE_CHANGES` keeps them but doesn't treat value changes as local changes |
| `Commit Author Source` | `SERVICE_USER` / `APPLICATION_USER` | Commit as the token user, or as the NiFi user who clicked commit |
| `SSL Context Service` | *(if needed)* | If GitLab uses an internal CA |

Click **Apply** ✅.

## 4️⃣ Create your first bucket

A bucket is just a folder. Create it in GitLab: add a folder under `flows/` with a `.gitkeep` file, for example `flows/orders/.gitkeep`.

```text
nifi-flows/
└── flows/
    ├── orders/
    │   └── .gitkeep
    └── payments/
        └── .gitkeep
```

> 💡 Folders whose names start with `.` are ignored (see `Directory Filter Exclusion`).

## 5️⃣ Version a process group

Right‑click your process group ➡️ **Version** ➡️ **Start version control**, then choose:
- **Registry:** your GitLab client
- **Branch:** `main`
- **Bucket:** `orders`
- **Flow name:** `orders-ingest`
- **Comments:** `Initial version` ✍️

<!-- SCREENSHOT-NEEDED: "Start Version Control" dialog with GitLab client, branch, bucket fields (requires a reachable GitLab). -->

🎉 Done! You'll see a ✅ on the process group, and a new commit in GitLab with `flows/orders/orders-ingest.json`.

## 🧯 Troubleshooting

| Symptom | Likely cause |
|---|---|
| `401 Unauthorized` | Token wrong, expired, or missing `api` scope |
| `403 Forbidden` on commit | Token role can't push to a protected branch: use Maintainer or unprotect |
| `404 Not Found` | Wrong `Repository Namespace` / `Repository Name`, or wrong `GitLab API URL` |
| No buckets in the list | No folders under `Repository Path` yet (create one with `.gitkeep`) |
| `PKIX path building failed` | GitLab's certificate isn't trusted: add an `SSL Context Service` with the CA |
| ❗ on the process group | NiFi can't sync, check bulletins and the token's expiry date 📅 |
