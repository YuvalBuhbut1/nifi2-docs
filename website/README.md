# 🌐 The docs website (Docusaurus)

This folder turns the Markdown in [`../docs`](../docs) into a searchable website with a sidebar, dark mode and rendered Mermaid diagrams. The Markdown stays plain `.md`, so it still reads nicely on GitLab.

- The sidebar is built automatically from the table of contents in the [root README](../README.md). Add a page there and it shows up on the site in the same place.
- Broken links and images fail the build, so a green build means every link works ✅.

## ▶️ Run it locally

Needs Node.js 20+.

```bash
cd website
npm ci
npm start          # live preview on http://localhost:3000
npm run build      # static site in website/build
npm run serve      # serve the built site
```

## 📦 Offline bundle (open from disk, no server)

```bash
HASH_ROUTER=1 npm run build -- --out-dir build-offline
# open build-offline/index.html in a browser
```

The offline bundle has no full-text search (the search plugin needs one HTML file per page).

## 🚀 Publish on GitLab Pages

<!-- TODO(sierra): adjust the image/proxy to what your GitLab runners use. -->

```yaml
pages:
  image: node:20
  script:
    - cd website
    - npm ci
    - BASE_URL="/${CI_PROJECT_NAME}/" SITE_URL="${CI_PAGES_URL%/${CI_PROJECT_NAME}}" npm run build
    - mv build ../public
  artifacts:
    paths: [public]
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
```

Set `SITE_URL` / `BASE_URL` to wherever the site is served (`BASE_URL` must start and end with `/`).
