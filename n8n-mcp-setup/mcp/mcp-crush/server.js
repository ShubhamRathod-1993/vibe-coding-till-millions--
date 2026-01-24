const express = require('express');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 3333;

// MongoDB Connection
const connectWithRetry = async () => {
    if (process.env.MONGO_URI) {
        console.log('Attempting MongoDB connection...');
        try {
            await mongoose.connect(process.env.MONGO_URI, {
                serverSelectionTimeoutMS: 5000,
            });
            console.log('Connected to MongoDB successfully');
        } catch (err) {
            console.error('MongoDB connection error:', err.message);
            console.log('Retrying in 5 seconds...');
            setTimeout(connectWithRetry, 5000);
        }
    } else {
        console.log('MONGO_URI not provided, skipping MongoDB connection.');
    }
};

connectWithRetry();

// Handle connection events
mongoose.connection.on('disconnected', () => {
    console.log('MongoDB disconnected. Attempting to reconnect...');
});

mongoose.connection.on('error', (err) => {
    console.error('MongoDB runtime error:', err);
});

// Memory Schema for Intelligence
const IntelligenceSchema = new mongoose.Schema({
    role: String,
    prompt: String,
    output: String,
    timestamp: { type: Date, default: Date.now },
    metadata: Object
});

const Intelligence = mongoose.model('Intelligence', IntelligenceSchema);

const PROMPT_DIR = path.join(__dirname, 'prompts');

function getSystemPrompt(role) {
    const roleFile = path.join(PROMPT_DIR, `${role}.txt`);
    if (fs.existsSync(roleFile)) {
        return fs.readFileSync(roleFile, 'utf8').trim();
    }
    const defaultFile = path.join(PROMPT_DIR, 'DEFAULT.txt');
    if (fs.existsSync(defaultFile)) {
        return fs.readFileSync(defaultFile, 'utf8').trim();
    }
    return "You are a Senior Full Stack Engineer focused on building production-ready applications.";
}

app.use(express.json());

// Utility function to get available roles from prompts folder
function getAvailableRoles() {
    if (!fs.existsSync(PROMPT_DIR)) {
        console.warn(`Prompts directory not found: ${PROMPT_DIR}`);
        return ['DEFAULT'];
    }
    
    const files = fs.readdirSync(PROMPT_DIR);
    const roles = files
        .filter(file => file.endsWith('.txt'))
        .map(file => file.replace('.txt', ''))
        .sort();
    
    console.log(`Loaded ${roles.length} system prompts from ${PROMPT_DIR}`);
    return roles;
}

// Cache available roles on startup
const AVAILABLE_ROLES = getAvailableRoles();

app.get('/', (req, res) => {
    const role = req.query.role || process.env.ROLE || 'DEFAULT';
    res.json({
        service: 'Unified MCP Agent',
        currentRole: role,
        status: 'online',
        promptsDir: PROMPT_DIR,
        promptsLoaded: AVAILABLE_ROLES.length,
        endpoints: {
            run: 'POST /run?role=ROLE_NAME',
            prompts: 'GET /prompts',
            prompt: 'GET /prompt/:role',
            intelligence: 'GET /intelligence',
            status: 'GET /?role=ROLE_NAME'
        },
        availableRoles: AVAILABLE_ROLES
    });
});

// New endpoint: Get all system prompts metadata
app.get('/prompts', (req, res) => {
    const prompts = {};
    
    for (const role of AVAILABLE_ROLES) {
        const prompt = getSystemPrompt(role);
        prompts[role] = {
            name: role,
            length: prompt.length,
            preview: prompt.substring(0, 150) + '...',
            path: path.join(PROMPT_DIR, `${role}.txt`)
        };
    }
    
    res.json({
        total: AVAILABLE_ROLES.length,
        prompts: prompts
    });
});

// New endpoint: Get specific system prompt content
app.get('/prompt/:role', (req, res) => {
    const { role } = req.params;
    const prompt = getSystemPrompt(role);
    
    res.json({
        role: role,
        systemPrompt: prompt,
        length: prompt.length
    });
});

