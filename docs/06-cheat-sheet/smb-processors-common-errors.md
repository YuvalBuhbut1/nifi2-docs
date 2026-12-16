# 📁 SMB processors common errors

NiFi 2 reads and writes Windows shares with `ListSmb` + `FetchSmb` (recommended), `GetSmbFile` and `PutSmbFile`, usually through a shared `SmbjClientProviderService` 🪟.

👉 Guides: [Read from SMB share](../08-flows/readers/read-from-smb-share.md) · [Write to SMB share](../08-flows/writers/write-to-smb-share.md)

| Error / symptom | Meaning | Fix |
|---|---|---|
| `STATUS_LOGON_FAILURE` | Wrong user / password / domain | Check `Username`, `Password`, `Domain` (use the short domain, e.g. `CORP`) |
| `STATUS_ACCESS_DENIED` | The user has no permission on the share/folder | Ask the share owner for read (and delete/write if needed) rights |
| `STATUS_BAD_NETWORK_NAME` | The **share name** doesn't exist | `Share` is only the share name (e.g. `data`), not `\\server\data\folder` |
| `STATUS_OBJECT_NAME_NOT_FOUND` / `STATUS_OBJECT_PATH_NOT_FOUND` | Folder or file doesn't exist | Check `Directory` / `Input Directory`; use `/` separators, no leading `\\` |
| `STATUS_SHARING_VIOLATION` | The file is open by someone else (still being written) | Set `Minimum File Age` (e.g. `30 sec`) on `ListSmb`, or write with a temp suffix on the producer side |
| `STATUS_OBJECT_NAME_COLLISION` | `PutSmbFile`: the file already exists | Set `Conflict Resolution Strategy` (`replace` / `ignore` / `fail`) |
| `STATUS_PATH_NOT_COVERED` | The path is a **DFS** link | Set `Enable DFS` = `true` |
| `STATUS_ACCESS_DENIED` only when encryption is required | Server requires SMB3 encryption | `Use Encryption` = `true`, `SMB Dialect` = `SMB_3_0` or higher |
| `SMBApiException ... dialect` | Server doesn't support the dialect | `SMB Dialect` = `AUTO` or the server's version |
| `TransportException` / timeout | Network blocked or port 445 closed | Network policy / firewall request |
| Files are listed again after restart | State lost or `Listing Strategy` = `none` | Use `timestamps` (default) or `entities` |
| Same file processed twice in a cluster | `ListSmb` runs on all nodes | Scheduling ➡️ Execution = **Primary node** |

## 💡 Path tips

| You have | Put |
|---|---|
| `\\fileserver01\data\incoming\orders` | `Hostname` = `fileserver01`, `Share` = `data`, `Directory` = `incoming/orders` |
