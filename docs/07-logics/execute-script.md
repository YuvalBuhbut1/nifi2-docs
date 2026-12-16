# 📜 Execute Script

When no standard processor does what you need, run your own code 🧑‍💻. In NiFi 2 your options are **Groovy** (`ExecuteScript` / `ExecuteGroovyScript`) or a native **Python processor**.

> ⚠️ **Coming from NiFi 1?** Jython, JavaScript, Lua and Ruby are gone. See [Scripting migration](../01-migration/scripting-migration.md).

> 💡 **Before scripting, check:** `UpdateRecord`, `QueryRecord`, `JoltTransformJSON`, `EvaluateJsonPath`, `ReplaceText`, Expression Language. They're faster and easier to maintain.

## ⚙️ `ExecuteScript` properties

| Property | Value |
|---|---|
| `Script Engine` | `Groovy` (or `Clojure`) |
| `Script Body` | Your code, **or** |
| `Script File` | Path to a `.groovy` file |
| `Module Directory` | Extra jars / scripts (comma‑separated) |

Variables available to your script: `session`, `context`, `log`, `REL_SUCCESS`, `REL_FAILURE`, plus any **dynamic properties** you add (as `PropertyValue` objects).

## 🍳 Recipes (Groovy)

### Add an attribute computed from others
```groovy
def ff = session.get()
if (!ff) return
def total = (ff.getAttribute('price') as BigDecimal) * (ff.getAttribute('qty') as Integer)
ff = session.putAttribute(ff, 'total', total.toString())
session.transfer(ff, REL_SUCCESS)
```

### Transform JSON content
```groovy
import groovy.json.JsonSlurper
import groovy.json.JsonOutput
import org.apache.nifi.processor.io.StreamCallback
import java.nio.charset.StandardCharsets

def ff = session.get()
if (!ff) return
try {
    ff = session.write(ff, { inputStream, outputStream ->
        def json = new JsonSlurper().parse(inputStream)
        json.processedAt = new Date().format("yyyy-MM-dd'T'HH:mm:ssXXX")
        json.remove('internalNotes')
        outputStream.write(JsonOutput.toJson(json).getBytes(StandardCharsets.UTF_8))
    } as StreamCallback)
    session.transfer(ff, REL_SUCCESS)
} catch (e) {
    log.error("Transform failed for ${ff}", e)
    session.transfer(ff, REL_FAILURE)
}
```

### Process a batch of FlowFiles
```groovy
def flowFiles = session.get(100)   // up to 100 at once
flowFiles.each { ff ->
    session.transfer(session.putAttribute(ff, 'batch', 'true'), REL_SUCCESS)
}
```

### Use a dynamic property
Add a property `prefix` = `#{env.prefix}` in the processor, then:
```groovy
def prefix = prefix.evaluateAttributeExpressions(ff).value
```

## 🐍 Python processors

For real Python (with pip packages) write a **Python processor** instead. See the full example in [Scripting migration ➡️ Python](../01-migration/scripting-migration.md#-option-2-native-python-processor).

## ✅ Good practices

- 🧯 Always `transfer` or `remove` every FlowFile you `get`, and handle exceptions ➡️ `REL_FAILURE`.
- 📝 Put the script in **Git** (Script File or versioned flow), not only in the UI.
- 🐢 Avoid opening connections per FlowFile; reuse controller services where possible.
