# 📜 NaaS terms of use

Your NaaS cluster is yours to build on, within a few rules that keep it healthy and supported 🤝.

<!-- TODO(sierra): copy the authoritative terms from the NiFi 1 "NAAS Terms Of Use" page and update for NiFi 2. The items below are a suggested structure. -->

## ✅ You're responsible for

- 🧱 Your **flows**: design, correctness, error handling, and not losing data (no blind auto‑terminate of `failure` 😉).
- 🗂️ **Versioning** your flows in GitLab: it's your backup.
- 🔐 **Credentials** of your source and destination systems (in sensitive parameters, never in plain properties).
- 📈 **Monitoring** your flows (see [Things you must monitor](../04-monitoring/things-you-must-monitor.md)).
- 🧪 **Verifying** your flows after platform upgrades.

## 🛠️ Team Sierra is responsible for

- ☁️ The cluster: availability, nodes, storage, TLS, networking.
- ⬆️ NiFi **upgrades** and security patches, announced in advance.
- 🧩 Installing approved **NAR plugins** and Python processors.

## 🚫 Please don't

- Change anything in **Controller Settings** other than Registry Clients and your own services (reporting tasks and management services are managed by us).
- Run heavy **ExecuteStreamCommand** / shell commands on the nodes.
- Store data **permanently** in NiFi queues (NiFi is for data in motion 🚚, not a database).
- Raise backpressure thresholds to huge values to "fix" a slow destination.

## 📏 Supported versions

We support the NiFi version we deploy. When a new version is announced, upgrade within the agreed window (see [Upgrade your environment](upgrade-your-environment.md)).
