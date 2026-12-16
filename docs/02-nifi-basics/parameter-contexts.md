# 🔑 Parameter Contexts

**Parameters** are named values you can use in **any** processor or controller service property, with the syntax `#{name}`. They're grouped into **Parameter Contexts**, and each process group is bound to one context.

```mermaid
flowchart LR
    PC[🔑 Parameter Context<br/>orders-prod]
    PC -->|kafka.bootstrap.servers| G1[📦 Orders flow]
    PC -->|db.password 🔒| G1
    PC -->|s3.bucket| G1
```

They're the way to keep environment‑specific values (hosts, topics, credentials) **out of your flow**, so the same flow runs on DEV and PROD.

## 🆕 Creating a context

☰ ➡️ **Parameter Contexts** ➡️ ➕

![Parameter contexts list](../assets/screenshots/ui-parameter-contexts-list.png)

Tabs:
- **Settings:** name, description, optional **Parameter Provider**
- **Parameters:** the values. Sensitive ones show as `Sensitive value set` 🔒
- **Inheritance:** other contexts this one inherits from

![Parameters tab](../assets/screenshots/ui-parameter-context-parameters.png)

The **Referencing Components** panel shows where each parameter is used: check it before changing a value!

## 🔗 Binding a context to a process group

Right‑click the process group ➡️ **Configure** ➡️ **Process Group Parameter Context**. A **new** child group gets its parent's context by default, but existing child groups keep their own. When you change a group's context, tick **Apply recursively** to update all its children too.

## ✍️ Using parameters

```text
#{kafka.bootstrap.servers}
#{output.dir}/${filename}               ➡️ mix with Expression Language
#{db.password}                           ➡️ only in sensitive properties
```

- 🔒 **Sensitive parameters** can only be used in **sensitive properties** (passwords), and vice versa.
- ✏️ Changing a parameter value automatically restarts the processors and services that use it.
- 🔤 Names may contain letters, numbers, spaces, `.`, `-` and `_`. For names with spaces use `#{'my param'}`.

## 🧬 Inheritance

Put shared values in a base context and inherit it:

```mermaid
flowchart TB
    K[common-kafka-prod] --> O[orders-prod]
    K --> P[payments-prod]
    S[common-s3-prod] --> O
```

If two inherited contexts define the same name, the one **higher in the inheritance list** wins, and the context's own parameters win over inherited ones.

## 🏭 Parameter Providers

A **Parameter Provider** fills a context from an external source, so secrets don't have to be typed into NiFi. NiFi 2.13 includes providers for Kubernetes secrets, HashiCorp Vault, environment variables, databases and the major clouds.

<!-- TODO(sierra): document which providers are enabled on NaaS (e.g. KubernetesSecretParameterProvider) and how customers request a secret. -->

## ✅ Good practices

- 🏷️ One context per **flow and environment**: `orders-dev`, `orders-prod`. Promote by switching contexts, not by editing processors.
- 🗂️ When versioning in GitLab, non‑sensitive parameter values are saved too, and sensitive values are **never** saved.
- 📝 Fill in the **description** of each parameter: future‑you will thank you 🙏.
