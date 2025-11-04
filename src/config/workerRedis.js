import redisClient from "./redis.config.js";

export async function connectWorkerRedis() {
    try {
        if (!redisClient.isOpen) {
            await redisClient.connect();
            console.log("🧱 Worker connected to Redis");
        }
    } catch (error) {
        console.error("❌ Worker Redis Connection Error:", error.message);
    }
}
