# MCP System Prompts - Command Reference

## Quick Commands

### 1. Check MCP Service Status
```bash
curl http://localhost:3333/
```

### 2. List All Available System Prompts
```bash
curl http://localhost:3333/prompts | jq '.'
```

### 3. Count Total Prompts Loaded
```bash
curl http://localhost:3333/prompts | jq '.total'
```

### 4. View Specific System Prompt
```bash
curl http://localhost:3333/prompt/ARCHITECT
curl http://localhost:3333/prompt/DEVELOPER
curl http://localhost:3333/prompt/SECURITY_AUDITOR
```

### 5. Execute with Role (Query Parameter)
```bash
curl -X POST "http://localhost:3333/run?role=ARCHITECT" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Design a microservices architecture"}'
```

### 6. Execute with Role (Request Body)
```bash
curl -X POST "http://localhost:3333/run" \
  -H "Content-Type: application/json" \
  -d '{
    "role": "DEVELOPER",
    "prompt": "Write a Node.js API"
  }'
```

### 7. View Response Metadata Only
```bash
curl -X POST "http://localhost:3333/run?role=DEVELOPER" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "test"}' | jq '.metadata'
```

### 8. Extract Just the Output
```bash
curl -X POST "http://localhost:3333/run?role=DEVELOPER" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "test"}' | jq '.output'
```

### 9. Pretty Print Response
```bash
curl -X POST "http://localhost:3333/run?role=ARCHITECT" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "test"}' | jq -C '.'
```

### 10. Test All 23 Roles (Loop)
```bash
for role in ARCHITECT BACKEND_ENGINEER BI_ANALYST CHIEF_ENGINEER CODE_REVIEWER DATA_ENGINEER DBA DEFAULT DESIGNER DEVELOPER DEVOPS_ENGINEER FRONTEND_ENGINEER GOVERNANCE_OFFICER HEALING_AGENT MEMECOIN_WEB_DEVELOPER ML_ENGINEER PRODUCT_MANAGER QA_ENGINEER SECURITY_AUDITOR TECHNICAL_WRITER UI_UX_SPECIALIST WORKFLOW_EXPERT; do
  echo "Testing $role..."
  curl -s -X POST "http://localhost:3333/run?role=$role" \
    -H "Content-Type: application/json" \
    -d '{"prompt": "test"}' | jq '.role'
done
```

## Role-Specific Commands

### ARCHITECT
```bash
curl -X POST http://localhost:3333/run?role=ARCHITECT \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Design a scalable architecture for an e-commerce platform"}'
```

### BACKEND_ENGINEER
```bash
curl -X POST http://localhost:3333/run?role=BACKEND_ENGINEER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Create a REST API endpoint for user authentication"}'
```

### SECURITY_AUDITOR
```bash
curl -X POST http://localhost:3333/run?role=SECURITY_AUDITOR \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Review this code for security vulnerabilities"}'
```

### DEVELOPER
```bash
curl -X POST http://localhost:3333/run?role=DEVELOPER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Write a Python function for data validation"}'
```

### ML_ENGINEER
```bash
curl -X POST http://localhost:3333/run?role=ML_ENGINEER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Build a recommendation system using collaborative filtering"}'
```

### DEVOPS_ENGINEER
```bash
curl -X POST http://localhost:3333/run?role=DEVOPS_ENGINEER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Set up a CI/CD pipeline with Docker and Kubernetes"}'
```

### PRODUCT_MANAGER
```bash
curl -X POST http://localhost:3333/run?role=PRODUCT_MANAGER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Create a roadmap for the next quarter"}'
```

## Python Examples

### Simple Request
```python
import requests

response = requests.post(
    'http://localhost:3333/run',
    json={
        'role': 'DEVELOPER',
        'prompt': 'Write a Python function'
    }
)

print(response.json()['output'])
```

### With All Options
```python
import requests
import json

response = requests.post(
    'http://localhost:3333/run',
    headers={'Content-Type': 'application/json'},
    json={
        'role': 'SECURITY_AUDITOR',
        'prompt': 'Review this code for vulnerabilities',
        'model': 'mistralai/devstral-2512:free'
    }
)

result = response.json()
print(f"Status: {result['status']}")
print(f"Role Used: {result['role']}")
print(f"Output: {result['output']}")
print(f"Metadata: {json.dumps(result['metadata'], indent=2)}")
```

### Get All Prompts
```python
import requests

response = requests.get('http://localhost:3333/prompts')
prompts = response.json()

for role, prompt_data in prompts['prompts'].items():
    print(f"{role}: {prompt_data['length']} characters")
```

## Node.js Examples

### Simple Request
```javascript
const http = require('http');

const data = JSON.stringify({
  role: 'DEVELOPER',
  prompt: 'Write a Node.js API'
});

const options = {
  hostname: 'localhost',
  port: 3333,
  path: '/run',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => console.log(JSON.parse(body)));
});

req.write(data);
req.end();
```

