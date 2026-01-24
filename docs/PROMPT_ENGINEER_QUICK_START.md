# PROMPT_ENGINEER Role - Quick Start Guide

## 🚀 Quick Facts

| Item | Value |
|------|-------|
| **Role Name** | PROMPT_ENGINEER |
| **Status** | ✅ Active & Operational |
| **Total Roles** | 23 (new from 22) |
| **System Prompt** | `/prompts/PROMPT_ENGINEER.txt` |
| **API Endpoint** | `POST /run?role=PROMPT_ENGINEER` |
| **Response Time** | 15-30 seconds (LLM inference) |
| **Output Format** | Markdown-structured prompt |

---

## ✨ What PROMPT_ENGINEER Does

Transforms raw, unstructured prompts into professional, well-structured prompts optimized for Claude using markdown formatting with:

- Clear structure with headers and sections
- Comprehensive documentation
- Code examples and use cases
- Success criteria and constraints
- Best practices integrated

---

## 📋 Quick Examples

### Example 1: Simple Request
```bash
curl -X POST "http://localhost:3333/run?role=PROMPT_ENGINEER" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "write code to read files"}'
```

### Example 2: Complex Request
```bash
curl -X POST "http://localhost:3333/run?role=PROMPT_ENGINEER" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "create an API with auth, databases, and error handling"}'
```

### Example 3: Via Postman
1. Import: `/tests/MCP-All-Roles-Testing.postman_collection.json`
2. Find: "06. Leadership & Specialized Roles" → "PROMPT_ENGINEER"
3. Modify: Raw prompt in request body
4. Send: Click "Send"
5. View: Enhanced markdown output in response

---

## 🎯 Key Features

### 📝 Prompt Transformation
```
Raw Input:    "write code to process files"
↓
PROMPT_ENGINEER
↓
Output:       ```markdown
              # File Processing Implementation
              ## Overview
              Create production-ready code...
              ## Objective
              Implement a robust file processor...
              [... complete structured prompt ...]
              ```
```

### 🔍 Enhancement Areas
- **Clarity** - Removes ambiguity
- **Structure** - Organizes logically
- **Context** - Adds necessary background
- **Examples** - Includes concrete samples
- **Constraints** - Specifies boundaries
- **Success Criteria** - Defines quality metrics

### 🎨 Output Format
Every enhanced prompt includes:
1. Title
2. Overview
3. Objective
4. Context
5. Instructions
6. Format & Structure
7. Examples
8. Constraints
9. Success Criteria

---

## 🔗 Documentation Files

| File | Purpose | Size |
|------|---------|------|
| `PROMPT_ENGINEER_SUMMARY.md` | This guide + complete overview | 12 KB |
| `PROMPT_ENGINEER_IMPLEMENTATION.md` | Technical details & architecture | 9.4 KB |
| `PROMPT_ENGINEER_TEST_RESULTS.md` | Test results & verification | 9.7 KB |

---

## ✅ Verification

### Check if PROMPT_ENGINEER is available:
```bash
curl http://localhost:3333/ | jq '.availableRoles[] | select(. == "PROMPT_ENGINEER")'
# Output: "PROMPT_ENGINEER"
```

### Check total roles loaded:
```bash
curl http://localhost:3333/ | jq '.promptsLoaded'
# Output: 23
```

### Test the role:
```bash
curl -X POST "http://localhost:3333/run?role=PROMPT_ENGINEER" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"test"}' | jq '.role'
# Output: "PROMPT_ENGINEER"
```

---

## 🛠️ Integration Options

### Option 1: Shell Script
```bash
enhance_prompt() {
  local prompt="$1"
  curl -X POST "http://localhost:3333/run?role=PROMPT_ENGINEER" \
    -H "Content-Type: application/json" \
    -d "{\"prompt\": \"$prompt\"}" | jq '.output'
}

enhance_prompt "your raw prompt here"
```

