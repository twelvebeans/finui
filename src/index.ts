import { serveStatic } from "hono/bun";
import postgres from "postgres";
import { createApp, createDb } from "./server";

const sql = postgres(process.env.DATABASE_URL!);
const app = createApp(createDb(sql));

app.use("/*", serveStatic({ root: "./dist" }));

app.get("/*", async () => {
    const file = Bun.file("dist/index.html");
    return new Response(file);
});

export default {
    port: 3001,
    fetch: app.fetch,
};