### Using Fetch API
```javascript
const response = await fetch('http://localhost:3333/run?role=DEVELOPER', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ prompt: 'Write a function' })
});

const result = await response.json();
console.log(result.output);
console.log(result.metadata);
```

## Bash One-Liners

### Test Service is Running
```bash
curl -s http://localhost:3333/ | jq '.status'
```

### Count Available Roles
```bash
curl -s http://localhost:3333/ | jq '.availableRoles | length'
```

### List All Roles
```bash
curl -s http://localhost:3333/ | jq '.availableRoles[]'
```

### Get Prompt Length for a Role
```bash
curl -s http://localhost:3333/prompt/ARCHITECT | jq '.length'
```

### Check if Role Exists
```bash
curl -s http://localhost:3333/ | jq '.availableRoles | contains(["ARCHITECT"])'
```

### Get Response in One Line
```bash
curl -s -X POST http://localhost:3333/run?role=DEVELOPER -H "Content-Type: application/json" -d '{"prompt":"test"}' | jq -c '{role: .role, status: .status, promptLength: .metadata.promptLength}'
```

## Test Scripts

### Run All Available Tests
```bash
# Basic test
./test-system-prompts.sh

# Full inventory
./prompt-inventory.sh

# Comprehensive (bash)
./test-mcp-all-roles.sh

# Comprehensive (Node.js)
node test-mcp-advanced.js
```

## Docker Commands

### View MCP Logs
```bash
docker logs -f mcp-crush
```

### Restart MCP Service
```bash
docker restart mcp-crush
```

### Check MCP Status
```bash
docker ps | grep mcp-crush
```

### View MCP Container Details
```bash
docker inspect mcp-crush
```

## Debugging

### Check if Prompts Folder Exists
```bash
docker exec mcp-crush ls -la /app/prompts/
```

### Check Specific Prompt File
```bash
docker exec mcp-crush cat /app/prompts/DEVELOPER.txt | head -20
```

### View MCP Startup Logs
```bash
docker logs mcp-crush | grep "Loaded"
```

### Test Prompt Loading Inside Container
```bash
docker exec mcp-crush curl http://localhost:3333/prompts | jq '.total'
```

## Advanced Examples

### Chain Multiple Roles
```bash
# Get architecture perspective
ARCH=$(curl -s -X POST http://localhost:3333/run?role=ARCHITECT \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Design a system"}')

# Get developer perspective on same task
DEV=$(curl -s -X POST http://localhost:3333/run?role=DEVELOPER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Implement the system"}')

echo "Architect: $(echo $ARCH | jq '.output' -r | head -c 100)"
echo "Developer: $(echo $DEV | jq '.output' -r | head -c 100)"
```

### Export Prompts to Files
```bash
mkdir -p exported-prompts

for role in $(curl -s http://localhost:3333/ | jq -r '.availableRoles[]'); do
  curl -s http://localhost:3333/prompt/$role | jq -r '.systemPrompt' > "exported-prompts/$role.txt"
done
```

### Performance Test
```bash
time curl -X POST http://localhost:3333/run?role=DEVELOPER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "test"}'
```

## Reference

### All 23 Available Roles
```
ARCHITECT
BACKEND_ENGINEER
BI_ANALYST
CHIEF_ENGINEER
CODE_REVIEWER
DATA_ENGINEER
DBA
DEFAULT
DESIGNER
DEVELOPER
DEVOPS_ENGINEER
FRONTEND_ENGINEER
GOVERNANCE_OFFICER
HEALING_AGENT
MEMECOIN_WEB_DEVELOPER
ML_ENGINEER
PRODUCT_MANAGER
QA_ENGINEER
SECURITY_AUDITOR
TECHNICAL_WRITER
UI_UX_SPECIALIST
WORKFLOW_EXPERT
```

### Request Parameters
```json
{
  "role": "ROLE_NAME",           // Optional: DEVELOPER, ARCHITECT, etc.
  "prompt": "your task",         // Required: what you want MCP to do
  "model": "model/name",         // Optional: override model
  "context": "context data",     // Optional: additional context
  "systemPrompt": "override"     // Optional: override system prompt entirely
}
```

### Response Format
```json
{
  "status": "success",
  "role": "DEVELOPER",
  "output": "AI response here...",
  "error": "",
  "metadata": {
    "promptUsed": "DEVELOPER",
    "promptLength": 890,
    "modelUsed": "mistralai/devstral-2512:free",
    "systemPromptPreview": "You are a Senior Polyglot Software Engineer..."
  }
}
```

---

**Pro Tips:**
1. Use `jq` to filter and format JSON responses
2. Chain multiple requests to get different perspectives
3. Check metadata to verify which prompt was used
4. Logs show complete execution details for debugging
5. New prompts can be added by restarting the service
