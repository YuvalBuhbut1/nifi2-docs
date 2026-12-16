# 📁 Read from SMB share

Read files from a Windows / Samba share with the **List / Fetch** pattern 🪟.

```mermaid
flowchart LR
    L[ListSmb<br/>🎯 Primary node] -->|⚖️ round robin| F[FetchSmb<br/>all nodes<br/>Completion = DELETE / MOVE]
    F -->|success| P[Process...]
    F -->|failure| R[Retry / alert]
    S[🔌 SmbjClientProviderService] -.-> L & F
```

> 🧭 Example: `\\fileserver01\data\incoming\orders` ➡️ Hostname `fileserver01`, Share `data`, Directory `incoming/orders`.

## 1️⃣ `SmbjClientProviderService`

| Property | Value |
|---|---|
| `Hostname` | `fileserver01.corp.example` |
| `Port` | `445` |
| `Share` | `data` |
| `Authentication Type` | `Password` (or `Kerberos` with a Kerberos User Service) |
| `Username` / `Password` | `#{smb.user}` / `#{smb.password}` 🔒 |
| `Domain` | `CORP` |
| `SMB Dialect` | `AUTO` |
| `Use Encryption` | `false` (`true` if the share requires SMB3 encryption) |
| `Enable DFS` | `false` (`true` for DFS paths) |
| `Timeout` | `5 sec` |

## 2️⃣ `ListSmb` (Execution = **Primary node**)

| Property | Value | Notes |
|---|---|---|
| `SMB Client Provider Service` | the service above | |
| `Input Directory` | `incoming/orders` | Relative to the share |
| `File Filter` | `.*\.csv` | Regex on the file name |
| `Path Filter` | | Regex on sub‑directories |
| `Minimum File Age` | `30 secs` ✅ | Don't pick up files still being written |
| `Listing Strategy` | `timestamps` / `entities` | `entities` handles files copied with old timestamps |
| `Ignore Files with Suffix` | `.tmp` | |

## 3️⃣ `FetchSmb` (all nodes)

| Property | Value |
|---|---|
| `Remote File` | `${path}/${filename}` (default) |
| `Completion Strategy` | `NONE` / `MOVE` / `DELETE` |
| `Destination Directory` | `processed/orders` (for `MOVE`) |
| `Create Destination Directory` | `true` |

## 🅱️ Simpler: `GetSmbFile`

`GetSmbFile` lists **and** fetches in one processor (and deletes the source unless `Keep Source File` = `true`). Fine for small volumes on a single node; for clusters prefer List/Fetch.

## 🏷️ Attributes you get

`filename`, `path`, `shortName`, `size`, `lastModifiedTime`, `creationTime`, `serviceLocation`…

## 💡 Good to know

- `ListSmb` + `FetchSmb` with a shared `SmbjClientProviderService` is the recommended pattern: it spreads the work across the cluster and keeps the credentials in one place.
- `GetSmbFile` / `PutSmbFile` can use the same shared service (`Connection Configuration Strategy` = `Controller Service`).

## 🧯 Troubleshooting

👉 [SMB processors common errors](../../06-cheat-sheet/smb-processors-common-errors.md)
