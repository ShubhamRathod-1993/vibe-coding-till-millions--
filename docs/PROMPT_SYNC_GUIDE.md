# Hot-Reload Prompt Sync Guide

## Overview
The MCP service now supports **hot-reloading** of system prompts. You can add, update, or delete roles without rebuilding the Docker image.

## How It Works

### Volume Mounting
The `prompts` folder is now explicitly mounted as a volume in docker-compose.yml:

```yaml
mcp-crush:
  volumes:
    - ./mcp/mcp-crush/prompts:/app/prompts  # ← Synced in real-time
```

This means:
- ✅ Changes to prompt files are reflected immediately
- ✅ New role files are auto-discovered on service restart
- ✅ No Docker rebuild needed
- ✅ No container rebuild required

## Adding a New Role

### Step 1: Create System Prompt File
```bash
# Create a new role file in the prompts folder
cat > n8n-mcp-setup/mcp/mcp-crush/prompts/MY_NEW_ROLE.txt << 'EOF'
You are an expert in [YOUR SPECIALTY].

Your responsibilities:
1. [Responsibility 1]
2. [Responsibility 2]
3. [Responsibility 3]

[Add more details as needed]
EOF
```

### Step 2: Restart MCP Service (Optional)
For automatic discovery, restart the service:
```bash
cd n8n-mcp-setup
docker-compose restart mcp-crush
```

Or simply wait for the next request - the service will load the new role on demand.

### Step 3: Test the New Role
```bash
# Via cURL
curl -X POST "http://localhost:3333/run?role=MY_NEW_ROLE" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Test the new role"}'

# Via Postman
# Import the collection and add a new test request
```

## Updating an Existing Role

### Quick Edit (No Restart)
Simply edit the `.txt` file in the prompts folder:

```bash
# Edit PROMPT_ENGINEER.txt directly
nano n8n-mcp-setup/mcp/mcp-crush/prompts/PROMPT_ENGINEER.txt
```

Changes will be picked up on the next request.

### Verify Changes
```bash
# The updated prompt will be used immediately
curl -X POST "http://localhost:3333/run?role=PROMPT_ENGINEER" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Test updated role"}'
```

## Monitoring Loaded Prompts

### Check Current Status
```bash
# See how many prompts are loaded
curl http://localhost:3333/ | jq '.promptsLoaded'

# List all available roles
curl http://localhost:3333/ | jq '.availableRoles | sort'

# Get specific prompt content
curl http://localhost:3333/prompt/MY_NEW_ROLE | jq '.systemPrompt'
```

### Monitor Service Logs
```bash
# Watch for new role discovery
docker-compose logs -f mcp-crush | grep -i "prompt\|role\|loading"
```

## File Structure

```
n8n-mcp-setup/
├── docker-compose.yml          (✅ Updated with volume mount)
└── mcp/
    └── mcp-crush/
        ├── prompts/             (✅ Hot-reload enabled)
        │   ├── ARCHITECT.txt
        │   ├── PROMPT_ENGINEER.txt
        │   ├── MY_NEW_ROLE.txt  ← Add new roles here
        │   └── [22 other roles]
        └── server.js            (Auto-discovers prompts)
```

## Examples

### Example 1: Add a DATA_SCIENTIST Role
```bash
cat > n8n-mcp-setup/mcp/mcp-crush/prompts/DATA_SCIENTIST.txt << 'EOF'
You are an expert Data Scientist specializing in machine learning and statistical analysis.

Your expertise includes:
1. Data preprocessing and cleaning
2. Feature engineering and selection
3. Model selection and evaluation
4. Statistical testing and validation
5. Data visualization and insights
6. Performance optimization

When given tasks, provide:
- Clear methodology
- Code examples in Python/R
- Statistical validation
- Practical recommendations
EOF

# Restart service
cd n8n-mcp-setup && docker-compose restart mcp-crush

# Test it
curl -X POST "http://localhost:3333/run?role=DATA_SCIENTIST" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Build a customer churn prediction model"}'
```

### Example 2: Update DEVELOPER Role
```bash
# Edit the existing file
nano n8n-mcp-setup/mcp/mcp-crush/prompts/DEVELOPER.txt

# Add/modify the system prompt
# Save and exit

# Test immediately (no restart needed)
curl -X POST "http://localhost:3333/run?role=DEVELOPER" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Write clean, maintainable code"}'
```

