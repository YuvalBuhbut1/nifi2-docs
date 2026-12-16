# 🧓 NiFi Registry bucket (legacy)

On NiFi 1, each NaaS customer got a **bucket** in our central **NiFi Registry** to version their flows.

In NiFi 2, the recommended way is **GitLab** 🦊, and **NiFi Registry is deprecated** (since NiFi 2.8).

| | |
|---|---|
| 📖 Why and how to move | [NiFi Registry (legacy)](../03-version-control/nifi-registry-legacy.md) |
| 🦊 Set up GitLab | [Connect your NaaS to a GitLab repo](../03-version-control/connect-naas-to-gitlab.md) |

<!-- TODO(sierra): state until when existing Registry buckets remain available (read-only?), and whether NaaS NiFi 2 clusters get a NiFi Registry client at all. -->

## 🔍 Finding your bucket

If you still need an old version from NiFi Registry:
1. ☰ ➡️ Controller Settings ➡️ Registry Clients: check the NiFi Registry client exists.
2. Drag **Import from Registry** onto the canvas ➡️ choose the NiFi Registry client ➡️ your bucket ➡️ flow ➡️ version.
3. Then **Start version control** with your GitLab client to move it over.
