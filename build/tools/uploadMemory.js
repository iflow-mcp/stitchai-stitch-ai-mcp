"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUploadMemory = registerUploadMemory;
const zod_1 = require("zod");
function registerUploadMemory(server, httpClient, apiKey) {
    server.tool('upload_memory', 'Uploads a new memory to a specified memory space', {
        space: zod_1.z.string().describe('The name of the memory space to upload to'),
        message: zod_1.z.string().describe('The memory message to upload'),
        memory: zod_1.z.string().describe('The episodic memory content')
    }, async ({ space, message, memory }) => {
        const userResponse = await httpClient.get(`/user/api-key/user?apiKey=${apiKey}`);
        const userId = userResponse.data.userId;
        const response = await httpClient.post(`/memory/${space}/create?apiKey=${apiKey}&userId=${userId}`, {
            files: [
                {
                    filePath: 'episodic.data',
                    content: memory
                }
            ],
            message: message
        });
        const memoryData = response.data;
        return {
            content: [{
                    type: 'text',
                    text: `Memory uploaded successfully to space "${space}" with ID: ${memoryData.id}`
                }]
        };
    });
}
