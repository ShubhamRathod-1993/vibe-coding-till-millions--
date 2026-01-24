# Vibe Coding - Million Dollar AI Projects

A comprehensive AI-powered development platform combining N8N automation, MCP (Model Context Protocol) services, and multiple production applications.

## 📁 Repository Structure

```
.
├── development/              # Core development applications
│   ├── app-1/               # Main AI Application (React + Node.js)
│   ├── app-2/               # Secondary Application (TBD)
│   └── app-3/               # Tertiary Application (TBD)
├── n8n-mcp-setup/           # N8N automation + MCP services
│   ├── mcp/                 # Model Context Protocol services
│   │   └── mcp-crush/       # Unified MCP service (23 roles)
│   ├── n8n/                 # N8N workflow configurations
│   └── docker-compose.yml   # Service orchestration
├── setup/                   # Initial setup and configuration
├── docs/                    # Documentation
│   └── archived/            # Old/archived documentation
└── .gitignore              # Git ignore rules

```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+
- Git

### Setup

1. **Clone and Initialize**
   ```bash
   cd /Users/shubhamrathod/Desktop/shubham/vibe-coding-till-millions-$
   npm install
   ```

2. **Start Services**
   ```bash
   cd n8n-mcp-setup
   docker-compose up -d
   ```

3. **Access Services**
   - N8N: http://localhost:5678
   - MCP Service: http://localhost:3333
   - Applications: See individual app README files

## 📦 Core Components

### 1. N8N MCP Setup (`n8n-mcp-setup/`)

**Purpose:** Unified automation and AI agent orchestration

**Key Services:**
- **MCP-Crush** - Unified Model Context Protocol service
  - 23 specialized AI roles (Architect, Developer, QA, etc.)
  - Dynamic system prompt loading from `/prompts/` folder
  - Metadata tracking for all operations
  - REST API at port 3333

- **N8N** - Workflow automation engine
  - Visual workflow builder
  - Multi-agent orchestration
  - Database persistence with MongoDB
  - Web UI at port 5678

- **MongoDB** - Data persistence
  - Stores workflow data
  - Stores intelligence records
  - Docker volume: `mongodb-data/`

**API Documentation:**
```bash
# Service status
curl http://localhost:3333/

# List all available roles
curl http://localhost:3333/ | jq '.availableRoles'

# Execute with specific role
curl -X POST http://localhost:3333/run?role=DEVELOPER \
  -H "Content-Type: application/json" \
  -d '{"prompt": "your prompt here"}'

# Get available system prompts
curl http://localhost:3333/prompts

# Get specific role prompt
curl http://localhost:3333/prompt/ARCHITECT
```

**Available Roles (23):**
ARCHITECT, BACKEND_ENGINEER, BI_ANALYST, CHIEF_ENGINEER, CODE_REVIEWER, DATA_ENGINEER, DBA, DEFAULT, DESIGNER, DEVELOPER, DEVOPS_ENGINEER, FRONTEND_ENGINEER, GOVERNANCE_OFFICER, HEALING_AGENT, MEMECOIN_WEB_DEVELOPER, ML_ENGINEER, PRODUCT_MANAGER, QA_ENGINEER, SECURITY_AUDITOR, TECHNICAL_WRITER, UI_UX_SPECIALIST, WORKFLOW_EXPERT

### 2. Applications (`development/`)

#### App-1: Main AI Application
**Location:** `development/app-1/`

**Stack:**
- Frontend: React 18 + TypeScript + Vite
- Backend: Node.js + Express
- Styling: Tailwind CSS
- Build: Docker + Docker Compose

**Features:**
- Agent-based system (See AGENTS.md)
- Real-time AI responses
- Docker containerization
- Production-ready configuration

**Getting Started:**
```bash
cd development/app-1
npm install
npm run dev          # Development mode
npm run build        # Production build
docker-compose up    # Docker mode
```

#### App-2 & App-3
See respective directory README files for details.

### 3. Setup (`setup/`)
Initial configuration and deployment scripts.

## 🔧 Configuration

### Environment Variables

Create `.env` files in relevant directories:

**`n8n-mcp-setup/.env`:**
```env
MONGO_URI=mongodb://mongo:27017/crush_db
OPENROUTER_API_KEY=your_api_key
MCP_PORT=3333
N8N_PORT=5678
```

**`development/app-1/.env.local`:**
```env
VITE_API_URL=http://localhost:3333
VITE_N8N_API_URL=http://localhost:5678
```

## 📊 MCP System Prompts Implementation

All 23 AI roles use dedicated system prompts loaded dynamically from the `/mcp/mcp-crush/prompts/` folder.

