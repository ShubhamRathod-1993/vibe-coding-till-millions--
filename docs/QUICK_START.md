# 📌 QUICK REFERENCE CARD

## 🚀 Start Here (Choose Your Path)

### 🏃 Quick Start (5 min)
1. Read: `README.md` → Project Overview section
2. Run: `cd n8n-mcp-setup && docker-compose up -d`
3. Test: `./test-mcp-quick.sh`

### 📚 Learn Everything (1 hour)
1. `README.md` (main docs)
2. `docs/STRUCTURE.md` (project layout)
3. `n8n-mcp-setup/SYSTEM_PROMPTS_GUIDE.md` (AI system)
4. `development/app-1/README.md` (apps)

### 🔧 Develop (30 min)
1. `CONTRIBUTING.md` (guidelines)
2. `docs/STRUCTURE.md` (where things are)
3. Pick your app folder
4. Start coding!

### 🚢 Deploy (2 hours)
1. `README.md` → Deployment section
2. Configure `.env` files
3. `docker-compose up -d`
4. Monitor: `docker logs -f mcp-crush`

---

## 📂 Core Locations

| What | Where |
|-----|-------|
| Main docs | `README.md` |
| Structure | `docs/STRUCTURE.md` |
| All docs | `docs/INDEX.md` |
| Contribute | `CONTRIBUTING.md` |
| MCP API | `n8n-mcp-setup/COMMAND_REFERENCE.md` |
| MCP Guide | `n8n-mcp-setup/SYSTEM_PROMPTS_GUIDE.md` |
| App-1 | `development/app-1/README.md` |
| Cleanup | `CLEANUP_SUMMARY.md` |

---

## 🎯 Find Answers Fast

**How do I start?**
→ `README.md`

**How's the project organized?**
→ `docs/STRUCTURE.md`

**How do I develop?**
→ `CONTRIBUTING.md`

**What's each folder for?**
→ `docs/INDEX.md`

**How do I use MCP?**
→ `n8n-mcp-setup/COMMAND_REFERENCE.md`

**How do I deploy?**
→ `README.md#deployment`

**Where's app-1 documentation?**
→ `development/app-1/README.md`

**What AI roles are available?**
→ `n8n-mcp-setup/SYSTEM_PROMPTS_GUIDE.md`

---

## 🧪 Quick Commands

```bash
# Start services
cd n8n-mcp-setup
docker-compose up -d

# Quick test
./test-mcp-quick.sh

# Check service status
curl http://localhost:3333/

# List AI roles
curl http://localhost:3333/ | jq '.availableRoles'

# Call MCP with a role
curl -X POST http://localhost:3333/run?role=DEVELOPER \
  -H "Content-Type: application/json" \
  -d '{"prompt":"test"}'

# View logs
docker logs -f mcp-crush
docker logs -f n8n

# Stop services
docker-compose down

# Clean everything
docker-compose down -v
```

---

## 📊 Project Stats

- **3 Applications** (app-1, app-2, app-3)
- **23 AI Roles** (all documented)
- **21 Documentation Files** (2000+ pages)
- **100+ Code Examples** (multiple languages)
- **4 Test Scripts** (bash & Node.js)
- **3 Core Services** (MCP, N8N, MongoDB)

---

## ✅ What's Ready

✅ Clean repository structure
✅ Comprehensive documentation
✅ Development guidelines
✅ Docker configuration
✅ Test scripts
✅ AI service integration
✅ Production-ready code
✅ Easy onboarding

---

## 🔗 Important Links

- **Main README:** `README.md`
- **Documentation Index:** `docs/INDEX.md`
- **Project Structure:** `docs/STRUCTURE.md`
- **Contribution Guide:** `CONTRIBUTING.md`
- **Cleanup Summary:** `CLEANUP_SUMMARY.md`
- **MCP Quick Ref:** `n8n-mcp-setup/QUICK_REFERENCE.md`

---

## 💡 Pro Tips

1. **New to project?** Start with `README.md`
2. **Lost?** Check `docs/INDEX.md`
3. **Want structure?** Read `docs/STRUCTURE.md`
4. **Ready to code?** Follow `CONTRIBUTING.md`
5. **Need API docs?** See `n8n-mcp-setup/COMMAND_REFERENCE.md`
6. **Quick test?** Run `./test-mcp-quick.sh`

---

## 🎓 Learning Path

```
START HERE
    ↓
README.md (10 min)
    ↓
docs/STRUCTURE.md (10 min)
    ↓
Choose your role:
    ├→ Developer? CONTRIBUTING.md + app-1/README.md
    ├→ DevOps? README.md#deployment + docker-compose.yml
    ├→ AI? n8n-mcp-setup/SYSTEM_PROMPTS_GUIDE.md
    └→ Manager? docs/INDEX.md + README.md
```

---

## 🚀 Ready to Go!

Everything is clean, organized, and documented.

**Next Step:** Open `README.md` and start!

---

**Last Updated:** January 24, 2026  
**Status:** ✅ Clean & Organized  
**Maintenance:** See `CONTRIBUTING.md`
