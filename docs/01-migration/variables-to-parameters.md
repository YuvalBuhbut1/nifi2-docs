# 🔤 Variables ➡️ Parameter Contexts

**Variables were removed in NiFi 2.** Everything you did with variables you can do (better!) with **Parameters** 💪.

## 🆚 What's the difference?

| | Variables (NiFi 1) | Parameters (NiFi 1.10+ and NiFi 2) |
|---|---|---|
| Syntax | `${my.var}` | `#{my.param}` |
| Defined on | A process group | A **Parameter Context**, assigned to one or more process groups |
| Sensitive values (passwords) | ❌ No | ✅ Yes |
| Usable in any property | ❌ Only where Expression Language is supported | ✅ Any property |
| Inheritance | Child groups see parent variables | Contexts can **inherit** from other contexts |
| From external stores | ❌ | ✅ Parameter Providers (Kubernetes secrets, Vault...) |

## 🛠️ How to migrate (on NiFi 1, before the upgrade)

```mermaid
flowchart LR
    A[List variables<br/>per process group] --> B[Create a<br/>Parameter Context]
    B --> C[Add one parameter<br/>per variable]
    C --> D[Assign context<br/>to the process group]
    D --> E["Replace ${var}<br/>with #{param}"]
    E --> F[Delete the<br/>variables 🧹]
```

### 1. List your variables
Right‑click the process group ➡️ **Variables**. Note each name and value. Repeat for every group (variables are inherited, so check parent groups too).

### 2. Create a parameter context
☰ ➡️ **Parameter Contexts** ➡️ ➕. Give it a meaningful name, e.g. `orders-prod`.

![Parameter contexts list](../assets/screenshots/ui-parameter-contexts-list.png)

### 3. Add the parameters
In the **Parameters** tab, add one parameter per variable. Mark passwords as **sensitive** 🔒.

![Parameters of a context](../assets/screenshots/ui-parameter-context-parameters.png)

### 4. Assign the context to the process group
Right‑click the process group ➡️ **Configure** ➡️ **Process Group Parameter Context** ➡️ select your context ➡️ **Apply**.

### 5. Replace the references
Use the canvas 🔍 search for `${` to find every usage. Replace each **variable** reference:

```text
Before:  ${kafka.brokers}
After:   #{kafka.brokers}
```

⚠️ **Careful!** `${...}` is also used for **attributes** (e.g. `${filename}`) and Expression Language functions. Only replace the ones that were variables.

🧩 **Mixing both** is fine, because parameters are resolved first:
```text
#{output.dir}/${now():format('yyyy-MM-dd')}/${filename}
```

### 6. Delete the variables
Once everything works, remove the variables from the group.

## 💡 Good practices

- 🏷️ Name contexts by **purpose and environment**: `orders-dev`, `orders-prod`. Then promoting a flow from dev to prod is just switching the context.
- 🧬 Use **inheritance** for shared values: a `common-kafka` context inherited by `orders-prod` and `payments-prod`.
- 🔑 Never put secrets in a non‑sensitive parameter: they end up in Git!

📖 More: [Parameter Contexts](../02-nifi-basics/parameter-contexts.md)
