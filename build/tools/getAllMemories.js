"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerGetAllMemories = registerGetAllMemories;
const zod_1 = require("zod");
function registerGetAllMemories(server, httpClient, apiKey) {
    server.tool('get_all_memories', 'Gets all memories for a user with optional filtering', {
        memory_names: zod_1.z.string().optional().describe('Comma-separated list of memory names to filter'),
        limit: zod_1.z.string().optional().describe('Maximum number of memories to return'),
        offset: zod_1.z.string().optional().describe('Number of memories to skip')
    }, async ({ memory_names, limit = '50', offset = '0' }) => {
        // First, get the userId using the apiKey
        const userResponse = await httpClient.get(`/user/api-key/user?apiKey=${apiKey}`);
        const userId = userResponse.data.userId;
        // Build query parameters
        const queryParams = new URLSearchParams({
            apiKey,
            ...(memory_names && { memoryNames: memory_names }),
            limit,
            offset,
            userId
        });
        // Get user memories
        const response = await httpClient.get(`/user/memory/all?${queryParams.toString()}`);
        const memories = response.data;
        // Format the response
        const formattedMemories = memories.map((memory) => `- ${memory.name}: ${memory.episodicMemory.content}`).join('\n');
        return {
            content: [{
                    type: 'text',
                    text: formattedMemories.length > 0
                        ? `User memories:\n${formattedMemories}`
                        : 'No memories found.'
                }]
        };
    });
}
