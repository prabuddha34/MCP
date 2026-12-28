import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import path from "node:path";
import { unlink } from "node:fs/promises"; // this helps to delete shits!
import {version} from "vite";
import { writeFile, mkdir, readFile, readdir } from "node:fs/promises";
import {type} from "node:os";
import {appendFile} from "node:fs/promises";
import {rename} from "node:fs/promises";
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
server.registerTool(
    "server5", {
        description: "Tempeature conversion enter the value in F and convert to C!",
        inputSchema: {
            a:z.number(),

        }
    },
    async({a})=>{
        let result= 0

        let val=(5/9)*(a-32);
        return {
            content:[
                {
                    type:"text",
                    text:`Result is ${val}`,
                }

            ]
        }
    }
)
//this one is deleting shits
server.registerTool(
    "server6", {
        description: "Get started  with the MCP File System and here we will delete the shit",
        inputSchema: {
            filename: z.string(),
        }
    },
    async({filename})=>{
        const folder=path.resolve("mcp-files");
        const filePath = path.resolve(folder, filename);
        await unlink(filePath);
        return{
            content:[
                {
                    type:"text",
                    text:`Result is deleted`
                }
            ]
        }
    }
)
//now i think i should learn how to add files!
server.registerTool(
    "server7", {
        description:"Get started  with the MCP File System and it will make a file in the srx",
        inputSchema:{
            filename:z.string(),
        }
    },
    async({filename})=>{
        const folder=path.resolve("mcp-files");
        const filePath = path.resolve(folder, filename);
        await writeFile(filePath, "", "utf8");
        return{
            content:[
                {
                    type:"text",
                    text:`A file is being made`,
                }
            ]
        }
    }
)
//append extra text at the file <initial>+new
server.registerTool(
    "server8", {
        description:"Welcome to the server and i am appedning shit",
        inputSchema:{
            filename:z.string(),
            content:z.string(),
        }
    },
    async({filename,content})=>{
         const folder=path.resolve("mcp-files");
         const filePath = path.resolve(folder, filename);
        await appendFile(filePath, content, "utf8");

        return{
                content:[
                    {
                        type:"text",
                        text:`A file  has been updated :) go and see`,
                    }
                ]
        }
    }
)
//now renaming shits of the file bs

server.registerTool(
    "server9", {
        description:"Get started  with the MCP File System and renaming the file shit",
        inputSchema:{
            oldname:z.string(),
            newname:z.string(),
        }
    },
    async({oldname,newname})=>{
        const folder=path.resolve("mcp-files");
        const filePath = path.resolve(folder, oldname);
        const filePath1 = path.resolve(folder, newname);
        await rename(filePath,filePath1);
        return {
            content:[
                {
                    type:"text",
                    text:`So your file has been updated :) go and see mate :3`,
                }
            ]
        }
    }
)
//now lets do the tools that exposes the data and it appends witht the help of the urls!

server.registerResource(
    "welcome",
    "message://welcome",
    {
        description: "A welcome message",
        mimeType: "text/plain",
    },
    async (uri) => ({
        contents: [
            {
                uri: uri.href,
                text: "Welcome to my MCP server!",
            },
        ],
    })
);
//ok so now we will use the url to access the files of mine
server.registerResource(
    "welcome to url shit to access shit !",
    "file:///mcp-files/hylang.txt", // this is the custom link!
    {
        description:"Welcome to access the files using links",
        mimeType:"text/plain",
    },
    async (uri) => {
        const folder = path.resolve("mcp-files");
        const filePath = path.resolve(folder, "hylang.txt");
        const data = await readFile(filePath, "utf8");
        return {
            contents: [
                {
                    uri: uri.href,
                    mimeType: "text/plain",
                    text: data,
                }
            ]
        }
    }

)
server.registerPrompt(
    "SERVER 69",
    {
        description: "My first prompt!"
    },
    async () => {
        return {
            messages: [
                {
                    role: "user",
                    content: {
                        type: "text",
                        text: "YAY"
                    }
                }
            ]
        };
    }
);
//now i will not hard code that shit !

server.registerPrompt(
    "Server70",
    {
        description: "My second prompt!",
        argsSchema: {
            name: z.string(),
        },
    },
    async ({ name }) => {
        return {
            messages: [
                {
                    role: "user",
                    content: {
                        type: "text",
                        text: `The name of the prompter is ${name}`,
                    },
                },
            ],
        };
    }
);

server.registerPrompt(
    "server71",
    {
        description: "My third prompt!",
        argsSchema: {
            name1: z.string(),
            name2: z.string(),
        },

    },
    async ({ name1,name2 }) => {
        return {
            messages: [
                {
                    role: "user",
                    content: {
                        type: "text",
                        text: `The name of the prompter are ${name1} and ${name2} `,
                    }
                }
            ]
        }
    }
)
//now get the main function!
async function main(){
    const transport=new StdioServerTransport()
    await  server.connect(transport);
}
main().catch(console.error);
