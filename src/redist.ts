import { createClient } from "redis";

export const redisClient = createClient({ url: process.env.REDIS_URL || "redis://localhost:6379", RESP: 2 });

redisClient.on("error", (error: Error) => {
  console.error("Redis client error:", error);
});

export const connectRedis = async (): Promise<void> => {
  if (!redisClient.isOpen) {
    await redisClient.connect();
  }
};

export const disconnectRedis = async (): Promise<void> => {
  if (redisClient.isOpen) {
    await redisClient.close();
  }
};
