# 🪣 Read from S3

Read objects from S3 (AWS or on‑prem S3‑compatible storage) with the **List / Fetch** pattern 🪣.

```mermaid
flowchart LR
    L[ListS3<br/>🎯 Primary node] -->|⚖️ round robin| F[FetchS3Object<br/>all nodes]
    F -->|success| P[Process...]
    F -->|failure| R[Retry]
    C[🔑 AWSCredentialsProvider<br/>ControllerService] -.-> L & F
```

## 1️⃣ `AWSCredentialsProviderControllerService`

| Property | Value |
|---|---|
| `Access Key ID` | `#{s3.access.key}` |
| `Secret Access Key` | `#{s3.secret.key}` 🔒 |
| *or* `Use Default Credentials` | `true` (when the pod has an IAM role / env credentials) |
| *or* `Assume Role ARN` | for cross‑account access |

## 2️⃣ `ListS3` (Scheduling ➡️ Execution = **Primary node**)

| Property | Value | Notes |
|---|---|---|
| `Bucket` | `orders-incoming` | |
| `Region` | your region | |
| `AWS Credentials Provider Service` | the service above | |
| `Endpoint Override URL` | `https://s3.internal.example` | On‑prem S3 |
| `Use Path Style Access` | `true` | On‑prem S3 usually needs it |
| `Prefix` | `incoming/2026/` | Only list under this "folder" |
| `Listing Strategy` | `timestamps` (default) / `entities` | `entities` is safer when objects arrive late or with old timestamps |
| `Minimum Object Age` | `30 sec` | Skip objects still being written |
| `Write Object Tags` / `Write User Metadata` | `false` | `true` adds `s3.tag.*` / `s3.user.metadata.*` attributes |
| `Record Writer` | optional | One FlowFile with the whole listing as records |

## 3️⃣ `FetchS3Object` (all nodes)

| Property | Value |
|---|---|
| `Bucket` | `${s3.bucket}` (default) |
| `Object Key` | `${filename}` (default) |
| `Region`, credentials, endpoint, path style | same as `ListS3` |

## 🧹 After reading

S3 has no "move". To avoid re‑processing:
- Rely on `ListS3` state ✅ (it remembers what it listed), **or**
- Delete after processing with `DeleteS3Object`, **or**
- Copy to `processed/` with `CopyS3Object` then delete the original.

## 🏷️ Attributes you get

`s3.bucket`, `filename` (the key), `s3.etag`, `s3.lastModified`, `s3.length`, `s3.storeClass`, `s3.version`, `s3.region`…

## 🔄 Coming from NiFi 1?

- Credentials only via `AWSCredentialsProviderControllerService` (processor‑level access key properties are gone).
- 💡 Handy helpers: `CopyS3Object`, `GetS3ObjectMetadata`, `GetS3ObjectTags`, `TagS3Object`.

## 🧯 Troubleshooting

| Symptom | Fix |
|---|---|
| `UnknownHostException: <bucket>.s3...` | `Use Path Style Access` = `true` |
| `SignatureDoesNotMatch` | Wrong secret key, or wrong region for the endpoint |
| `PKIX path building failed` | Add the S3 CA via `SSL Context Service` |
| Objects listed twice | `ListS3` running on all nodes, set Execution = Primary node |
