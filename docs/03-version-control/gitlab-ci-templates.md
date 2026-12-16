# 🤖 GitLab CI templates reference

Since your flows live in GitLab as JSON, you can run **CI pipelines** on them: validate, check NiFi 2 compatibility, and even deploy 🚀.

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

## ✅ Example job: NiFi 2 compatibility check

This job fails the pipeline if any flow uses a component that was **removed in NiFi 2** 🛑. Great to run before your migration!

```yaml
nifi2-compat-check:
  stage: test
  image: alpine:3.20
  before_script:
    - apk add --no-cache jq
  script:
    - |
      REMOVED='GetHTTP|PostHTTP|GetJMSQueue|GetJMSTopic|PutJMS|ConsumeKafka_[0-9_]+|ConsumeKafkaRecord_[0-9_]+|PublishKafka_[0-9_]+|PublishKafkaRecord_[0-9_]+|PutElasticsearchHttp|PutElasticsearchHttpRecord|FetchElasticsearchHttp|QueryElasticsearchHttp|ScrollElasticsearchHttp|Base64EncodeContent|HashContent|HashAttribute|PutHiveQL|SelectHiveQL|PutHive3Streaming|PutIceberg$|DistributedMapCacheClientService|DistributedMapCacheServer'
      FAIL=0
      for f in $(find "${FLOWS_PATH:-flows}" -name '*.json'); do
        HITS=$(jq -r '.. | objects | select(has("type") and has("bundle")) | .type' "$f" \
               | sed 's/.*\.//' | grep -E "^(${REMOVED})$" | sort -u || true)
        if [ -n "$HITS" ]; then echo "❌ $f uses removed components: $HITS"; FAIL=1; fi
        if grep -q '"Script Engine" *: *"\(python\|ECMAScript\|lua\|ruby\)"' "$f"; then
          echo "❌ $f uses a removed script engine"; FAIL=1; fi
        if jq -e '.. | objects | select(has("variables")) | .variables | length > 0' "$f" >/dev/null 2>&1; then
          echo "⚠️ $f still has variables"; FAIL=1; fi
      done
      [ $FAIL -eq 0 ] && echo "✅ All flows look NiFi 2 compatible"
      exit $FAIL
  rules:
    - changes: ["flows/**/*.json"]
```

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
