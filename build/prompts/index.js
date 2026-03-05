"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerAllPrompts = registerAllPrompts;
const memoryCreation_1 = require("./memoryCreation");
const InformationCollection_1 = require("./InformationCollection");
function registerAllPrompts(server) {
    (0, memoryCreation_1.registerMemoryCreationPrompt)(server);
    (0, InformationCollection_1.registerInformationCollectionPrompt)(server);
}
