# A fresh Thor.Bio website

This is the source of thor.bio, it contains

- a homepage
- a showcase
- a blog page (markdown rendering)

### Usage

Start the project:

```
deno task start
```

This will watch the project directory and restart as necessary.

### Deploying to Google Cloud Run

Deploy directly from source (Cloud Build will automatically pick up the `Dockerfile`):

```bash
gcloud run deploy thor-bio \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GA4_MEASUREMENT_ID=G-XXXXXXXXXX
```

For automatic deploys on push to `main`, connect this GitHub repository in **Cloud Run → Create Service → Continuously deploy from a repository** and select **Dockerfile** as the build type.

[![Made with Fresh](https://fresh.deno.dev/fresh-badge.svg)](https://fresh.deno.dev)
