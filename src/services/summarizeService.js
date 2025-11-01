import "dotenv/config"
import axios from "axios"

const HUGGINGFACE_API_URL = "https://api-inference.huggingface.co/models/facebook/bart-large-cnn"

/**
 * WHAT THIS FUNCTION DOES:
 * Takes a long text and returns a shorter summary
 * 
 * @param {string} text - The original text to summarize
 * @param {string} length - How short you want it: 'short', 'medium', or 'long'
 * @returns {Promise<string>} - The summarized text
 */

export default async function summarizeText(text, length = "medium") {
    const lengthConfig = {
        short: {
            max_length: 60,    // Maximum 60 words
            min_length: 20     // At least 20 words
        },
        medium: {
            max_length: 130,   // Maximum 130 words
            min_length: 50     // At least 50 words
        },
        long: {
            max_length: 250,   // Maximum 250 words
            min_length: 100    // At least 100 words
        }
    }

    const config = lengthConfig[length]
    // console.log(config)

    try {
        const response = await axios.post(HUGGINGFACE_API_URL, {
            inputs: text,
            parameters: {
                max_length: config.max_length,
                min_length: config.min_length,
                do_sample: false
            }
        },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
                    'Content-Type': 'application/json',
                    'x-wait-for-model': 'true'
                },
                timeout: 30000
            }
        )
        // console.log(process.env.HUGGINGFACE_API_KEY)
        const summary = await response.data[0].summary_text
        console.log(`Summarized text length: ${summary.length}`)

        return summary
    } catch (error) {
        console.error('❌ Summarization failed:', error.message);

        if (error.response) {
            // The API responded with an error
            console.error('API Error:', error.response.data);

            if (error.response.status === 503) {
                throw new Error('AI model is currently loading. Please try again in a moment.');
            } else if (error.response.status === 401) {
                throw new Error('Invalid API key. Please check your Hugging Face token.');
            } else {
                throw new Error(`Hugging Face API error: ${error.response.data.error || 'Unknown error'}`);
            }
        } else if (error.request) {
            // Request was made but no response received
            throw new Error('No response from Hugging Face. Please check your internet connection.');
        } else {
            // Something else went wrong
            throw new Error(`Summarization error: ${error.message}`);
        }
    }
}