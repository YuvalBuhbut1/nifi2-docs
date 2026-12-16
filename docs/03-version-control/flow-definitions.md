# 📄 Flow definitions: download and upload

A **flow definition** is a process group saved as a **JSON file**: every processor, connection, setting and parameter reference inside it. Use it to:

- 📤 share a flow with another team,
- 🧪 copy a flow from one environment to another without version control,
- 💾 keep a quick backup before a risky change.

💡 For anything long‑lived, prefer [version control in GitLab](README.md): you get history, diffs and reviews. A flow definition is a snapshot.

---

## 📤 Download a flow definition

Right‑click a process group ➡️ **Download Flow Definition** ➡️ choose:

| Option | Includes |
|---|---|
| **Without external services** | Only what's inside the group |
| **With external services** | Also the controller services the group uses from **parent** groups. ✅ Use this when sharing with another team, so the flow is complete |

![Process group menu with Download Flow Definition](../assets/screenshots/ui-process-group-context-menu.png)

## 📥 Upload a flow definition

1. Drag the **Process Group** icon (4th in the toolbar) onto the canvas.
2. In the dialog, click the 📎 **upload** icon next to the name field and select the `.json` file.
3. Click **Add**.

<!-- SCREENSHOT-NEEDED: the "Create Process Group" dialog with the upload icon highlighted. -->

Then:
1. 🔑 Set the group's **Parameter Context** (right‑click ➡️ **Configure**).
2. 🔐 Fill in **sensitive values** (passwords, tokens). They are **never** exported.
3. ⚡ Right‑click ➡️ **Enable all controller services**.
4. ▶️ Start the group.

---

## 💡 Tips

- 🗂️ Keep reusable building blocks as **separate versioned flows** in GitLab (for example `building-blocks/retry-with-backoff`). Import them with **Import from Registry** (7th toolbar icon), and NiFi tells you when there's a newer version.
- 🧩 Use **parameters** in shared flows, so each team plugs in its own values.
- 🔍 A flow definition is plain JSON: you can diff two versions with any diff tool, or check it in CI ([GitLab CI templates](gitlab-ci-templates.md)).
- 🤖 The same works through the API: `POST /process-groups/{id}/process-groups/upload` ([NiFi API](../02-nifi-basics/nifi-api.md)).
