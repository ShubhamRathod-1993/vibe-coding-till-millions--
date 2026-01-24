# Quick Reference: Adding Roles Without Rebuild

## TL;DR - Add New Role in 2 Steps

```bash
# Step 1: Create prompt file
cat > n8n-mcp-setup/mcp/mcp-crush/prompts/MY_ROLE.txt << 'EOF'
You are [your role description]
EOF

# Step 2: Restart service (optional, <10s)
cd n8n-mcp-setup && docker-compose restart mcp-crush

# Done! Test it:
curl -X POST "http://localhost:3333/run?role=MY_ROLE" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "test"}'
```

## Cheat Sheet

| Action | Command | Time |
|--------|---------|------|
| **Add role** | `cat > prompts/ROLE.txt << 'EOF'...` | 1s |
| **Restart service** | `docker-compose restart mcp-crush` | <10s |
| **Update prompt** | `nano prompts/ROLE.txt` | 1s |
| **Test role** | `curl -X POST http://localhost:3333/run?role=ROLE` | 5-10s |
| **List roles** | `curl http://localhost:3333/ \| jq .availableRoles` | 1s |
| **Check prompt** | `curl http://localhost:3333/prompt/ROLE` | 1s |

## Common Tasks

### Add DATA_SCIENTIST Role
```bash
cat > n8n-mcp-setup/mcp/mcp-crush/prompts/DATA_SCIENTIST.txt << 'EOF'
You are an expert Data Scientist.
Your expertise: ML, statistics, data analysis.
EOF

docker-compose -C n8n-mcp-setup restart mcp-crush
```

### Add Multiple Roles at Once
```bash
cd n8n-mcp-setup/mcp/mcp-crush/prompts

for role in ML_ENGINEER DEVOPS_ARCHITECT API_DESIGNER; do
  echo "You are an expert $role." > $role.txt
done

docker-compose -C ../../../ restart mcp-crush
```

### Test All Roles
```bash
curl http://localhost:3333/ | \
  jq -r '.availableRoles[]' | \
  while read role; do
    echo "Testing $role..."
    curl -s -X POST "http://localhost:3333/run?role=$role" \
      -H "Content-Type: application/json" \
      -d '{"prompt": "quick test"}' | \
      jq '.role'
  done
```

### Monitor Logs While Adding Roles
```bash
docker-compose -C n8n-mcp-setup logs -f mcp-crush | grep -i "prompt\|role\|loading"
```

### Clean Up Old Roles
```bash
cd n8n-mcp-setup/mcp/mcp-crush/prompts
mkdir -p archive
mv OLD_ROLE_1.txt OLD_ROLE_2.txt archive/
docker-compose -C ../../../ restart mcp-crush
```

## File Structure

```
n8n-mcp-setup/
└── mcp/
    └── mcp-crush/
        ├── server.js           (auto-discovers prompts)
        ├── package.json
        ├── Dockerfile
        └── prompts/            ← Add .txt files here
            ├── ARCHITECT.txt
            ├── PROMPT_ENGINEER.txt
            ├── DATA_SCIENTIST.txt  ← New roles here!
            └── [23 more roles]
```

## Key Points

✅ **No rebuild needed** - volume mount syncs in real-time  
✅ **Automatic discovery** - server finds all .txt files  
✅ **Fast iteration** - add/test in seconds  
✅ **Simple format** - just plain text system prompts  
✅ **Production ready** - same as original setup  

## Troubleshooting

```bash
# Check if role exists
ls n8n-mcp-setup/mcp/mcp-crush/prompts/MY_ROLE.txt

# Verify it's loaded
curl http://localhost:3333/ | jq '.availableRoles | contains(["MY_ROLE"])'

# Check volume mount
docker inspect mcp-crush | jq '.[].Mounts[] | select(.Destination=="/app/prompts")'

# View role content
curl http://localhost:3333/prompt/MY_ROLE | jq '.systemPrompt'

# Restart if needed
docker-compose -C n8n-mcp-setup restart mcp-crush
```

## Configuration

**Volume Mount in docker-compose.yml:**
```yaml
mcp-crush:
  volumes:
    - ./mcp/mcp-crush/prompts:/app/prompts
```

This keeps `/app/prompts` in sync with `./mcp/mcp-crush/prompts/` on your host machine.

---

**Bottom Line:** Edit files → Restart → Done. No Docker rebuilds. Ever. ✅
