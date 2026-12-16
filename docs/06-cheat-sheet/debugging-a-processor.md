# 🐛 Debugging a processor

A processor doesn't do what you expect? Work through these steps, top to bottom ✅.

## 1️⃣ Is it valid?

A ⚠️ icon on the processor means it's **invalid**. Hover it to see why (missing property, unconnected relationship, disabled controller service...).

## 2️⃣ Is it running and scheduled?

- ▶️ green = running, ⏹️ red = stopped, 🚫 = disabled.
- **Scheduling** tab: is the **Run Schedule** reasonable? (`0 sec` = as fast as possible; `1 day` = once a day 😅)
- **Execution**: `Primary node` processors run on one node only.
- 🧵 A number in the top‑right corner = **active threads** right now.

## 3️⃣ What does it receive?

Right‑click the **incoming** connection ➡️ **List queue** ➡️ ℹ️ ➡️ check attributes and **View** content. Is the input what you think it is? 🤔

## 4️⃣ What did it do?

Right‑click the processor ➡️ **View data provenance**. For each event, compare attributes **before / after** and the **input / output content**.

## 5️⃣ Turn up the volume 🔊

- **Settings** tab ➡️ **Bulletin Level** = `DEBUG` (temporarily!) to see more bulletins.
- Add a `LogAttribute` (with `Log Payload` = `true` for small content) on a **copy** of the output.

## 6️⃣ Isolate it

1. Stop the processor so FlowFiles pile up in front of it.
2. Use **Run Once** (right‑click ➡️ Run Once) to process **one** batch and inspect the result 🔬.
3. Or copy it into a test group fed by `GenerateFlowFile` (see [Investigation tools](common-difficulties/investigation-tools.md#-the-sandbox-trick)).

## 7️⃣ Read the docs 📖

Right‑click ➡️ **View Documentation**: properties, defaults, relationships, the attributes it **reads** and **writes**, and usage notes. Many "bugs" are a property with a surprising default 🙂.

## 💡 Good to know

- **Property names in old blog posts may not match** your version. Trust the UI and **View Documentation**.
- **Processor shows as a ghost** (dashed border, "missing bundle")? The component's bundle (NAR) is not installed on this cluster. Contact us to check whether it can be added, or replace it with an available component.
- **Python processors** log to the NiFi log and show bulletins like any other processor.
