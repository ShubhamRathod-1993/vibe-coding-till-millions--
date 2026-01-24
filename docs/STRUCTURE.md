# Project Structure Overview

This document provides a clean, organized overview of the entire repository structure.

## 🏗️ Root Level Organization

```
vibe-coding-till-millions-$/
├── 📄 README.md                    # Main project documentation
├── 📄 .gitignore                   # Git ignore configuration
├── 📄 .dockerignore               # Docker ignore configuration
├── 🔧 .git/                       # Git repository
│
├── 📁 development/                # Core Applications
│   ├── app-1/                    # Main AI Application (React + Node.js)
│   ├── app-2/                    # Secondary Application
│   └── app-3/                    # Tertiary Application
│
├── 📁 n8n-mcp-setup/              # N8N Automation + MCP Services
│   ├── 📄 docker-compose.yml     # Service orchestration
│   ├── 📄 package.json           # Dependencies
│   ├── 📄 README.md              # MCP documentation
│   ├── 📚 *.md                   # Implementation guides
│   ├── 📁 mcp/                   # MCP Services
│   │   └── mcp-crush/            # Unified MCP Service
│   ├── 📁 n8n/                   # N8N Configuration
│   ├── 📁 docker-data/           # Docker volumes
│   └── 📁 output/                # Generated outputs
│
├── 📁 docs/                       # Documentation
│   ├── 📄 INDEX.md               # Documentation index
│   └── 📁 archived/              # Old documentation
│
└── 📁 setup/                      # Initial setup scripts
```

## 📂 Detailed Structure

### development/ - Core Applications

```
development/
│
├── app-1/                          ★ MAIN APPLICATION
│   ├── 📄 README.md               # App documentation
│   ├── 📄 AGENTS.md               # AI agent system documentation
│   ├── 📄 package.json            # Frontend dependencies
│   ├── 📄 tsconfig.json           # TypeScript configuration
│   ├── 📄 vite.config.ts          # Vite build configuration
│   ├── 📄 tailwind.config.js      # Tailwind CSS configuration
│   ├── 📄 eslint.config.ts        # ESLint configuration
│   ├── 📄 postcss.config.js       # PostCSS configuration
│   ├── 📄 Dockerfile              # Development Docker image
│   ├── 📄 Dockerfile.prod         # Production Docker image
│   ├── 📄 docker-compose.yml      # Development compose config
│   ├── 📄 docker-compose.prod.yml # Production compose config
│   ├── 📄 index.html              # HTML entry point
│   │
│   ├── 📁 src/                    # Frontend source code
│   │   ├── 📄 App.tsx             # Root React component
│   │   ├── 📄 main.tsx            # React entry point
│   │   ├── 📁 components/         # React components
│   │   ├── 📁 pages/              # Page components
│   │   ├── 📁 hooks/              # Custom React hooks
│   │   ├── 📁 utils/              # Utility functions
│   │   ├── 📁 types/              # TypeScript types
│   │   └── 📁 styles/             # CSS/Tailwind styles
│   │
│   ├── 📁 backend/                # Backend service
│   │   ├── 📄 package.json        # Backend dependencies
│   │   ├── 📄 tsconfig.json       # Backend TypeScript config
│   │   └── 📁 src/
│   │       ├── 📄 server.ts       # Express server setup
│   │       ├── 📁 agents/         # AI agent implementations
│   │       ├── 📁 controllers/    # Request handlers
│   │       ├── 📁 services/       # Business logic
│   │       ├── 📁 middleware/     # Express middleware
│   │       ├── 📁 routes/         # API routes
│   │       └── 📁 types/          # Type definitions
│   │
│   ├── 📁 public/                 # Static assets
│   │   ├── 📁 images/
│   │   ├── 📁 fonts/
│   │   └── 📁 icons/
│   │
│   ├── 📁 dist/                   # Build output (generated)
│   └── 📁 node_modules/           # Dependencies (generated)
│
├── app-2/                          # Secondary Application
│   └── [Similar structure to app-1]
│
└── app-3/                          # Tertiary Application
    └── [Similar structure to app-1]
```

