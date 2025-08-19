"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadDefaultClient = loadDefaultClient;
function loadDefaultClient(options) {
    const { PrismaClient } = require(options.clientPath ?? "@prisma/client");
    const client = new PrismaClient({
        log: [{ level: "query", emit: "event" }],
        ...(options.databaseUrl && {
            datasources: {
                db: {
                    url: options.databaseUrl,
                },
            },
        }),
    });
    return client;
}
