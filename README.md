# Salindia Studio

A self-hostable backend service that drives [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) via a **mini LLM agent loop** — no Claude Code / Cursor / Codex IDE required. You talk to it over HTTP; it runs the agent for you and streams progress back.


## What it does

- Accepts a job request: prompt + uploaded source files (PDF/DOCX/etc.).
- Spawns a mini agent loop that:
  1. Loads the PPT Master `SKILL.md` as its system prompt.
  2. Calls tools (read file, write SVG, run `image_search.py`, finalize deck, ...) to drive the pipeline.
  3. Streams every thought, tool call, and tool result as events.
- Stages the produced `.pptx` to `exports/` and exposes a download URL.
- Persists job state, supports cancellation, and dispatches webhook events.

You keep control of which LLM is the brain (OpenAI / Anthropic / Gemini / Kimi), where files live (local disk or S3), and how the client observes progress (REST polling, WebSocket, or webhook — or all three).

## Architecture

```
                     ┌─────────────────────────────────────────┐
   Client  ────────► │ FastAPI (REST + WS + SSE)               │
   (HTTP)            │  - session cookie / X-API-Key auth      │
                     │  - POST /jobs  (multipart upload)       │
                     │  - GET  /jobs/{id}  (status + history)  │
                     │  - WS   /jobs/{id}/stream               │
                     │  - GET  /jobs/{id}/events  (SSE)        │
                     │  - POST /jobs/{id}/cancel               │
                     │  - GET  /jobs/{id}/download             │
                     └────────────┬────────────────────────────┘
                                  │
                     ┌────────────▼────────────┐
                     │ JobManager              │  asyncio.Semaphore
                     │  QUEUED→RUNNING→DONE    │  bounds concurrency
                     │  persists to SQLite     │
                     └────────────┬────────────┘
                                  │ per-job Task
                     ┌────────────▼────────────┐
                     │ AgentLoop               │
                     │  - system = SKILL.md    │
                     │  - tool-calling loop    │
                     │  - iteration cap        │
                     └──┬─────────┬────────────┘
                        │         │
              ┌─────────▼─┐   ┌───▼───────────────┐
              │ LLM       │   │ ToolRegistry      │
              │ abstract  │   │  read_skill_md    │
              │ (4 impls) │   │  read/write_file  │
              └───────────┘   │  run_pptmaster_*  │
                              │  http_get         │
                              │  finalize_deck    │
                              │  progress         │
                              └───────┬───────────┘
                                      │ subprocess
                              ┌───────▼───────────┐
                              │ PPT Master repo   │  (auto-cloned)
                              │  projects/<id>/   │
                              │  exports/*.pptx   │
                              └───────────────────┘
                                      │
                              ┌───────▼───────────┐
                              │ StorageBackend    │  local | S3
                              └───────────────────┘
```

A single `EventBus` fans every event to three sinks simultaneously:
- the **persisted event log** (REST `GET /jobs/{id}` reads it),
- any **WebSocket subscriber** (`/jobs/{id}/stream`),
- the optional **webhook dispatcher** (POSTs to your URL, HMAC-signed).

## Quick start (Docker Compose)

```bash
git clone <this-repo> ppt-master-service
cd ppt-master-service
cp .env.example .env
# Edit .env:
#   - set ADMIN_USERNAME / ADMIN_PASSWORD (the first admin account)
#   - set API_KEYS to a strong random string for script/MCP access
#   - set LLM_PROVIDER and the matching API key
#   - leave PPTMASTER_AUTO_SETUP=true so the container clones the repo
docker compose up -d
curl http://localhost:8000/health
```

First boot will clone the PPT Master repo and `pip install` its requirements (takes ~2 min). Health check `start_period` is 120s to accommodate this.

## Quick start (without Docker)

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# edit .env as above
# Pre-clone the repo so the runtime finds SKILL.md:
git clone --depth 1 https://github.com/hugohe3/ppt-master.git /opt/ppt-master
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## Configuration

All settings live in `.env` (see `.env.example`). The most important:

