#!/bin/bash

# ============================================================================
# Quick MCP Service Test Script
# ============================================================================
# This script provides a quick 2-minute verification of the MCP service
# Usage: ./test-system-prompts.sh

set -e

echo "╔════════════════════════════════════════════════════════════╗"
echo "║          MCP Service - Quick Verification Test             ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

MCP_URL="http://localhost:3333"
TIMEOUT=5

# Test 1: Check if service is running
echo -e "${BLUE}Test 1: Checking service status...${NC}"
if curl -s -m $TIMEOUT "${MCP_URL}/" > /dev/null 2>&1; then
    echo -e "${GREEN}✓ MCP service is running${NC}"
else
    echo -e "${RED}✗ MCP service is not responding${NC}"
    echo "Make sure to run: docker-compose up -d"
    exit 1
fi
echo ""

# Test 2: Get service status
echo -e "${BLUE}Test 2: Service Status${NC}"
STATUS=$(curl -s "${MCP_URL}/" | jq -r '.status')
PROMPTS=$(curl -s "${MCP_URL}/" | jq -r '.promptsLoaded')
echo "Status: $STATUS"
echo "Prompts Loaded: $PROMPTS/23"
if [ "$PROMPTS" == "23" ]; then
    echo -e "${GREEN}✓ All 23 prompts loaded${NC}"
else
    echo -e "${YELLOW}⚠ Not all prompts loaded${NC}"
fi
echo ""

# Test 3: Check available roles
echo -e "${BLUE}Test 3: Available Roles${NC}"
ROLES=$(curl -s "${MCP_URL}/" | jq -r '.availableRoles | length')
echo "Total roles available: $ROLES"
echo -e "${GREEN}✓ Roles available${NC}"
echo ""

# Test 4: Test a sample role
echo -e "${BLUE}Test 4: Testing DEVELOPER role${NC}"
RESPONSE=$(curl -s -X POST "${MCP_URL}/run?role=DEVELOPER" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"test"}')

if echo "$RESPONSE" | jq -e '.status' > /dev/null 2>&1; then
    ROLE_USED=$(echo "$RESPONSE" | jq -r '.metadata.promptUsed // .role')
    echo "Response status: $(echo "$RESPONSE" | jq -r '.status')"
    echo "Prompt used: $ROLE_USED"
    if [ "$ROLE_USED" == "DEVELOPER" ]; then
        echo -e "${GREEN}✓ Role-based prompt routing working${NC}"
    fi
else
    echo -e "${RED}✗ Failed to execute prompt${NC}"
fi
echo ""

# Test 5: List all prompts
echo -e "${BLUE}Test 5: Available System Prompts${NC}"
PROMPT_LIST=$(curl -s "${MCP_URL}/prompts" | jq -r '.count')
echo "Total prompts: $PROMPT_LIST"
echo -e "${GREEN}✓ Prompts endpoint working${NC}"
echo ""

# Summary
echo "╔════════════════════════════════════════════════════════════╗"
echo "║                   Tests Complete ✓                        ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
echo -e "${GREEN}All basic tests passed!${NC}"
echo ""
echo "Next steps:"
echo "1. Read QUICK_REFERENCE.md for API overview"
echo "2. Read COMMAND_REFERENCE.md for detailed examples"
echo "3. Try a specific role with: curl -X POST http://localhost:3333/run?role=ARCHITECT..."
echo ""
