import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

async function main() {

    const client = new Client({
        name: "my-mcp-client",
        version: "1.0.0",
    });

    const transport = new StdioClientTransport({
        command: "npx",
        args: ["tsx", "src/server.ts"],
    });

    await client.connect(transport);
    //list of the tools in my server
    const result = await client.listTools();
    console.log(result); //shows thr results

    //now display the resources
    const resul1=await client.listPrompts()
    console.log(resul1) //shows the prmpts

    const result2=await client.listResources()
    console.log(result2)

    //client wants to use the calculator here
    const result3 = await client.callTool({
        name: "server1",
        arguments: {
            a: 210,
            b: 5,
            operation: "+"
        }
    });

    console.log(result3);



    console.log("Connected to MCP Server!");
}

main().catch(console.error);
