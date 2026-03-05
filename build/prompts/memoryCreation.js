"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerMemoryCreationPrompt = registerMemoryCreationPrompt;
const zod_1 = require("zod");
function registerMemoryCreationPrompt(server) {
    server.prompt('create_memory', 'Guide for creating a new memory in a space', {
        space_name: zod_1.z.string().describe('The name of the memory space'),
        information: zod_1.z.string().describe('Information you want to store as a memory')
    }, ({ space_name, information }) => ({
        messages: [{
                role: 'user',
                content: {
                    type: 'text',
                    text: `I want to store this information in the "${space_name}" space: "${information}".

Please help me format this information as a memory by:
1. Creating a concise commit-style message that describes what this information is about (similar to a Git commit message)
2. Formatting the detailed information with all relevant context and details

Once you've created these, use the upload_memory tool to store this in the "${space_name}" space with:
- space: "${space_name}"
- message: The commit-style message you created (should be brief but descriptive)
- memory: The detailed information you formatted`
                }
            }]
    }));
}
