# MCP System Prompts Implementation Guide

## Overview

The Unified MCP Agent now fully implements dynamic system prompt loading from the `prompts/` folder. Each role has a dedicated system prompt file that guides the AI model's behavior and expertise.

## System Prompts Structure

### Location
All system prompts are stored in: `/mcp/mcp-crush/prompts/`

### File Format
- **Naming Convention**: `{ROLE_NAME}.txt`
- **Content**: Text-based system prompts designed for specific roles
- **Total**: 23 different role-specific prompts

### Available Roles & Prompts

| Role | File | Focus Area |
|------|------|-----------|
| ARCHITECT | ARCHITECT.txt | Enterprise architecture, system design |
| BACKEND_ENGINEER | BACKEND_ENGINEER.txt | Backend development, APIs, databases |
| BI_ANALYST | BI_ANALYST.txt | Business intelligence, data analysis |
| CHIEF_ENGINEER | CHIEF_ENGINEER.txt | Technical strategy, leadership |
| CODE_REVIEWER | CODE_REVIEWER.txt | Code quality, best practices |
| DATA_ENGINEER | DATA_ENGINEER.txt | Data pipelines, ETL, data infrastructure |
| DBA | DBA.txt | Database optimization, management |
| DEFAULT | DEFAULT.txt | General purpose assistant |
| DESIGNER | DESIGNER.txt | Visual design, UI/UX |
| DEVELOPER | DEVELOPER.txt | General software development |
| DEVOPS_ENGINEER | DEVOPS_ENGINEER.txt | DevOps, CI/CD, infrastructure |
| FRONTEND_ENGINEER | FRONTEND_ENGINEER.txt | Frontend development, web UI |
| GOVERNANCE_OFFICER | GOVERNANCE_OFFICER.txt | Compliance, governance, regulations |
| HEALING_AGENT | HEALING_AGENT.txt | System diagnostics, health checks |
| MEMECOIN_WEB_DEVELOPER | MEMECOIN_WEB_DEVELOPER.txt | Memecoin website development |
| ML_ENGINEER | ML_ENGINEER.txt | Machine learning, AI models |
| PRODUCT_MANAGER | PRODUCT_MANAGER.txt | Product strategy, roadmap |
| QA_ENGINEER | QA_ENGINEER.txt | Quality assurance, testing |
| SECURITY_AUDITOR | SECURITY_AUDITOR.txt | Security, vulnerability assessment |
| TECHNICAL_WRITER | TECHNICAL_WRITER.txt | Technical documentation |
| UI_UX_SPECIALIST | UI_UX_SPECIALIST.txt | User experience design |
| WORKFLOW_EXPERT | WORKFLOW_EXPERT.txt | Workflow automation, optimization |

## How System Prompts Work

### Prompt Loading Process

1. **Initialization**: On MCP service startup, all prompts from the `prompts/` folder are automatically discovered
2. **Caching**: Available roles are cached in memory (`AVAILABLE_ROLES` array)
3. **Request Processing**: When a request arrives with a role, the corresponding prompt is loaded
4. **Fallback**: If a role file doesn't exist, the DEFAULT.txt prompt is used

### Code Implementation

**Prompt Directory Setup** (server.js):
```javascript
const PROMPT_DIR = path.join(__dirname, 'prompts');

function getAvailableRoles() {
    if (!fs.existsSync(PROMPT_DIR)) return ['DEFAULT'];
    
    const files = fs.readdirSync(PROMPT_DIR);
    const roles = files
        .filter(file => file.endsWith('.txt'))
        .map(file => file.replace('.txt', ''))
        .sort();
    
    return roles;
}

const AVAILABLE_ROLES = getAvailableRoles();
```

**System Prompt Retrieval** (server.js):
```javascript
function getSystemPrompt(role) {
    const roleFile = path.join(PROMPT_DIR, `${role}.txt`);
    if (fs.existsSync(roleFile)) {
        return fs.readFileSync(roleFile, 'utf8').trim();
    }
    
    // Fallback to DEFAULT
    const defaultFile = path.join(PROMPT_DIR, 'DEFAULT.txt');
    if (fs.existsSync(defaultFile)) {
        return fs.readFileSync(defaultFile, 'utf8').trim();
    }
    
    // Last resort fallback
    return "You are a Senior Full Stack Engineer focused on building production-ready applications.";
}
```

