// server.ts - Next.js Standalone + Socket.IO
// Simple in-memory localStorage shim for server-side dev environment.
// Placed at the top so it runs before any imports that may access
// webstorage during module initialization (prevents Node v25 SecurityError).
if (typeof (globalThis as any).localStorage === "undefined") {
  (globalThis as any).localStorage = {
    getItem: (_key: string) => null,
    setItem: (_key: string, _value: string) => undefined,
    removeItem: (_key: string) => undefined,
    clear: () => undefined,
  };
}

import { setupSocket } from "./src/lib/socket";
import { createServer } from "http";
import { Server as SocketIOServer } from "socket.io";
import next from "next";
import { parse } from "path";

const dev = process.env.NODE_ENV !== "production";
const currentPort = parseInt(process.env.PORT || "3001", 10);
const hostname = process.env.HOST || "localhost";

export async function createNextServer() {
  const nextApp = next({
    dev,
    dir: process.cwd(),
    conf: dev ? undefined : { distDir: "./.next" },
  });

  await nextApp.prepare();
  const handle = nextApp.getRequestHandler();

  const server = createServer((req, res) => {
    if (req.url?.startsWith("/api/socketio")) {
      return;
    }
    handle(req, res);
  });

  const io = new SocketIOServer(server, {
    path: "/api/socketio",
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  setupSocket(io);

  return server;
}

if (require.main === module) {
  createNextServer()
    .then((server) => {
      server.listen(currentPort, hostname, () => {
        console.log(`> Ready on http://${hostname}:${currentPort}`);
        console.log(
          `> Socket.IO server running at ws://${hostname}:${currentPort}/api/socketio`
        );
      });
    })
    .catch((err) => {
      console.error("Server startup error:", err);
      process.exit(1);
    });
}
