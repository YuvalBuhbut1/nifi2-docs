# 🟦 NaaS environment migration, step by step

This page explains how your dedicated NaaS cluster moves from NiFi 1 to NiFi 2, and what **you** need to do at each step.

<!-- TODO(sierra): align this page with the actual migration process (in-place vs side-by-side), the ServiceNow form, and the expected downtime. -->

## 🛣️ Two ways to migrate

| | 🔁 Side‑by‑side (recommended) | ⬆️ In‑place upgrade |
|---|---|---|
| How | We create a **new NiFi 2 cluster** next to your NiFi 1 cluster. You import your flows from GitLab and cut over. | We upgrade your existing cluster's image to NiFi 2. |
| Downtime | ⏱️ Minimal: both clusters exist during the switch | ⏱️ The time of the upgrade + verification |
| Rollback | ✅ Easy: NiFi 1 is still there | ⚠️ Harder: needs a backup restore |
| In‑flight data | Drain queues on NiFi 1 before the switch | Queues are kept |
| Best for | Production, critical flows | Dev/test, simple flows |

## 🔁 Side‑by‑side migration

```mermaid
sequenceDiagram
    participant You as 👩‍💻 You
    participant N1 as NiFi 1 cluster
    participant Git as 🦊 GitLab
    participant N2 as NiFi 2 cluster
    You->>N1: Fix flows (parameters, no templates...)
    You->>Git: Commit all process groups
    You->>N2: Import from Registry (GitLab)
    You->>N2: Fill sensitive parameters, enable services
    You->>N2: Test with sample data ✅
    You->>N1: Stop sources, drain queues
    You->>N2: Start flows 🚀
    You->>N1: Keep stopped for a few days, then decommission
```

### Step 1: request the new environment
Open a request for a NiFi 2 NaaS environment, with the same sizing as your current one.
<!-- TODO(sierra): link to the ServiceNow form. -->

### Step 2: connect the new cluster to GitLab
Add the same GitLab registry client you use on NiFi 1 (or a new one). See [Connect your NaaS to a GitLab repo](../03-version-control/connect-naas-to-gitlab.md).

### Step 3: import your flows
Drag the **Import from Registry** icon (☁️ in the toolbar) onto the canvas, pick your registry client, bucket (folder) and flow, and choose the version.

> 💡 If your flows were versioned in the old **NiFi Registry**, see [NiFi Registry (legacy)](../03-version-control/nifi-registry-legacy.md#-moving-from-nifi-registry-to-gitlab) for how to move them to GitLab first.

### Step 4: fill in what didn't travel
Sensitive values (passwords, tokens) are **never** stored in Git. After import:
1. Open ☰ ➡️ **Parameter Contexts**, edit each context and set the sensitive parameters 🔑.
2. Right‑click the process group ➡️ **Enable All Controller Services**.
3. Fix anything shown as ⚠️ **invalid** (hover the warning icon to see why).

### Step 5: test
Start the flow with a test source (or `GenerateFlowFile`) and check [Data Provenance](../02-nifi-basics/data-provenance.md) that the data looks right.

### Step 6: cut over
1. On **NiFi 1**: stop the **source** processors (the ones that read data), wait until all queues are empty, then stop everything.
2. On **NiFi 2**: start the flows.
3. Watch the [things you must monitor](../04-monitoring/things-you-must-monitor.md) closely for the first 48 hours 👀.

> ⚠️ **Listeners and consumers:** two clusters must never consume the same Kafka consumer group / IBM MQ queue / SMB folder at the same time unless that's intended. Stop the NiFi 1 sources **before** starting the NiFi 2 ones.

## ⬆️ In‑place upgrade

1. Make sure you meet **all** [requirements](requirements-before-migration.md). Anything that is not compatible will make the flow invalid, or in the worst case prevent NiFi from starting.
2. Commit all process groups to GitLab (this is your backup 🛟).
3. We schedule the upgrade with you and perform it.
4. After the upgrade, follow [the after‑upgrade checklist](flow-migration-checklist.md#-after-the-upgrade).

## 🔙 Rolling back

| Method | How |
|---|---|
| Side‑by‑side | Stop NiFi 2 sources, start NiFi 1 sources again. |
| In‑place | Contact us. Note that from NiFi **2.13** the local state format changed and older versions can't read it, so rollback means restoring a backup. |
