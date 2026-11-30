import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/portal_academico')

        console.log('MongoDB conectado com sucesso!')
    } catch (error) {
        console.error('Erro ao conectar MongoDB:', error)
        process.exit(1)
    }
}

export default connectDB