| Var | Purpose |
|---|---|
| `API_KEYS` | Comma-separated valid service keys for scripts/MCP (sent as `X-API-Key`). The web UI uses login instead. |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | Initial admin account, created on first boot when no admin exists. Change the password. |
| `SESSION_COOKIE_NAME` | Name of the login session cookie (default `pptm_session`). |
| `SESSION_TTL_HOURS` | Login session lifetime (default 168 = 7 days). |
| `SESSION_COOKIE_SECURE` | Set `true` behind HTTPS so the session cookie is `Secure`. |
| `LLM_PROVIDER` | `openai` \| `anthropic` \| `gemini` \| `kimi` \| `azure` \| `custom`. |
| `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` / `GEMINI_API_KEY` / `KIMI_API_KEY` | The corresponding SDK key. |
| `CUSTOM_BASE_URL` / `LLM_MODEL_CUSTOM` / `CUSTOM_API_KEY` | Enable the **custom** provider for any OpenAI-compatible endpoint (key optional for local servers). `CUSTOM_LABEL` renames it in the UI. |
| `LLM_MAX_ITERATIONS` | Hard cap on agent turns (default 40). Bounding cost. |
| `MAX_CONCURRENT_JOBS` | In-process semaphore bound (default 2). |
| `MAX_JOB_TIMEOUT_SECONDS` | Per-job wall-clock cap (default 1800). |
| `STORAGE_BACKEND` | `local` \| `s3`. |
| `STORAGE_LOCAL_ROOT` | Where uploads/exports live (default `/data`). |
| `DATABASE_PATH` | SQLite file for users + job history (default `<STORAGE_LOCAL_ROOT>/studio.db`). |
| `STORAGE_S3_BUCKET` / `STORAGE_S3_PREFIX` / `STORAGE_S3_REGION` | S3 backend config. |
| `PPTMASTER_AUTO_SETUP` | Clone repo + install its deps on boot. |
| `PPTMASTER_REPO_DIR` | Where the upstream repo lives (default `/opt/ppt-master`). |
| `ALLOWED_ROUTES` | Subset of `create,edit,template,postprocess` this instance accepts. |
| `WEBHOOK_DEFAULT_URL` / `WEBHOOK_SECRET` | Default webhook target + HMAC secret. |
| `MCP_ENABLED` | Expose the MCP server. Callers need a key from `API_KEYS`. |
| `MCP_PATH` | Path the MCP endpoint is mounted at (default `/mcp`). |
| `MCP_ALLOWED_HOSTS` | Comma-separated `Host` values the MCP endpoint accepts (anti DNS-rebinding). Empty = no filtering; set it when serving behind a domain. |

## Authentication

The web UI signs in with a username + password and keeps an HttpOnly session
cookie. Accounts and job history are stored in a SQLite database
(`<STORAGE_LOCAL_ROOT>/studio.db`, or `DATABASE_PATH`) using only the Python
standard library — no database server needed. Passwords are PBKDF2-hashed.

The first admin is seeded from `ADMIN_USERNAME` / `ADMIN_PASSWORD` on startup
whenever no admin account exists. Defaults are `admin` / `changeme-admin`
(change them before exposing the service). To restore that default admin,
delete every admin account (or the whole database) and restart the service —
`ensure_admin()` re-creates it from the environment.

Programmatic clients can keep using a key from `API_KEYS` as
`X-API-Key: <key>` (or `Authorization: Bearer <key>`), which grants admin-level
access.

### Auth endpoints

| Endpoint | Purpose |
|---|---|
| `POST /auth/login` | `{"username","password"}` → sets the session cookie. |
| `POST /auth/logout` | Clears the session. |
| `GET /auth/me` | The signed-in user (`{id, username, role}`). |

### User management (admin only)

| Endpoint | Purpose |
|---|---|
| `GET /users` | List users. |
| `POST /users` | `{"username","password","role"}` → create. |
| `PATCH /users/{id}` | `{"password"?, "role"?}` → update. |
| `DELETE /users/{id}` | Remove a user (not yourself, not the last admin). |

## API

All endpoints except `/health`, `/auth/login`, and the preview/export routes
require either the session cookie or `X-API-Key: <key>` (WebSocket uses
`?api_key=<key>` for scripts).

### Create a job (file upload)

```bash
curl -X POST http://localhost:8000/jobs \
  -H "X-API-Key: $KEY" \
  -F "prompt=Create a 10-slide PPT from this report" \
  -F "route=create" \
  -F "files=@/path/to/report.pdf"
```

Response:
```json
{ "job_id": "a1b2c3...", "status": "queued", "sources": ["a1b2c3.../sources/report.pdf"] }
```

### Create a job (JSON, sources already in storage)

```bash
curl -X POST http://localhost:8000/jobs/json \
  -H "X-API-Key: $KEY" -H "Content-Type: application/json" \
  -d '{"prompt":"Create a PPT from sources/x.pdf","route":"create","sources":["abc/sources/x.pdf"]}'
```

### Poll status

```bash
curl http://localhost:8000/jobs/$JOB_ID -H "X-API-Key: $KEY"
```

