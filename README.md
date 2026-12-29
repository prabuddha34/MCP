# MCP Server — TypeScript

A hands-on project exploring the **Model Context Protocol (MCP)** using TypeScript. This project demonstrates how to build an MCP server that exposes custom tools for AI applications, including basic utilities and file-system operations.

## 🚀 Features
 npx @modelcontextprotocol/inspector npx tsx src/server.ts
The server currently provides the following tools:

| Tool | Description |
|---|---|
| `server` | Basic greeting tool to test MCP communication. |
| `server1` | Calculator tool that performs mathematical operations. |
| `server2` | Creates files and writes content into them. |
| `server3` | Reads the contents of existing files. |
| `server4` | Lists files available in the project directory. |

## 🛠️ Tech Stack

- **TypeScript** — Main programming language.
- **Node.js** — Runtime environment.
- **MCP SDK** — Implements the Model Context Protocol server.
- **Zod** — Input validation and schema definition.
- **Node.js File System API** — File creation, reading, and directory management.
- **Vite + React** — Frontend development environment.

## 📁 Project Structure

```text
MCP/
├── mcp-files/          # Files created by the MCP tools
├── src/
│   ├── server.ts       # MCP server implementation
│   └── ...
├── package.json
├── tsconfig.json
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/prabuddha34/MCP.git
cd MCP
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the project

Use the appropriate development script configured in `package.json`.

```bash
npm run dev
```

## 🧪 Testing

The MCP server tools can be tested using **MCP Inspector**.

You can use it to:
- Connect to the MCP server.
- Discover registered tools.
- Provide input arguments.
- Execute tools and inspect their responses.

## 📚 What I'm Learning

Through this project, I'm exploring:

- How MCP servers and tools work.
- Registering tools with input schemas.
- Handling asynchronous operations with `async/await`.
- Working with the Node.js file system.
- Connecting applications to AI-compatible tool interfaces.

## 🔮 Future Improvements

- Add better error handling.
- Implement file deletion and updating.
- Explore MCP Resources and Prompts.
- Improve file-system security and validation.
- Connect the server to an MCP-compatible AI client.

## 👨‍💻 Author

**Prabuddha Pal**

- GitHub: [@prabuddha34](https://github.com/prabuddha34)

---

*Built while learning TypeScript and the Model Context Protocol.*
