# ⬆️ Upgrade your environment

How NaaS versions work, when you should upgrade, and what changes between versions 🗓️.

## 🧭 When should you upgrade your NaaS?

| Situation | Upgrade? |
|---|---|
| 🔐 A **security** fix affects your version | ✅ Yes, as soon as we announce it |
| 🧩 You need a **feature / processor** from a newer version | ✅ Yes |
| 🐞 You hit a **bug** fixed in a newer version | ✅ Yes |
| 📣 Your version leaves the **supported** window | ✅ Yes, before the deadline |
| 😌 Everything works and nothing above applies | ⏸️ You can wait for the next planned upgrade |

<!-- TODO(sierra): define the supported version window and the upgrade request process. -->

## 🗺️ Upgrade paths

```mermaid
flowchart LR
    A[NiFi 1.2x] --> B[NiFi 1.28<br/>last 1.x] --> C[NiFi 2.x<br/>current: 2.13]
```

- From **1.x** to **2.x**: follow the [Migration guide](../01-migration/README.md) 🔄. Apache recommends being on the latest 1.x (1.27+ / 1.28) before moving to 2.x.
- Between **2.x** versions: read the [NiFi 2.x release notes highlights](../01-migration/nifi-2-release-notes-highlights.md) for every version between yours and the target.

## 📚 NiFi 1 versions: features and breaking changes (1.23 ➡️ 1.28)

Still on NiFi 1? Here's what changed in the last 1.x releases. Many of these exist to help you **prepare for NiFi 2** 💡.

| Version | Highlights |
|---|---|
| **1.15 – 1.28** | Most components removed in 2.0 were marked **deprecated** along the way (old Kafka clients, Hive, Solr, JavaScript/Lua/Ruby and Jython scripting, `*ElasticsearchHttp`...). NiFi logs a deprecation warning when a flow uses them 🔎 |
| **1.27** | The **required stepping stone** for upgrading to 2.0.0 |
| **1.28** | The **last** 1.x line (1.28.1, Nov 2024). No further 1.x releases are planned |

<!-- TODO(sierra): replace this table with the detailed "Features and Breaks 1.23.0-1.28.1" content from the NiFi 1 docs. -->

## ✅ Before any upgrade

- [ ] All process groups committed to GitLab
- [ ] You read the release notes for the versions in between
- [ ] Someone is available to verify flows after the upgrade
- [ ] Dashboards / alerts reviewed for metric changes

## ✅ After any upgrade

- [ ] No invalid ⚠️ components
- [ ] No new error bulletins 🔔
- [ ] Data flowing end to end (check provenance)