Includes `status`, `usage`, `export_path`, and full `events` history.

### Stream live events (WebSocket)

```javascript
const ws = new WebSocket(`ws://localhost:8000/jobs/${jobId}/stream?api_key=${KEY}`);
ws.onmessage = (e) => console.log(JSON.parse(e.data));
// Each frame: { job_id, type, timestamp, data }
// Terminal types: job.completed | job.failed | job.cancelled
```

### Stream live events (SSE — REST-friendly)

```bash
curl -N http://localhost:8000/jobs/$JOB_ID/events -H "X-API-Key: $KEY"
```

### Webhook

Pass `webhook_url` (and optionally `webhook_secret`) when creating a job. The service POSTs each event to your URL with `X-PPTMaster-Signature: sha256=<hmac>` header. Body is the event JSON. Retry: 3 attempts with exponential backoff. Terminal events end the dispatch loop.

### Download the deck

```bash
curl -o deck.pptx http://localhost:8000/jobs/$JOB_ID/download -H "X-API-Key: $KEY"
```

### Cancel

```bash
curl -X POST http://localhost:8000/jobs/$JOB_ID/cancel -H "X-API-Key: $KEY"
```

Sets a stop flag the agent loop checks between iterations (cancellation is cooperative, not preemptive).

## MCP server

Salindia Studio also speaks the **Model Context Protocol (MCP)** over **streamable HTTP**, so any MCP-capable agent (Claude Code, Cursor, Windsurf, a custom SDK-based agent, etc.) can drive deck generation directly — no REST client code required.

The implementation is `app/mcp_server.py` (a `FastMCP` instance named `salindia-studio`), mounted by `app/main.py`:

- **Endpoint:** `http://<host>:8000/mcp` (configurable via `MCP_PATH`, default `/mcp`).
- **Transport:** Streamable HTTP, **stateless** — every call is independent, no session id needed.
- **Auth:** every request must carry a key from `API_KEYS`, sent as `X-API-Key: <key>` or `Authorization: Bearer <key>`. Missing/invalid keys get `401` from `MCPAuthMiddleware` (`app/api/auth.py`) before the MCP app is reached.
- **Toggle:** `MCP_ENABLED=false` disables it; `true` exposes the endpoint.

MCP is not a separate process: it shares the same `JobManager`, event bus, storage and LLM providers as the REST API, so jobs created over MCP appear in `GET /jobs` and the web UI, and vice versa.

### Exposed tools

All tools mirror the REST endpoints:

| MCP tool | REST equivalent | Inputs | What it does |
|---|---|---|---|
| `create_deck_job` | `POST /jobs` | `prompt` (required), `route` (`create`/`edit`/`template`/`postprocess`, default `create`), `sources` (storage paths), `files` (`[{"filename","content_base64"}]`), `provider_override`, `webhook_url`, `options` | Starts a job and returns immediately with `job_id` |
| `get_job` | `GET /jobs/{id}` | `job_id`, `include_events` (default `false`), `event_limit` (default `50`) | Status + usage, optionally the event-log tail |
| `list_jobs` | `GET /jobs` | `limit` (default `20`) | Recent jobs, newest last |
| `cancel_job` | `POST /jobs/{id}/cancel` | `job_id` | Cooperative cancel (stops between agent iterations) |
| `retry_job` | `POST /jobs/{id}/retry` | `job_id`, `mode` (`retry`/`continue`) | Re-run a failed/cancelled job; `continue` resumes the partial workdir |

### Exposed resource

`salindia://jobs/{job_id}/deck` — the finished `.pptx` as a binary blob (`application/vnd.openxmlformats-officedocument.presentationml.presentation`). Only available once the job is `completed`.

### Typical agent flow

1. `create_deck_job(prompt="...")` → `{ "job_id": "..." }`
2. Poll `get_job(job_id, include_events=true)` until `status` is `completed` (or `failed`/`cancelled`).
3. Read resource `salindia://jobs/{job_id}/deck` and save the bytes.

### Connect a client

The **Connect via MCP** dialog in the web UI shows a ready-to-paste snippet. Add it to your client's MCP config (Claude Code project `.mcp.json`, Cursor `.cursor/mcp.json`, etc.):

```json
{
  "mcpServers": {
    "salindia": {
      "type": "http",
      "url": "http://localhost:8000/mcp",
      "headers": { "X-API-Key": "<your service API key>" }
    }
  }
}
```

Claude Code equivalent:

```bash
claude mcp add --transport http salindia http://localhost:8000/mcp --header "X-API-Key: <key>"
```

