import "dotenv/config"
import { Worker } from 'bullmq'

import summarizeText from "../services/summarizeService.js"
import Summary from "../models/summary.model.js"
import { redisSafe } from "../utils/redisSafe.js"

import { connectWorkerDB } from "../config/workerDB.js"
import { connectWorkerRedis } from "../config/workerRedis.js"

await connectWorkerDB()
await connectWorkerRedis()

const worker = new Worker('summaryQueue', async job => {
    const { text, length, userId } = job.data

    // 1. Call your actual summarization service
    const summarized = await summarizeText(text, length)

    // 2. Save in database
    const newSummary = await Summary.create({
        originalText: text,
        summarizedText: summarized,
        summaryLength: length,
        user: userId
    })

    // 3. Clear cache for this user
    await redisSafe.del(`user:${userId}:summaries`)

    return newSummary
}, {
    connection: {
        host: process.env.REDIS_HOST,
        port: process.env.REDIS_PORT,
        username: process.env.REDIS_USERNAME,
        password: process.env.REDIS_PASSWORD,
    }
})

worker.on("completed", job => {
    console.log(`✅ Job ${job.id} processed successfully`)
})

worker.on("failed", (job, err) => {
    console.log(`❌ Job ${job?.id} failed: ${err}`)
})
