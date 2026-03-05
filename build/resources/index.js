"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerAllResources = registerAllResources;
const systemInfoResource_1 = require("./systemInfoResource");
function registerAllResources(server, httpClient) {
    (0, systemInfoResource_1.registerSystemInfoResource)(server);
}
