# MCP Role Testing Guide

Quick manual tests for the unified MCP service with all 23 roles.

## Prerequisites

1. MCP service running on `http://localhost:3333`
2. `curl` command available
3. `jq` for JSON parsing (optional but recommended)

## Quick Health Check

```bash
# Check if MCP is running
curl http://localhost:3333/

# Should return something like:
# {
#   "service": "Unified MCP Agent",
#   "currentRole": "DEFAULT",
#   "status": "online",
#   ...
# }
```

## Test Each Role (Manual)

### 1. ARCHITECT
```bash
curl -X POST http://localhost:3333/run?role=ARCHITECT \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Design a scalable microservices architecture"}'
```

### 2. BACKEND_ENGINEER
```bash
curl -X POST http://localhost:3333/run \
  -H "Content-Type: application/json" \
  -d '{
    "role": "BACKEND_ENGINEER",
    "prompt": "Create a REST API endpoint for user authentication"
  }'
```

### 3. CODE_REVIEWER
```bash
curl -X POST http://localhost:3333/run?role=CODE_REVIEWER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Review this function for best practices"}'
```

### 4. DEVELOPER
```bash
curl -X POST http://localhost:3333/run?role=DEVELOPER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Write a Python script to fetch API data"}'
```

### 5. SECURITY_AUDITOR
```bash
curl -X POST http://localhost:3333/run?role=SECURITY_AUDITOR \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Find security vulnerabilities in this code"}'
```

### 6. DEVOPS_ENGINEER
```bash
curl -X POST http://localhost:3333/run?role=DEVOPS_ENGINEER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Set up a CI/CD pipeline with GitHub Actions"}'
```

### 7. ML_ENGINEER
```bash
curl -X POST http://localhost:3333/run?role=ML_ENGINEER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Build a recommendation system using collaborative filtering"}'
```

### 8. FRONTEND_ENGINEER
```bash
curl -X POST http://localhost:3333/run?role=FRONTEND_ENGINEER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Build a React component for user login"}'
```

### 9. UI_UX_SPECIALIST
```bash
curl -X POST http://localhost:3333/run?role=UI_UX_SPECIALIST \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Design user experience for dashboard"}'
```

### 10. PRODUCT_MANAGER
```bash
curl -X POST http://localhost:3333/run?role=PRODUCT_MANAGER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Define product roadmap strategy for next quarter"}'
```

### 11. QA_ENGINEER
```bash
curl -X POST http://localhost:3333/run?role=QA_ENGINEER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Write test cases for login flow"}'
```

### 12. DATA_ENGINEER
```bash
curl -X POST http://localhost:3333/run?role=DATA_ENGINEER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Build a data pipeline for ETL"}'
```

### 13. DBA
```bash
curl -X POST http://localhost:3333/run?role=DBA \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Optimize database query performance"}'
```

### 14. BI_ANALYST
```bash
curl -X POST http://localhost:3333/run?role=BI_ANALYST \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Analyze sales data trends"}'
```

### 15. DESIGNER
```bash
curl -X POST http://localhost:3333/run?role=DESIGNER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Create a modern UI design system"}'
```

### 16. TECHNICAL_WRITER
```bash
curl -X POST http://localhost:3333/run?role=TECHNICAL_WRITER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Document API endpoints"}'
```

### 17. GOVERNANCE_OFFICER
```bash
curl -X POST http://localhost:3333/run?role=GOVERNANCE_OFFICER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Ensure compliance with regulations"}'
```

### 18. CHIEF_ENGINEER
```bash
curl -X POST http://localhost:3333/run?role=CHIEF_ENGINEER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "What is the technical strategy for AI integration?"}'
```

### 19. MEMECOIN_WEB_DEVELOPER
```bash
curl -X POST http://localhost:3333/run?role=MEMECOIN_WEB_DEVELOPER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Create a landing page for memecoin"}'
```

### 20. WORKFLOW_EXPERT
```bash
curl -X POST http://localhost:3333/run?role=WORKFLOW_EXPERT \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Create an automation workflow"}'
```

### 21. HEALING_AGENT
```bash
curl -X POST http://localhost:3333/run?role=HEALING_AGENT \
  -H "Content-Type: application/json" \
  -d '{"prompt": "What is the status of the system?"}'
```

### 22. DEVOPS_ENGINEER (Additional)
```bash
curl -X POST http://localhost:3333/run?role=DEVOPS_ENGINEER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Set up infrastructure monitoring"}'
```

