# 🪣 Write to S3

Upload FlowFiles as objects to S3 (AWS or on‑prem S3‑compatible storage) with `PutS3Object` 🪣.

```mermaid
flowchart LR
    A[FlowFile] --> M[MergeRecord / MergeContent<br/>optional: bigger objects]
    M --> P[PutS3Object]
    C[🔑 AWSCredentialsProvider<br/>ControllerService] -.-> P
    P -->|success| OK[✅]
    P -->|failure| R[Retry]
```

## ⚙️ `PutS3Object`

| Property | Value | Notes |
|---|---|---|
| `Bucket` | `orders-archive` | |
| `Object Key` | `orders/${now():format('yyyy/MM/dd')}/${filename}` | "Folders" are just key prefixes 📁 |
| `Region` | your region | |
| `AWS Credentials Provider Service` | see [Read from S3](../readers/read-from-s3.md#1️⃣-awscredentialsprovidercontrollerservice) | |
| `Endpoint Override URL` | `https://s3.internal.example` | On‑prem S3 |
| `Use Path Style Access` | `true` | On‑prem S3 |
| `SSL Context Service` | if the endpoint uses an internal CA | |
| `Content Type` | `application/json` | Default: `${mime.type}` |
| `Storage Class` | `STANDARD` | |
| `Multipart Threshold` / `Multipart Part Size` | `100 MB` / `50 MB` | For big files |
| `Encryption Service` | `StandardS3EncryptionService` | Server‑ or client‑side encryption |
| ➕ dynamic properties | `team` = `orders` | Become **user metadata** on the object |

## 💡 Tips

- 🐘 **Avoid tiny objects:** merge first ([Merge Content / Record](../../07-logics/merge-content-record.md)). S3 (and whoever reads it) prefers MBs, not bytes.
- 🗝️ Make keys **unique** (`${uuid}`, timestamps) unless you *want* to overwrite.
- 🔁 `PutS3Object` is safe to retry: the same key is simply overwritten.

## 🏷️ Attributes added

`s3.bucket`, `s3.key`, `s3.etag`, `s3.url`, `s3.version`, `s3.contenttype`… and on errors `s3.statusCode`, `s3.errorCode`, `s3.errorMessage`.

## 🔄 Coming from NiFi 1?

- Credentials only via `AWSCredentialsProviderControllerService`.
- 💡 `Resource Transfer Source` = `FILE_RESOURCE_SERVICE` uploads a local file **without** loading it into NiFi's content repository.

## 🧯 Troubleshooting

| Error | Fix |
|---|---|
| `AccessDenied` | Missing `s3:PutObject` on the bucket/prefix |
| `NoSuchBucket` | Bucket name / endpoint wrong |
| `UnknownHostException: <bucket>.s3...` | `Use Path Style Access` = `true` |
| `EntityTooLarge` | Lower `Multipart Threshold` so multipart upload is used |
