# 📸 Screenshots: what we have and what is still missing

All images live in [`docs/assets/screenshots/`](docs/assets/screenshots/). The 38 images already there were taken from a clean **Apache NiFi 2.13.0** with a small demo flow, so they show the real NiFi 2 UI but **not** our NaaS / E2E environments.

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
| [metrics-breakdown.md](docs/04-monitoring/metrics-breakdown.md) | The main NaaS Grafana dashboard | Customers look at it every day; a picture makes the metric names concrete |
| [otel-me-what.md](docs/05-otel/otel-me-what.md) | A trace in our tracing UI: Kafka ➡️ NiFi processors ➡️ Elasticsearch | OTel is abstract until you see one trace |
| [nifi-auto-login.md](docs/11-extensions/nifi-auto-login.md) | The Auto Login extension popup / options page | Install guides without pictures generate support tickets |
| [connect-naas-to-gitlab.md](docs/03-version-control/connect-naas-to-gitlab.md) | Internal GitLab "Add project access token" page (role Maintainer, scope `api`) | The most common place customers get stuck |
| [connect-naas-to-gitlab.md](docs/03-version-control/connect-naas-to-gitlab.md) | NiFi "Start Version Control" dialog with the GitLab client, branch and bucket | Needs a reachable GitLab, so could not be captured here |
| [listen-to-http.md](docs/08-flows/readers/listen-to-http.md) | How a NaaS listener is exposed (OpenShift Route / Service) | Only if customers configure it themselves |
| [templates-to-flow-definitions.md](docs/01-migration/templates-to-flow-definitions.md) | "Create Process Group" dialog with the upload icon highlighted | Key step of migrating old templates |

## 💡 Recommended additions (not marked yet)

These pages work without images, but a screenshot would help a lot:

1. **NaaS / E2E request forms** (ServiceNow or wherever customers open requests): in [when-to-contact-whom.md](docs/00-start-here/when-to-contact-whom.md), [upgrade-your-environment.md](docs/10-naas/upgrade-your-environment.md) and the [E2E pages](docs/09-e2e/README.md).
2. **NaaS environment before/after upgrade**: NiFi 1 UI next to NiFi 2 UI of the same flow, in [whats-new-in-nifi-2.md](docs/00-start-here/whats-new-in-nifi-2.md).
3. **Org-specific targets**: the DataPower and Alteon pages in [write-to-datapower.md](docs/08-flows/writers/write-to-datapower.md) and [distributing-load-between-targets.md](docs/07-logics/distributing-load-between-targets.md).
4. **A real bulletin from a customer flow** (anonymized) in [what-is-a-bulletin.md](docs/04-monitoring/what-is-a-bulletin.md).
5. **GitLab merge request of a flow change** (the JSON diff) in [working-methodology.md](docs/03-version-control/working-methodology.md).
6. **NAR upload / request process** in [nar-plugins.md](docs/10-naas/nar-plugins.md).
