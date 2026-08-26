import { serveStatic } from "hono/bun";
import { createApp, createDb } from "./server";
import { db } from "./prisma/db";

const app = createApp(createDb(db));

app.use("/*", serveStatic({ root: "./dist" }));

app.get("/*", async () => {
    const file = Bun.file("dist/index.html");
    return new Response(file);
});

export default {
    port: 3001,
    fetch: app.fetch,
};
