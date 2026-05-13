# Password & JWT Secret Generator

A privacy-friendly Vue app for generating passwords, PINs, and JWT signing secrets locally in the browser.

## Features

- Random password generator
- Memorable password generator
- PIN generator
- Password strength tester
- JWT secret generator
- Netlify-ready deployment

## Security Notes

Generated passwords and secrets are created locally in the browser using `crypto.getRandomValues()`.

The app does not store, log, or send generated secrets anywhere. The Netlify health function is only for deployment validation and is not used for secret generation.

## Development

```bash
npm install
npm run dev
```

## Test

```bash
npm test
```

## Build

```bash
npm run build
```

## Deploy to Netlify

Connect the repository to Netlify and use:

- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`
