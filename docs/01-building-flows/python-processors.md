# 🐍 Python processors

When no built‑in processor does what you need, and the logic is too big for a [Groovy script](../07-logics/execute-script.md), you can write **your own processor in Python**. NiFi turns a Python class into a real processor that you add from the **Add Processor** dialog like any other 🪄.

| Use a Python processor when... | Use something else when... |
|---|---|
| You need a pip library (`pandas`, `pyarrow`, a vendor SDK) | A standard processor exists (search **Add Processor** first!) |
| The logic is complex and deserves tests and code review | It's a one‑liner: `UpdateAttribute` + [Expression Language](../02-nifi-basics/expression-language.md) |
| You want a reusable component for several flows | It's a small text tweak: [Execute Script (Groovy)](../07-logics/execute-script.md) |

---

## 🧩 The three kinds of Python processors

| Base class | Works on | Example |
|---|---|---|
| `FlowFileTransform` | One whole FlowFile at a time | Uppercase the content, call an API per file |
| `RecordTransform` | One **record** at a time (with a Record Reader/Writer) | Enrich every row of a CSV |
| `FlowFileSource` | Creates FlowFiles (no input) | Poll a system NiFi has no processor for |

---

## ✍️ Example: a `FlowFileTransform`

This processor upper‑cases the content and adds an optional prefix:

```python
from nifiapi.flowfiletransform import FlowFileTransform, FlowFileTransformResult
from nifiapi.properties import PropertyDescriptor, StandardValidators

class UppercaseContent(FlowFileTransform):
    class Java:
        implements = ['org.apache.nifi.python.processor.FlowFileTransform']

    class ProcessorDetails:
        version = '1.0.0'
        description = 'Converts the FlowFile content to upper case.'
        tags = ['text', 'uppercase', 'sierra']
        dependencies = []          # e.g. ['pandas==2.2.3']

    PREFIX = PropertyDescriptor(
        name='Prefix',
        description='Text to add at the start of the content',
        required=False,
        validators=[StandardValidators.NON_EMPTY_VALIDATOR],
    )

    def __init__(self, **kwargs):
        pass

    def getPropertyDescriptors(self):
        return [self.PREFIX]

    def transform(self, context, flowfile):
        prefix = context.getProperty(self.PREFIX).getValue() or ''
        text = flowfile.getContentsAsBytes().decode('utf-8')
        return FlowFileTransformResult(
            relationship='success',
            contents=prefix + text.upper(),
            attributes={'uppercased': 'true'},
        )
```

✅ Tested on NiFi 2.13: with `Prefix` = `>> `, the content `hello nifi 2` becomes `>> HELLO NIFI 2` and the FlowFile gets the attribute `uppercased=true`.

### What each part does

| Part | Purpose |
|---|---|
| `class Java: implements = [...]` | Tells NiFi which kind of processor this is. Copy it as is |
| `ProcessorDetails.version` | Shown in the UI. Bump it on every change |
| `ProcessorDetails.description` / `tags` | What users see and search in **Add Processor** |
| `ProcessorDetails.dependencies` | pip packages. NiFi installs them in a private environment for this processor |
| `PropertyDescriptor` | One property in the **Properties** tab |
| `transform()` | Called for each FlowFile. Return a `FlowFileTransformResult` |

### Results and relationships

- `relationship='success'` or `'failure'` are always available. `'original'` is available too and keeps the input FlowFile unchanged.
- Leave out `contents` to keep the content as is; leave out `attributes` to keep the attributes as is.
- An exception inside `transform()` routes the FlowFile to `failure` and shows a 🟥 bulletin with the Python error.

---

## 🔑 Properties that use parameters and Expression Language

```python
TARGET = PropertyDescriptor(
    name='Target URL',
    description='Where to send the data',
    required=True,
    validators=[StandardValidators.URL_VALIDATOR],
    expression_language_scope=ExpressionLanguageScope.FLOWFILE_ATTRIBUTES,
)
...
url = context.getProperty(self.TARGET).evaluateAttributeExpressions(flowfile).getValue()
```

(import `ExpressionLanguageScope` from `nifiapi.properties`). Users can then type `#{api.url}/orders/${order.id}` in the property 🎯.

For secrets, add `sensitive=True` to the descriptor.

---

## 🚚 Getting your processor onto your NaaS

<!-- TODO(sierra): describe how customers deliver Python processors to their NaaS (e.g. GitLab repo + CI that mounts the code into the python extensions directory, or a request form), and the review process. -->

Python processors are deployed like [NAR plugins](../10-naas/nar-plugins.md): you provide the code, we make it available on your cluster. Contact us to set it up.

On the NiFi side, processors are picked up from the Python extensions directory (`nifi.python.extensions.source.directory.default`). A new or changed processor appears in **Add Processor** after about a minute, with no restart.

## 🧪 Testing tips

- Keep the logic in plain functions that you can unit‑test with `pytest`, and keep `transform()` thin.
- Try your processor first with `GenerateFlowFile` ➡️ your processor ➡️ a stopped `LogAttribute`, then [list the queue](connections-and-queues.md#-looking-inside-a-queue) to check the output.
- The first run after a change takes longer, because NiFi prepares the Python environment and installs `dependencies`.

📚 Reference: [Apache NiFi Python Developer's Guide](https://nifi.apache.org/nifi-docs/python-developer-guide.html)
