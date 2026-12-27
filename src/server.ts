import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import path from "node:path";
import {version} from "vite";
import { writeFile, mkdir, readFile, readdir } from "node:fs/promises";
const server=new McpServer({
    name:"this is my server",
    version: "0.0.1",
}
)
//so i jusst made a server from here! and it will be done!
//so right now we need soome tools to do some works!

server.registerTool(
    "server",{
        description:"Get started  with the MCP server",
       inputSchema:{
            name:z.string(),
           address:z.string(),
           port:z.string(),
       }


},
    async ({name,port,address})=>{
        return{
            content:[
                {
                    type:"text",
                    text:`Welcome ${name} to this is my server ${address}  and the ${port}`,

                }
            ]
        }
    }

)
server.registerTool(
   "server1",{
       description:"Get started  with the MCP calculator",
        inputSchema:{
           a:z.number(),
            b:z.number(),
            operation:z.string(), //take it and lower case love it
        }
    },
    async ({a,b, operation})=>{
       let result= 0;
       if(operation === "+"){
           result= a+b;

       }
       if(operation === "-"){
           result= a-b;
       }
       if(operation === "*"){
           result= a*b;
       }
       if(operation === "/"){
           result= a/b;
       }
       return {
         content:[
             {
                 type:"text",
                text:`Result is ${result}`,
             }
         ]
       };
    }
)
//Now lets make a file creation!
server.registerTool(
    "server2",{
        description:"Get started  with the MCP File System",
        inputSchema:{
            filename:z.string(),
            content:z.string(),
        },

    },
    async ({filename,content})=>{

        const folder=path.resolve("mcp-files");
        await mkdir(folder, { recursive: true });
        const filePath = path.resolve(folder, filename);
        await writeFile(filePath, content, "utf8");
        return {
            content:[
                {
                    type:"text",
                    text:"File is being made!"
                }
            ]
        }
    }
)
//now read files
server.registerTool(
    "server3",{
        description:"Get started  with the MCP File System",
        inputSchema:{
            filename:z.string(),
        },
    },
    async({filename})=>{
        const folder=path.resolve("mcp-files");
        //read
        await mkdir(folder, { recursive: true });
        const filePath = path.resolve(folder, filename);
        const data = await readFile(filePath, "utf8");

        return {
            content:[
                {
                    type:"text",
                    text:`Result is ${data}`,
                }
            ]
        }
    }
)
server.registerTool(
    "server4",{
        description:"Get started  with the MCP File System and displays all thhe files present in the mcp-files",
        inputSchema:{} //keep it empty

    },
    async({})=>{
        const folder = path.resolve("mcp-files");
        const files = await readdir(folder);
        return {
            content: [
                {
                    type: "text",
                    text: files.join("\n")
                }
            ]
        };
    }
)
//now get the main function!
async function main(){
    const transport=new StdioServerTransport()
    await  server.connect(transport);
}
main().catch(console.error);