### 23. DEFAULT
```bash
curl -X POST http://localhost:3333/run?role=DEFAULT \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello, what can you do?"}'
```

## Format Output with jq

Add `| jq` to any curl command to format JSON output:

```bash
curl -X POST http://localhost:3333/run?role=ARCHITECT \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Design an architecture"}' | jq '.'

# Pretty print with colors
curl -X POST http://localhost:3333/run?role=ARCHITECT \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Design an architecture"}' | jq -C '.'

# Extract just the output
curl -X POST http://localhost:3333/run?role=ARCHITECT \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Design an architecture"}' | jq '.output'
```

## Test Scripts

### Run All Tests (Bash)
```bash
chmod +x test-mcp-all-roles.sh
./test-mcp-all-roles.sh
```

### Run All Tests (Node.js)
```bash
node test-mcp-advanced.js
```

## Expected Results

For a successful test:

```json
{
  "status": "success",
  "output": "The AI response based on the role and prompt...",
  "error": ""
}
```

For a failed test:

```json
{
  "status": "error",
  "error": "Error description",
  "output": ""
}
```

## Role Descriptions

| Role | Purpose |
|------|---------|
| ARCHITECT | System design and architecture planning |
| BACKEND_ENGINEER | Backend development and API creation |
| BI_ANALYST | Business intelligence and data analysis |
| CHIEF_ENGINEER | Technical strategy and leadership |
| CODE_REVIEWER | Code review and quality assessment |
| DATA_ENGINEER | Data pipeline and ETL development |
| DBA | Database management and optimization |
| DEFAULT | General purpose assistant |
| DESIGNER | UI/Visual design |
| DEVELOPER | General software development |
| DEVOPS_ENGINEER | DevOps and infrastructure |
| FRONTEND_ENGINEER | Frontend development |
| GOVERNANCE_OFFICER | Compliance and governance |
| HEALING_AGENT | System health and diagnostics |
| MEMECOIN_WEB_DEVELOPER | Memecoin website development |
| ML_ENGINEER | Machine learning and AI |
| PRODUCT_MANAGER | Product management |
| QA_ENGINEER | Quality assurance and testing |
| SECURITY_AUDITOR | Security and vulnerability assessment |
| TECHNICAL_WRITER | Technical documentation |
| UI_UX_SPECIALIST | User experience design |
| WORKFLOW_EXPERT | Workflow automation and optimization |

## Troubleshooting

### Connection Refused
```
Error: connect ECONNREFUSED 127.0.0.1:3333
```
**Solution:** Ensure the MCP container is running:
```bash
docker ps | grep mcp-crush
docker logs mcp-crush
```

### Invalid JSON Response
**Solution:** Check the MCP service logs:
```bash
docker logs -f mcp-crush
```

### Timeout
**Solution:** The model might be slow. Increase timeout in scripts or check if OpenRouter API is accessible.

### Role Not Found
**Solution:** Check available roles by accessing the status endpoint:
```bash
curl http://localhost:3333/ | jq '.availableRoles'
```

## Test Coverage Report

Run this to get a summary:

```bash
echo "Testing all 23 roles..."
for role in ARCHITECT BACKEND_ENGINEER BI_ANALYST CHIEF_ENGINEER CODE_REVIEWER DATA_ENGINEER DBA DEFAULT DESIGNER DEVELOPER DEVOPS_ENGINEER FRONTEND_ENGINEER GOVERNANCE_OFFICER HEALING_AGENT MEMECOIN_WEB_DEVELOPER ML_ENGINEER PRODUCT_MANAGER QA_ENGINEER SECURITY_AUDITOR TECHNICAL_WRITER UI_UX_SPECIALIST WORKFLOW_EXPERT; do
  echo -n "$role: "
  response=$(curl -s -X POST http://localhost:3333/run?role=$role \
    -H "Content-Type: application/json" \
    -d "{\"prompt\": \"Test\"}")
  
  if echo $response | grep -q '"status":"success"'; then
    echo "✓ PASS"
  else
    echo "✗ FAIL"
  fi
done
```

## Next Steps

1. Run the test scripts to verify all roles work
2. Check the test results in `./test-results/`
3. Review any failed tests
4. Update your n8n workflows to use the new unified endpoint
5. Monitor the logs for any issues

---

**Happy Testing!** 🚀
