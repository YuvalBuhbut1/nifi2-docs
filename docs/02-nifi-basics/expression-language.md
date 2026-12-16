# 🧮 Expression Language

**Expression Language (EL)** lets you use **dynamic values** in processor properties: read attributes, do math, format dates, manipulate strings, add conditions ✨.

```text
${filename}                          ➡️ value of the "filename" attribute
${filename:toUpper()}                ➡️ MY_FILE.JSON
${now():format('yyyy/MM/dd')}        ➡️ 2026/12/16
${fileSize:gt(1048576)}              ➡️ true if bigger than 1 MB
```

## ✅ Where can I use it?

Not every property supports EL. Hover the ❓ next to a property name: it says **"Expression Language Scope"**:

| Scope | Means |
|---|---|
| `FLOWFILE_ATTRIBUTES` | Can use attributes of the current FlowFile ✅ |
| `ENVIRONMENT` | Only system/environment properties (e.g. `${hostname()}`), no FlowFile attributes |
| `NONE` | No EL |


**Parameters** (`#{...}`) work in **every** property, with or without EL.

## 🧰 Most useful functions

### Strings
| Expression | Result for `filename = orders_2026.csv` |
|---|---|
| `${filename:substringBefore('_')}` | `orders` |
| `${filename:substringAfterLast('.')}` | `csv` |
| `${filename:replace('.csv', '.json')}` | `orders_2026.json` |
| `${filename:replaceAll('[0-9]+', 'X')}` | `orders_X.csv` |
| `${filename:length()}` | `15` |
| `${filename:contains('2026')}` | `true` |
| `${filename:startsWith('orders')}` | `true` |
| `${filename:matches('.*\.csv')}` | `true` |

### Conditions & defaults
```text
${status:equals('NEW')}
${status:in('NEW','PENDING')}
${retry.count:isEmpty():ifElse(0, ${retry.count})}
${customer.id:replaceNull('unknown')}
${fileSize:gt(1000):and(${mime.type:equals('application/json')})}
```

### Numbers
```text
${fileSize:divide(1024)}                     ➡️ size in KB
${retry.count:plus(1)}                       ➡️ increment
${random():mod(10)}                          ➡️ 0‑9
${amount:toDecimal():multiply(1.17)}         ➡️ decimal math
```

### Dates 📅
```text
${now():format('yyyy-MM-dd HH:mm:ss')}
${now():toNumber()}                                   ➡️ epoch millis
${now():minus(86400000):format('yyyy-MM-dd')}         ➡️ yesterday
${created:toDate('yyyy-MM-dd'):format('dd/MM/yyyy')}  ➡️ reformat a date attribute
${now():format('yyyy-MM-dd', 'Asia/Jerusalem')}       ➡️ with time zone
```

> ⚠️ NiFi 2 uses Java's `DateTimeFormatter`. Use `yyyy` (year), not `YYYY` (week‑based year), unless you really mean it.

### JSON 🧾
```text
${json.payload:jsonPath('$.customer.id')}
```

### Encoding & hashing 🔐
```text
${value:base64Encode()}   ${value:base64Decode()}
${value:urlEncode()}      ${value:hash('SHA-256')}
${UUID()}                 ${hostname()}
```

### Multiple attributes
```text
${anyAttribute('error.code','http.status'):isEmpty():not()}
${allMatchingAttributes('kafka\..*'):isEmpty()}
```

## 🍳 Cookbook: recipes you'll actually use

Every recipe below was run on NiFi 2.13 with these input attributes: `order.id` = `1001`, `source.file` = `Orders Q1 2026 (final).csv`, `customer.id` = `C-42`, `amount` = `250`, `payload` = `{"customer":{"name":"Dana"}}`, `topic.raw` = `  Orders-EVENTS ` ✅.

| I want to... | Expression | Result |
|---|---|---|
| Build an S3 key partitioned by date | `orders/${now():format('yyyy/MM/dd')}/${order.id}.json` | `orders/2026/12/16/1001.json` |
| File name without extension | `${source.file:substringBeforeLast('.')}` | `Orders Q1 2026 (final)` |
| Just the extension | `${source.file:substringAfterLast('.')}` | `csv` |
| Make a file name safe for any file system | `${source.file:replaceAll('[^A-Za-z0-9._-]', '_')}` | `Orders_Q1_2026__final_.csv` |
| Default value when an attribute is missing | `${customer.id:isEmpty():ifElse('unknown', ${customer.id})}` | `C-42` (or `unknown`) |
| Compare a number | `${amount:toNumber():gt(1000)}` | `false` |
| Three‑way category | `${amount:toNumber():ge(1000):ifElse('gold', ${amount:toNumber():ge(100):ifElse('silver','bronze')})}` | `silver` |
| Yesterday's date | `${now():toNumber():minus(86400000):format('yyyy-MM-dd')}` | `2026-12-15` |
| ISO‑8601 timestamp in UTC | `${now():format("yyyy-MM-dd'T'HH:mm:ss.SSSX", 'UTC')}` | `2026-12-16T12:06:44.990Z` |
| Read a field from JSON stored in an attribute | `${payload:jsonPath('$.customer.name')}` | `Dana` |
| Normalize text | `${topic.raw:toLower():trim()}` | `orders-events` |
| Zero‑pad a number | `${order.id:padLeft(8, '0')}` | `00001001` |
| A new unique ID | `${UUID()}` | `d8e5aa47-...` |

💡 Put a recipe in `UpdateAttribute` to store the result in an attribute, or use it directly in any property that supports EL (for example `Object Key` of `PutS3Object`).

## 🧪 Testing expressions

The easiest way: `GenerateFlowFile` ➡️ `UpdateAttribute` (with your expression in a new property) ➡️ `LogAttribute`, then check the attributes in the queue or provenance.

📚 Full reference: right‑click any processor ➡️ **View Documentation**, or the [Apache NiFi Expression Language Guide](https://nifi.apache.org/nifi-docs/expression-language-guide.html).
