# 👋 Welcome to the NiFi 2 Docs!

Documentation we created specifically for **you**, the teams that run data flows on our managed NiFi platform 💧.

You can find here explanations of complex concepts, ready‑made flow recipes, step‑by‑step guides for **building your own flows in NiFi 2**, and troubleshooting tips for when things go wrong.

If there's anything else you want to implement and can't find here, reach out, we love new ideas! 💡
Feel free to also search this repo for errors you've encountered (GitLab / GitHub search works great on bulletin messages 🔍).

Enjoy! 💖

<!-- TODO(sierra): add the team's support phone and help link here (they appear on the NiFi 1 docs home page). -->
> ☎️ **Support:** see [When to contact whom](when-to-contact-whom.md)

---

## 🗺️ How these docs are organized

```mermaid
flowchart LR
    A[🏁 Start here] --> B[🛠️ Building flows]
    B --> C[🧱 NiFi Basics]
    C --> D[🧠 Logics]
    C --> E[🔌 Readers & Writers]
    C --> F[🗂️ Version Control]
    D --> G[📈 Monitoring & OTel]
    E --> G
    G --> H[🧰 Cheat Sheet]
```

| If you want to... | Go to |
|---|---|
| Build your very first flow | [Your first flow, step by step](../01-building-flows/your-first-flow.md) |
| Find your way around the new UI | [NiFi 2 UI tour](nifi-2-ui-tour.md) |
| Learn how to build and organize flows | [Building flows](../01-building-flows/README.md) |
| Learn a core concept | [NiFi Basics](../02-nifi-basics/attributes.md) |
| Read from / write to a system | [Readers](../08-flows/readers/README.md) · [Writers](../08-flows/writers/README.md) |
| Fix something that's stuck | [Cheat Sheet](../06-cheat-sheet/README.md) |

## 🏷️ Which product are you using?

We provide NiFi as two different products. Some pages apply to only one of them, look for these tags:

| Tag | Product | What it means for you |
|---|---|---|
| 🟦 **NaaS** | NiFi as a Service | You get a **dedicated NiFi cluster** on OpenShift. You build and own your flows end to end. |
| 🟩 **E2E** | Everything to Everything | You describe *source ➡️ logic ➡️ destination* and we run it for you on central NiFi environments. You never touch NiFi directly. |

Not sure which one fits you? See [What is NaaS?](../10-naas/what-is-naas.md) and [E2E home](../09-e2e/README.md).