### n8n-mcp-setup/ - Automation & AI Services

```
n8n-mcp-setup/
│
├── 📄 docker-compose.yml          # Service orchestration
│   ├── mcp-crush service         # Unified MCP (port 3333)
│   ├── n8n service               # Workflow automation (port 5678)
│   ├── mongodb service           # Data persistence
│   └── localstack service        # AWS local testing
│
├── 📄 package.json                # Global dependencies
├── 📄 README.md                   # MCP Service overview
├── 📄 QUICK_REFERENCE.md          # Quick start guide
├── 📄 SYSTEM_PROMPTS_GUIDE.md     # Complete technical guide
├── 📄 COMMAND_REFERENCE.md        # API examples
├── 📄 IMPLEMENTATION_COMPLETE.md  # Implementation details
├── 📄 COMPLETION_STATUS.md        # Status report
│
├── 📁 mcp/                        # MCP Services
│   ├── mcp-crush/                # ★ UNIFIED MCP SERVICE
│   │   ├── 📄 server.js          # Main MCP server
│   │   ├── 📄 package.json       # Dependencies
│   │   ├── 📄 Dockerfile         # Docker image
│   │   │
│   │   ├── 📁 prompts/           # System prompts (23 files)
│   │   │   ├── ARCHITECT.txt
│   │   │   ├── DEVELOPER.txt
│   │   │   ├── BACKEND_ENGINEER.txt
│   │   │   ├── FRONTEND_ENGINEER.txt
│   │   │   ├── DEVOPS_ENGINEER.txt
│   │   │   ├── SECURITY_AUDITOR.txt
│   │   │   ├── [18 more roles...]
│   │   │   └── DEFAULT.txt
│   │   │
│   │   └── 📁 logs/              # Application logs
│   │
│   └── [Other MCP services - consolidated]
│
├── 📁 n8n/                        # N8N Configuration
│   ├── 📁 config/                # N8N configuration files
│   ├── 📁 workflows/             # Workflow definitions
│   ├── 📁 nodes/                 # Custom nodes
│   ├── 📁 exports/               # Exported workflows
│   ├── 📁 logs/                  # N8N logs
│   └── [Other N8N data]
│
├── 📁 docker-data/                # Docker volumes (local storage)
│   ├── 📁 mongodb-data/          # MongoDB persistent data
│   ├── 📁 postgres_data/         # PostgreSQL data (if used)
│   ├── 📁 localstack-data/       # LocalStack AWS simulation
│   └── 📁 n8n-data/              # N8N persistent data
│
├── 📁 output/                     # Generated outputs
│   ├── 📁 CNIP-website/          # Generated website examples
│   ├── 📁 DMARS-website/
│   ├── 📁 DOGGO-website/
│   └── 📁 MSHIB-website/
│
└── 🧪 Test Scripts
    ├── 📄 test-mcp-quick.sh      # Quick verification (2 min)
    ├── 📄 test-mcp-all-roles.sh  # Complete test (all 23 roles)
    └── 📄 test-mcp-advanced.js   # Advanced Node.js tests
```

### docs/ - Documentation

```
docs/
├── 📄 INDEX.md                    # Documentation index (this file)
│
└── 📁 archived/                   # Old/deprecated documentation
    ├── 📄 sys-app-deve.txt
    ├── 📄 claude-sys-app-dev.prd.b.txt
    ├── 📄 meme-coin-generator-system-prompt.md
    ├── 📄 syst-pr.txt
    ├── 📄 v2.txt
    └── 📄 v3.txt
```

### setup/ - Initial Setup

```
setup/
├── 📄 docker-compose.yaml        # Setup orchestration
├── 📄 Dockerfile                 # Setup Docker image
├── 📄 run.sh                     # Setup script
├── 📄 prompts.txt                # Prompt templates
│
└── 📁 git/                       # Git configuration
    └── 📁 crush/                 # Crush integration
```

