# Environment variables

Set secrets in Coolify's environment/secret settings. Do not commit secret values.

## Required for production startup

| Variable | Expected value |
| --- | --- |
| `NEON_DATABASE_URL` | Full PostgreSQL connection URI for the intended Neon database, including its credentials and TLS parameters. The application intentionally ignores `DATABASE_URL` so an old Replit connection cannot be selected accidentally. |
| `PUBLIC_BASE_URL` | Public HTTPS origin for this deployment, such as `https://app.example.com`. Set the domain on Traefik/Coolify as well. |

## Set by the container

| Variable | Expected value |
| --- | --- |
| `NODE_ENV` | Set to `production` by the image start command. |
| `PORT` | Internal HTTP port; defaults to `5000`. Coolify/Traefik should route to this port. The server binds to `0.0.0.0`. |

## Optional AI provider keys

The server starts without these keys. A key is needed only when users select that provider; missing keys cause that provider's request to return an error.

| Variable | Used for |
| --- | --- |
| `OPENAI_API_KEY` | OpenAI-powered model requests. |
| `ANTHROPIC_API_KEY` | Anthropic-powered model requests and the R1 diagnostic runner. |
| `XAI_API_KEY` | xAI/Grok-powered model requests. |
| `DEEPSEEK_API_KEY` | DeepSeek-powered model requests. |

## Optional diagnostics and demo controls

| Variable | Default | Used for |
| --- | --- | --- |
| `R1_LIVE_VIEW_PORT` | `7777` | Port assigned to the R1 live-view server. |
| `PUBLIC_BASE_URL` | `http://localhost:5000` in development | Required in production; also passed to diagnostic and demo browser tools. |
| `PLAYWRIGHT_BROWSERS_PATH` | `/ms-playwright` | Set in the image so Playwright uses its preinstalled Chromium build. |
| `HEADLESS` | Set to `true` for app-started runs | Run browser tools without a visible browser window. When running R1 manually, unset defaults to headed mode; the demo recorder defaults to headless mode. |
| `LIVE_VIEW_PORT` | `7777` | R1 runner live-view port when running the tool directly. |
| `TYPE_DELAY_MS` | `15` | R1 input typing delay in milliseconds. |
| `SKIP_FUNCTIONS` | empty | Comma-separated R1 function IDs to skip. |
| `F10_BATCH_DOMAINS` | `5` | Number of domains in R1 F10 batch tests. |
| `F10_BATCH_TIMEOUT_MS` | `600000` | R1 F10 batch timeout in milliseconds. |
| `ANTHROPIC_MODEL` | `claude-opus-4-7` | Model used by the R1 diagnostic runner. |
| `SCENES` | `f1,f3,f10` | Comma-separated scenes for the demo-video tool. |
| `TYPE_DELAY` | `25` | Demo-video input typing delay in milliseconds. |
| `DEMO_MODEL` | `Zhi 2` | Model selected by the demo-video tool. |

## Not used by this application

- `DATABASE_URL` is deliberately not read; use `NEON_DATABASE_URL` for the new Neon database.
- `SESSION_SECRET` is not required because the application has no login or session middleware.
- `PUPPETEER_SKIP_DOWNLOAD` is not needed; this project uses Playwright, not Puppeteer.
