# 📜 E2E terms of use

E2E runs on **shared** NiFi environments. These rules keep it fast and reliable for everyone 🤝.

<!-- TODO(sierra): copy the authoritative terms from the NiFi 1 "E2E Terms Of Use" page and update anything that changed with NiFi 2. The items below are a suggested structure. -->

## ✅ You agree to

- 📏 **Stay within the agreed volumes** (messages/second, MB/day, max message size). Tell us **before** a big increase.
- 🧾 **Send data in the agreed format.** A format change is a new request.
- 🔐 **Keep credentials up to date**: notify us before rotating passwords or certificates your flow uses.
- 🚫 **Not send** data that isn't allowed on the shared environment (classification rules).
- ☎️ **Keep a contact** available for your flow (for incidents and planned maintenance).

## 🛠️ We commit to

- 🕐 Running your flow and monitoring the platform.
- 📣 Notifying you about planned maintenance and upgrades (like NiFi 2!).
- 🧯 Handling platform incidents according to the support policy.

## ⚖️ Fair use

To protect other customers we may **throttle** or **pause** a flow that endangers the shared environment (e.g. flooding queues), and we'll contact you right away.

## 🤔 Need more?

Custom logic, higher volumes or dedicated resources? See [Migrate E2E to NaaS](migrate-e2e-to-naas.md).