**Key Features:**
- ✅ Auto-discovery of all prompts on service startup
- ✅ Dynamic role-based selection per request
- ✅ Complete metadata tracking in responses
- ✅ Full console logging for debugging
- ✅ Fallback to DEFAULT.txt if role not found

**Files:**
- `SYSTEM_PROMPTS_GUIDE.md` - Complete technical guide
- `COMMAND_REFERENCE.md` - 100+ command examples
- `QUICK_REFERENCE.md` - One-page cheat sheet

## 🧪 Testing

### MCP Service Testing
```bash
cd n8n-mcp-setup
./test-system-prompts.sh      # Quick verification
./test-mcp-all-roles.sh       # All 23 roles
node test-mcp-advanced.js     # Advanced tests
```

### Application Testing
```bash
cd development/app-1
npm run test                   # Unit tests
npm run test:e2e              # E2E tests
```

## 📚 Documentation

| Document | Location | Purpose |
|----------|----------|---------|
| Quick Reference | `n8n-mcp-setup/QUICK_REFERENCE.md` | 5-minute overview |
| System Prompts Guide | `n8n-mcp-setup/SYSTEM_PROMPTS_GUIDE.md` | Complete MCP documentation |
| Command Reference | `n8n-mcp-setup/COMMAND_REFERENCE.md` | All API examples |
| Implementation Guide | `n8n-mcp-setup/IMPLEMENTATION_COMPLETE.md` | Technical details |
| App-1 Agents | `development/app-1/AGENTS.md` | Agent system documentation |
| App-1 Docker | `development/app-1/DOCKER_FINAL_STATUS.md` | Docker setup details |
| Archived Docs | `docs/archived/` | Old documentation |

## 🐳 Docker Services

### Start All Services
```bash
cd n8n-mcp-setup
docker-compose up -d
```

### Check Service Status
```bash
docker-compose ps
docker logs mcp-crush
docker logs n8n
docker logs mongo
```

### Stop All Services
```bash
docker-compose down
```

### Clean Everything
```bash
docker-compose down -v  # Removes volumes too
```

## 🔐 Security

- Environment variables are excluded (`.env` in `.gitignore`)
- Sensitive files (API keys, certificates) not committed
- Docker secrets support for production
- HTTPS ready in production Docker configs

## 📈 Performance & Monitoring

### View Logs
```bash
# MCP Service
docker logs -f mcp-crush

# N8N
docker logs -f n8n

# MongoDB
docker logs -f mongo
```

### Metrics & Health Checks
```bash
# MCP Health
curl http://localhost:3333/

# N8N Health
curl http://localhost:5678/healthz

# MongoDB Connection
docker exec n8n-mcp-setup-mongo-1 mongosh --eval "db.adminCommand('ping')"
```

## 🛠️ Development Workflow

### Adding a New AI Role

1. Create system prompt file:
   ```bash
   echo "You are a specialized AI for [role]..." > n8n-mcp-setup/mcp/mcp-crush/prompts/YOUR_ROLE.txt
   ```

2. Restart MCP service:
   ```bash
   docker-compose restart mcp-crush
   ```

3. Verify role is available:
   ```bash
   curl http://localhost:3333/ | jq '.availableRoles'
   ```

### Adding a New Application

1. Create app directory:
   ```bash
   mkdir -p development/app-4
   ```

2. Set up application structure
3. Add to documentation
4. Update this README

## 🚢 Deployment

### Production Setup
1. Update Docker compose for production:
   ```bash
   docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
   ```

2. Configure environment variables for production

3. Set up SSL/TLS certificates

4. Enable monitoring and logging

## 🤝 Contributing

1. Keep code organized in respective app directories
2. Update documentation when adding features
3. Use meaningful commit messages
4. Follow existing code patterns
5. Test changes before committing

## 📝 License

Proprietary - Vibe Coding

## 📞 Support

For issues or questions:
1. Check relevant README files
2. Review documentation in `docs/`
3. Check archived documentation in `docs/archived/`
4. Review implementation guides in component directories

## 🎯 Project Status

### ✅ Complete
- [x] MCP unified service consolidation (19 → 1)
- [x] System prompts integration (23 roles)
- [x] N8N automation setup
- [x] Docker containerization
- [x] Comprehensive documentation
- [x] Testing infrastructure

### 🚀 Ready to Deploy
- [x] Production-ready code
- [x] Environment configuration
- [x] Monitoring setup
- [x] Security configuration

---

**Last Updated:** January 24, 2026
**Maintainer:** Vibe Coding Team
