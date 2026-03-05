"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createHttpClient = createHttpClient;
const axios_1 = __importDefault(require("axios"));
function createHttpClient(baseURL, apiKey) {
    console.error('Creating HTTP client with baseURL:', baseURL, 'and apiKey:', apiKey);
    return axios_1.default.create({
        baseURL,
        headers: {
            'apiKey': apiKey,
            'Content-Type': 'application/json',
        },
    });
}
