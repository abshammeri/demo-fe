# demo-fe

A small React app for testing deployment tools. It shows its own version and commit, and the version, commit and
database of the [demo-be](https://github.com/abshammeri/demo-be) backend it is connected to.

## Deploy
Build the `Dockerfile`, or use the image that GitHub Actions publishes for every branch and `v*` tag:
`ghcr.io/abshammeri/demo-fe:<branch or tag>`. The image is private, so the server needs a registry login.

- Port: `80`
- Health check: `/health`
- `API_URL`: the public address of demo-be, such as `https://api.example.com`. Read at start, so no rebuild is needed.
- Optional build argument `SOURCE_COMMIT`: the commit to show on the page.

## Run on your computer
    npm install
    npm run dev          # expects demo-be on http://localhost:8000, see public/config.js

## Versions to test with
`v1.0.0` is blue and `v1.1.0` is green. `v1.2.0` is purple and shows the backend's file storage. `develop` is orange. `v1.3.0` is teal.
