"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMcpServer = createMcpServer;
const mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
const httpClient_1 = require("./utils/httpClient");
const createSpace_1 = require("./tools/createSpace");
const deleteSpace_1 = require("./tools/deleteSpace");
const getAllSpaces_1 = require("./tools/getAllSpaces");
const getAllMemories_1 = require("./tools/getAllMemories");
const uploadMemory_1 = require("./tools/uploadMemory");
const prompts_1 = require("./prompts");
const resources_1 = require("./resources");
function createMcpServer(apiKey, baseURL) {
    const server = new mcp_js_1.McpServer({ name: 'StitchAI Memory MCP Server', version: '0.2.0' });
    const httpClient = (0, httpClient_1.createHttpClient)(baseURL, apiKey);
    (0, createSpace_1.registerCreateSpace)(server, httpClient, apiKey);
    (0, deleteSpace_1.registerDeleteSpace)(server, httpClient, apiKey);
    (0, getAllSpaces_1.registerGetAllSpaces)(server, httpClient, apiKey);
    (0, uploadMemory_1.registerUploadMemory)(server, httpClient, apiKey);
    (0, getAllMemories_1.registerGetAllMemories)(server, httpClient, apiKey);
    (0, prompts_1.registerAllPrompts)(server);
    (0, resources_1.registerAllResources)(server, httpClient);
    return server;
}
