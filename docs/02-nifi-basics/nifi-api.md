# 🤖 NiFi API

Everything you can do in the NiFi UI, you can also do with the **NiFi REST API**: the UI itself is just a client of it! Use it to automate deployments, start/stop flows from CI, or pull status into your own tools 🛠️.

- 📍 Base URL: `https://<your-nifi-host>/nifi-api`
- 📚 Interactive docs: ☰ ➡️ **Help** ➡️ **REST API**, or `https://<your-nifi-host>/nifi-docs/rest-api`

<!-- TODO(sierra): fill in the NaaS hostname pattern and the supported authentication method for automation (client certificate / service account token). -->

## 🔐 Authentication

On NaaS, automation should authenticate with **`<auth method>`**. Never use a personal account in a script 🙅.

```bash
# Example with a client certificate
curl --cert client.pem --key client.key --cacert ca.pem \
     https://<nifi-host>/nifi-api/flow/about
```

## 🧰 Most useful endpoints

| What | Method & path |
|---|---|
| NiFi version | `GET /flow/about` |
| Cluster summary | `GET /flow/cluster/summary` |
| Status of a process group | `GET /flow/process-groups/{id}/status` |
| Start / stop all in a group | `PUT /flow/process-groups/{id}` with `{"id":"{id}","state":"RUNNING"}` or `"STOPPED"` |
| Enable / disable all services in a group | `PUT /flow/process-groups/{id}/controller-services` with `{"id":"{id}","state":"ENABLED"}` |
| Processor details | `GET /processors/{id}` |
| Start / stop one processor | `PUT /processors/{id}/run-status` |
| Bulletins | `GET /flow/bulletin-board` |
| Queue size of a connection | `GET /flow/connections/{id}/status` *(or the group status)* |
| Prometheus metrics | `GET /flow/metrics/prometheus` |
| Search | `GET /flow/search-results?q=...` |

## 🔁 Revisions: the #1 gotcha

Every component has a **revision** (a version number). To change something you must send the **current** revision, so two people don't overwrite each other.

```bash
# 1. Read the processor to get its revision
curl -s .../nifi-api/processors/$ID | jq '.revision'
# {"clientId": "...", "version": 7}

# 2. Send it back with your change
curl -X PUT .../nifi-api/processors/$ID/run-status \
  -H 'Content-Type: application/json' \
  -d '{"revision":{"version":7},"state":"STOPPED"}'
```

If you get **409 Conflict**, someone changed it in the meantime: read again and retry.

## 💡 Handy endpoints

- Upload a flow definition as a new process group: `POST /process-groups/{id}/process-groups/upload`.
- Download a group as a flow definition: `GET /process-groups/{id}/download`.
- Git registry clients (GitLab, GitHub...) are managed under `/controller/registry-clients`.
- Property names in API calls must match the names shown in the UI exactly (check them with `GET /processors/{id}`).

💡 Prefer **GitLab version control + CI** over hand‑written API scripts for deployments. See [GitLab CI templates](../03-version-control/gitlab-ci-templates.md).
