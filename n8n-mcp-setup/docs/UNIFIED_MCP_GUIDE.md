# Unified MCP Agent Configuration

## Overview
The MCP setup has been consolidated from multiple individual services (mcp-crush, mcp-workflow, mcp-ux, mcp-dev, mcp-security, etc.) into a **single, unified MCP service** that accepts a `ROLE` parameter to dynamically select the appropriate system prompt.

## What Changed

### 1. Docker Compose (docker-compose.yml)
- **Removed**: All individual MCP service definitions:
  - `mcp-workflow`
  - `mcp-ux`
  - `mcp-dev`
  - `mcp-security`
  - `mcp-governance`
  - `mcp-pm`
  - `mcp-qa`
  - `mcp-ops`
  - `mcp-writer`
  - `mcp-healing`
  - `mcp-frontend`
  - `mcp-backend`
  - `mcp-dba`
  - `mcp-designer`
  - `mcp-cto`
  - `mcp-data`
  - `mcp-bi`
  - `mcp-ml`
  - `mcp-memecoin-web`

- **Kept**: Single `mcp-crush` service that now serves all roles
- **Updated**: `n8n` service dependencies simplified to only depend on `mcp-crush`
- **Updated**: `mcp-crush` environment removed the hardcoded `ROLE=ARCHITECT` and now includes `MONGO_URI`

### 2. Server Code (server.js)
- **Updated** `GET /` endpoint:
  - Accepts `role` query parameter: `GET /?role=ARCHITECT`
  - Returns available roles in response
  - Defaults to environment `ROLE` or `DEFAULT` if not specified

- **Updated** `POST /run` endpoint:
  - Accepts `role` in request body: `{"role": "DEVELOPER", "prompt": "..."}`
  - Accepts `role` as query parameter: `POST /run?role=DEVELOPER`
  - Priority order: `request_body.role` > `query_param.role` > `env.ROLE` > `DEFAULT`
  - Dynamically loads the correct system prompt based on role

- **Updated** Intelligence Storage:
  - Now stores intelligence for all roles (not just ML_ENGINEER)
  - Records the `effectiveRole` used for each execution

## Available Roles

The system supports 23 different roles with dedicated system prompts:

```
ARCHITECT, BACKEND_ENGINEER, BI_ANALYST, CHIEF_ENGINEER, CODE_REVIEWER,
DATA_ENGINEER, DBA, DEFAULT, DESIGNER, DEVELOPER, DEVOPS_ENGINEER,
FRONTEND_ENGINEER, GOVERNANCE_OFFICER, HEALING_AGENT, MEMECOIN_WEB_DEVELOPER,
ML_ENGINEER, PRODUCT_MANAGER, QA_ENGINEER, SECURITY_AUDITOR, TECHNICAL_WRITER,
UI_UX_SPECIALIST, WORKFLOW_EXPERT
```

Each role has a corresponding system prompt file in `/mcp/mcp-crush/prompts/{ROLE}.txt`

## Usage Examples

### Example 1: Using Query Parameter
```bash
POST http://localhost:3333/run?role=DEVELOPER
Content-Type: application/json

{
  "prompt": "Create a RESTful API endpoint for user authentication"
}
```

### Example 2: Using Request Body
```bash
POST http://localhost:3333/run
Content-Type: application/json

{
  "role": "SECURITY_AUDITOR",
  "prompt": "Review this code for security vulnerabilities",
  "model": "mistralai/devstral-2512:free"
}
```

### Example 3: Check Available Roles
```bash
GET http://localhost:3333/?role=ARCHITECT
```

Response:
```json
{
  "service": "Unified MCP Agent",
  "currentRole": "ARCHITECT",
  "status": "online",
  "endpoints": {
    "run": "POST /run?role=ROLE_NAME",
    "intelligence": "GET /intelligence",
    "status": "GET /?role=ROLE_NAME"
  },
  "availableRoles": [...]
}
```

## Benefits

1. **Simplified Infrastructure**
   - Single container instead of 19+ containers
   - Reduced memory footprint
   - Easier to manage and scale

2. **Flexible Role Selection**
   - Change role per request without restarting services
   - No port mapping conflicts
   - Easier to compose complex workflows

3. **Better Resource Utilization**
   - One database connection instead of many
   - Shared processing resources
   - Faster startup time

4. **Maintained Functionality**
   - All system prompts preserved
   - Intelligence persistence available for all roles
   - MongoDB support for long-term learning

## Environment Variables

The `mcp-crush` service requires:

```env
OPENROUTER_API_KEY=<your-key>
OPENROUTER_BASE_URL=<base-url>
OPENROUTER_MODEL=<model-name>
MONGO_URI=mongodb://${MONGO_USER}:${MONGO_PASSWORD}@mongodb:27017/agent_intelligence?authSource=admin
AWS_ACCESS_KEY_ID=<key>
AWS_SECRET_ACCESS_KEY=<secret>
AWS_DEFAULT_REGION=<region>
LOCALSTACK_ENDPOINT=<endpoint>
```

Note: The `ROLE` environment variable is now optional and only used as a fallback when no role is specified in the request.

## Backwards Compatibility

If you were using specific URLs like `http://mcp-workflow:3333/run`, you can now simply use `http://mcp-crush:3333/run?role=WORKFLOW_EXPERT` or include `"role": "WORKFLOW_EXPERT"` in the request body.

## System Prompts Location

All system prompts are stored in `/mcp/mcp-crush/prompts/`:

```
prompts/
├── ARCHITECT.txt
├── BACKEND_ENGINEER.txt
├── BI_ANALYST.txt
├── CHIEF_ENGINEER.txt
├── CODE_REVIEWER.txt
├── DATA_ENGINEER.txt
├── DBA.txt
├── DEFAULT.txt
├── DESIGNER.txt
├── DEVELOPER.txt
├── DEVOPS_ENGINEER.txt
├── FRONTEND_ENGINEER.txt
├── GOVERNANCE_OFFICER.txt
├── HEALING_AGENT.txt
├── MEMECOIN_WEB_DEVELOPER.txt
├── ML_ENGINEER.txt
├── PRODUCT_MANAGER.txt
├── QA_ENGINEER.txt
├── SECURITY_AUDITOR.txt
├── TECHNICAL_WRITER.txt
├── UI_UX_SPECIALIST.txt
└── WORKFLOW_EXPERT.txt
```

## Migration Notes

If you have workflows or configurations that reference specific MCP service names:

- `mcp-crush` → `mcp-crush` (unchanged)
- `mcp-workflow:3333` → `mcp-crush:3333?role=WORKFLOW_EXPERT`
- `mcp-developer` → `mcp-crush:3333?role=DEVELOPER`
- `mcp-security` → `mcp-crush:3333?role=SECURITY_AUDITOR`
- etc.

Update your n8n workflows to pass the `role` parameter along with your requests.
