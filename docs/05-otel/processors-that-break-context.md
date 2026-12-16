# 🧵✂️ Which processors fail to preserve context?

Trace context lives in the `traceparent` **attribute**. Anything that **creates a new FlowFile without copying attributes**, or **merges many FlowFiles into one**, can break the trace. Here's what to watch out for in NiFi 2 👇.

<!-- TODO(sierra): validate this list against the platform's OTel implementation on NiFi 2 and add any processor found in production incidents. -->

## 🚩 Processors that drop or mix context

| Processor | Why | Workaround |
|---|---|---|
| `MergeContent` / `MergeRecord` | Many inputs ➡️ one output. With `Attribute Strategy` = `Keep Only Common Attributes` (default), `traceparent` is kept only if **all** inputs share it | Accept it (a batch belongs to many traces), or merge per trace with `Correlation Attribute Name` = `traceparent` |
| `JoinEnrichment` | Joins two FlowFiles, attributes come from the original | Usually fine: check that `original` carries the context |
| `GenerateFlowFile`, `ListFile`, `ListS3`, `ListSmb`, `GetSmbFile`, `ExecuteSQL` (no input) | They **start** a flow, so there's no context yet | They start a **new** trace, that's expected ✅ |
| `ConsumeKafka` without `Header Name Pattern` | Kafka headers are not copied to attributes | Set `Header Name Pattern` = `traceparent\|tracestate` |
| `ListenHTTP` without `HTTP Headers for Attributes` | Headers not copied | List `traceparent` in that property |
| `PublishKafka` / `InvokeHTTP` / `PublishJMS` without header settings | Context not sent downstream | See [OTel me how](otel-me-how.md#-sending-the-context-out-of-nifi) |
| `ExecuteScript` / Python processors that call `session.create()` | A brand new FlowFile has no attributes | Use `session.create(parent)` (Groovy) to inherit attributes, or copy `traceparent` explicitly |
| `UpdateAttribute` with `Delete Attributes Expression` = `.*` | Deletes everything | Exclude `traceparent`: `^(?!traceparent$).*` |
| `FilterAttribute` | Keeps only listed attributes | Add `traceparent` to the list |
| `AttributesToJSON` (Destination = content) followed by a fresh FlowFile | Context ends up in content, not attributes | Keep the original FlowFile path |

## ✅ Processors that are safe

Most "transform in place" processors keep all attributes: `UpdateAttribute`, `EvaluateJsonPath`, `RouteOnAttribute`, `ReplaceText`, `ConvertRecord`, `UpdateRecord`, `JoltTransformJSON`, `CompressContent`, `EncodeContent`... ✅

Split processors (`SplitJson`, `SplitRecord`, `SplitText`) copy the parent's attributes to every child, so all children belong to the **same trace** 👨‍👩‍👧‍👦.

## 🧪 How to check

Send a test message with a known `traceparent`, then open the FlowFile in [provenance](../02-nifi-basics/data-provenance.md) at the **end** of the flow and verify the attribute is still there.
