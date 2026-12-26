# Gridline – Newsletter Sign Up

## Local development

Tested with Node.js 24.24.0 and npm 11.21.3.

Run these commands from the project root in order.

```sh
npm ci
npm start
```

Open [localhost:4200](http://localhost:4200). To use another port, run `npm start -- --port 4201`.

## Verification

- `npm test -- --watch=false` runs the unit tests once.
- `npm run build` creates the production build under `dist/`.
