"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerGetAllSpaces = registerGetAllSpaces;
function registerGetAllSpaces(server, httpClient, apiKey) {
    server.tool('get_all_spaces', 'Gets all memory spaces', {}, async () => {
        const userResponse = await httpClient.get(`/user/api-key/user?apiKey=${apiKey}`);
        const userId = userResponse.data.userId;
        const response = await httpClient.get(`/user/memory-space?userId=${userId}`);
        const spaces = response.data || [];
        const spacesList = spaces.map((space) => `- ${space.name} (Type: ${space.type}, Created At: ${space.createdAt})`).join('\n');
        return {
            content: [{
                    type: 'text',
                    text: spacesList.length > 0
                        ? `Available memory spaces:\n${spacesList}`
                        : 'No memory spaces found.'
                }]
        };
    });
}
