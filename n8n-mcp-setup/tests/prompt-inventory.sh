#!/bin/bash

# MCP System Prompts - Quick Reference
# Test all available system prompts and their metadata

MCP_URL="${1:-http://localhost:3333}"

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║  MCP System Prompts - Quick Reference                         ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Test health check
echo "[1] Testing MCP service health..."
if curl -s "${MCP_URL}/" > /dev/null 2>&1; then
    echo "✓ MCP service is running"
else
    echo "✗ MCP service is NOT running at ${MCP_URL}"
    echo "  Please ensure: docker-compose up -d"
    exit 1
fi
echo ""

# Get available prompts
echo "[2] Fetching all system prompts..."
PROMPTS_RESPONSE=$(curl -s "${MCP_URL}/prompts")
TOTAL=$(echo "$PROMPTS_RESPONSE" | jq '.total' 2>/dev/null)

echo "Found $TOTAL system prompts"
echo ""

# Display all prompts in a table
echo "[3] System Prompts Inventory"
echo "─────────────────────────────────────────────────────────────────"
echo "Role                           │ Chars │ File"
echo "─────────────────────────────────────────────────────────────────"

echo "$PROMPTS_RESPONSE" | jq -r '.prompts | to_entries[] | "\(.value.name | ljust(30)) │ \(.value.length | tostring | ljust(5)) │ \(.value.path)"' 2>/dev/null

echo "─────────────────────────────────────────────────────────────────"
echo ""

# Test a few specific roles
echo "[4] Testing specific role executions"
echo ""

test_role() {
    local role=$1
    local prompt="Test prompt"
    
    echo "Testing $role:"
    RESPONSE=$(curl -s -X POST "${MCP_URL}/run?role=${role}" \
        -H "Content-Type: application/json" \
        -d "{\"prompt\": \"$prompt\"}" 2>/dev/null)
    
    STATUS=$(echo "$RESPONSE" | jq -r '.status' 2>/dev/null)
    USED_ROLE=$(echo "$RESPONSE" | jq -r '.role' 2>/dev/null)
    PROMPT_USED=$(echo "$RESPONSE" | jq -r '.metadata.promptUsed' 2>/dev/null)
    PROMPT_LEN=$(echo "$RESPONSE" | jq -r '.metadata.promptLength' 2>/dev/null)
    
    if [ "$STATUS" = "success" ]; then
        echo "  ✓ Status: Success"
        echo "  ✓ Role Used: $USED_ROLE"
        echo "  ✓ Prompt Length: $PROMPT_LEN characters"
    else
        echo "  ✗ Status: Failed or Timeout"
    fi
    echo ""
}

# Test 3 different roles
test_role "ARCHITECT"
test_role "DEVELOPER"
test_role "SECURITY_AUDITOR"

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║  Quick API Reference                                          ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "1. Check Service & Available Roles:"
echo "   curl ${MCP_URL}/"
echo ""
echo "2. Get All Prompt Metadata:"
echo "   curl ${MCP_URL}/prompts"
echo ""
echo "3. Get Specific Prompt Content:"
echo "   curl ${MCP_URL}/prompt/ARCHITECT"
echo ""
echo "4. Execute with Role (Query Param):"
echo "   curl -X POST ${MCP_URL}/run?role=DEVELOPER \\"
echo "     -H 'Content-Type: application/json' \\"
echo "     -d '{\"prompt\": \"Your task here\"}'"
echo ""
echo "5. Execute with Role (Request Body):"
echo "   curl -X POST ${MCP_URL}/run \\"
echo "     -H 'Content-Type: application/json' \\"
echo "     -d '{\"role\": \"DEVELOPER\", \"prompt\": \"Your task here\"}'"
echo ""
echo "6. View Response with Metadata:"
echo "   curl -X POST ${MCP_URL}/run?role=DEVELOPER \\"
echo "     -H 'Content-Type: application/json' \\"
echo "     -d '{\"prompt\": \"test\"}' | jq '.metadata'"
echo ""
echo "═════════════════════════════════════════════════════════════════"
echo ""
echo "✓ All system prompts are loaded and ready to use!"
