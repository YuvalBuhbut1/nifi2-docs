# 🧠 Logics: common flow patterns

Ready‑made recipes for the things almost every flow needs. Each page has the **processors to use**, the **exact properties** (verified on NiFi 2.13) and a **diagram** 🧩.

| Recipe | You want to... |
|---|---|
| 🔄 [Conversion of file format](conversion-of-file-format.md) | CSV ➡️ JSON, JSON ➡️ Avro, XML ➡️ JSON... |
| ⚖️ [Distributing load between targets](distributing-load-between-targets.md) | Spread data across several destinations / endpoints |
| 📜 [Execute Script](execute-script.md) | Run custom Groovy / Python logic |
| 🏷️ [Extract content to attributes](extract-content-to-attributes.md) | Pull values out of JSON / XML / text into attributes |
| 🐢 [Limiting rates](limiting-rates.md) | Don't send more than X per second/minute |
| 🧲 [Merge Content / Record](merge-content-record.md) | Combine many small FlowFiles into bigger ones |
| 🔁 [Retry attempts](retry-attempts.md) | Retry N times, then send to an error path |
| 🔀 [Route on attribute](route-on-attribute.md) | Send data to different paths by condition |
| 🧮 [SQL over FlowFiles](sql-over-flowfiles.md) | Filter / transform / aggregate records with SQL |
| 📝 [Write logs](write-logs.md) | Log what's going on in your flow |
| 🗜️ [Zip / Compress](zip-compress.md) | Compress, decompress, zip, unzip |

> 💡 The NiFi 1 docs had both "Limiting Rates" and "Rate Limiting", and both "Distributing Load Between Targets" and "distribution between several targets". In NiFi 2 each pair is merged into one page.
