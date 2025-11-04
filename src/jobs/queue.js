import "dotenv/config"
import { Queue } from 'bullmq'

export const summaryQueue = new Queue('summaryQueue', {
    connection: {
        host: process.env.REDIS_HOST,
        port: 19423,
        username: process.env.REDIS_USERNAME,
        password: process.env.REDIS_PASSWORD,
    }
})