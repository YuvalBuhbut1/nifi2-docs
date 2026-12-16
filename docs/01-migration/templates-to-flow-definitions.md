# 📄 Templates ➡️ Flow Definitions

**Templates are gone in NiFi 2.** If you used templates to share reusable pieces of flow or to back up your work, here's how to keep doing that 👇.

## 🤷 Why were templates removed?

Templates were XML snapshots that didn't handle parameters, controller services or versions well. NiFi 2 replaces them with two better tools:

| Need | NiFi 2 tool |
|---|---|
| 🔁 Reuse a flow, keep it in sync, roll back | **Version control in GitLab** ([guide](../03-version-control/README.md)) |
| 📦 One‑off copy, share by file / email | **Flow Definition** (a JSON file) |

## 📤 Step 1 (on NiFi 1): convert your templates

For each template you still need:

1. Drag the **Template** icon onto the canvas and instantiate the template.
2. Select everything that was created and **group** it into a process group (right‑click ➡️ **Group**).
3. Right‑click the new process group ➡️ **Download flow definition** (NiFi 1.11+) **or** ➡️ **Version** ➡️ **Start version control** to save it in Git.
4. Delete the template 🗑️.

## 📥 Step 2 (on NiFi 2): use a Flow Definition

### Download
Right‑click a process group ➡️ **Download Flow Definition** ➡️ choose:
- **Without external services:** only what's inside the group.
- **With external services:** also includes controller services the group references from parent groups. ✅ Use this when sharing with another team.

![Process group menu with Download Flow Definition](../assets/screenshots/ui-process-group-context-menu.png)

### Upload
1. Drag the **Process Group** icon (4th icon in the toolbar) onto the canvas.
2. In the dialog, click the 📎 **upload** icon next to the name field and select the `.json` file.
3. Click **Add**.

<!-- SCREENSHOT-NEEDED: the "Create Process Group" dialog with the upload icon highlighted. -->

> 🔑 Sensitive values (passwords, tokens) are **never** exported. Fill them in after uploading.

## 💡 Tips

- 🗂️ Keep your reusable building blocks as **separate versioned flows** in GitLab (for example `building-blocks/retry-with-backoff`). Import them with **Import from Registry**, and you'll be notified when there's a newer version.
- 🧩 Prefer **parameters** in your shared flows, so each team can plug in its own values.