### Example 3: Batch Add Multiple Roles
```bash
#!/bin/bash
PROMPTS_DIR="n8n-mcp-setup/mcp/mcp-crush/prompts"

# ML_ENGINEER
cat > $PROMPTS_DIR/ML_ENGINEER.txt << 'EOF'
You are an expert ML Engineer...
EOF

# DEVOPS_ARCHITECT
cat > $PROMPTS_DIR/DEVOPS_ARCHITECT.txt << 'EOF'
You are an expert DevOps Architect...
EOF

# Restart once to load all
cd n8n-mcp-setup && docker-compose restart mcp-crush
```

## Auto-Discovery Mechanism

The server automatically discovers roles on startup:

```javascript
// server.js - Lines 50-60 (approximate)
function getAvailableRoles() {
  const promptDir = path.join(__dirname, 'prompts');
  const files = fs.readdirSync(promptDir)
    .filter(f => f.endsWith('.txt'))
    .map(f => f.replace('.txt', ''));
  return files;
}

// On startup:
AVAILABLE_ROLES = getAvailableRoles();  // Scans prompts folder
```

## Performance Notes

✅ **What's Optimized:**
- Volume mount is extremely fast
- File I/O is direct from host filesystem
- No rebuild overhead
- Service reloads on startup automatically

⚡ **Best Practices:**
1. Keep prompt files under 10KB each (faster loading)
2. Use clear, consistent formatting
3. Restart service after adding new roles (optional but recommended)
4. Test new roles with simple prompts first

## Troubleshooting

### New role not showing up
```bash
# 1. Verify file exists and has .txt extension
ls -la n8n-mcp-setup/mcp/mcp-crush/prompts/

# 2. Check file content is valid
cat n8n-mcp-setup/mcp/mcp-crush/prompts/MY_ROLE.txt

# 3. Restart service to force discovery
docker-compose restart mcp-crush

# 4. Check logs
docker-compose logs mcp-crush | tail -20
```

### Changes not reflected
```bash
# Verify volume is mounted
docker inspect mcp-crush | grep -A 10 "Mounts"

# Should see: /app/prompts -> <host-path>/prompts

# If not mounted:
# 1. Check docker-compose.yml
# 2. Restart services
docker-compose down && docker-compose up -d --build
```

### Service slowdown
```bash
# Check number of prompts loaded
curl http://localhost:3333/ | jq '.promptsLoaded'

# If too many, archive old roles
mkdir n8n-mcp-setup/mcp/mcp-crush/prompts/archive
mv n8n-mcp-setup/mcp/mcp-crush/prompts/OLD_ROLE.txt \
   n8n-mcp-setup/mcp/mcp-crush/prompts/archive/
```

## Integration with Development

### Development Workflow
```bash
# 1. Add your new role
cat > n8n-mcp-setup/mcp/mcp-crush/prompts/CUSTOM_ROLE.txt << 'EOF'
Your system prompt here
EOF

# 2. Restart service (fast, no rebuild)
docker-compose restart mcp-crush

# 3. Test immediately
curl -X POST "http://localhost:3333/run?role=CUSTOM_ROLE" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Your test prompt"}'

# 4. Iterate on the prompt without any rebuilds
```

### CI/CD Integration
```yaml
# In your CI/CD pipeline
- name: Add New Roles
  run: |
    cp new-roles/*.txt n8n-mcp-setup/mcp/mcp-crush/prompts/
    docker-compose restart mcp-crush
    # No rebuild needed!
```

## Summary

| Action | Requires Rebuild? | Time | Method |
|--------|------------------|------|--------|
| Add new role | ❌ No | <5s | Copy .txt file + restart |
| Update role | ❌ No | <1s | Edit .txt file + next request |
| Change role name | ❌ No | <5s | Rename file + restart |
| Delete role | ❌ No | <1s | Delete .txt file + next request |
| Change system logic | ✅ Yes | ~30s | Modify server.js + rebuild |

---

**Status:** ✅ Hot-reload enabled for all prompt operations
**No more Docker rebuilds needed for prompt changes!**
