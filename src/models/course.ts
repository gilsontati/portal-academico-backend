import mongoose, { Schema } from 'mongoose';

const courseSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    duration: {
        type: String,
        required: true
    },
    degree: {
        type: String,
        required: true
    },
    image: {
        type: String,
        default: '/n1.jpg'
    },
    teacher: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    }
}, { timestamps: true });

export default mongoose.model('Course', courseSchema)