### Option 2: Node.js
```javascript
const axios = require('axios');

async function enhancePrompt(rawPrompt) {
  const response = await axios.post(
    'http://localhost:3333/run?role=PROMPT_ENGINEER',
    { prompt: rawPrompt },
    { headers: { 'Content-Type': 'application/json' } }
  );
  return response.data.output;
}

const enhanced = await enhancePrompt('your prompt');
console.log(enhanced);
```

### Option 3: Python
```python
import requests

def enhance_prompt(raw_prompt):
    response = requests.post(
        'http://localhost:3333/run?role=PROMPT_ENGINEER',
        json={'prompt': raw_prompt},
        headers={'Content-Type': 'application/json'}
    )
    return response.json()['output']

enhanced = enhance_prompt('your prompt')
print(enhanced)
```

---

## 📊 Response Structure

```json
{
  "status": "success",
  "role": "PROMPT_ENGINEER",
  "output": "# [Markdown-formatted enhanced prompt with all sections]",
  "error": "",
  "metadata": {
    "promptUsed": "PROMPT_ENGINEER",
    "promptLength": 3428,
    "modelUsed": "mistralai/devstral-2512:free",
    "systemPromptPreview": "You are an Expert Prompt Engineer..."
  }
}
```

---

## 🎓 Use Cases

1. **Documentation Enhancement**
   - Input: "write better docs"
   - Output: Structured documentation template with best practices

2. **Code Development**
   - Input: "write code to process JSON"
   - Output: Complete implementation spec with examples and error handling

3. **API Design**
   - Input: "create API for user management"
   - Output: Full API specification with endpoints, errors, and examples

4. **Project Planning**
   - Input: "plan a web application"
   - Output: Structured project plan with objectives, constraints, and success criteria

5. **Content Creation**
   - Input: "write a blog post about APIs"
   - Output: Structured article outline with sections and examples

---

## ⚡ Performance Tips

1. **Be Specific** - More details = better enhancement
2. **Be Clear** - Use correct terminology
3. **Be Patient** - LLM processing takes 15-30 seconds
4. **Check Output** - Review and edit as needed
5. **Iterate** - Refine for better results

---

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| Role not found | Restart service: `docker-compose restart mcp-crush` |
| Slow response | Normal (15-30s). LLM inference takes time |
| Wrong output | Add more context to input prompt |
| Connection error | Check if service is running: `curl http://localhost:3333/` |
| Wrong role used | Verify query parameter: `role=PROMPT_ENGINEER` (case-sensitive) |

---

## 📚 Related Roles

PROMPT_ENGINEER works great with:
- **DEVELOPER** - For code implementation
- **TECHNICAL_WRITER** - For documentation
- **PRODUCT_MANAGER** - For requirements
- **ARCHITECT** - For system design
- **Any other role** - Can enhance their prompts too!

---

## 🌟 Pro Tips

1. **Chain Roles** - Enhance prompt with PROMPT_ENGINEER, then pass to DEVELOPER
2. **Version Control** - Save enhanced prompts for reuse
3. **Batch Process** - Create templates, then enhance them
4. **Iterative Refinement** - Use output as new input for deeper enhancement
5. **Combine with Postman** - Test and document in one place

---

## 📞 Quick Reference Commands

```bash
# Test if service is running
curl http://localhost:3333/

# Get service status
curl http://localhost:3333/ | jq '.status'

# List all available roles
curl http://localhost:3333/ | jq '.availableRoles'

# Get PROMPT_ENGINEER system prompt
curl http://localhost:3333/prompt/PROMPT_ENGINEER

# Enhance a prompt
curl -X POST "http://localhost:3333/run?role=PROMPT_ENGINEER" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "YOUR PROMPT HERE"}'

# Check logs
docker-compose logs mcp-crush

# Restart service
docker-compose restart mcp-crush
```

---

## 🎉 You're Ready!

The PROMPT_ENGINEER role is:
- ✅ Installed
- ✅ Tested
- ✅ Documented
- ✅ Ready to use

Start enhancing your prompts now!

---

**Version:** 1.0  
**Status:** Production Ready  
**Last Updated:** January 24, 2025
