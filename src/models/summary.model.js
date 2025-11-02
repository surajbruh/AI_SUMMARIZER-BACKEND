import mongoose from "mongoose"

const summarySchema = new mongoose.Schema({
    originalText: {
        type: String,
        required: [true, 'Original text is required'],
        trim: true,
    },
    summarizedText: {
        type: String,
        required: [true, 'Summary is required']
    },
    summaryLength: {
        type: String,
        enum: {
            values: ["short", "medium", "long"],
            message: '{VALUE} is not a valid length'
        },
        default: "medium"
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }
}, { timestamps: true })

const Summary = mongoose.model("Summary", summarySchema)
export default Summary