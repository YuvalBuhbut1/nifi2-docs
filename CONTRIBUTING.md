# 🤝 Contributing

Thanks for helping make these docs better! 💙

## ✏️ Writing style

- **English**, friendly, short sentences. Talk to the reader as "you".
- Emojis are welcome as signposts (✅ ⚠️ 💡 🔧), not as decoration on every line.
- Every guide should answer: *what is it, when do I use it, how do I do it step by step, what goes wrong*.
- If a page has a NiFi 1 equivalent, add a **"🔄 Coming from NiFi 1?"** section.
- Use real NiFi 2 property names exactly as they appear in the UI.
- Diagrams: use ` ```mermaid ` blocks so they render in GitLab/GitHub.

## 🏷️ Markers

| Marker | Meaning |
|---|---|
| `<!-- TODO(sierra): ... -->` | Org-specific info (contacts, URLs, limits, retention) the Sierra team must fill in |
| `<!-- SCREENSHOT-NEEDED: ... -->` | A picture would help here, see [SCREENSHOTS.md](SCREENSHOTS.md) |

```bash
grep -rn "TODO(sierra)" docs
grep -rn "SCREENSHOT-NEEDED" docs
```

## 📁 Structure

- One topic per file, in the numbered folder that matches the sidebar.
- Images go to `docs/assets/screenshots/` (see [SCREENSHOTS.md](SCREENSHOTS.md)).
- Add every new page to the table of contents in [README.md](README.md) and to its folder's `README.md` if there is one.

## 🔀 Workflow

1. Create a branch: `docs/<short-topic>`.
2. Make your change and check that links and diagrams render in the preview.
3. Open a merge request and ask a Sierra team member to review.

## 🎯 Version

The docs target **Apache NiFi 2.13**. When we upgrade NaaS, review [nifi-2-release-notes-highlights.md](docs/01-migration/nifi-2-release-notes-highlights.md) and [deprecated-components.md](docs/01-migration/deprecated-components.md) first.
