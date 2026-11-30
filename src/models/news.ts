import mongoose, { Schema } from 'mongoose';

const newsSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    image: {
        type: String
    }
}, { timestamps: true })

export default mongoose.model('News', newsSchema)