## 📊 File Type Summary

| Type | Count | Purpose |
|------|-------|---------|
| `.ts/.tsx` | 100+ | TypeScript source code |
| `.js/.jsx` | 50+ | JavaScript source code |
| `.md` | 20+ | Documentation |
| `.json` | 15+ | Configuration files |
| `.yml/.yaml` | 5+ | Docker/service config |
| `.txt` | 25+ | Text documentation |
| `.sh` | 5+ | Shell scripts |

## 🔄 Key Connections

### Data Flow
```
Applications → MCP Service → Crush CLI → LLM (OpenRouter)
    ↓              ↓
  React         Express
    ↓              ↓
  Frontend      Backend
    ↓
  Docker
```

### Service Dependencies
```
docker-compose.yml
├── mcp-crush (depends on: nothing)
│   └── Provides: AI responses with any of 23 roles
├── n8n (depends on: mongodb, mcp-crush)
│   └── Provides: Workflow automation
├── mongodb (depends on: nothing)
│   └── Provides: Data persistence
└── localstack (optional, depends on: nothing)
    └── Provides: AWS local testing
```

## 📋 Important Files

### Configuration Files
- `.gitignore` - Excludes node_modules, logs, env files, etc.
- `.dockerignore` - Excludes files from Docker images
- `.env` (not tracked) - Environment variables

### Docker Configuration
- `n8n-mcp-setup/docker-compose.yml` - Main service orchestration
- `development/app-1/docker-compose.yml` - App-1 configuration
- Various `Dockerfile` and `Dockerfile.prod` files

### Package Management
- `package.json` files in:
  - `development/app-1/` - Frontend dependencies
  - `development/app-1/backend/` - Backend dependencies
  - `n8n-mcp-setup/` - Global dependencies
  - `n8n-mcp-setup/mcp/mcp-crush/` - MCP dependencies

## 🎯 Quick Navigation

### I want to...

**Start the application**
→ See [Root README.md](../README.md#quick-start)

**Understand MCP Service**
→ See [SYSTEM_PROMPTS_GUIDE.md](../n8n-mcp-setup/SYSTEM_PROMPTS_GUIDE.md)

**Use MCP API**
→ See [COMMAND_REFERENCE.md](../n8n-mcp-setup/COMMAND_REFERENCE.md)

**Develop App-1**
→ See [development/app-1/README.md](../development/app-1/README.md)

**Understand AI Agents**
→ See [development/app-1/AGENTS.md](../development/app-1/AGENTS.md)

**Deploy to Production**
→ See [Root README.md](../README.md#deployment)

**Find Old Documentation**
→ See [docs/archived/](archived/)

**Quick Verification**
→ Run `./test-mcp-quick.sh`

## 📐 Size Summary

| Directory | Size | Purpose |
|-----------|------|---------|
| development/ | ~870MB | Applications (mostly node_modules) |
| n8n-mcp-setup/ | ~2.3GB | N8N data + MCP (mostly docker-data) |
| setup/ | ~36MB | Setup configuration |
| docs/ | ~100KB | Documentation |
| **Total** | **~3.2GB** | Complete project |

## 🧹 Cleanup Notes

**Removed in Cleanup:**
- ✅ `dump/` folder (old temp files)
- ✅ Old versioned prompt files (v2.txt, v3.txt)
- ✅ Temporary test files
- ✅ `.DS_Store` files
- ✅ Old development configuration files

**Git Ignored (Not Tracked):**
- `.env` files
- `node_modules/` directories
- `dist/` and `build/` outputs
- Log files
- Docker data volumes (local storage only)

## 🔐 Security

**Sensitive Files Not Tracked:**
- `.env` - Environment variables
- `.env.local` - Local overrides
- API keys and certificates
- Private configuration

**Safe to Commit:**
- Source code
- Configuration templates
- Documentation
- Docker configuration

---

**Last Updated:** January 24, 2026
**Status:** Clean & Organized ✅