Behind a domain, set `MCP_ALLOWED_HOSTS` to the host(s) clients use (comma-separated) so the SDK's DNS-rebinding guard accepts them, and use `https://` in the `url`.

### Use it from a custom agent (Python SDK)

Any program can act as an MCP client with the official `mcp` SDK:

```python
import asyncio, base64, pathlib
from mcp import ClientSession
from mcp.client.streamable_http import streamablehttp_client

URL, KEY = "http://localhost:8000/mcp", "<your service API key>"

async def main():
    async with streamablehttp_client(URL, headers={"X-API-Key": KEY}) as (read, write, _):
        async with ClientSession(read, write) as session:
            await session.initialize()
            print([t.name for t in (await session.list_tools()).tools])

            res = await session.call_tool("create_deck_job",
                                          {"prompt": "8-slide deck on the Q3 report"})
            job_id = res.structuredContent["job_id"]

            while True:
                status = (await session.call_tool("get_job", {"job_id": job_id})).structuredContent["status"]
                if status in ("completed", "failed", "cancelled"):
                    break
                await asyncio.sleep(5)

            if status == "completed":
                deck = await session.read_resource(f"salindia://jobs/{job_id}/deck")
                pathlib.Path(f"{job_id}.pptx").write_bytes(base64.b64decode(deck.contents[0].blob))

asyncio.run(main())
```

For existing frameworks (LangChain, LlamaIndex, OpenAI Agents SDK, …), use their HTTP-MCP connector with the same URL and `X-API-Key` header.

### Notes & limits

- All valid API keys see all jobs (no per-key scoping yet), same as the REST API.
- Jobs are bounded by `MAX_CONCURRENT_JOBS`, `MAX_JOB_TIMEOUT_SECONDS`; `create_deck_job` returns a tool error if `route` is not in `ALLOWED_ROUTES`.
- Inline `files` are base64 in the payload — keep under `MAX_SOURCE_SIZE_MB`. For large sources, upload via REST first and pass the storage path in `sources`.
- `tests/test_smoke.py` asserts the MCP endpoint enforces auth and lists its tools/resource template.

## How the agent drives PPT Master

The agent loop exposes these tools to the LLM:

| Tool | Purpose |
|---|---|
| `read_skill_md` | Load `SKILL.md` workflow rules into context. |
| `read_skill_file` | Read `workflows/`, `references/`, `templates/`, `scripts/docs/` files from the local PPT Master checkout. |
| `list_skill_dir` | List directories in the local PPT Master checkout. |
| `list_project_files` | List user-uploaded sources. |
| `read_file` | Read text/PDF/DOCX from the workdir (returns extracted text). |
| `write_file` | Write SVG / notes / manifest into the workdir. |
| `list_dir` | Inspect the workdir. |
| `run_pptmaster_script` | Run `image_gen.py` / `image_search.py` / `update_repo.py` in a subprocess. |
| `generate_image` | Generate an image from a prompt via the configured backend (`IMAGE_BACKEND`). |
| `http_get` | Fetch an image URL (≤10MB) into the workdir. |
| `progress` | Emit a client-visible progress message (stage, percent, message). |
| `finalize_deck` | Stage the produced `.pptx` to `exports/` and end the job. |

Each job gets a private sandbox at `<repo>/projects/<job_id>/` with a `sources/` subdir. The LLM cannot escape this sandbox (path traversal is rejected).

The system prompt is `SKILL.md + a short operating preamble` that constrains the model to: call `read_skill_md` first, use tools (never direct file writes), emit progress regularly, and call `finalize_deck` when done.

## LLM provider notes

- **Anthropic Claude** (recommended): native content-block tool calling, matches PPT Master's intended design.
- **OpenAI / Kimi**: OpenAI-compatible; Kimi uses `https://api.moonshot.cn/v1` and a 128K–1M context model.
- **Gemini**: 1M+ context, ideal for long source documents.
- **Custom (OpenAI-compatible)**: point `CUSTOM_BASE_URL` + `LLM_MODEL_CUSTOM` at any endpoint speaking the OpenAI Chat Completions API (Groq, OpenRouter, Together, vLLM, Ollama, LM Studio, DeepSeek, your own gateway). Set `CUSTOM_API_KEY` if the endpoint needs auth; `CUSTOM_LABEL` renames it in the web UI.
- Switch at runtime via `LLM_PROVIDER` env var, or per-job via `provider_override` in the JSON request body.
- Admins can also manage models from **Models** in the web UI: add or remove any number of model names per provider and pick the default one. Those choices are stored in the service database and override the env values (which remain the fallback), so no `.env` edit or restart is needed.

