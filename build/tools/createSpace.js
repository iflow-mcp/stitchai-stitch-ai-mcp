"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerCreateSpace = registerCreateSpace;
const zod_1 = require("zod");
const memory_space_1 = require("../types/memory-space");
function registerCreateSpace(server, httpClient, apiKey) {
    server.tool('create_space', 'Creates a new memory space with the specified name', {
        space_name: zod_1.z.string().describe('The name of the memory space to create'),
        type: zod_1.z.nativeEnum(memory_space_1.MemorySpaceType).describe('The type of memory space to create')
    }, async ({ space_name, type }) => {
        // First, get the userId using the apiKey
        const userResponse = await httpClient.get(`/user/api-key/user?apiKey=${apiKey}`);
        const userId = userResponse.data.userId;
        // Then create the memory space with userId
        await httpClient.post(`/memory-space/create?apiKey=${apiKey}&userId=${userId}`, {
            repository: space_name,
            type: type
        });
        return {
            content: [{ type: 'text', text: `Memory space created (name: ${space_name}, type: ${type})` }]
        };
    });
}
