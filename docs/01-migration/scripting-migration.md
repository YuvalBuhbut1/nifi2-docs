# 📜 Scripts: Jython / JavaScript ➡️ Groovy or Python processors

In NiFi 2, `ExecuteScript` supports only **Groovy** and **Clojure**. Jython ("python"), JavaScript (ECMAScript/Nashorn), Lua and Ruby are gone.

You have two great options 👇

| | 🟢 Groovy (`ExecuteScript` / `ExecuteGroovyScript`) | 🐍 Native Python processor |
|---|---|---|
| Language | Groovy (Java‑like, runs on the JVM) | Real Python 3 |
| Libraries | Any Java library | Any **pip** package (pandas, requests...) |
| Where the code lives | In the processor's `Script Body` | A `.py` file deployed to NiFi, appears as a **new processor type** |
| Best for | Small glue logic, attribute manipulation | Reusable logic, data science, anything you'd write in Python anyway |
| Speed | ⚡ Fast (in‑JVM) | 🐢 Slower per FlowFile (separate Python process) |

> 💡 **Before writing a script, check the [Logics](../07-logics/README.md) section!** Many scripts can be replaced by a standard processor (`UpdateRecord`, `QueryRecord`, `JoltTransformJSON`, `EvaluateJsonPath`...), which is faster and easier to maintain.

## 🟢 Option 1: Groovy

### The typical Jython script…
```python
# NiFi 1, Script Engine = python
flowFile = session.get()
if flowFile is not None:
    flowFile = session.putAttribute(flowFile, 'processed.by', 'jython')
    session.transfer(flowFile, REL_SUCCESS)
```

### …becomes Groovy
```groovy
// NiFi 2, Script Engine = Groovy
def flowFile = session.get()
if (!flowFile) return
flowFile = session.putAttribute(flowFile, 'processed.by', 'groovy')
session.transfer(flowFile, REL_SUCCESS)
```

### Reading and rewriting content in Groovy
```groovy
import java.nio.charset.StandardCharsets

def flowFile = session.get()
if (!flowFile) return
try {
    flowFile = session.write(flowFile, { inputStream, outputStream ->
        def text = inputStream.getText(StandardCharsets.UTF_8.name())
        outputStream.write(text.toUpperCase().getBytes(StandardCharsets.UTF_8))
    } as org.apache.nifi.processor.io.StreamCallback)
    session.transfer(flowFile, REL_SUCCESS)
} catch (Exception e) {
    log.error("Failed to process ${flowFile}", e)
    session.transfer(flowFile, REL_FAILURE)
}
```

### Quick translation table

| Jython | Groovy |
|---|---|
| `flowFile = session.get()` | `def flowFile = session.get()` |
| `if flowFile is None:` | `if (!flowFile) return` |
| `flowFile.getAttribute('x')` | `flowFile.getAttribute('x')` (same!) |
| `json.loads(text)` | `new groovy.json.JsonSlurper().parseText(text)` |
| `json.dumps(obj)` | `groovy.json.JsonOutput.toJson(obj)` |
| `log.info("...")` | `log.info("...")` (same!) |

💡 `ExecuteGroovyScript` is a Groovy‑only variant with extras (simpler `session` helpers, SQL connection support and a `Failure Strategy` property). Either works.

## 🐍 Option 2: native Python processor

A Python processor is a Python class that NiFi turns into a real processor you can drag onto the canvas 🪄.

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

✅ This exact example was tested on NiFi 2.13: with `Prefix` = `>> ` the content `hello nifi 2` becomes `>> HELLO NIFI 2`.

NiFi discovers Python processors from the directory set in `nifi.python.extensions.source.directory.default` (no restart needed, it takes about a minute to appear in **Add Processor**).

Other base classes: `RecordTransform` (work record by record) and `FlowFileSource` (generate data).

### 🚚 Deploying a Python processor on NaaS
<!-- TODO(sierra): describe how customers deliver Python processors to their NaaS (e.g. GitLab repo + CI that builds an image / mounts into python/extensions, or a request form). -->
Python processors are deployed like [NAR plugins](../10-naas/nar-plugins.md): you provide the code, we make it available on your cluster. Contact us to set it up.

📚 Reference: [Apache NiFi Python Developer's Guide](https://nifi.apache.org/nifi-docs/python-developer-guide.html)

## ✅ Migration steps

1. 🔍 Search the canvas for `ExecuteScript`, `InvokeScriptedProcessor`, `ScriptedReader`, `ScriptedRecordSetWriter`, `ScriptedTransformRecord`, `ScriptedFilterRecord`.
2. Check the **Script Engine** property of each.
3. For anything other than Groovy: can a standard processor do it? If not, rewrite in Groovy or Python.
4. Test on NiFi 1 (Groovy is already available there) before the upgrade 🧪.