## API Endpoints for System Prompts

### 1. Get Service Status & Available Roles
```bash
GET /
GET /?role=DEVELOPER
```

**Response**:
```json
{
  "service": "Unified MCP Agent",
  "currentRole": "DEVELOPER",
  "status": "online",
  "promptsDir": "/app/prompts",
  "promptsLoaded": 23,
  "endpoints": {
    "run": "POST /run?role=ROLE_NAME",
    "prompts": "GET /prompts",
    "prompt": "GET /prompt/:role",
    "intelligence": "GET /intelligence",
    "status": "GET /?role=ROLE_NAME"
  },
  "availableRoles": [
    "ARCHITECT", "BACKEND_ENGINEER", ..., "WORKFLOW_EXPERT"
  ]
}
```

### 2. List All System Prompts
```bash
GET /prompts
```

**Response**:
```json
{
  "total": 23,
  "prompts": {
    "ARCHITECT": {
      "name": "ARCHITECT",
      "length": 1245,
      "preview": "You are a Distinguished Polyglot Software Architect...",
      "path": "/app/prompts/ARCHITECT.txt"
    },
    "BACKEND_ENGINEER": {
      "name": "BACKEND_ENGINEER",
      "length": 890,
      "preview": "You are a Senior Polyglot Software Engineer...",
      "path": "/app/prompts/BACKEND_ENGINEER.txt"
    },
    ...
  }
}
```

### 3. Get Specific System Prompt
```bash
GET /prompt/:role
GET /prompt/ARCHITECT
GET /prompt/SECURITY_AUDITOR
```

**Response**:
```json
{
  "role": "ARCHITECT",
  "systemPrompt": "You are a Distinguished Polyglot Software Architect specializing in Enterprise-Grade, Production-Ready Distributed Systems...",
  "length": 1245
}
```

### 4. Execute with System Prompt
```bash
POST /run?role=DEVELOPER
POST /run (with role in body)
```

**Request Body**:
```json
{
  "role": "DEVELOPER",
  "prompt": "Write a Python function for data validation",
  "model": "mistralai/devstral-2512:free"
}
```

**Response**:
```json
{
  "status": "success",
  "role": "DEVELOPER",
  "output": "Here's a Python function for data validation...",
  "error": "",
  "metadata": {
    "promptUsed": "DEVELOPER",
    "promptLength": 890,
    "modelUsed": "mistralai/devstral-2512:free",
    "systemPromptPreview": "You are a Senior Polyglot Software Engineer specializing..."
  }
}
```

## Usage Examples

### Example 1: Check Available Prompts
```bash
curl http://localhost:3333/ | jq '.availableRoles'

# Output:
# [
#   "ARCHITECT",
#   "BACKEND_ENGINEER",
#   ...
#   "WORKFLOW_EXPERT"
# ]
```

### Example 2: View ARCHITECT System Prompt
```bash
curl http://localhost:3333/prompt/ARCHITECT | jq '.systemPrompt'

# Output: (first 200 chars)
# "You are a Distinguished Polyglot Software Architect specializing in Enterprise-Grade, 
# Production-Ready Distributed Systems..."
```

### Example 3: Get All Prompt Metadata
```bash
curl http://localhost:3333/prompts | jq '.prompts | keys'

# Output:
# [
#   "ARCHITECT",
#   "BACKEND_ENGINEER",
#   "BI_ANALYST",
#   ...
# ]
```

### Example 4: Execute with SECURITY_AUDITOR Prompt
```bash
curl -X POST http://localhost:3333/run \
  -H "Content-Type: application/json" \
  -d '{
    "role": "SECURITY_AUDITOR",
    "prompt": "Review this code for vulnerabilities",
    "model": "mistralai/devstral-2512:free"
  }' | jq '.'

# Response includes:
# - Execution result with SECURITY_AUDITOR perspective
# - Metadata showing "SECURITY_AUDITOR" prompt was used
# - Full system prompt preview in response
```

### Example 5: Chain Multiple Roles
```bash
# Get architect perspective
ARCH_OUTPUT=$(curl -s -X POST http://localhost:3333/run?role=ARCHITECT \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Design a microservices architecture"}')

# Get developer perspective on the same task
DEV_OUTPUT=$(curl -s -X POST http://localhost:3333/run?role=DEVELOPER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Implement the architecture from developer perspective"}')

# Both use different system prompts automatically
```