The provider abstraction (`app/llm/base.py`) normalizes every provider's response into the same shape (`LLMContent[]` with `text` and `tool_use` blocks), so the agent loop is provider-agnostic.

## Image generation backends

The agent's `generate_image` tool uses `IMAGE_BACKEND` to pick a backend (`app/images/`):

- **openai** — `OPENAI_API_KEY` + `IMAGE_MODEL_OPENAI` (default `gpt-image-1`).
- **azure** — `AZURE_API_KEY` + `AZURE_ENDPOINT` + `AZURE_API_VERSION`, `IMAGE_MODEL_AZURE` = image deployment name.
- **gemini** — `GEMINI_API_KEY` + `IMAGE_MODEL_GEMINI` (Imagen, e.g. `imagen-3.0-generate-002`).
- **qwen** — `QWEN_API_KEY` + `IMAGE_MODEL_QWEN` + `QWEN_BASE_URL` (DashScope compatible-mode).

The default backend and its model names can also be managed from **Models** in the admin web UI — add or remove model names freely and pick the default one, overriding the `IMAGE_*` env values without a restart.

`IMAGE_SIZE` sets the default output size. Generated files are saved under the job workdir (default `images/<slug>.png`).

## Storage backends

- **local** (default): files under `STORAGE_LOCAL_ROOT`. The agent's workdir lives under the PPT Master repo's `projects/` tree; uploads are copied into it.
- **s3**: source files and exports live in S3; `make_local_path` downloads to a temp cache so the PPT Master subprocess still gets a real path. Pre-signed URLs available via `public_url()`.

Adding a new backend = implement `StorageBackend` and add a branch in `app/storage/factory.py`.

## Scaling

This is a single-worker, single-process design (the in-process `EventBus` and `asyncio.Semaphore` don't cross process boundaries). For higher throughput:

1. Run N replicas behind a load balancer.
2. Switch `STORAGE_BACKEND=s3`.
3. Replace `EventBus` with Redis pub/sub (the interface is already narrow — `subscribe` / `publish` / `get_log`).
4. Replace the in-process `asyncio.Semaphore` with a Redis-based distributed lock.

The agent loop, tool registry, LLM abstraction, and storage abstraction are all unchanged by that migration.

## Limitations & honest notes

- **Quality is the model's ceiling.** PPT Master only owns the workflow; the LLM does the analysis and per-page design. A weak model produces a weak deck — that's not a service bug. (See the upstream `harness + model = agent` framing.)
- **Cost is real.** Page-by-page design + tool calling is token-heavy. `LLM_MAX_ITERATIONS` and `MAX_JOB_TIMEOUT_SECONDS` bound it but don't make it cheap.
- **The pipeline does not (yet) include a built-in DrawingML/SVG→PPTX exporter.** The `finalize_deck` tool stages whatever `.pptx` the agent produces (via `python-pptx` in its tool calls). If you want full parity with the upstream SVG-rendering pipeline, that logic would live in a new tool — the architecture supports adding it without touching the loop.
- **Cancellation is cooperative.** The loop checks the stop flag between iterations, not mid-tool-call.
- **No multi-tenant isolation beyond API key.** All valid keys see all jobs. Add per-key scoping in `JobManager` if you need it.

## Verification

Smoke tests (no LLM calls, no API keys needed):

```bash
python tests/test_smoke.py
```

Checks: imports clean, `/health` responds, API key auth enforced, route validation works, and the MCP endpoint enforces auth, lists its tools/resource template, and reports tool errors.

## Project layout

```
app/
  config.py            # pydantic-settings
  events.py            # EventBus + Event types (REST/WS/webhook share this)
  webhooks.py          # HMAC-signed webhook dispatcher with retries
  storage/             # base + local + s3 + factory
  llm/                 # base + openai(+kimi) + anthropic + gemini + factory
  agent/
    tools.py           # tool registry + 9 concrete tools
    loop.py            # orchestration loop with iteration cap
  jobs/
    manager.py         # asyncio job state machine + persistence
  pptmaster/
    runtime.py         # auto-clone + deps + path helpers
  api/
    auth.py            # X-API-Key header + WS query param + MCP middleware
    routes.py          # REST + WS + SSE
  mcp_server.py        # MCP server (FastMCP tools + deck resource)
  main.py              # FastAPI app + lifespan
tests/test_smoke.py
Dockerfile
docker-compose.yml
requirements.txt
.env.example
```

## License

This service wrapper is your own (do what you want with it). The upstream [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) retains its own license — check the repo.
