import debug from "debug";
import { createServer, type Server } from "node:http";

import app from "../app.js";
import { connectRedis } from "../redist.js";

const log = debug("exp:server");
const port = normalizePort(process.env.PORT ?? "3000");
app.set("port", port);
const server = createServer(app);
await connectRedis();
server.listen(port);
server.on("error", onError);
server.on("listening", onListening);


function normalizePort(value: string): number | string | false {
  const parsedPort = Number.parseInt(value, 10);

  if (Number.isNaN(parsedPort)) {
    return value;
  }

  return parsedPort >= 0 ? parsedPort : false;
}

function onError(error: NodeJS.ErrnoException): void {
  if (error.syscall !== "listen") {
    throw error;
  }

  const bind = typeof port === "string" ? `Pipe ${port}` : `Port ${port}`;

  if (error.code === "EACCES") {
    console.error(`${bind} requires elevated privileges`);
    process.exit(1);
  }

  if (error.code === "EADDRINUSE") {
    console.error(`${bind} is already in use`);
    process.exit(1);
  }

  throw error;
}

function onListening(): void {
  const address = server.address();
  if (address === null) {
    throw new Error("Server address is unavailable while listening");
  }

  const bind =
    typeof address === "string" ? `pipe ${address}` : `port ${address.port}`;
  log(`Listening on ${bind}`);
}