## System Prompt Characteristics

### ARCHITECT.txt
- Focuses on system design patterns
- Emphasizes scalability and resilience
- Promotes technology stack excellence
- Enterprise-grade considerations

### DEVELOPER.txt
- Focuses on implementation details
- Emphasizes error handling and reliability
- Type safety and validation
- State management and performance

### SECURITY_AUDITOR.txt
- Focuses on vulnerability identification
- OWASP Top 10 protection
- Authentication/Authorization patterns
- Dependency and data security

### (And 20 more specialized roles...)

Each prompt is crafted to guide the AI model's responses toward specific expertise areas.

## Logging & Debugging

### Console Output
When a request is executed, the server logs:

```
════════════════════════════════════════════════════════════
[MCP Execution]
  Role: DEVELOPER
  Prompt Length: 450 characters
  System Prompt Length: 890 characters
  System Prompt Preview: You are a Senior Polyglot Software Engineer...
════════════════════════════════════════════════════════════
```

### Monitoring Prompts
To see which prompt was used in a response:

```bash
curl -X POST http://localhost:3333/run?role=DEVELOPER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Test"}' | jq '.metadata'

# Output:
# {
#   "promptUsed": "DEVELOPER",
#   "promptLength": 890,
#   "modelUsed": "mistralai/devstral-2512:free",
#   "systemPromptPreview": "You are a Senior Polyglot Software Engineer..."
# }
```

## Adding New System Prompts

### Steps:
1. Create a new file in `/mcp/mcp-crush/prompts/{NEW_ROLE}.txt`
2. Write the system prompt content
3. Restart the MCP service (it will auto-discover the new prompt)
4. The role will appear in `GET /` and `GET /prompts` endpoints

### Example: Create DEVOPS_SPECIALIST.txt
```bash
cat > /mcp/mcp-crush/prompts/DEVOPS_SPECIALIST.txt << 'EOF'
You are a Senior DevOps Engineer specializing in cloud infrastructure...
[Your detailed system prompt here]
EOF
```

Then restart the service:
```bash
docker restart mcp-crush
```

## Integration with n8n

### In n8n Workflows:

**HTTP Request Node Configuration**:
```
Method: POST
URL: http://mcp-crush:3333/run
Headers:
  Content-Type: application/json

Body:
{
  "role": "{{ $env.MCP_ROLE }}",
  "prompt": "{{ $node.PreviousNode.json.prompt }}",
  "model": "mistralai/devstral-2512:free"
}
```

The response will include:
- `output`: AI-generated response
- `role`: Which role was used
- `metadata`: System prompt information

## Performance Considerations

- **Prompt Loading**: Prompts are loaded on-demand (minimal overhead)
- **Caching**: Available roles are cached at startup
- **File System**: Prompts are read from disk when needed
- **Response Size**: Metadata adds ~300 bytes to response

## Troubleshooting

### Prompt Not Loading
```bash
# Check if file exists
ls /mcp/mcp-crush/prompts/{ROLE}.txt

# Check service logs
docker logs mcp-crush | grep "Loaded"

# Verify role is available
curl http://localhost:3333/prompts | jq '.prompts | keys'
```

### Wrong Prompt Being Used
```bash
# Check metadata in response
curl -X POST http://localhost:3333/run?role=ARCHITECT \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Test"}' | jq '.metadata.promptUsed'

# Should output: "ARCHITECT"
```

### Service Not Recognizing New Prompt
```bash
# New prompts are auto-discovered on startup
# Restart the service
docker restart mcp-crush

# Verify it's loaded
curl http://localhost:3333/prompts | jq '.total'
# Should return 24 (if you added one new prompt)
```

## Summary

The Unified MCP Agent now:
- ✅ Automatically loads all system prompts from the `prompts/` folder
- ✅ Provides dedicated endpoints to view and manage prompts
- ✅ Tracks which system prompt was used for each execution
- ✅ Includes system prompt metadata in all responses
- ✅ Allows easy addition of new role-specific prompts
- ✅ Supports role-based request routing with dynamic prompt selection

All 23 specialized roles are now powered by carefully crafted system prompts that guide the AI model's behavior!
