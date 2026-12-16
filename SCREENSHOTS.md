# 📸 Screenshots: what we have and what is still missing

All images live in [`docs/assets/screenshots/`](docs/assets/screenshots/). The 46 images already there were taken from a clean **Apache NiFi 2.13.0** with a small demo flow.

## ✍️ Conventions

- File names: `ui-<area>-<what>.png` (for example `ui-provenance-lineage.png`).
- Width around 1600 px, PNG, light theme.
- 🔒 **Never** include real customer data, internal hostnames, tokens, or people's names. Blur them before committing.
- Embed with a relative path and a meaningful alt text:
  `![Provenance lineage graph](../assets/screenshots/ui-provenance-lineage.png)`
- When you add an image for a spot listed below, delete its `<!-- SCREENSHOT-NEEDED: ... -->` comment in the page.

Find every open spot with:

```bash
grep -rn "SCREENSHOT-NEEDED" docs
```

## 🚧 Still missing (marked in the pages)

| Page | What to capture | Why it matters |
|---|---|---|
| [flow-definitions.md](docs/03-version-control/flow-definitions.md) | "Create Process Group" dialog with the upload icon highlighted | Key step of sharing flows between teams |

## 💡 Recommended additions (not marked yet)

These pages work without images, but a screenshot would help a lot:

1. **Create Connection dialog** (relationship check boxes) in [your-first-flow.md](docs/01-building-flows/your-first-flow.md) step 5.
2. **A real bulletin from a customer flow** (anonymized) in [what-is-a-bulletin.md](docs/04-monitoring/what-is-a-bulletin.md).
