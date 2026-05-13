# Client-side secret generation

Generated passwords, PINs, and JWT secrets are created only in the browser using `crypto.getRandomValues()`, and are never sent to Netlify Functions or any other API. Netlify Functions are limited to deployment validation, such as a health check, because the app prioritizes privacy, simple static deployment, and avoiding server-side handling of credential-like values over server-side generation or auditing.