app.post('/run', (req, res) => {
    const { prompt, systemPrompt, model, context, role } = req.body;
    const queryRole = req.query.role;
    
    // Priority: request body > query param > environment variable > DEFAULT
    const effectiveRole = role || queryRole || process.env.ROLE || 'DEFAULT';
    
    // Choose system prompt based on role
    const effectiveSystemPrompt = systemPrompt || getSystemPrompt(effectiveRole);

    if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
    }

    // Log execution details
    console.log(`\n${'═'.repeat(60)}`);
    console.log(`[MCP Execution]`);
    console.log(`  Role: ${effectiveRole}`);
    console.log(`  Prompt Length: ${prompt.length} characters`);
    console.log(`  System Prompt Length: ${effectiveSystemPrompt.length} characters`);
    console.log(`  System Prompt Preview: ${effectiveSystemPrompt.substring(0, 100)}...`);
    console.log(`${'═'.repeat(60)}\n`);

    // Clean up corrupted SQLite database before running crush
    try {
        const crushDir = path.join(os.homedir(), '.crush');
        const crushDbPath = path.join(crushDir, 'crush.db');
        if (fs.existsSync(crushDbPath)) {
            fs.unlinkSync(crushDbPath);
            console.log('Cleaned up potentially corrupted crush.db file');
        }
        if (fs.existsSync(crushDir)) {
            const files = fs.readdirSync(crushDir);
            files.forEach(file => {
                if (file.endsWith('.db') || file.endsWith('.db-shm') || file.endsWith('.db-wal')) {
                    try {
                        fs.unlinkSync(path.join(crushDir, file));
                        console.log(`Deleted ${file}`);
                    } catch (e) {
                        console.log(`Could not delete ${file}: ${e.message}`);
                    }
                }
            });
        }
    } catch (cleanupErr) {
        console.error('Cleanup error (non-fatal):', cleanupErr.message);
    }

    // We run crush in the working directory so it can generate files there
    const workingDir = process.env.WORKING_DIR || '/data/output';

    // Ensure directory exists
    if (!fs.existsSync(workingDir)) {
        fs.mkdirSync(workingDir, { recursive: true });
    }

    // Set environment variables for the command
    const env = { ...process.env };
    
    // Configure crush to use MongoDB for session management
    if (process.env.MONGO_URI) {
        env.MONGO_URI = process.env.MONGO_URI;
        console.log('Configuring crush to use MongoDB for session management');
    } else {
        // If not using MongoDB, try to prevent SQLite corruption by using a temporary directory
        env.CRUSH_DB_DIR = '/tmp/crush-db';
        console.log('Using temporary directory for SQLite to prevent corruption');
    }
    
    // Prepare the command
    // Use 'run' subcommand for non-interactive execution
    // --quiet avoids spinner characters in output
    // -m specifies the model
    let command = `crush run --quiet `;
    
    // Choose model: request body > env var > default free model
    const modelToUse = model || process.env.OPENROUTER_MODEL || 'mistralai/devstral-2512:free';
    
    let finalModel = modelToUse;
    if (finalModel && !finalModel.startsWith('openrouter/') && !finalModel.startsWith('bedrock/') && !finalModel.startsWith('anthropic/')) {
        finalModel = `openrouter/${finalModel}`;
    }

    const fullPrompt = `${effectiveSystemPrompt}\n\nTask: ${prompt}`;
    
    const args = ['run', '--quiet'];
    if (finalModel) {
        args.push('-m', finalModel);
    }
    args.push(fullPrompt);

    const child = spawn('crush', args, { cwd: workingDir, env });
    
    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (data) => {
        stdout += data;
    });

    child.stderr.on('data', (data) => {
        stderr += data;
    });

    child.on('close', (code) => {
        if (code !== 0) {
            console.error(`Crush exited with code ${code}: ${stderr}`);
            
            // Handle specific database corruption error
            if (stderr && stderr.includes('database disk image is malformed')) {
                console.error('Database corruption detected. Attempting to clean and retry...');
                
                // Try to clean up any corrupted database files
                try {
                    const crushDir = path.join(require('os').homedir(), '.crush');
                    if (fs.existsSync(crushDir)) {
                        fs.rmSync(crushDir, { recursive: true, force: true });
                        console.log('Cleaned up corrupted crush database directory');
                    }
                } catch (cleanupError) {
                    console.error('Failed to clean up database:', cleanupError.message);
                }
                
                // Retry the crush command after cleanup
                console.log('Retrying crush command after database cleanup...');
                const retryChild = spawn('crush', args, { cwd: workingDir, env });
                
                let retryStdout = '';
                let retryStderr = '';
                
                retryChild.stdout.on('data', (data) => {
                    retryStdout += data;
                });
                
                retryChild.stderr.on('data', (data) => {
                    retryStderr += data;
                });
                
                retryChild.on('close', (retryCode) => {
                    if (retryCode !== 0) {
                        console.error(`Crush retry exited with code ${retryCode}: ${retryStderr}`);
                        return res.status(500).json({
                            error: 'Failed to execute crush after retry',
                            details: retryStderr || `Exit code ${retryCode}`,
                            stdout: retryStdout,
                            originalError: stderr
                        });
                    }
                    
                    console.log('Crush execution successful after retry');
                    
                    // Persistent Intelligence: Store insights for all roles
                    if (process.env.MONGO_URI) {
                        Intelligence.create({
                            role: effectiveRole,
                            prompt: prompt,
                            output: retryStdout,
                            metadata: { model: modelToUse, context: context }
                        }).catch(err => console.error('Failed to store intelligence:', err));
                    }
                    
                    return res.json({
                        status: 'success',
                        role: effectiveRole,
                        output: retryStdout,
                        error: retryStderr,
                        metadata: {
                            promptUsed: effectiveRole,
                            promptLength: effectiveSystemPrompt.length,
                            modelUsed: modelToUse
                        },
                        note: 'Execution succeeded after database cleanup'
                    });
                });
                
                return;
            }
            
            return res.status(500).json({
                error: 'Failed to execute crush',
                details: stderr || `Exit code ${code}`,
                stdout: stdout
            });
        }

        console.log('Crush execution successful');

        // Persistent Intelligence: Store insights for all roles
        if (process.env.MONGO_URI) {
            Intelligence.create({
                role: effectiveRole,
                prompt: prompt,
                output: stdout,
                metadata: { model: modelToUse, context: context }
            }).catch(err => console.error('Failed to store intelligence:', err));
        }

        res.json({
            status: 'success',
            role: effectiveRole,
            output: stdout,
            error: stderr,
            metadata: {
                promptUsed: effectiveRole,
                promptLength: effectiveSystemPrompt.length,
                modelUsed: modelToUse,
                systemPromptPreview: effectiveSystemPrompt.substring(0, 200) + '...'
            }
        });
    });
});

// Endpoint to retrieve pedagogical intelligence
app.get('/intelligence', async (req, res) => {
    if (!process.env.MONGO_URI) return res.status(503).json({ error: 'MongoDB not configured' });
    try {
        const memory = await Intelligence.find().sort({ timestamp: -1 }).limit(10);
        res.json(memory);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => {
    console.log(`Crush service listening at http://localhost:${port}`);
});

// Import the standalone website generator as fallback
const generateMemecoinWebsite = require('./website-generator-utils.js');

// Add endpoint for standalone generation (fallback when crush fails)
app.post('/generate-website', (req, res) => {
    const { coinName, symbol, description } = req.body;
    
    if (!coinName || !symbol) {
        return res.status(400).json({
            error: 'coinName and symbol are required'
        });
    }
    
    try {
        const result = generateMemecoinWebsite(coinName, symbol, description || '');
        res.json(result);
    } catch (error) {
        console.error('Error in website generation:', error);
        res.status(500).json({
            error: 'Failed to generate website',
            details: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
