# Contributing Guidelines

## 📋 Before You Start

1. **Read the Documentation**
   - Start with [README.md](./README.md)
   - Check [docs/STRUCTURE.md](./docs/STRUCTURE.md) for project layout
   - See [docs/INDEX.md](./docs/INDEX.md) for complete documentation

2. **Understand the Architecture**
   - Applications in `development/`
   - MCP Services in `n8n-mcp-setup/`
   - Documentation in `docs/`

3. **Set Up Your Environment**
   ```bash
   git clone <repo>
   cd vibe-coding-till-millions-$
   npm install
   docker-compose up -d  # in n8n-mcp-setup/
   ```

## 🤝 Development Workflow

### Creating a New Feature

1. **Create a feature branch**
   ```bash
   git checkout -b feature/descriptive-name
   ```

2. **Make your changes**
   - Follow existing code patterns
   - Keep code organized and readable
   - Add comments for complex logic

3. **Test your changes**
   ```bash
   npm test
   npm run lint
   ```

4. **Update documentation**
   - Update relevant README files
   - Update docs/INDEX.md if needed
   - Include examples

5. **Commit and push**
   ```bash
   git add .
   git commit -m "Brief description of change"
   git push origin feature/descriptive-name
   ```

6. **Create a Pull Request**
   - Write clear description
   - Link related issues
   - Request review

### Creating a New Application

If adding a new application (app-4, etc.):

1. **Create directory structure**
   ```bash
   mkdir -p development/app-4/{src,backend,public}
   ```

2. **Set up with template**
   - Copy structure from app-1
   - Update package.json with new app name
   - Modify README.md

3. **Update main README**
   - Add to repository structure section
   - Add getting started instructions
   - Link to app documentation

4. **Document in docs/**
   - Create docs/app-4-guide.md if complex
   - Update docs/INDEX.md

### Adding a New AI Role

If adding a new system prompt/role:

1. **Create prompt file**
   ```bash
   cat > n8n-mcp-setup/mcp/mcp-crush/prompts/YOUR_ROLE.txt << 'EOF'
   You are a [description]...
   EOF
   ```

2. **Restart MCP service**
   ```bash
   docker-compose restart mcp-crush
   ```

3. **Verify availability**
   ```bash
   curl http://localhost:3333/ | jq '.availableRoles'
   ```

4. **Test the role**
   ```bash
   curl -X POST http://localhost:3333/run?role=YOUR_ROLE \
     -H "Content-Type: application/json" \
     -d '{"prompt":"test"}'
   ```

5. **Update documentation**
   - Add to docs/INDEX.md
   - Update SYSTEM_PROMPTS_GUIDE.md if needed

## 🎨 Code Style

### TypeScript
```typescript
// Use clear naming
const getUserData = async (userId: string): Promise<User> => {
  // Implementation
};

// Add types
interface User {
  id: string;
  name: string;
  email: string;
}

// Use const for immutability
const config = { apiUrl: 'http://...' };
```

### React Components
```typescript
// Functional components
export const MyComponent: React.FC<Props> = ({ prop1, prop2 }) => {
  return <div>{prop1}</div>;
};

// Proper prop types
interface Props {
  title: string;
  onClick?: () => void;
}
```

### Comments
```typescript
// Good: Explains WHY, not WHAT
// Retry logic needed because API has rate limiting
if (retries < maxRetries) {
  // This is obvious from the code
  retries++;
}

// Bad: Explains obvious code
// Increment retries
retries++;
```

## 📚 Documentation Standards

### When to Document
- New APIs or endpoints
- Complex business logic
- Configuration options
- Architecture decisions
- Integration points

### Documentation Format
```markdown
# Feature Name

## Overview
Brief description of what it does.

## Usage
```typescript
// Code example
```

## Parameters
| Param | Type | Description |
|-------|------|-------------|

## Returns
What does it return?

## Examples
Real-world usage examples.
```

## ✅ Quality Checklist

Before submitting changes:

- [ ] Code follows style guidelines
- [ ] All tests pass
- [ ] No console.log() or debug code left
- [ ] Comments updated/added
- [ ] Documentation updated
- [ ] No unnecessary dependencies added
- [ ] No sensitive data committed
- [ ] Changes tested locally
- [ ] Git history is clean
- [ ] PR description is clear

## 🐛 Bug Reports

When reporting issues:

1. **Check existing issues** - Don't duplicate
2. **Clear title** - "Login fails when..." not "Bug found"
3. **Reproduction steps** - How to reproduce the bug
4. **Expected behavior** - What should happen
5. **Actual behavior** - What actually happens
6. **Environment** - OS, Node version, etc.

## 🔐 Security Guidelines

### Never commit:
- `.env` files with real credentials
- API keys or secrets
- Private certificates
- Database credentials
- Personal information

### Do:
- Use `.env.example` for templates
- Use environment variables for secrets
- Document required environment variables
- Rotate credentials regularly
- Use `.gitignore` for sensitive files

## 📦 Dependency Management

### Adding Dependencies
```bash
# Frontend
cd development/app-1
npm install package-name

# Backend
cd development/app-1/backend
npm install package-name

# MCP Service
cd n8n-mcp-setup/mcp/mcp-crush
npm install package-name
```

### Removing Dependencies
```bash
npm uninstall package-name
npm prune  # Remove unused
npm audit fix  # Fix vulnerabilities
```

### Updating Dependencies
```bash
npm update              # Update all
npm install package@latest  # Specific version
npm audit              # Check for issues
```

## 🧪 Testing

### Unit Tests
```bash
npm test
npm run test:watch
```

### E2E Tests
```bash
npm run test:e2e
```

### Coverage
```bash
npm run test:coverage
```

### Manual Testing
```bash
npm run dev
# Test in browser
```

## 🚀 Deployment

### Before Deploying
1. All tests pass
2. Code reviewed
3. Documentation updated
4. Version bumped
5. Changelog updated

### Deployment Steps
1. Merge to main branch
2. Create release tag
3. Build production image
4. Deploy to staging
5. Verify in staging
6. Deploy to production
7. Monitor logs

## 📞 Getting Help

**Questions about:**
- Architecture? → See [docs/STRUCTURE.md](./docs/STRUCTURE.md)
- MCP Service? → See [n8n-mcp-setup/SYSTEM_PROMPTS_GUIDE.md](./n8n-mcp-setup/SYSTEM_PROMPTS_GUIDE.md)
- App Development? → See [development/app-1/README.md](./development/app-1/README.md)
- Deployment? → See [README.md](./README.md#deployment)

## 🎯 Code Review Process

### For Code Authors
1. Make changes
2. Write tests
3. Update documentation
4. Create PR with description
5. Address feedback
6. Get approval

### For Reviewers
1. Check code quality
2. Verify tests pass
3. Check documentation
4. Verify no security issues
5. Test locally if complex
6. Leave constructive feedback

## 📝 Commit Message Guidelines

```
# Good
git commit -m "Add user authentication endpoint"
git commit -m "Fix memory leak in MCP service"
git commit -m "Document deployment process"

# Bad
git commit -m "fix stuff"
git commit -m "WIP"
git commit -m "asdfasdf"
```

## 🔄 Release Process

1. **Version Bump**
   - Update version in package.json
   - Update CHANGELOG

2. **Testing**
   - All tests pass
   - Manual testing complete
   - Staging deployment verified

3. **Release**
   - Create git tag
   - Build production image
   - Deploy to production

4. **Post-Release**
   - Monitor logs
   - Check metrics
   - Document any issues

---

**Last Updated:** January 24, 2026
**Maintained by:** Vibe Coding Team
