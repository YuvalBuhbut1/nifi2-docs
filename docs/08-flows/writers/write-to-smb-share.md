# 📁 Write to SMB share

Write files to a Windows / Samba share with `PutSmbFile` 🪟.

```mermaid
flowchart LR
    A[FlowFile<br/>filename = orders.csv] --> P[PutSmbFile<br/>Directory = outgoing/orders]
    S[🔌 SmbjClientProviderService] -.-> P
    P -->|success| OK[✅]
    P -->|failure| R[Retry]
```

> 🧭 `\\fileserver01\data\outgoing\orders` ➡️ Hostname `fileserver01`, Share `data`, Directory `outgoing/orders`.

## ⚙️ `PutSmbFile`

| Property | Value | Notes |
|---|---|---|
| `Connection Configuration Strategy` | `Controller Service` ✅ | Reuse the same `SmbjClientProviderService` as for reading ([setup](../readers/read-from-smb-share.md#1️⃣-smbjclientproviderservice)) |
| `SMB Client Provider Service` | your service | |
| *(or `Local Properties`)* `Hostname`, `Share`, `Domain`, `Username`, `Password` | | Configure on the processor itself |
| `Directory` | `outgoing/orders/${now():format('yyyy-MM-dd')}` | Expression Language ✅ |
| `Create Missing Directories` | `true` | |
| `Conflict Resolution Strategy` | `replace` / `ignore` / `fail` | What if the file exists |
| `Temporary Suffix` | `.part` ✅ | Writes `orders.csv.part`, then renames: readers never see half files |
| `Batch Size` | `100` | |

The file name is the FlowFile's `filename` attribute. Change it first with `UpdateAttribute` if needed, e.g. `filename` = `orders_${now():format('yyyyMMdd_HHmmss')}.csv`.

## 💡 Tips

- 🧩 Use `Temporary Suffix` whenever another system picks files up from the share.
- 🔑 The user needs **write** (and **delete**, for the rename / replace) permission.

## 🔄 Coming from NiFi 1?

`PutSmbFile` works the same way; the option to use a shared `SmbjClientProviderService` (`Connection Configuration Strategy`) keeps credentials in one place ✅.

## 🧯 Troubleshooting

👉 [SMB processors common errors](../../06-cheat-sheet/smb-processors-common-errors.md)
