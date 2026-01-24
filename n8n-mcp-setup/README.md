# ABO Fully Wired

An autonomous app-building orchestration (ABO) platform orchestrated via n8n.

## Project Structure

```
abo-fully-wired/
├── .env                    # Environment configuration
├── .gitignore             # Git ignore rules
├── docker-compose.yml     # Docker orchestration
├── README.md              # This file
├── mcp/                   # MCP microservices
│   └── mcp-crush/        # Bridge to charmbracelet/crush agent
├── n8n/                   # n8n workflow automation
│   └── workflows/        # Workflow definitions
│       └── crush-app-factory.json
└── output/               # Generated application outputs
```

## n8n Integration with Crush

The `mcp-crush` service acts as a bridge between n8n and the [charmbracelet/crush](https://github.com/charmbracelet/crush) agent.

### How it works:
1. **n8n Workflow** sends a POST request to `http://mcp-crush:3333/run` with a JSON body:
   ```json
   {
     "prompt": "Create a React dashboard with Tailwind CSS"
   }
   ```
2. **mcp-crush service** executes the `crush` CLI tool using the `--yolo` flag.
3. **crush** generates the code directly into the `output/` directory, which is shared between the service and the host.

### Configuration
Ensure your `.env` has the following keys set:
- `OPENROUTER_API_KEY`: Used by `crush` to access LLMs.
- `OPENROUTER_BASE_URL`: (Optional) Defaults to https://openrouter.ai/api/v1.
- `OPENROUTER_MODEL`: The model `crush` should use.

## Setup

1. **Copy environment file:**
   ```bash
   cp .env .env.local
   # Edit .env with your actual keys
   ```

2. **Start all services:**
   ```bash
   docker-compose up -d
   ```

3. **Access n8n:**
   - Open http://localhost:5678
   - Import the workflow from `n8n/workflows/crush-app-factory.json`

4. **Trigger a build:**
   ```bash
   curl -X POST http://localhost:5678/webhook/build-app \
     -H "Content-Type: application/json" \
     -d '{"idea": "Build a todo app with React"}'
   ```

## Workflow Pipeline

The n8n workflow orchestrates the following:

1. **Webhook** - Receives app build requests
2. **MCP Crush** - Uses `charmbracelet/crush` to generate the code
3. **Response** - Returns the result

## Environment Variables

Key variables in `.env`:
- `OPENROUTER_API_KEY` - OpenRouter API key for AI models
- `N8N_HOST`, `N8N_PORT` - n8n configuration
- `MCP_*_PORT` - Individual service ports
- `AWS_*` - LocalStack AWS credentials

## License

MIT
