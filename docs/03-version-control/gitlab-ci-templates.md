# 🤖 GitLab CI templates reference

Since your flows live in GitLab as JSON, you can run **CI pipelines** on them: validate them, enforce your team's rules, and even deploy 🚀.

<!-- TODO(sierra): replace with the team's real shared CI templates (include paths, variables, runner tags) from the NiFi 1 "GitLab CI Templates Reference" page. The jobs below are working examples that customers can use today. -->

## 🧩 Using the shared templates

```yaml
# .gitlab-ci.yml in your nifi-flows project
include:
  - project: '<sierra-group>/nifi-ci-templates'
    ref: main
    file: '/templates/nifi2-flows.yml'

variables:
  FLOWS_PATH: "flows"
```

## ✅ Example job: flow lint

This job checks every flow in the repo against a few **good‑practice rules** and fails the merge request if one is broken 🛑:

| Rule | Why |
|---|---|
| ❌ No processor auto‑terminates `failure` | Failed data would silently disappear |
| ⚠️ Processors have a real name, not their type (`Extract order id`, not `EvaluateJsonPath`) | Readable bulletins, provenance and metrics |
| ⚠️ The top process group uses a parameter context | No hard‑coded environment values |

```yaml
flow-lint:
  stage: test
  image: alpine:3.20
  before_script:
    - apk add --no-cache jq
  script:
    - |
      FAIL=0
      for f in $(find "${FLOWS_PATH:-flows}" -name '*.json'); do
        # 1. failure must never be auto-terminated
        HITS=$(jq -r '.. | objects | select(has("autoTerminatedRelationships") and has("type"))
                      | select(.autoTerminatedRelationships | index("failure")) | .name' "$f")
        if [ -n "$HITS" ]; then echo "❌ $f auto-terminates 'failure' on: $HITS"; FAIL=1; fi
        # 2. processors should have a meaningful name, not their type
        UNNAMED=$(jq -r '.. | objects | select(.componentType? == "PROCESSOR")
                         | select(.name == (.type | split(".") | last)) | .name' "$f")
        if [ -n "$UNNAMED" ]; then echo "⚠️ $f has processors still named after their type: $UNNAMED"; FAIL=1; fi
        # 3. the top group should use a parameter context
        if [ "$(jq -r '.flowContents.parameterContextName // ""' "$f")" = "" ]; then
          echo "⚠️ $f has no parameter context on its top group"; FAIL=1; fi
      done
      [ $FAIL -eq 0 ] && echo "✅ All flows passed the lint"
      exit $FAIL
  rules:
    - changes: ["flows/**/*.json"]
```

✅ Tested against real NiFi 2.13 flow definitions. Add your own rules the same way: a `jq` query over the flow JSON.

## ✅ Example job: valid JSON

```yaml
validate-json:
  stage: test
  image: alpine:3.20
  before_script: [ "apk add --no-cache jq" ]
  script:
    - find flows -name '*.json' -print0 | xargs -0 -n1 jq empty
```

## 🚀 Deploying from CI

You can promote a flow to TEST/PROD from CI with the [NiFi REST API](../02-nifi-basics/nifi-api.md): find the process group, then call **change version** (`POST /versions/update-requests/process-groups/{id}`) with the target version.

<!-- TODO(sierra): document whether CI-based deployment to NaaS is supported and which credentials/service account to use. -->

> ⚠️ Keep tokens in **masked, protected CI variables**, never in the repo 🔐.
